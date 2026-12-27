// Guards and shrinks the pictures. Two steps, both run by `npm run build` (so Cloudflare and CI run them too):
//
//   node scripts/media.mjs check   Before the build. Reads public/media/ and src/assets/ and stops on a file that cannot work: a HEIC
//                                  photo, an unsupported format, a name with spaces or capitals, a file over 10 MB. Each message names
//                                  the file and says what to do. Identical copies are only reported.
//   node scripts/media.mjs dist    After the build. Resizes and recompresses the pictures in dist/media/ (a copy of public/media/, so
//                                  the originals in git are never touched): anything wider than 2000px is scaled to 2000px, a big
//                                  photo is recompressed, the camera's GPS and other metadata is removed, a sideways phone photo is
//                                  turned upright. Then it stops if any picture the site would serve is still over 2 MB.
//                                  First it writes smaller WebP copies of every picture from public/ (x.png -> x.720w.webp) for
//                                  the srcset of covers, posters and portraits (src/lib/media-srcset.ts), and AVIF copies of the
//                                  few a page names (the first card of a list).
//
// `dist` works on several pictures at once, and keeps every picture it makes in node_modules/.cache/media, named by the content it was
// made from, so the next build copies it instead of making it again (GitHub's builds share that folder: .github/workflows/build.yml).
//
// The rules (formats, limits, messages) are in src/lib/media-rules.mjs, shared with the admin. docs/IMAGES.md explains it all.
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
  IMAGE_EXTENSIONS,
  MAX_SHIPPED_BYTES,
  MAX_WIDTH,
  RECOMPRESS_ABOVE_BYTES,
  REJECTED_EXTENSIONS,
  TEXT_EXTENSIONS,
  VARIANT_SOURCE_EXTENSIONS,
  avifVariantsIn,
  checkShippedFile,
  checkSourceFile,
  extensionOf,
  fitAttempts,
  formatBytes,
  isVariant,
  unreferencedPictures,
  variantPath,
  variantWidths,
} from '../src/lib/media-rules.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const posix = (p) => p.split('\\').join('/');

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

const isPicture = (file) => {
  const ext = extensionOf(file);
  return IMAGE_EXTENSIONS.includes(ext) || ext in REJECTED_EXTENSIONS;
};

function fail(title, problems) {
  console.error(`\n[media] ${title}\n`);
  for (const problem of problems) console.error(`  - ${problem}\n`);
  process.exit(1);
}

// ---- check: the files in the repository ------------------------------------------------------------------------------

async function check() {
  const problems = [];
  const seen = new Map();
  for (const folder of ['public/media', 'src/assets']) {
    for (const file of (await walk(join(root, folder))).filter(isPicture)) {
      const path = posix(relative(root, file));
      problems.push(...checkSourceFile({ path, size: (await stat(file)).size }));
      const hash = createHash('sha1').update(await readFile(file)).digest('hex');
      seen.set(hash, [...(seen.get(hash) ?? []), path]);
    }
  }
  for (const paths of seen.values()) {
    if (paths.length > 1) console.warn(`[media] identical pictures, you could keep one: ${paths.join(' and ')}`);
  }
  if (problems.length) fail('A picture cannot be used. Fix these, then build again:', problems);
  console.log('[media] pictures in public/media and src/assets: ok');
}

// ---- dist: shrink what the site serves, then check what is left -----------------------------------------------------

/** Where `dist` keeps the pictures it made. Only `dist` turns it on: a test that imports this file writes nothing there. */
let cacheDir;
/** The pictures being made right now, by cache file: an identical one asked for meanwhile waits for it. */
const underway = new Map();

/** Runs `work` on every item, `limit` at a time. The first failure stops it. */
export async function inParallel(items, work, limit = availableParallelism()) {
  const queue = items.values(); // shared: each worker takes the next item
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (const item of queue) await work(item);
    }),
  );
}

/**
 * One picture, upright and without its metadata, in `format` (sharp's name) with that format's `options`, resized first when `resize`
 * is given. With a cache folder, a picture made before from the same bytes with the same recipe and the same sharp is read back. The
 * recipe is both what is done and the cache's key, so changing a quality or a width here can never bring back an old picture.
 */
export async function encode(original, recipe, cache = cacheDir) {
  const make = () => {
    const { resize, format, options } = recipe;
    let pipeline = sharp(original, { failOn: 'none' }).rotate();
    if (resize) pipeline = pipeline.resize(resize);
    return pipeline.toFormat(format, options).toBuffer();
  };
  if (!cache) return make();
  const key = createHash('sha256').update(JSON.stringify([sharp.versions, recipe])).update(original).digest('hex');
  const file = join(cache, `${key}.${recipe.format}`);
  if (!underway.has(file)) underway.set(file, readOrMake(file, make).finally(() => underway.delete(file)));
  return underway.get(file);
}

async function readOrMake(file, make) {
  try {
    return await readFile(file);
  } catch {
    const data = await make();
    // Written under another name first, so a build stopped halfway never leaves half a picture to be read back.
    const partial = `${file}.${process.pid}.tmp`;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(partial, data);
    await rename(partial, file);
    return data;
  }
}

/** `1920x1080 320 KB -> 1920x1080 155 KB`, for the log. */
async function change(meta, original, data) {
  const { width, height } = await sharp(data).metadata();
  return { data, from: `${meta.width}x${meta.height} ${formatBytes(original.length)}`, to: `${width}x${height} ${formatBytes(data.length)}` };
}

/** Re-encodes one picture; returns the new bytes, or undefined to leave the file alone. */
async function shrink(file) {
  const ext = extensionOf(file);
  if (!['jpg', 'jpeg', 'png', 'webp', 'avif'].includes(ext)) return undefined; // svg stays as drawn
  const original = await readFile(file);
  const meta = await sharp(original, { failOn: 'none' }).metadata();
  if ((meta.pages ?? 1) > 1) return undefined; // animated
  const tooWide = (meta.width ?? 0) > MAX_WIDTH;
  const hasMetadata = Boolean(meta.exif);
  if (!tooWide && !hasMetadata && original.length <= RECOMPRESS_ABOVE_BYTES) return undefined;

  const recipe =
    ext === 'png' ? { format: 'png', options: { compressionLevel: 9, effort: 10 } }
    : ext === 'webp' ? { format: 'webp', options: { quality: 82 } }
    : ext === 'avif' ? { format: 'avif', options: { quality: 55 } }
    : { format: 'jpeg', options: { quality: 82, mozjpeg: true } };
  if (tooWide) recipe.resize = { width: MAX_WIDTH, withoutEnlargement: true };
  const data = await encode(original, recipe);

  // Keep the original when it was already smaller, unless it had to be resized or cleaned of metadata.
  if (data.length >= original.length && !tooWide && !hasMetadata) return undefined;
  return change(meta, original, data);
}

/**
 * A picture still over the size limit after `shrink` (a big PNG screenshot stays a PNG, and can stay over 2 MB) is re-encoded harder,
 * then made narrower, until it fits: the deploys of 2026-11-06 showed that a picture the author uploads must never stop the build.
 * The file keeps its name and format. Returns the new bytes, or undefined when it already fits or cannot be read.
 */
export async function fitUnderLimit(file) {
  if ((await stat(file)).size <= MAX_SHIPPED_BYTES) return undefined;
  const original = await readFile(file);
  const ext = extensionOf(file);
  const meta = await sharp(original, { failOn: 'none' }).metadata();
  if ((meta.pages ?? 1) > 1) return undefined; // animated: left for the check to name
  for (const { width, quality } of fitAttempts(meta.width ?? MAX_WIDTH)) {
    const recipe =
      ext === 'png' ? { format: 'png', options: { palette: true, quality, compressionLevel: 9, effort: 3 } }
      : ext === 'webp' ? { format: 'webp', options: { quality } }
      : ext === 'avif' ? { format: 'avif', options: { quality: Math.round(quality * 0.7) } }
      : ext === 'jpg' || ext === 'jpeg' ? { format: 'jpeg', options: { quality, mozjpeg: true } }
      : undefined;
    if (!recipe) return undefined;
    const data = await encode(original, { ...recipe, resize: { width, withoutEnlargement: true } });
    if (data.length <= MAX_SHIPPED_BYTES) return change(meta, original, data);
  }
  return undefined;
}

/**
 * Writes the smaller WebP copies of one picture from public/ next to it (the widths and names are in media-rules.mjs), and the AVIF copies
 * among `named`, the files the pages ask for. (`effort: 2` makes one in 0.1 s instead of 0.9, about 4% larger.)
 */
async function variants(file, named) {
  if (!VARIANT_SOURCE_EXTENSIONS.includes(extensionOf(file)) || isVariant(file)) return 0;
  const original = await readFile(file);
  // The width the pages read from public/ (src/lib/media-srcset.ts), before any resize, so both pick the same widths.
  const { width = 0 } = await sharp(original, { failOn: 'none' }).metadata();
  const widths = variantWidths(width);
  for (const w of widths) {
    const data = await encode(original, { resize: { width: w }, format: 'webp', options: { quality: 78 } });
    await writeFile(variantPath(file, w), data);
    const avif = variantPath(file, w, 'avif');
    if (named.has(avif)) await writeFile(avif, await encode(original, { resize: { width: w }, format: 'avif', options: { quality: 60, effort: 2 } }));
  }
  return widths.length;
}

async function dist() {
  const dir = join(root, 'dist');
  cacheDir = join(root, 'node_modules', '.cache', 'media');
  sharp.concurrency(1); // one thread a picture, since several are worked on at once
  // Everything outside _astro/ (Astro's own output) and pagefind/ came from public/.
  const fromPublic = (await walk(dir)).filter((f) => !/^(_astro|pagefind)[\\/]/.test(relative(dir, f)) && isPicture(f));
  const texts = await Promise.all((await walk(dir)).filter((f) => TEXT_EXTENSIONS.includes(extensionOf(f))).map((f) => readFile(f, 'utf8')));
  const named = new Set(texts.flatMap(avifVariantsIn).map((path) => join(dir, path)));
  let copies = 0;
  await inParallel(fromPublic, async (file) => {
    const made = await variants(file, named);
    copies += made;
  });
  console.log(`[media] ${copies} smaller WebP copies written for srcset, and ${named.size} AVIF copies the pages name`);
  const media = (await walk(join(dir, 'media'))).filter(isPicture);
  await inParallel(media.filter((file) => !isVariant(file)), async (file) => {
    const result = await shrink(file);
    if (!result) return;
    await writeFile(file, result.data);
    console.log(`[media] shrunk /${posix(relative(dir, file))}: ${result.from} -> ${result.to}`);
  });
  // Pictures Astro copied that no page names (a picture the editor replaced, still in src/assets/): removed, not size-checked.
  const built = (await walk(join(dir, '_astro'))).filter((f) => IMAGE_EXTENSIONS.includes(extensionOf(f)));
  for (const file of unreferencedPictures(built, texts)) {
    await unlink(file);
    console.log(`[media] removed /${posix(relative(dir, file))}: no page uses it`);
  }
  // Everything that will be served as a picture: public/media (just shrunk) and what Astro made from src/assets. One still over
  // the limit is brought under it rather than stopping the deploy.
  const problems = [];
  const served = [...media, ...(await walk(join(dir, '_astro'))).filter((f) => IMAGE_EXTENSIONS.includes(extensionOf(f)))];
  for (const file of served) {
    const fitted = await fitUnderLimit(file);
    if (fitted) {
      await writeFile(file, fitted.data);
      console.log(`[media] fitted /${posix(relative(dir, file))} under ${formatBytes(MAX_SHIPPED_BYTES)}: ${fitted.from} -> ${fitted.to}`);
    }
  }
  for (const file of served) {
    problems.push(...checkShippedFile({ path: `/${posix(relative(dir, file))}`, size: (await stat(file)).size }));
  }
  if (problems.length) fail('A picture is too heavy for the web. Fix these, then build again:', problems);
  console.log(`[media] ${served.length} pictures served, none over the size limit`);
}

const mode = process.argv[2];
// Run as a script (`node scripts/media.mjs check|dist`), not when a test imports fitUnderLimit.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (mode === 'check') await check();
  else if (mode === 'dist') await dist();
  else {
    console.error('usage: node scripts/media.mjs check | dist');
    process.exit(2);
  }
}
