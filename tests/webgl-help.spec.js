import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// A separate headless browser, with WebGL disabled. No changes to the system or the player's browser.
test.use({ launchOptions: { args: ['--disable-webgl'] } });

const FIXTURE = '/styleguide/playable/';
const PLAY_URL = 'https://play.example.test/fixture-game/';
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const embed = (page) => page.locator('[data-fixture="embed"] [data-play]');

for (const width of [375, 1280]) {
  test(`when WebGL 2 is unavailable, explain it before downloading the game [${width}px]`, async ({ page }) => {
    const hits = [];
    await page.route(PLAY_URL, (route) => {
      hits.push(route.request().url());
      return route.fulfill({ contentType: 'text/html', body: '<title>Game</title>' });
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto(FIXTURE);
    const panel = embed(page);
    const help = panel.locator('[data-webgl-help]');
    await expect(help).toHaveJSProperty('open', false);
    await panel.locator('[data-play-start]').press('Enter');
    await expect(help).toHaveJSProperty('open', true);
    await expect(help.locator('summary')).toBeFocused();
    await expect(help.locator('summary')).toHaveAccessibleName(/couldn’t start WebGL 2/);
    await expect(help.locator('code')).toHaveText(['chrome://settings/system', 'edge://settings/system']);
    await expect(help).toContainText('Uncheck Use recommended performance settings, then check Use hardware acceleration');
    await expect(help).toContainText('Safari');
    await expect(panel.locator('iframe')).toHaveCount(0);
    expect(hits).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const scan = await new AxeBuilder({ page }).include('[data-webgl-help]').withTags(tags).analyze();
    expect(scan.violations).toEqual([]);
    await help.getByRole('button', { name: 'Try playing anyway' }).press('Enter');
    await expect(panel.locator('iframe')).toHaveAttribute('src', PLAY_URL);
    await expect.poll(() => hits.length).toBe(1);
  });
}

test('direct links offer help in place and preserve the new tab when the player continues', async ({
  page,
  context,
}) => {
  await context.route('https://play.example.test/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<title>Game</title>' }),
  );
  await page.goto(FIXTURE);
  const panel = page.locator('[data-fixture="link"]');
  await panel.getByRole('link').click();
  await expect(panel.locator('details')).toHaveJSProperty('open', true);
  await expect(embed(page).locator('details')).toHaveJSProperty('open', false);
  expect(context.pages()).toHaveLength(1);
  const popup = page.waitForEvent('popup');
  await panel.getByRole('button', { name: 'Try playing anyway' }).click();
  await expect(await popup).toHaveURL(PLAY_URL);
});

test('external game cards cannot skip the guide, and ordinary apps do not get it', async ({ page }) => {
  await page.goto('/styleguide/apps/');
  const hub = page.locator('[data-fixture="many"]');
  const direct = hub.locator('.app-card').filter({ has: page.locator('.app-actions a[target="_blank"]') });
  await expect(direct.locator('[data-webgl-help]')).toBeHidden();
  await direct.locator('.app-actions .solid').click();
  await expect(direct.locator('summary')).toBeFocused();
  await expect(direct.getByRole('dialog')).toBeVisible();
  const scan = await new AxeBuilder({ page }).include('[data-webgl-dialog][open]').withTags(tags).analyze();
  expect(scan.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(direct.locator('.app-actions .solid')).toBeFocused();
  await expect(direct.locator('dialog')).toBeHidden();
  await direct.locator('.app-actions .solid').click();
  await direct.getByRole('button', { name: 'Close' }).click();
  await expect(direct.locator('dialog')).toBeHidden();
  await expect(hub.locator('[data-type="app"] [data-webgl-help]')).toHaveCount(0);
  await page.goto('/styleguide/posts/projects/');
  await expect(page.locator('#play [data-play-start]')).toBeVisible();
  await expect(page.locator('#play [data-webgl-help]')).toHaveCount(0);
});

test('Ascent keeps the poster and avoids fullscreen, mouse lock and model downloads', async ({ page }) => {
  const models = [];
  page.on('request', (req) => req.url().endsWith('.glb') && models.push(req.url()));
  await page.goto('/ascent/');
  await page.locator('[data-ascent-play]').click();
  await expect(page.locator('[data-webgl-help] summary')).toBeFocused();
  await expect(page.locator('[data-ascent-play]')).toBeVisible();
  expect(await page.evaluate(() => Boolean(document.fullscreenElement || document.pointerLockElement))).toBe(false);
  expect(models).toEqual([]);
});

test('a blocked context can recover, even if the browser declines to release the test context', async ({ page }) => {
  await page.addInitScript(() => {
    let attempts = 0;
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      if (type !== 'webgl2') return original.call(this, type, ...rest);
      if (++attempts === 1) throw new Error('Context creation blocked');
      return {
        getExtension() {
          throw new Error('No extensions');
        },
      };
    };
  });
  await page.route(PLAY_URL, (route) => route.fulfill({ contentType: 'text/html', body: '<title>Game</title>' }));
  await page.goto(FIXTURE);
  const panel = embed(page);
  await panel.locator('[data-play-start]').click();
  await expect(panel.locator('summary')).toBeFocused();
  await panel.locator('[data-play-start]').click();
  await expect(panel.locator('iframe')).toHaveAttribute('src', PLAY_URL);
  await expect(panel.locator('details')).toHaveJSProperty('open', false);
  await expect(panel.locator('summary')).toHaveAccessibleName(/Help with WebGL 2/);
});
