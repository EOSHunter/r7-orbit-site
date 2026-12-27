import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { isTool } from '../src/lib/tools.ts';
import { watchPage } from './helpers.js';

test.use({ reducedMotion: 'reduce' });

test('every linked article tag has a generated topic page', () => {
  for (const kind of ['news', 'blog', 'learn']) {
    for (const entry of readdirSync(`dist/${kind}`)) {
      const file = `dist/${kind}/${entry}/index.html`;
      if (!existsSync(file)) continue;
      const body = readFileSync(file, 'utf8');
      for (const [, path] of body.matchAll(/href="(\/tags\/[^/"]+\/)"/g)) {
        expect(existsSync(`dist${path}index.html`), `${file} links to ${path}`).toBe(true);
      }
    }
  }
});

// About and the small Windows apps' pages (overprint/tools/, overprint/trash/) have a layout of their own.
const ownLayout = (url) => url === '/about/' || (url.startsWith('/projects/') && isTool(url.split('/')[2]));

// Pick detail pages from the rendered collection, so the check follows the editor's published work: the first card's page, and the
// first one in the shared layout.
for (const path of ['/blog/', '/news/', '/learn/', '/projects/', '/vlogs/', '/apps/', '/about/']) {
  test(`Orbit layout and accessibility on ${path}`, async ({ page, baseURL }) => {
    const issues = watchPage(page, baseURL);
    await page.goto(path);
    const cards = await page.locator(`main a.card[href^="${path}"]`).evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    const paths = [...new Set([path, cards[0], cards.find((url) => !ownLayout(url))])].filter(Boolean);
    for (const url of paths) {
      if (url !== path) await page.goto(url);
      if (!ownLayout(url)) await expect(page.locator('html.press main.sheets')).toHaveCount(1);
      await expect(page.locator('main h1')).toHaveCount(1);
      if (url === '/about/') await expect(page.locator('.team-flow')).toBeVisible();
      if (url !== path && ['/blog/', '/news/', '/learn/'].includes(path)) {
        await expect(page.locator('.reading-front h1')).toBeVisible();
        await expect(page.locator('.reading-body')).toBeVisible();
      }
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 375, 899, 900, 1280, 1480]) {
        await page.setViewportSize({ width, height: 812 });
        const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        expect(excess, `${url} at ${width}px`).toBeLessThanOrEqual(1);
        if (width === 375 || width === 1280) {
          const { violations } = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();
          expect(
            violations.map(({ id, nodes }) => [id, nodes.map((node) => [node.target, node.failureSummary])]),
            `${url} at ${width}px`,
          ).toEqual([]);
        }
      }
    }
    expect(issues).toEqual([]);
  });
}

test('filtering and clearing a collection restores the lead story and the page of results', async ({ page }) => {
  await page.goto('/blog/');
  const stories = page.locator('[data-items] [data-item]:visible');
  const first = await stories.first().getAttribute('href');
  const length = await stories.count();
  const query = await stories.last().getAttribute('data-title');
  const search = page.locator('input[data-search]');
  const change = (q) =>
    search.evaluate((field, value) => {
      field.value = value;
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }, q);
  await change(query);
  await expect(page.locator('[data-items]')).toHaveAttribute('data-filtered', '');
  await expect(stories.first()).toHaveAttribute('data-title', query);
  await change('');
  await expect(page.locator('[data-items]')).not.toHaveAttribute('data-filtered', '');
  await expect(stories).toHaveCount(length);
  await expect(stories.first()).toHaveAttribute('href', first);
});

test('article art enlarges and the full text search leads back to the story', async ({ page }) => {
  await page.goto('/blog/');
  const first = page.locator('[data-items] [data-item]').first();
  const url = await first.getAttribute('href');
  const title = await first.getAttribute('data-title');
  await page.goto(url);
  const zoom = page.locator('.reading-art [data-zoom-link]');
  if (await zoom.count()) {
    await zoom.evaluate((link) => link.click());
    await expect(page.locator('[data-zoom-dialog]')).toBeVisible();
    await page.locator('[data-zoom-close]').evaluate((button) => button.click());
    await expect(page.locator('[data-zoom-dialog]')).toBeHidden();
  }
  await page.goto('/search/?q=' + encodeURIComponent(title));
  await expect(page.locator(`main .lookup a.result[href="${url}"]`).first()).toBeVisible();
});
