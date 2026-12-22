import { createHash, randomUUID } from 'node:crypto';
import { lstat, mkdir, readdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { homedir } from 'node:os';
import { chromium } from 'playwright';
import sharp from 'sharp';
import projects from '../../overprint/benchmarks/projects.json' with { type: 'json' };
import { contactProblems } from '../../src/lib/no-contact.mjs';

const digest = (data) => createHash('sha256').update(data).digest('hex');
export const staging = join(homedir(), '.relay', 'benchmark-releases');
const skip =
  /^(?:\.|node_modules$|__pycache__$|(?:secret|credential|password|token|private|auth|settings\.json|config\.json|package|vite\.config|tsconfig|relay[- ](?:docs|attachments|images|chats)|README|test[.s-]|research|verification|coverage|screenshots|captures|docs|tools|scripts?\.test|manifest\.lock))/i;
const packs = { 'last-stand': 'LastStand-Sources', 'the-relay-ad': 'RelayAd-Sources' };
const asset =
  /\.(?:html?|js|mjs|css|json|webmanifest|png|jpe?g|webp|svg|avif|gif|ico|woff2?|ttf|otf|mp3|wav|ogg|m4a|mp4|webm|glb|gltf|bin|wasm|hdr|ktx2|obj|mtl|vtt)$/i;
async function ordinary(path) {
  const stat = await lstat(path);
  if (
    stat.isSymbolicLink() ||
    relative(resolve(path), await realpath(path)) ||
    (!stat.isDirectory() && (!stat.isFile() || stat.nlink !== 1))
  )
    throw Error('Linked or special files cannot be staged.');
  return stat;
}
async function collect(root, copyTo, pack) {
  const files = [];
  let size = 0;
  async function visit(dir) {
    for (const name of (await readdir(join(root, dir))).sort()) {
      const rel = dir ? dir + '/' + name : name;
      if (copyTo && (skip.test(name) || (/-sources$/i.test(name) && rel !== pack))) continue;
      const path = join(root, rel);
      const stat = await ordinary(path);
      if (stat.isDirectory()) {
        await visit(rel);
        continue;
      }
      if (copyTo && !asset.test(name) && !/^licen[cs]e\.txt$/i.test(name)) continue;
      if (stat.size > 25 * 1024 * 1024 || files.length >= 10000 || (size += stat.size) > 512 * 1024 * 1024)
        throw Error('Build exceeds the static upload budget. Check file sizes before publishing.');
      const bytes = await readFile(path);
      if (copyTo) {
        if (
          /\.(?:html?|js|mjs|css|json|svg)$/i.test(name) &&
          /(?:-----BEGIN [^\n]*PRIVATE KEY|\b(?:sk-[a-zA-Z0-9_-]{24,}|gh[pousr]_[a-zA-Z0-9]{20,})|(?:password|api[_-]?key|access[_-]?token)\s*["']?\s*[:=]\s*["'][^"']{8,})/i.test(
            bytes.toString(),
          )
        )
          throw Error('Possible credential in ' + rel + '. Remove it before publishing.');
        await mkdir(dirname(join(copyTo, rel)), { recursive: true });
        await writeFile(join(copyTo, rel), bytes, { flag: 'wx' });
      }
      files.push({ path: rel, size: bytes.length, hash: digest(bytes) });
    }
  }
  await ordinary(root);
  await visit('');
  return { size, files };
}

// Render an offline copy. No project scripts are run by Node, npm or a shell.
export async function capture(out, files) {
  const browser = await chromium.launch({ chromiumSandbox: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 810 },
      serviceWorkers: 'block',
      acceptDownloads: false,
    });
    const allowed = new Set(files.map((f) => f.path));
    const errors = [];
    await context.routeWebSocket('**/*', (ws) => ws.close());
    await context.route('**/*', (route) => {
      const url = new URL(route.request().url());
      const path = decodeURIComponent(url.pathname.slice(1)) || 'index.html';
      if (url.origin !== 'https://preview.invalid' || !allowed.has(path)) {
        errors.push('Unstaged or external resource');
        return route.abort();
      }
      return route.fulfill({
        path: join(out, path),
        headers: {
          'Content-Security-Policy':
            "default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'; form-action 'none'; frame-src 'none'; connect-src 'self'",
        },
      });
    });
    const page = await context.newPage();
    page.on('pageerror', () => errors.push('Runtime error'));
    await page.goto('https://preview.invalid/', { timeout: 20000, waitUntil: 'load' });
    await page.waitForTimeout(1300);
    const image = await page.screenshot({ timeout: 10000 });
    if (
      errors.length ||
      page.url() !== 'https://preview.invalid/' ||
      !(await page.evaluate(() => document.body.innerText.trim() || !!document.querySelector('canvas,svg,img,video')))
    )
      throw Error('Offline check failed. Check the build for missing assets, external requests or script errors.');
    return sharp(image).webp({ quality: 87 }).toBuffer();
  } finally {
    await browser.close();
  }
}

export function resultFor(entry, buildHash, catalog = projects) {
  const project = catalog[entry.number - 1];
  if (
    !project ||
    entry.title !== project.title ||
    entry.revision !== project.revision ||
    entry.promptHash !== project.promptHash
  )
    throw Error('Prompt mismatch. Check the suite revision before publishing.');
  const { label, model, provider, effort, score, note } = entry;
  if (
    ![label, model, provider, effort, note].every((v) => typeof v === 'string' && !/[\p{Cc}]/u.test(v)) ||
    !label ||
    !provider ||
    !model ||
    [label, model, provider, effort].some((s) => s.length > 100) ||
    note.length > 1000 ||
    typeof score !== 'number' ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 10 ||
    Number(score.toFixed(2)) !== score
  )
    throw Error('Invalid benchmark metadata or score.');
  if (contactProblems([note, model, provider, label, effort].join(' ')).length)
    throw Error('Keep contact details out of public results.');
  const slug = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32);
  const modelKey = [slug(model) || 'model', slug(effort), digest(JSON.stringify([provider, model, effort])).slice(0, 8)]
    .filter(Boolean)
    .join('-');
  const release = digest(JSON.stringify([entry.attempt, modelKey, project.promptHash, buildHash])).slice(0, 16);
  const worker = 'bench-' + project.id + '-' + release;
  return {
    project: project.id,
    revision: project.revision,
    promptHash: project.promptHash,
    provider,
    model,
    modelKey,
    label,
    effort,
    score,
    note,
    playUrl: project.privateAssets ? null : 'https://' + worker + '.r7orbit.io/',
    screenshot: '/benchmark-images/' + release + '.webp',
  };
}

export async function prepare({ folder, entry }, base = staging, catalog = projects) {
  if (basename(dirname(folder)) !== 'Agent Runs') throw Error('Choose a Relay attempt folder.');
  await ordinary(folder);
  const dist = join(folder, 'dist');
  const root = await lstat(dist).then(
    () => dist,
    (err) => {
      if (err.code === 'ENOENT') return folder;
      throw err;
    },
  );
  const id = randomUUID(),
    dir = join(base, id),
    out = join(dir, 'out');
  await mkdir(out, { recursive: true });
  const { files, size } = await collect(root, out, packs[catalog[entry.number - 1]?.id]);
  if (!files.some((f) => f.path === 'index.html'))
    throw Error('No static index.html at the build root. Export a static site to dist first.');
  const result = { ...resultFor(entry, digest(JSON.stringify(files)), catalog), release: id };
  const image = await capture(out, files);
  if (result.playUrl) {
    const worker = new URL(result.playUrl).hostname.split('.')[0];
    const config = {
      name: worker,
      compatibility_date: '2026-10-01',
      workers_dev: false,
      preview_urls: false,
      assets: { directory: 'out' },
      routes: [{ pattern: worker + '.r7orbit.io', custom_domain: true }],
    };
    await writeFile(join(dir, 'wrangler.json'), JSON.stringify(config, null, 2) + '\n');
  }
  const json = (value) => JSON.stringify(value, null, 2) + '\n';
  const uploads = result.playUrl ? files : [];
  await writeFile(join(dir, 'result.json'), json(result));
  await writeFile(join(dir, 'files.json'), json(uploads));
  await writeFile(join(dir, 'screenshot.webp'), image);
  if (result.playUrl)
    await writeFile(
      join(out, '_headers'),
      "/*\n  Content-Security-Policy: default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'; form-action 'none'; frame-src 'none'; frame-ancestors 'none'; connect-src 'self'\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n",
    );
  const ticket = { id, hash: digest(JSON.stringify(await collect(dir))) };
  const message = [
    entry.title +
      ' · ' +
      entry.revision +
      ' · ' +
      entry.label +
      ' · ' +
      (entry.effort || 'default') +
      ' · ' +
      entry.score +
      '/10',
    entry.note ? 'Public note — ' + entry.note : 'No public note.',
    result.playUrl
      ? 'Build → ' + result.playUrl
      : 'Private source pack. Only the score, note, model details and screenshot will be public. Check the screenshot for private material.',
    'Public result → https://r7orbit.io/benchmarks/' + result.modelKey + '/' + result.project + '/',
    'This replaces any published result for the same model, effort and project.',
    result.playUrl
      ? files.length + ' web files (' + size + ' bytes) from ' + out + ' plus the generated headers.'
      : 'No build files will be uploaded.',
    'Review ' + join(dir, 'screenshot.webp') + ' and ' + join(dir, 'files.json') + '. No uploads yet.',
  ].join('\n');
  return {
    ticket,
    message,
    files: [
      { name: 'benchmark.webp', data: image.toString('base64') },
      { name: 'upload-list.json', data: Buffer.from(json(uploads)).toString('base64') },
    ],
  };
}

// Relay sends only the reviewed public fields and a digest of each private brief.
export async function prepareCatalog(prompts, current, base = staging) {
  if (!Array.isArray(prompts) || !prompts.length || prompts.length > 999 || !Array.isArray(current))
    throw Error('Choose the numbered Relay benchmark prompts.');
  for (const [i, prior] of current.entries()) {
    const brief = prompts[i];
    if (
      !brief ||
      brief.title !== prior.title ||
      brief.promptHash !== prior.promptHash ||
      brief.revision !== prior.revision
    )
      throw Error(
        'Prompt ' +
          (i + 1) +
          ' changed or moved. Keep the published brief and add a new numbered version so existing scores keep their meaning.',
      );
  }
  const ids = new Set(current.map((p) => p.id));
  const additions = prompts.slice(current.length).map(({ title, kind, excerpt, promptHash, revision }) => {
    if (
      ![title, kind, excerpt, promptHash, revision].every(
        (value) => typeof value === 'string' && value.trim() && !/[\p{Cc}]/u.test(value),
      ) ||
      title.length > 80 ||
      excerpt.length > 600 ||
      !['game', 'video', 'app'].includes(kind) ||
      !/^Revision [A-Z]$/.test(revision) ||
      !/^[a-f0-9]{64}$/.test(promptHash) ||
      contactProblems([title, excerpt].join(' ')).length
    )
      throw Error('Check the new title, public excerpt, type and revision before publishing.');
    const id = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 32)
      .replace(/^-|-$/g, '');
    if (!id || ids.has(id)) throw Error('Choose a distinct benchmark title for ' + title + '.');
    ids.add(id);
    return { title, id, revision, excerpt, promptHash, kind };
  });
  if (!additions.length) return { message: 'All saved benchmark prompts are already on the site.' };
  const id = randomUUID(),
    dir = join(base, id);
  await mkdir(dir, { recursive: true });
  const result = { catalog: [...current, ...additions], previous: current.length };
  await writeFile(join(dir, 'result.json'), JSON.stringify(result));
  const ticket = { id, hash: digest(JSON.stringify(await collect(dir))) };
  return {
    ticket,
    message: [
      'Add ' +
        additions.length +
        ' benchmark project(s) to https://r7orbit.io/benchmarks/. No scores or build files will be uploaded.',
      ...additions.map((p) =>
        [
          p.title + ' · ' + p.revision + ' · ' + p.kind,
          p.excerpt,
          'https://r7orbit.io/benchmarks/projects/' + p.id + '/',
        ].join('\n'),
      ),
      'Only these public fields and the prompt fingerprint go to the site. The full brief stays local.',
    ].join('\n\n'),
  };
}

export async function reviewed(ticket, base = staging) {
  if (!/^[a-f0-9-]{36}$/.test(ticket?.id)) throw Error('Invalid review.');
  const dir = join(base, ticket.id);
  if (digest(JSON.stringify(await collect(dir))) !== ticket.hash)
    throw Error('The staged release changed. Prepare it again.');
  return { dir, result: JSON.parse(await readFile(join(dir, 'result.json'), 'utf8')) };
}
