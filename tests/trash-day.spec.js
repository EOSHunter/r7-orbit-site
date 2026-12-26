// R7 Trash Day's page (overprint/trash/): the download is there, and the working copy of the app on the page works.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const path = '/projects/r7-trash-day/';
const built = existsSync(fileURLToPath(new URL('../dist' + path + 'index.html', import.meta.url)));
test.skip(!built, 'the project is a draft in this build');

test('every download button gives the installer', async ({ page, request }) => {
  await page.goto(path);
  const links = page.locator('[data-download]');
  expect(await links.count()).toBeGreaterThan(0);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('download', '');
    const file = await (await request.get(await link.getAttribute('href'))).body();
    expect(file.subarray(0, 2).toString()).toBe('MZ');
    expect(file.equals(readFileSync(fileURLToPath(new URL('../public/downloads/R7-Trash-Day-Setup.exe', import.meta.url))))).toBe(true);
  }
});

test('the scan plays, then the app on the page works', async ({ page }) => {
  await page.goto(path);
  const win = page.locator('.win');
  await win.scrollIntoViewIfNeeded();
  await expect(win.locator('.look')).toBeVisible();
  await expect(win.locator('.look')).toBeHidden({ timeout: 9000 });

  const act = win.locator('.act');
  await win.getByRole('button', { name: '100 GB' }).click();
  await expect(win.locator('.say')).toContainText('GB short');
  await win.locator('.alt').click();
  await expect(win.getByRole('tab', { name: 'Your call' })).toHaveAttribute('aria-selected', 'true');
  await win.getByRole('checkbox').first().check();
  await win.getByRole('button', { name: '25 GB' }).click();
  await act.click();
  await expect(act).toContainText('for good');
  await win.locator('.alt').click();
  await expect(act).toContainText('to the Recycle Bin');
});

for (const width of [320, 768, 1280]) {
  test(`fits and has no accessibility problems at ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await expect(page.locator('.win .ask')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('without JavaScript the page reads and the demo is left out', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL + path);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-download]').first()).toBeVisible();
  await expect(page.locator('#try')).toBeHidden();
  await context.close();
});
