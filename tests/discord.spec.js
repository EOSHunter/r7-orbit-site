// The Discord page (/discord/) and the homepage's Discord band (overprint/discord/): every Join button goes to the invite in
// Site settings, nothing is loaded from Discord, and the faces in the artwork trade places.
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const { discord } = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'));
const invites = 'main a[href*="discord.gg"], main a[href*="discord.com"]';

for (const [path, count] of [
  ['/', 1],
  ['/discord/', 2],
]) {
  test(`${path} joins through the invite in Site settings and asks Discord for nothing`, async ({ page, baseURL }) => {
    const outside = [];
    page.on('request', (r) => {
      if (/^http/.test(r.url()) && new URL(r.url()).origin !== new URL(baseURL).origin) outside.push(r.url());
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    const links = page.locator(invites);
    await expect(links).toHaveCount(count);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', discord.invite);
      await expect(link).toHaveAttribute('rel', 'noopener');
    }
    expect(outside).toEqual([]);
  });
}

test('the homepage band and the footer lead to the page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer a[href="/discord/"]')).toHaveCount(1);
  await page.locator('main a[href="/discord/"]').click();
  await expect(page).toHaveURL(/\/discord\/$/);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('the page opens like the homepage: the artwork beside the title, and on a phone between the title and the words', async ({ page }) => {
  const boxes = async (width) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/discord/');
    return Promise.all(['h1', '[data-crowd]', '.intro'].map((part) => page.locator(`main .opener ${part}`).boundingBox()));
  };
  const [title, art, words] = await boxes(1280);
  expect(art.x).toBeGreaterThanOrEqual(title.x + title.width);
  expect(words.y).toBeGreaterThanOrEqual(title.y + title.height);
  const phone = await boxes(375);
  expect(phone[1].y).toBeGreaterThanOrEqual(phone[0].y + phone[0].height);
  expect(phone[2].y).toBeGreaterThanOrEqual(phone[1].y + phone[1].height);
});

test('a small face trades places with the big one, by keyboard too', async ({ page }) => {
  await page.goto('/discord/');
  const face = (i) => page.locator(`[data-crowd] [data-bubble="${i}"] [data-face]`).innerHTML();
  const buttons = page.locator('[data-swap]');
  await expect(buttons.first()).toBeVisible();
  const [big, small] = [await face(0), await face(1)];
  expect(small).not.toBe(big);
  const name = await buttons.first().getAttribute('aria-label');
  await buttons.first().focus();
  await page.keyboard.press('Enter');
  expect([await face(0), await face(1)]).toEqual([small, big]);
  await expect(buttons.first()).not.toHaveAttribute('aria-label', name);
  await buttons.first().click();
  expect([await face(0), await face(1)]).toEqual([big, small]);
});

test('without scripts the page is whole and has no dead buttons', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/discord/');
  await expect(page.locator('[data-crowd] svg')).toBeVisible();
  await expect(page.locator('[data-swap]:visible')).toHaveCount(0);
  await expect(page.locator(invites).first()).toBeVisible();
  await context.close();
});

for (const width of [320, 768, 1280]) {
  test(`at ${width}px both fit and pass the accessibility check`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.setViewportSize({ width, height: 900 });
    for (const [path, root] of [
      ['/discord/', 'main'],
      ['/', '#discord'],
    ]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      expect((await new AxeBuilder({ page }).include(root).analyze()).violations, path).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}
