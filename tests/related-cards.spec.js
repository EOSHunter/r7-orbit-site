import { test, expect } from '@playwright/test';

// "Related posts" on a project page and "Posts about this repo" on a repo page show the picture the post's card shows in its archive.
// Found on Dec 4, 2026: both built their own cards and left out a blog post's featured image, so blog posts drew the empty plate.

/** Each card's link and whether it has a picture (the plate, .media-ph, is what a card without one draws). */
const cardsIn = (locator) =>
  locator.evaluateAll((all) =>
    all.map((c) => ({ href: (c.matches('a[href]') ? c : c.querySelector('a[href]'))?.getAttribute('href') ?? '', picture: !c.querySelector('.media-ph') })),
  );

test('related blog cards on project and repo pages show the same picture as the blog archive', async ({ page }) => {
  const archive = new Map();
  for (let next = '/blog/'; next; next = await page.locator('a[rel="next"]').first().getAttribute('href', { timeout: 500 }).catch(() => null)) {
    await page.goto(next);
    for (const c of await cardsIn(page.locator('main .card'))) archive.set(c.href, c.picture);
  }

  let checked = 0;
  for (const kind of ['projects', 'repos']) {
    await page.goto(`/${kind}/`);
    const pages = (await cardsIn(page.locator('main .card'))).map((c) => c.href).filter((h) => h.startsWith(`/${kind}/`));
    for (const path of new Set(pages)) {
      await page.goto(path);
      for (const card of await cardsIn(page.locator('section[aria-labelledby="related-h"] .card[href^="/blog/"]'))) {
        if (!archive.has(card.href)) continue;
        expect(card.picture, `${card.href} on ${path}`).toBe(archive.get(card.href));
        checked += 1;
      }
    }
  }
  expect(checked, 'some project or repo page has a related blog post').toBeGreaterThan(0);
});
