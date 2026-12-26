import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { viewports, watchPage } from './helpers.js';
import projects from '../overprint/benchmarks/projects.json' with { type: 'json' };

for (const viewport of viewports) {
  test('browse benchmarks at ' + viewport.name, async ({ page, baseURL }) => {
    const errors = watchPage(page, baseURL);
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const check = async () => {
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect((await new AxeBuilder({ page }).include('.bench').analyze()).violations).toEqual([]);
    };
    await page.goto('/benchmarks/');
    await expect(page.locator('#primary a[href="/benchmarks/"]')).toHaveCount(0);
    await expect(page.locator('#primary a[href="/relay/"]')).toHaveText('Get Relay');
    await check();
    if (await page.locator('.ranking a').count()) {
      await page.locator('.ranking a').first().press('Enter');
      const links = page.locator('.project-list a');
      await expect(links).toHaveCount(projects.length);
      await check();
      await links.nth(1).press('Enter');
      await expect(page.locator('.run-page')).toBeVisible();
      await check();
      const play = page.locator('.run-info a[target="_blank"]');
      if (await play.count()) {
        await expect(play).toHaveAttribute('rel', /noopener/);
        await expect(page.locator('.run-page figure img')).toHaveJSProperty('complete', true);
      }
      await page.locator('.bench-trail a').first().click();
    }
    await page.locator('.project-picker summary').click();
    await expect(page.locator('.project-picker a')).toHaveCount(projects.length);
    await page.locator('.project-picker summary').press('Escape');
    await expect(page.locator('.project-picker a').first()).toBeHidden();
    await page.locator('.project-picker summary').click();
    await page.locator('.project-picker a').first().click();
    await page.locator('.standings summary').click();
    await expect(page.locator('.bench details p')).toBeVisible();
    expect(errors).toEqual([]);
  });
}
