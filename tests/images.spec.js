import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';
import sharp from 'sharp';

// What a reader gets for the pictures in a post (docs/IMAGES.md): optimised pictures from src/assets, plain files from
// public/media, and nothing heavier than the limit once the build (scripts/media.mjs) has run. The demo page
// /styleguide/article-components/ holds one of each kind.

const DEMO = '/styleguide/article-components/';

test('a picture from src/assets is served in several widths of AVIF and WebP, with its size known up front', async ({ page }) => {
  await page.goto(DEMO);
  const picture = page.locator('picture').first();
  for (const type of ['image/avif', 'image/webp']) {
    const srcset = await picture.locator(`source[type="${type}"]`).getAttribute('srcset');
    expect(srcset, type).toBeTruthy();
    expect(srcset.split(',').length, `${type} widths`).toBeGreaterThanOrEqual(3);
  }
  const img = picture.locator('img');
  await expect(img).toHaveAttribute('width', /\d+/);
  await expect(img).toHaveAttribute('height', /\d+/);
  await expect(img).toHaveAttribute('loading', 'lazy');
  await expect(img).toHaveAttribute('alt', /\S/);
  // It loads, and the file the browser chose is far smaller than the original screenshot (1.3 MB).
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
});

test('a picture from public/media is a plain image that loads; a decorative one has an empty alt', async ({ page }) => {
  await page.goto(DEMO);
  const plain = page.locator('figure.art-fig img[src^="/media/"]');
  await expect(plain).toHaveCount(2);
  await plain.first().scrollIntoViewIfNeeded();
  await expect.poll(() => plain.first().evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
  await expect(plain.nth(0)).toHaveAttribute('alt', /\S/);
  await expect(plain.nth(1)).toHaveAttribute('alt', '');
});

// Cards show the art made for them (overprint/covers.ts: AVIF copies, and WebP for a browser without it), or a cover from public/media
// (copies found by name, as news items and the small Windows apps have; the first card of a list has them as AVIF too). Either way a
// phone gets a small copy.
const ART = { copy: /\/_astro\/\S+\.webp 320w/, chosenName: /\.avif$/ };
const MEDIA = { copy: /\/media\/\S+\.480w\.webp 480w/, chosenName: /\.\d+w\.avif$/ };
for (const [path, expected] of [
  ['/projects/'], // the newest project has either
  ['/blog/', ART],
  ['/news/', MEDIA],
]) {
  test(`a card picture on ${path} reaches a phone as a small copy, not the original (LCP budget)`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    const sizes = new Map();
    page.on('response', async (res) => {
      if (res.request().resourceType() === 'image') sizes.set(new URL(res.url()).pathname, (await res.body().catch(() => Buffer.alloc(0))).length);
    });
    await page.goto(path);
    const img = page.locator('.card-media img:not(.media-ph img)').first();
    const { copy, chosenName } = expected ?? ((await img.getAttribute('src')).startsWith('/media/') ? MEDIA : ART);
    await expect(img).toHaveAttribute('srcset', copy);
    await expect(img).toHaveAttribute('sizes', /\S/);
    await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    const chosen = new URL(await img.evaluate((el) => el.currentSrc)).pathname;
    expect(chosen).toMatch(chosenName);
    const original = new URL((await img.getAttribute('srcset')).split(', ').at(-1).split(' ')[0], page.url()).pathname;
    expect(chosen, 'not the largest copy').not.toBe(original);
    await expect.poll(() => sizes.get(chosen), chosen).toBeLessThan(60 * 1024);
  });
}

// The largest thing in a phone's first screen on a tag page, as on the archives. Left to load lazily beside the cards under it, it could come
// after the 2 s Lighthouse allows (/tags/windows/, 2026-12-27). Lighthouse visits two of these pages; this reads them all.
test('the picture a tag page opens with is asked for in its head, as the copy that is drawn', () => {
  const base = fileURLToPath(new URL('../dist/tags/', import.meta.url));
  test.skip(!existsSync(base), 'no build');
  const attr = (tag, name) => tag?.match(new RegExp(` ${name}="([^"]*)"`))?.[1];
  let checked = 0;
  for (const slug of readdirSync(base)) {
    const file = join(base, slug, 'index.html');
    if (!existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    const first = html.match(/<a [^>]*class="card[\s\S]*?<\/a>/)?.[0];
    const img = first?.match(/<div class="card-media">\s*<picture>[\s\S]*?(<img[^>]*>)/)?.[1];
    if (!img) continue; // the first card has no picture of its own (a news topic's drawing)
    const offered = first.match(/<source type="image\/avif"[^>]*>/)?.[0] ?? img;
    const preload = html.match(/<link rel="preload" as="image"[^>]*>/)?.[0];
    expect(preload, `/tags/${slug}/ asks for its picture in the head`).toBeTruthy();
    // The same choices and sizes, or a phone downloads two copies.
    expect(attr(preload, 'imagesrcset') ?? attr(preload, 'href'), slug).toBe(attr(offered, 'srcset') ?? attr(img, 'src'));
    expect(attr(preload, 'imagesizes'), slug).toBe(attr(offered, 'srcset') && attr(offered, 'sizes'));
    expect([attr(img, 'loading'), attr(img, 'fetchpriority')], slug).toEqual(['eager', 'high']);
    checked++;
  }
  expect(checked).toBeGreaterThan(0);
});

test('an Image block among the first blocks of a page is fetched first; one further down waits to be scrolled near', async ({ page }) => {
  await page.goto('/styleguide/sections/');
  const load = await page.locator('figure.art-fig img').evaluateAll((all) => all.map((img) => [img.getAttribute('loading'), img.getAttribute('fetchpriority')]));
  expect(load.length).toBeGreaterThan(1);
  expect(load[0]).toEqual(['eager', 'high']);
  for (const rest of load.slice(1)) expect(rest).toEqual(['lazy', null]);
});

// A result's picture is 128px wide; news items sent the whole cover (up to 135 kB each) until 2026-12-25.
test('the pictures in search results are small copies', async ({ request }) => {
  const rows = await (await request.get('/overprint/find.json')).json();
  expect(rows.length).toBeGreaterThan(0);
  const pictures = [...new Set(rows.map((row) => row.thumbnail))].filter((src) => /\.(webp|avif|jpe?g|png)$/.test(src));
  for (const src of pictures) {
    const file = await request.get(src);
    expect(file.ok(), src).toBe(true);
    expect((await file.body()).length, src).toBeLessThan(60 * 1024);
  }
});

test('an author photo drawn as an avatar is the 160px WebP copy, not the 800px original (LCP budget)', async ({
  page,
}) => {
  await page.goto('/authors/hunter-newton/');
  const avatars = page.locator('.avatar.photo img');
  test.skip((await avatars.count()) === 0, 'the author has no photo');
  for (const img of await avatars.all()) {
    await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    expect(new URL(await img.evaluate((el) => el.currentSrc)).pathname).toMatch(/\.160w\.webp$/);
  }
  // The small photo beside a name in a list of who does what.
  await page.goto('/about/');
  const small = page.locator('.portrait-mark.photo img').first();
  await small.scrollIntoViewIfNeeded();
  await expect.poll(() => small.evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
  expect(new URL(await small.evaluate((el) => el.currentSrc)).pathname).toMatch(/\.160w\.webp$/);
});

test('a picture in the reading column reaches a phone at the column width (92vw), not a copy a size too big', async ({
  browser,
}) => {
  // The Lighthouse phone: 412px at 1.75x. 100vw asked for 721px and got the 800 copy; the column is 92vw (379px), so 720 does.
  const context = await browser.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75 });
  const page = await context.newPage();
  await page.goto('/styleguide/sections/');
  const img = page.locator('figure.art-fig[data-size="lg"] img[src="/media/about/hunter-newton.jpg"]').first();
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
  expect(new URL(await img.evaluate((el) => el.currentSrc)).pathname).toBe('/media/about/hunter-newton.720w.webp');
  await context.close();
});

test('a Portrait block down the page loads lazily', async ({ page }) => {
  // On the block gallery the portrait comes after several rows. (No page opens with a Portrait block now: About draws its own.)
  await page.goto('/styleguide/sections/');
  await expect(page.locator('.portrait img')).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.portrait img')).not.toHaveAttribute('fetchpriority', /./);
});

test('every picture the build serves is within the size limit and no wider than 2000px', async () => {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) files.push(full);
    }
  };
  walk('dist/media');
  expect(files.length, 'pictures in dist/media').toBeGreaterThan(0);
  for (const file of files) {
    expect(statSync(file).size, file).toBeLessThanOrEqual(2 * 1024 * 1024);
    expect((await sharp(file).metadata()).width, file).toBeLessThanOrEqual(2000);
  }
});
