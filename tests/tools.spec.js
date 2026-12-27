// The Tools page and the pages of the apps on it (overprint/tools/): the links and downloads are there, and the copies to try work.
// R7 Trash Day's own page has its tests in trash-day.spec.js.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { TOOLS } from '../src/lib/tools.ts';

const file = (path) => fileURLToPath(new URL('..' + path, import.meta.url));
const built = TOOLS.filter((tool) => existsSync(file(`/dist/projects/${tool.slug}/index.html`)));
const apps = built.filter((tool) => tool.slug !== 'r7-trash-day');
const open = async (page, slug) => {
  test.skip(!built.some((tool) => tool.slug === slug), 'the project is a draft in this build');
  await page.goto(`/projects/${slug}/`);
  return page.locator('[data-demo]');
};

test('the menu leads to the Tools page, and it links to every listed app', async ({ page }) => {
  const listed = built.filter((tool) => !tool.unlisted);
  await page.goto('/tools/');
  await expect(page.locator('header a[href="/tools/"]').first()).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.shelf a')).toHaveCount(listed.length);
  await expect(page.locator('main')).not.toContainText('Showtime');
  for (const [i, tool] of listed.entries()) {
    const link = page.locator('.shelf a').nth(i);
    await expect(link).toHaveAttribute('href', `/projects/${tool.slug}/`);
    await expect(link).toContainText(tool.name);
  }
});

for (const tool of apps) {
  test(`every download button on ${tool.name}'s page gives its installer`, async ({ page, request }) => {
    await page.goto(`/projects/${tool.slug}/`);
    const links = page.locator('[data-download]');
    await expect(links).toHaveCount(2);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', '/downloads/' + tool.file);
      await expect(link).toHaveAttribute('download', '');
    }
    const body = await (await request.get('/downloads/' + tool.file)).body();
    expect(body.subarray(0, 2).toString()).toBe('MZ');
    expect(body.equals(readFileSync(file('/public/downloads/' + tool.file)))).toBe(true);
  });
}

test('Still Running asks before it stops anything', async ({ page }) => {
  const win = await open(page, 'r7-still-running');
  await expect(win.locator('.top')).toHaveText('5 still running');
  const first = win.getByRole('switch').first();
  await first.click();
  await expect(first).toHaveAttribute('aria-checked', 'true');
  await win.getByRole('button', { name: 'Stop it' }).click();
  await expect(first).toHaveAttribute('aria-checked', 'false');
  await expect(first).toBeFocused();
  await win.getByRole('button', { name: 'Stop these 3' }).click();
  await win.getByRole('button', { name: 'Keep them running' }).click();
  await expect(win.locator('.top')).toHaveText('4 still running');
  await win.getByRole('button', { name: 'Stop these 3' }).click();
  await win.getByRole('button', { name: 'Yes, stop them' }).click();
  await expect(win.locator('.top')).toHaveText('1 still running');
  await expect(win.locator('.big')).toHaveText('Nothing left behind');
  await win.getByRole('button', { name: 'Start over' }).click();
  await expect(win.locator('.top')).toHaveText('5 still running');
});

test('Loose Ends opens a project, sorts and looks again', async ({ page }) => {
  const win = await open(page, 'r7-loose-ends');
  const game = win.getByRole('button', { name: 'space-game' });
  await game.click();
  await expect(game).toHaveAttribute('aria-expanded', 'true');
  await expect(win.locator('.more')).toContainText('11 commits not uploaded');
  await win.getByRole('button', { name: 'Project', exact: true }).click();
  await expect(win.locator('[data-open]').first()).toHaveAttribute('data-open', 'birthday-site');
  await win.getByRole('button', { name: 'Look again' }).click();
  await expect(win.locator('.finding')).toBeVisible();
  await expect(win.locator('.finding')).toBeHidden();
  await expect(win.locator('.more')).toHaveCount(0);
});

test('Showtime clears the desktop and keeps the cue card out of the video', async ({ page }) => {
  const box = await open(page, 'r7-showtime');
  await expect(box.locator('.toast')).toBeVisible();
  await box.getByRole('button', { name: 'Start the show' }).click();
  await expect(box.locator('.toast')).toBeHidden();
  await expect(box.locator('.num')).toHaveText('1 of 3');
  await box.getByRole('button', { name: 'Next' }).click();
  await expect(box.locator('.num')).toHaveText('2 of 3');
  await box.getByRole('button', { name: 'The video' }).click();
  await expect(box.locator('.cue')).toBeHidden();
  await box.getByRole('button', { name: 'Put it all back' }).click();
  await expect(box.locator('.toast')).toBeVisible();
});

for (const path of ['/tools/', ...apps.map((tool) => `/projects/${tool.slug}/`)]) {
  for (const width of [320, 768, 1280]) {
    test(`${path} fits and has no accessibility problems at ${width}px`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const act = page.locator('[data-demo] .act');
      if (await act.count()) await act.click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test('without JavaScript the pages read and the demos are left out', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const tool of apps) {
    await page.goto(`${baseURL}/projects/${tool.slug}/`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('[data-download]').first()).toBeVisible();
    await expect(page.locator('#try')).toBeHidden();
  }
  await context.close();
});
