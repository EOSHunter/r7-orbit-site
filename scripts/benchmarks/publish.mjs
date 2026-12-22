import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { setTimeout as wait } from 'node:timers/promises';
import { join, dirname, resolve } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { readFile, mkdir, mkdtemp, copyFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { prepare, reviewed } from './stage.mjs';

const repo = 'EOSHunter/r7-orbit-site';
const execute = promisify(execFile);
async function command(cwd, program, ...args) {
  try {
    const { stdout } = await execute(program, args, {
      cwd,
      windowsHide: true,
      timeout: 180000,
      maxBuffer: 4000000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GH_PROMPT_DISABLED: '1', CI: '1' },
    });
    return stdout.trim();
  } catch {
    throw Error(
      'Failed to run ' +
        (program === process.execPath ? 'Wrangler ' + args[1] : program + ' ' + args.slice(0, 2).join(' ')) +
        '. Check the sign-in and retry from the review step.',
    );
  }
}

async function until(read, attempts, ms, delay) {
  for (let i = 0; i < attempts; i++) {
    if (await read()) return true;
    if (i + 1 < attempts) await delay(ms);
  }
  return false;
}

export async function publish(ticket, { run = command, delay = wait, request = fetch, base } = {}) {
  const { dir, result } = await reviewed(ticket, base);
  const branch = 'content/benchmark-' + ticket.id;
  const work = await mkdtemp(join(tmpdir(), 'relay-site-'));
  const git = (...args) => run(work, 'git', ...args);
  const gh = (...args) => run(work, 'gh', ...args, '--repo', repo);
  const wrangler = (...args) =>
    run(
      dir,
      process.execPath,
      join(
        process.env.APPDATA || join(homedir(), 'AppData', 'Roaming'),
        'npm',
        'node_modules',
        'wrangler',
        'bin',
        'wrangler.js',
      ),
      ...args,
    );
  // A clean, sparse checkout keeps the author's working trees out of the release.
  await git(
    'clone',
    '--depth=1',
    '--filter=blob:none',
    '--sparse',
    '--branch',
    'main',
    'https://github.com/' + repo + '.git',
    '.',
  );
  await git('sparse-checkout', 'set', 'src/data/benchmarks', 'public/benchmark-images', 'overprint/benchmarks');
  const parent = await git('rev-parse', 'HEAD');
  const catalog = await git('show', 'HEAD:overprint/benchmarks/projects.json').catch(() => null);
  if (!catalog || !JSON.parse(catalog).some((p) => p.id === result.project && p.promptHash === result.promptHash))
    throw Error('The matching Benchmarks page and prompt revision must be on main before a run can go live.');
  await git('switch', '-c', branch);
  const metadata = 'src/data/benchmarks/' + result.modelKey + '--' + result.project + '.json';
  const screenshot = 'public' + result.screenshot;
  for (const [path, file] of [
    [metadata, 'result.json'],
    [screenshot, 'screenshot.webp'],
  ]) {
    await mkdir(dirname(join(work, path)), { recursive: true });
    await copyFile(join(dir, file), join(work, path));
  }
  await git('add', '--', metadata, screenshot);
  await git('commit', '-m', 'Publish reviewed benchmark for ' + result.project);
  const sha = await git('rev-parse', 'HEAD');
  await reviewed(ticket, base);
  await git('push', 'origin', branch);
  const built = await until(
    async () => {
      const runs = JSON.parse(
        await gh('run', 'list', '--workflow', 'build.yml', '--branch', branch, '--json', 'headSha,status,conclusion'),
      );
      const job = runs.find((r) => r.headSha === sha);
      if (!job || job.status !== 'completed') return false;
      if (job.conclusion !== 'success') throw Error('Site builds did not pass on ' + branch + '. Nothing deployed.');
      return true;
    },
    100,
    10000,
    delay,
  );
  if (!built) throw Error('Timed out waiting for Site builds on ' + branch + '. Nothing deployed.');
  await git('fetch', 'origin', 'main');
  if ((await git('rev-parse', 'FETCH_HEAD')) !== parent)
    throw Error('Main moved. Prepare the benchmark again against the latest site.');
  await reviewed(ticket, base);
  const get = async (url) => {
    try {
      const response = await request(url + '?x=' + Date.now(), {
        signal: AbortSignal.timeout(10000),
        redirect: 'error',
      });
      return response.ok ? await response.text() : '';
    } catch {
      return '';
    }
  };
  if (result.playUrl) {
    await wrangler('deploy', '--config', 'wrangler.json');
    const expected = await readFile(join(dir, 'out', 'index.html'), 'utf8');
    if (!(await until(async () => (await get(result.playUrl)).trim() === expected.trim(), 15, 5000, delay)))
      return {
        message:
          'Worker deployed but verification failed at ' +
          result.playUrl +
          '. Site unchanged. Checked branch ' +
          branch +
          '.',
      };
  }
  try {
    await git('push', 'origin', branch + ':main');
  } catch {
    if (!result.playUrl)
      return { message: 'Main did not accept ' + branch + '. Check the latest site before retrying.' };
    return {
      message:
        'The game is live at ' +
        result.playUrl +
        ' but main did not accept ' +
        branch +
        '. Review the current site before retrying.',
    };
  }
  const page = 'https://r7orbit.io/benchmarks/' + result.modelKey + '/' + result.project + '/';
  const live = async () => {
    const html = await get(page);
    return (
      (!result.playUrl || html.includes(result.playUrl)) &&
      html.includes(result.screenshot) &&
      html.includes('data-release="' + ticket.id + '"')
    );
  };
  try {
    if (!(await until(live, 6, 5000, delay))) {
      const deployments = await wrangler('pages', 'deployment', 'list', '--project-name', 'r7-orbit-site', '--json');
      if (!deployments.includes(sha.slice(0, 7))) await gh('workflow', 'run', 'scheduled-deploy.yml', '--ref', 'main');
      if (!(await until(live, 52, 10000, delay))) throw Error();
    }
  } catch {
    return {
      message:
        (result.playUrl ? 'Build live at ' + result.playUrl + '. ' : '') +
        'Main updated at ' +
        sha +
        '. The site deployment is still unverified. Check ' +
        page,
    };
  }
  return { message: 'Published and verified ' + page + (result.playUrl ? '\nBuild: ' + result.playUrl : '') };
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    let raw = '';
    for await (const chunk of process.stdin) raw += chunk;
    const input = JSON.parse(raw);
    if (input.action !== process.argv[2] || !['prepare', 'publish'].includes(input.action))
      throw Error('Unknown operation.');
    const result = input.action === 'prepare' ? await prepare(input) : await publish(input.ticket);
    process.stdout.write(JSON.stringify(result));
  } catch (error) {
    console.error('Benchmark: ' + error.message.split('\n')[0]);
    process.exitCode = 1;
  }
}
