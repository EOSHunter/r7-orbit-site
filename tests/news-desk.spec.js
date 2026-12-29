import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The home page's news desk (overprint/Home.astro) and the news cards' pictures (overprint/Story.astro): news has its own section, the
// newest items in order with their dates; the stories above it leave news out; and each news card shows the item's official image
// (credited), its big number, or the topic's signal, with the topic's label on all three.

const cardsOf = async (page) => {
  await page.goto('/news/');
  return page.locator('main a.card[href^="/news/"]');
};

test('the home page has a news desk: the newest items in order, each with its date, and a link to all news', async ({ page }) => {
  const newest = await (await cardsOf(page)).evaluateAll((cards) =>
    cards.map((c) => ({ href: c.getAttribute('href'), date: c.querySelector('time').getAttribute('datetime') })),
  );
  await page.goto('/');
  const desk = page.locator('section#news-desk');
  await expect(desk).toHaveCount(1);
  const wire = await desk.locator('.dispatch li').evaluateAll((items) =>
    items.map((li) => ({ href: li.querySelector('a').getAttribute('href'), date: li.querySelector('time').getAttribute('datetime') })),
  );
  expect(wire.length).toBeGreaterThan(1);
  expect(wire).toEqual(newest.slice(0, wire.length));
  await expect(desk.locator('.section-titlebar a')).toHaveAttribute('href', '/news/');
});

test("the desk's picture belongs to an item on the desk, describes itself, and is credited with a link", async ({ page }) => {
  await page.goto('/');
  const desk = page.locator('section#news-desk');
  const lead = desk.locator('figure.editorial-lead');
  test.skip(!(await lead.count()), 'no item on the desk has an official image');
  const href = await lead.locator('> a').getAttribute('href');
  await expect(desk.locator(`.dispatch a[href="${href}"]`)).toHaveCount(1);
  await expect(lead.locator('img')).toHaveAttribute('alt', /\S/);
  await expect(lead.locator('figcaption a')).toHaveText(/^Image by \S/);
  await expect(lead.locator('figcaption a')).toHaveAttribute('href', /^(\/|https:\/\/)/);
});

test('the stories above the desk show no news, so the build log is not pushed off the page', async ({ page }) => {
  await page.goto('/');
  const feed = page.locator('section#latest');
  await expect(feed.locator('h3 a')).not.toHaveCount(0);
  await expect(feed.locator('a[href^="/news/"]')).toHaveCount(0);
});

test('every news card labels its topic; an official image is credited, a big number shows its figure', async ({ page }) => {
  const cards = await (await cardsOf(page)).evaluateAll((all) =>
    all.map((c) => ({
      href: c.getAttribute('href'),
      label: c.querySelector('.rail b')?.textContent?.trim() ?? '',
      image: !!c.querySelector('.card-media img'),
      credit: [...c.querySelectorAll('.story-info > small')].map((el) => el.textContent.trim()).join(' '),
      stat: c.querySelector('.news-stat-value')?.textContent?.trim() ?? '',
      signal: !!c.querySelector('.news-signal'),
    })),
  );
  expect(cards.length).toBeGreaterThan(2);
  for (const c of cards) {
    expect(c.label, `${c.href}: topic label`).not.toBe('');
    expect([c.image, Boolean(c.stat), c.signal].filter(Boolean), `${c.href}: one picture`).toHaveLength(1);
    if (c.image) expect(c.credit, `${c.href}: credit`).toMatch(/^Image by \S/);
  }
  // The point of the change: not every card is the topic's signal.
  expect(cards.some((c) => c.image) || cards.some((c) => c.stat)).toBe(true);
});

for (const width of [375, 1280]) {
  test(`the news desk fits at ${width}px and passes axe`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.locator('section#news-desk').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const results = await new AxeBuilder({ page }).include('section#news-desk').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  });
}

test('a news item opens with the same picture as its card, credited, and no banner', async ({ page }) => {
  await page.goto('/news/');
  const cards = await page.locator('main a.card[href^="/news/"]').evaluateAll((all) =>
    all.map((c) => ({ href: c.getAttribute('href'), src: c.querySelector('.card-media img')?.getAttribute('src') ?? '' })).filter((c) => c.src),
  );
  expect(cards.length).toBeGreaterThan(0);
  for (const card of cards) {
    await page.goto(card.href);
    const hero = page.locator('figure.news-hero');
    await expect(hero, card.href).toHaveCount(1);
    await expect(hero.locator('img'), card.href).toHaveAttribute('src', card.src);
    await expect(hero.locator('figcaption'), card.href).toHaveText(/^Image: \S/);
    await expect(page.locator('.news-banner'), card.href).toHaveCount(0);
    // The picture is not repeated in the body.
    await expect(page.locator(`.prose img[src="${card.src}"]`), card.href).toHaveCount(0);
  }
});
