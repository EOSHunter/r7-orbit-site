// Copy only verified art-only proofs into the ignored local edition. Production never imports these.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const studio = resolve(process.argv[2] || '../R7 Orbit Projects/amberline-studio');
const out = join(root, '.cache/prints');
const assets = join(root, 'prints');
const json = (p) => JSON.parse(readFileSync(p, 'utf8'));
const digest = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const records = [];
const missing = [];
const pending = [];
const used = new Set();
// Pin revisions by story URL so a new proof can coexist with the old Studio draft.
const selectedScenes = new Map([
  ['/blog/how-duck-hunter-was-built/', 'print-how-duck-hunter-was-built-frostfall'],
  ['/projects/715-am/', 'print-project-715-am-poolrooms'],
  ['/projects/stillwater/', 'print-project-stillwater-baths'],
  ['/vlogs/so-youve-got-an-ai-that-writes-code-cool-what-if-you-had-ten/', 'print-orbit-showcase'],
]);

function copy(dir, record, dest) {
  const src = join(dir, record.path);
  if (digest(src) !== record.sha256) throw Error('Changed export ' + src);
  if (!existsSync(dest) || digest(dest) !== record.sha256) copyFileSync(src, dest);
}

const prefixes = { blog: 'print-', vlogs: 'print-', projects: 'print-project-', learn: 'print-learn-' };
for (const [kind, prefix] of Object.entries(prefixes)) {
  for (const filename of readdirSync(join(root, '../src/content', kind)).sort()) {
    if (!/\.mdx?$/.test(filename)) continue;
    const meta = readFileSync(join(root, '../src/content', kind, filename), 'utf8').split(/^---\s*$/m)[1];
    if (/^draft:\s*true\s*$/m.test(meta)) continue;
    const slug = filename.split('.')[0];
    const route = '/' + kind + '/' + slug + '/';
    const id = selectedScenes.get(route) ?? prefix + slug;
    if (!/^print-[a-z0-9-]+$/.test(id)) throw Error('Invalid id');
    const dir = join(studio, 'exports', id);
    const manifest = join(dir, 'manifest.json');
    if (!existsSync(manifest)) { missing.push(route); continue; }
    const m = json(manifest);
    const hoverId = id + (m.textInImage ? '-art-hover' : '-hover');
    const motion = join(studio, 'exports', hoverId, 'motion');
    const clip = join(motion, 'manifest.json');
    const h = existsSync(clip) ? json(clip) : undefined;
    const info = m.overprint;
    const project = (scene) => join(studio, 'projects', scene + '.scene.json');
    const master = m.outputs.find(f => f.path === (m.textInImage ? 'alternate.png' : 'hero.png'));
    const photo = m.inputs.find(f => f.pass === 'image');
    if (!photo || !info?.alt?.trim() || !info?.credit?.trim() || !info.source?.includes(slug) ||
        id !== m.sceneId ||
        master?.textInImage !== false || used.has(photo.sha256)) throw Error('Check source, metadata or motion on ' + route);
    if (digest(project(id)) !== m.sceneSha256) {
      missing.push(route + ' (render in progress)');
      continue;
    }
    const motionReady = Boolean(h && h.sceneId === hoverId && h.checks.flashSafe && !h.loop &&
      digest(project(hoverId)) === h.sceneSha256 && master.sha256 === h.files.find(f => f.path === 'poster.png')?.sha256);
    if (!motionReady) pending.push(route);
    used.add(photo.sha256);
    const dest = join(out, id);
    mkdirSync(dest, { recursive: true });
    for (const path of ['art.webp', 'art-card.webp', 'square-art.webp']) {
      const still = m.outputs.find(f => f.path === path && f.textInImage === false);
      if (!still) throw Error('Missing ' + path + ' for ' + id);
      copy(dir, still, join(dest, path));
    }
    if (motionReady) for (const path of ['hover.mp4', 'hover.webm', 'still.webp']) {
      copy(motion, h.files.find(f => f.path === path), join(dest, path));
    }
    records.push({ path: route, id, motionReady, alt: info.alt, credit: info.credit, source: info.source });
  }
}
if ((missing.length || pending.length) && !process.argv.includes('--partial')) throw Error('Awaiting ' + [...missing, ...pending].join(', '));
if (!records.length) throw Error('No completed proofs');
const index = join(out, 'index.json');
const next = JSON.stringify(records, null, 2) + '\n';
if (!existsSync(index) || readFileSync(index, 'utf8') !== next) writeFileSync(index, next);
// The site consumes a portable index. Studio provenance and draft review notes stay local.
for (const entry of records) {
  const destination = join(assets, entry.id);
  mkdirSync(destination, { recursive: true });
  const names = ['art.webp', 'art-card.webp', 'square-art.webp'];
  if (entry.motionReady) names.push('hover.mp4', 'hover.webm', 'still.webp');
  for (const name of names) {
    const source = join(out, entry.id, name);
    const target = join(destination, name);
    if (!existsSync(target) || digest(target) !== digest(source)) copyFileSync(source, target);
  }
}
const portable = JSON.stringify(records.map(({ path, id, motionReady, alt, credit }) =>
  ({ path, id, motionReady, alt, credit })), null, 2) + '\n';
const manifest = join(assets, 'index.json');
if (!existsSync(manifest) || readFileSync(manifest, 'utf8') !== portable) writeFileSync(manifest, portable);
console.log(records.length + ' verified art-only proofs, ' + missing.length + ' remaining, ' + pending.length + ' clips pending.');
