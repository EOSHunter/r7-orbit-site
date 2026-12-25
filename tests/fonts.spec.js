import { existsSync, readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

// The self-hosted fonts (src/styles/design-system/tokens.css, docs/DECISIONS.md "Fonts"): each face is split in a "core" file
// (ASCII and the punctuation the site prints) and a "rest" file (the other Latin letters and symbols) by unicode-range, so a page
// downloads the rest only when its text needs it. That split is worth about a third of the font bytes on every page (LCP).

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const facesIn = (css) => [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
const faces = facesIn(read('../src/styles/design-system/tokens.css'))
  .filter((body) => /url\('\/fonts\//.test(body))
  .map((body) => ({
    key: ['font-family', 'font-style', 'font-weight']
      .map((p) => new RegExp(`${p}:\\s*([^;]+);`).exec(body)?.[1].trim())
      .join(' | '),
    url: /url\('([^']+)'\)/.exec(body)[1],
    range: /unicode-range:\s*([^;]+);/.exec(body)?.[1],
  }));

/** 'U+0020-007E, U+00A0' -> the code points. */
const codePoints = (range) =>
  range.split(',').flatMap((part) => {
    const [a, b = a] = part.trim().replace(/^U\+/i, '').split('-');
    const from = parseInt(a, 16);
    return Array.from({ length: parseInt(b, 16) - from + 1 }, (_, i) => from + i);
  });

test('every face is a core file and a rest file whose unicode-ranges do not overlap, and the files exist', () => {
  const byFace = Map.groupBy(faces, (f) => f.key);
  expect(byFace.size, 'faces').toBeGreaterThan(0);
  for (const [key, files] of byFace) {
    expect(files.map((f) => f.url.match(/-(core|rest)-/)?.[1]).sort(), key).toEqual(['core', 'rest']);
    for (const f of files) {
      expect(f.range, `${f.url} has a unicode-range`).toBeTruthy();
      expect(existsSync(new URL(`../public${f.url}`, import.meta.url)), f.url).toBe(true);
    }
    const [a, b] = files.map((f) => new Set(codePoints(f.range)));
    expect(
      [...a].filter((c) => b.has(c)),
      `${key}: shared code points`,
    ).toEqual([]);
  }
});

// The public pages are set in Overprint's three faces (overprint/brand/system.css), the two text faces split the same way; the files
// above serve what still uses the kit's own faces.
const BRAND_FACES = facesIn(read('../overprint/brand/system.css'));
const BRAND = BRAND_FACES.filter((body) => body.includes('url(')).map((body) => ({
  family: /font-family:"([^"]+)"/.exec(body)[1],
  file: /url\(\.\/([\w-]+)\.\w+\)/.exec(body)[1],
  range: /unicode-range:([^;}]+)/.exec(body)?.[1],
}));

test('the brand text faces are split without a shared character', () => {
  const split = Map.groupBy(BRAND.filter((f) => f.range), (f) => f.family);
  expect([...split.keys()].sort()).toEqual(['OP Mono', 'OP Sans']);
  for (const [family, files] of split) {
    expect(files.map((f) => f.file.match(/-(core|rest)$/)?.[1]).sort(), family).toEqual(['core', 'rest']);
    const [a, b] = files.map((f) => new Set(codePoints(f.range)));
    expect([...a].filter((c) => b.has(c)), family).toEqual([]);
  }
});

// The stand-ins below must not draw a character that the face itself lacks, or the finished page changes: Plate has no comma, and the
// one in "AI news, written by an agent" comes from Impact where the device has it.
test('a stand-in for a brand face has a range of its own', () => {
  const standIns = BRAND_FACES.filter((body) => body.includes('size-adjust'));
  expect(standIns).toHaveLength(4);
  for (const body of standIns) {
    const range = codePoints(/unicode-range:([^;}]+)/.exec(body)?.[1] ?? '');
    expect(range.length, body).toBeGreaterThan(0);
    if (body.includes('Plate')) expect(range).not.toContain(','.codePointAt(0));
  }
});

// Each face has a stand-in from the device, sized to take the same room (system.css). Without it Home's title took a third line on a phone
// until its face arrived, and pushed the page up when it did (a layout shift of 0.04).
// The scripts are late as well: an agent's filter bar once appeared with its script and pushed the list down.
for (const path of ['/', '/latest/', '/news/', '/blog/', '/projects/', '/authors/orion/', '/authors/kepler/']) {
  test(`${path}: nothing moves on a phone when the fonts and scripts arrive late`, async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 823 });
    await page.route(/\.(woff2|ttf|js)$/, async (route) => {
      await new Promise((done) => setTimeout(done, 600));
      await route.continue();
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const shift = await page.evaluate(
      () =>
        new Promise((done) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) total += entry.value;
          }).observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => done(total), 300);
        }),
    );
    expect(shift).toBeLessThan(0.005);
  });
}

for (const path of ['/', '/blog/', '/about/', '/styleguide/sections/']) {
  test(`${path} downloads each brand font once, a "rest" file only for a letter it prints, and no other font`, async ({ page }) => {
    const fonts = [];
    page.on('request', (req) => {
      if (req.resourceType() === 'font') fonts.push(new URL(req.url()).pathname);
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const names = fonts.map((f) => f.replace(/^\/_astro\/([\w-]+)\.[\w-]+\.\w+$/, '$1')).sort();
    expect(names.filter((name) => !name.endsWith('-rest'))).toEqual(['plate', 'plex-mono-core', 'plex-sans-core']);
    // Generated content (an arrow, a quote mark) counts as printed too.
    const printed = await page.evaluate(() =>
      [document.body.innerText, ...[...document.querySelectorAll('*')].flatMap((el) => ['::before', '::after'].map((p) => getComputedStyle(el, p).content))].join(''),
    );
    const points = new Set([...printed].map((c) => c.codePointAt(0)));
    const rest = names.filter((name) => name.endsWith('-rest'));
    expect(new Set(rest).size).toBe(rest.length);
    for (const name of rest) {
      const { range } = BRAND.find((f) => f.file === name);
      expect(codePoints(range).some((c) => points.has(c)), `${name} is needed`).toBe(true);
    }
  });
}
