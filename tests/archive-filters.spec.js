import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The archive toolbar (ArchiveList.astro), 2026-11-09: a phone opened /latest/ on a screen of switches (sort, kinds, every author,
// every tag) before the first card. Now the search box, a Filters button and the kind switch show; sort, author and tags sit in
// the Filters panel, and what is picked there shows as removable chips (and a count on the button) while the panel is closed.

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const visible = (page) => page.locator('[data-items] [data-item]:not([hidden])');

test('on a phone the first card shows on the first screen; sort, authors and tags wait in the Filters panel', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/latest/');
  const toggle = page.locator('[data-filters-toggle]');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('[data-filters-panel]')).toBeHidden();
  await expect(page.locator('[data-filter="kind"]')).toBeVisible();
  const box = await page.locator('.toolbar').boundingBox();
  expect(box?.height ?? 999, 'toolbar height').toBeLessThan(160);
  const kinds = await page.locator('[data-filter="kind"]').evaluate((el) => el.scrollWidth <= el.clientWidth);
  expect(kinds, 'every kind fits without scrolling').toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-filters-panel]')).toBeVisible();
  await expect(page.locator('[data-sort]')).toBeVisible();
  await expect(page.locator('[data-tags-filter]')).toBeVisible();
});

test('picks show as chips and a count on the button; a chip removes its filter; Escape and Done close the panel', async ({
  page,
}) => {
  await page.goto('/latest/');
  const toggle = page.locator('[data-filters-toggle]');
  const badge = page.locator('[data-filters-badge]');
  const chips = page.locator('[data-filters-active] button');
  await expect(badge).toBeHidden();

  await toggle.click();
  await page.locator('[data-sort] button[data-value="oldest"]').click();
  const tag = page.locator('[data-tags-filter] button').first();
  const tagName = (await tag.textContent())?.trim() ?? '';
  await tag.click();
  await expect(badge).toHaveText('2');
  await expect(page.locator('[data-filters-done]')).toHaveText(/^Show \d+ posts?$/);
  // While the panel is open its own switches show the picks, so the chips wait.
  await expect(page.locator('[data-filters-active]')).toBeHidden();

  await page.keyboard.press('Escape');
  await expect(page.locator('[data-filters-panel]')).toBeHidden();
  await expect(toggle).toBeFocused();
  await expect(chips).toHaveText(['Oldest first', tagName]);
  expect(page.url()).toContain('sort=oldest');

  await chips.filter({ hasText: tagName }).click();
  await expect(chips).toHaveText(['Oldest first']);
  await expect(badge).toHaveText('1');
  expect(page.url()).not.toContain('tag=');

  await toggle.click();
  await page.locator('[data-filters-done]').click();
  await expect(page.locator('[data-filters-panel]')).toBeHidden();
  await chips.first().click();
  await expect(badge).toBeHidden();
  await expect(page.locator('[data-filters-active]')).toBeHidden();
  await expect(visible(page).first()).toBeVisible();
});

test('a shared address with filters shows them as chips on load', async ({ page }) => {
  await page.goto('/latest/?author=r7&sort=oldest');
  await expect(page.locator('[data-filters-badge]')).toHaveText('2');
  await expect(page.locator('[data-filters-active] button')).toHaveText(['Oldest first', 'Orbit']);
  await expect(page.locator('[data-filters-toggle]')).toHaveAccessibleName('Filters, 2 on');
});

// An archive page held every card of the archive for its filters, so it grew with each post (75 kB of HTML on /latest/ by 2026-12-25).
// It holds its own twelve now, and the filters fetch the others (src/pages/cards/).
test('a page holds only its own cards, and a filter still finds the ones on the other pages', async ({ page, request }) => {
  const html = await (await request.get('/latest/')).text();
  expect(html.match(/ data-item\b/g)).toHaveLength(12);

  await page.goto('/latest/');
  const total = Number(await page.locator('[data-archive]').getAttribute('data-total'));
  await expect(visible(page)).toHaveCount(12);
  const newest = await visible(page).first().getAttribute('href');
  await page.locator('[data-filters-toggle]').click();
  await page.locator('[data-sort] button[data-value="oldest"]').click();
  await expect(visible(page)).toHaveCount(total);
  await expect(visible(page).last()).toHaveAttribute('href', newest);
  // Every card once, oldest first.
  const cards = await visible(page).evaluateAll((all) => all.map((card) => ({ href: card.getAttribute('href'), date: card.dataset.date })));
  expect(new Set(cards.map((card) => card.href)).size).toBe(total);
  expect(cards.map((card) => card.date)).toEqual(cards.map((card) => card.date).sort());

  await page.locator('[data-sort] button[data-value="newest"]').click();
  await expect(visible(page)).toHaveCount(12);
  await expect(visible(page).first()).toHaveAttribute('href', newest);
});

// The toolbar is above the cards, so a reader is often on a card by the time the fetch it started is done.
test('the others arriving do not take the keyboard focus from a card', async ({ page }) => {
  await page.route('**/cards/latest/', async (route) => {
    await new Promise((done) => setTimeout(done, 500));
    await route.continue();
  });
  await page.goto('/latest/');
  const fetched = page.waitForResponse('**/cards/latest/');
  await page.locator('[data-search]').focus();
  await visible(page).first().focus();
  await fetched;
  await expect.poll(() => page.locator('[data-items] [data-item]').count()).toBeGreaterThan(12);
  await expect(visible(page).first()).toBeFocused();
});

test('page 2 keeps its own cards in place when the others arrive', async ({ page }) => {
  await page.goto('/latest/page/2/');
  const own = await visible(page).evaluateAll((all) => all.map((card) => card.getAttribute('href')));
  await page.locator('[data-search]').fill('a');
  await expect.poll(() => visible(page).count()).toBeGreaterThan(12);
  await page.locator('[data-search]').fill('');
  await expect(visible(page)).toHaveCount(12);
  expect(await visible(page).evaluateAll((all) => all.map((card) => card.getAttribute('href')))).toEqual(own);
});

test('when the other cards cannot be fetched, the filters work on this page and say so, and the next change tries again', async ({ page }) => {
  await page.route('**/cards/latest/', (route) => route.abort());
  await page.goto('/latest/');
  const count = page.locator('[data-count]');
  await page.locator('[data-filter="kind"] button[data-value="news"]').click();
  await expect(count).toHaveText(/^\d+ of the 12 posts on this page \(the rest did not load\)$/);
  await expect(page.locator('nav[data-hide-filtered], [data-hide-filtered]').first()).toBeVisible();
  await page.unroute('**/cards/latest/');
  await page.locator('[data-filter="kind"] button[data-value="blog"]').click();
  await expect(count).toHaveText(/^\d+ of \d+ posts$/);
});

for (const width of [375, 1280]) {
  test(`the toolbar passes axe at ${width}px, with the panel open and closed`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/latest/?author=r7');
    const scan = async () =>
      (await new AxeBuilder({ page }).include('.toolbar').withTags(AXE_TAGS).analyze()).violations.map(
        (v) => `${v.id}: ${v.nodes[0]?.html}`,
      );
    expect(await scan()).toEqual([]);
    await page.locator('[data-filters-toggle]').click();
    expect(await scan()).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
