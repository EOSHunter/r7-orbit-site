import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import routes from './routes.js';

// docs/PROJECT_BRIEF.md §9: < 50 kB gzipped JavaScript, < 40 kB gzipped CSS per page.
// Measured here (not by Lighthouse) because `astro preview` does not compress, so transfer sizes would be raw.
const JS_BUDGET = 50 * 1000;
const CSS_BUDGET = 40 * 1000;

const gz = (text) => gzipSync(text, { level: 9 }).length;

// The shared frame's styles (overprint/navigation.css, brand/system.css, paper.css) are one file, downloaded once. When another page
// imports one of them by itself, the build splits them into parts under its inlining limit and prints 24 kB in every page: /latest/ grew from 12 to
// 18 kB compressed on 2026-12-27, and its picture came later than the 2 s Lighthouse allows.
test('the styles every page shares are a file the pages link, not printed in each page', () => {
  const dist = fileURLToPath(new URL('../dist/', import.meta.url));
  const files = routes.map((route) => join(dist, route.path, 'index.html')).filter(existsSync);
  // A project with a Studio cover alone prints its styles on purpose (astro.config.mjs, studioProjectStyles).
  const framed = files.map((file) => [file, readFileSync(file, 'utf8')])
    .filter(([, html]) => html.includes('<header class="mast">') && !html.includes('data-studio-cover'));
  expect(framed.length).toBeGreaterThan(10);
  const shared = new Set();
  for (const [file, html] of framed) {
    for (const [, css] of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) expect(/\.mast\b|--op-paper:/.test(css), `${file} prints the shared styles`).toBe(false);
    for (const [, href] of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g))
      if (readFileSync(join(dist, href), 'utf8').includes('--op-paper:')) shared.add(href);
  }
  expect([...shared], 'one file').toHaveLength(1);
  expect(readFileSync(join(dist, [...shared][0]), 'utf8'), 'the header is in it too').toMatch(/\.mast\b/);
});

for (const route of routes) {
  test(`budgets ${route.path}`, async ({ page }) => {
    const sizes = { script: 0, stylesheet: 0 };
    const pending = [];
    page.on('response', (res) => {
      const type = res.request().resourceType();
      if ((type === 'script' || type === 'stylesheet') && res.status() < 300) {
        pending.push(res.body().then((b) => (sizes[type] += gzipSync(b, { level: 9 }).length)));
      }
    });
    await page.goto(route.path, { waitUntil: 'networkidle' });
    await Promise.all(pending);

    // Inline <style> and <script> count too.
    const inline = await page.evaluate(() => ({
      css: [...document.querySelectorAll('style')].map((s) => s.textContent ?? '').join(''),
      js: [...document.querySelectorAll('script:not([src])')].map((s) => s.textContent ?? '').join(''),
    }));
    const js = sizes.script + gz(inline.js);
    const css = sizes.stylesheet + gz(inline.css);
    test.info().annotations.push({ type: 'size', description: `js ${js} B, css ${css} B (gzipped)` });
    expect(js, 'gzipped JS bytes').toBeLessThan(JS_BUDGET);
    expect(css, 'gzipped CSS bytes').toBeLessThan(CSS_BUDGET);
  });
}
