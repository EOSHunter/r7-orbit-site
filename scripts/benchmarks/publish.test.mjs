import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtemp, mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import projects from '../../overprint/benchmarks/projects.json' with { type: 'json' };
import { prepare, prepareCatalog, reviewed, resultFor } from './stage.mjs';
import { publish } from './publish.mjs';

const entry = {
  number: 2,
  title: projects[1].title,
  revision: projects[1].revision,
  promptHash: projects[1].promptHash,
  provider: 'test',
  label: 'Test model',
  model: 'test-1',
  effort: 'high',
  attempt: 'fixture',
  score: 8.75,
  note: 'Test note',
};

test('model and effort keys distinguish providers and reject stale prompts', () => {
  const key = resultFor(entry, 'abc').modelKey;
  assert.equal(resultFor({ ...entry, label: 'Renamed model' }, 'xyz').modelKey, key);
  assert.notEqual(resultFor({ ...entry, model: 'new-model' }, 'abc').modelKey, key);
  assert.notEqual(resultFor({ ...entry, provider: 'second' }, 'abc').modelKey, key);
  assert.notEqual(resultFor({ ...entry, effort: 'low' }, 'abc').modelKey, key);
  assert.throws(() => resultFor({ ...entry, promptHash: 'old' }, 'abc'), /Prompt mismatch/);
  assert.throws(() => resultFor({ ...entry, score: 11 }, 'abc'), /Invalid/);
});

test('stage a static build and exercise the Git release against a local bare remote only', async () => {
  const base = await mkdtemp(join(tmpdir(), 'bench-test-'));
  const folder = join(base, 'Agent Runs', 'test');
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), '<!doctype html><title>Fixture</title><canvas></canvas>');
  await writeFile(join(folder, '.env'), 'private');
  await writeFile(join(folder, 'secret.json'), '{}');
  await writeFile(join(folder, 'README.md'), 'private');
  const prepared = await prepare({ folder, entry }, base);
  assert.deepEqual(
    prepared.files.map((f) => f.name),
    ['benchmark.webp', 'upload-list.json'],
  );
  const { ticket } = prepared;
  const { dir, result } = await reviewed(ticket, base);
  assert.deepEqual(
    JSON.parse(await readFile(join(dir, 'files.json'))).map((f) => f.path),
    ['index.html'],
  );
  const git = async (cwd, ...args) =>
    (
      await promisify(execFile)(
        'git',
        ['-c', 'user.name=Fixture', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false', ...args],
        { cwd, windowsHide: true },
      )
    ).stdout.trim();
  const remote = join(base, 'origin.git');
  await git(base, 'init', '--bare', '-b', 'main', remote);
  const seed = join(base, 'seed');
  await git(base, 'init', '-b', 'main', seed);
  await mkdir(join(seed, 'overprint/benchmarks'), { recursive: true });
  await writeFile(join(seed, 'overprint/benchmarks/projects.json'), JSON.stringify(projects));
  await git(seed, 'add', '.');
  await git(seed, 'commit', '-m', 'Seed');
  await git(seed, 'push', remote, 'main');
  const before = await git(remote, 'rev-parse', 'main');
  const events = [];
  let status = 'failure',
    head;
  const run = async (cwd, tool, ...args) => {
    if (tool === 'git') {
      if (args[0] === 'clone') args[args.length - 2] = remote;
      if (args[0] === 'push') events.push(args.at(-1).endsWith(':main') ? 'main' : 'branch');
      const output = await git(cwd, ...args);
      if (args.join(' ') === 'rev-parse HEAD') head = output;
      return output;
    }
    if (tool === 'gh') {
      events.push('check');
      return JSON.stringify([{ headSha: head, status: 'completed', conclusion: status }]);
    }
    assert.equal(args[1], 'deploy');
    events.push('deploy');
  };
  const request = async (url) =>
    new Response(
      url.startsWith(result.playUrl)
        ? await readFile(join(folder, 'index.html'))
        : result.playUrl + result.screenshot + 'data-release="' + ticket.id + '"',
    );
  const options = { base, run, request, delay: async () => {} };
  await assert.rejects(publish(ticket, options), /did not pass/);
  assert.deepEqual(events, ['branch', 'check']);
  assert.equal(await git(remote, 'rev-parse', 'main'), before);
  await git(remote, 'branch', '-D', 'content/benchmark-' + ticket.id);
  status = 'success';
  assert.match((await publish(ticket, options)).message, /Published and verified/);
  assert.deepEqual(events.slice(2), ['branch', 'check', 'deploy', 'main']);
  assert.equal(await git(remote, 'rev-parse', 'main'), head);
  assert.equal(
    JSON.parse(await git(remote, 'show', 'main:src/data/benchmarks/' + result.modelKey + '--duck-season.json')).score,
    8.75,
  );
  for (const [index, project] of projects.entries()) {
    if (!project.privateAssets) continue;
    const number = index + 1;
    const { title, revision, promptHash } = projects[number - 1];
    const draft = await prepare({ folder, entry: { ...entry, number, title, revision, promptHash } }, base);
    const review = await reviewed(draft.ticket, base);
    assert.equal(review.result.playUrl, null);
    assert.deepEqual(JSON.parse(await readFile(join(review.dir, 'files.json'))), []);
    await assert.rejects(readFile(join(review.dir, 'wrangler.json')), { code: 'ENOENT' });
    events.length = 0;
    const response = await publish(draft.ticket, {
      ...options,
      request: async (url) => {
        assert.ok(url.startsWith('https://r7orbit.io/benchmarks/'));
        return new Response(review.result.screenshot + ' data-release="' + draft.ticket.id + '"');
      },
    });
    assert.match(response.message, /Published and verified/);
    assert.deepEqual(events, ['branch', 'check', 'main']);
  }
  const next = {
    title: 'Test project',
    kind: 'game',
    revision: 'Revision A',
    excerpt: 'A new test project.',
    promptHash: 'b'.repeat(64),
  };
  const prompts = [...projects, next];
  await assert.rejects(prepareCatalog([next], projects, base), /changed or moved/);
  await assert.rejects(prepareCatalog([...prompts, next], projects, base), /distinct/);
  const addition = await prepareCatalog(prompts, projects, base);
  events.length = 0;
  const release = await publish(addition.ticket, {
    ...options,
    request: async (url) => {
      assert.ok(url.startsWith('https://r7orbit.io/benchmarks/?'));
      return new Response('data-prompt="' + next.promptHash + '" /benchmarks/projects/test-project/');
    },
  });
  assert.match(release.message, /Published and verified/);
  assert.deepEqual(events, ['branch', 'check', 'main']);
  const live = JSON.parse(await git(remote, 'show', 'main:overprint/benchmarks/projects.json'));
  assert.deepEqual(live.slice(0, -1), projects);
  assert.equal(live.at(-1).id, 'test-project');
  assert.equal((await prepareCatalog(prompts, live, base)).ticket, undefined);
  await assert.rejects(publish(addition.ticket, options), /catalog changed/);
  const added = await prepare({ folder, entry: { ...entry, ...next, number: prompts.length } }, base, live);
  assert.equal((await reviewed(added.ticket, base)).result.project, 'test-project');
  await writeFile(join(dir, 'out', 'index.html'), 'changed');
  await assert.rejects(reviewed(ticket, base), /changed/);
});
