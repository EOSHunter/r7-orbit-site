import { test, expect } from '@playwright/test';
import { watchPage } from './helpers.js';

// Site polish (phase 2, site.js (i)). The reveal is off for automated browsers (navigator.webdriver), so the other
// specs and full-page screenshots see every card; these tests switch it back on, as a visitor's browser would have it.
const asVisitor = (page) => page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
const CARDS = 'main .grid-cards > *';
/** The newest blog post: its "Keep reading" cards are the grid every post has. */
async function openPost(page) {
  await page.goto('/blog/');
  await page.goto(await page.locator('main a.card[href^="/blog/"]').first().getAttribute('href'), { waitUntil: 'networkidle' });
  await expect(page.locator(CARDS)).not.toHaveCount(0);
}

test('cards below the first screen rise in as they scroll into view; the ones on screen at load never hide', async ({ page, baseURL }) => {
  const problems = watchPage(page, baseURL);
  await asVisitor(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPost(page);

  const states = await page.locator(CARDS).evaluateAll((cards) =>
    cards.map((c) => ({ below: c.getBoundingClientRect().top > innerHeight, waiting: c.classList.contains('reveal') })),
  );
  expect(states.filter((s) => s.below).length, 'some cards start below the first screen').toBeGreaterThan(0);
  expect(states.every((s) => s.waiting === s.below), 'only the cards below the first screen wait').toBe(true);

  const last = page.locator(CARDS).last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).not.toHaveClass(/\breveal\b/, { timeout: 3000 });
  await expect.poll(() => last.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  expect(problems).toEqual([]);
});

test('under reduced motion nothing waits to be revealed', async ({ page }) => {
  await asVisitor(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPost(page);
  await expect(page.locator('.reveal')).toHaveCount(0);
});

// Design audit, cards: cards in a grid share one width, and every row but the last reaches the grid's right edge. Three related cards
// are a full row on a wide screen; in two columns the third starts a row (overprint/fronts.css keeps these grids compact).
for (const path of ['a blog post', '/projects/']) {
  for (const width of [800, 1280]) {
    test(`the cards on ${path} fill their grid at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      if (path.startsWith('/')) await page.goto(path, { waitUntil: 'networkidle' });
      else await openPost(page);
      const grids = await page.locator('main .grid-cards').evaluateAll((all) =>
        all.map((grid) => {
          const boxes = [...grid.children].filter((c) => c instanceof HTMLElement && c.offsetParent !== null).map((c) => c.getBoundingClientRect());
          const rows = [...Map.groupBy(boxes, (box) => Math.round(box.top)).values()];
          const edge = grid.getBoundingClientRect().right;
          return {
            cards: boxes.length,
            rows: rows.length,
            spread: Math.max(...boxes.map((b) => b.width)) - Math.min(...boxes.map((b) => b.width)),
            short: rows.map((row) => Math.round(edge - Math.max(...row.map((b) => b.right)))),
          };
        }),
      );
      expect(grids.length).toBeGreaterThan(0);
      for (const grid of grids) {
        expect(grid.spread, 'one card width').toBeLessThanOrEqual(1);
        for (const short of grid.short.slice(0, -1)) expect(short, 'space left in a row above the last').toBeLessThanOrEqual(2);
        if (grid.cards === 3 && width === 1280) expect(grid.short, 'three cards make one full row').toEqual([0]);
      }
    });
  }
}
