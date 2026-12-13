import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, readFileSync } from 'node:fs';
import { watchPage } from './helpers.js';

test.use({ reducedMotion: 'reduce' });

const agents = readdirSync('src/content/authors')
  .filter((file) => file.endsWith('.json'))
  .map((file) => JSON.parse(readFileSync(`src/content/authors/${file}`, 'utf8')))
  .filter((author) => author.kind === 'agent');

test('Orbit keeps the introduction, desk, articles and agents distinct', async ({ page, baseURL }) => {
  const problems = watchPage(page, baseURL);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.opening h1')).toBeVisible();
  await expect(page.locator('.opening a[href="#how"]')).toBeVisible();
  await expect(page.locator('.news-desk .desk-lead')).toBeVisible();
  await expect(page.locator('.news-desk .desk-wire-list li').first()).toBeVisible();
  await expect(page.locator('.news-desk a[href^="/blog/"]')).toHaveCount(0);
  await expect(page.locator('.journal a[href^="/blog/"]').first()).toBeVisible();
  const timeline = page.locator('#how [data-team-section] .team-flow');
  await expect(timeline.locator('.team-step').first()).toBeVisible();
  for (const { slug } of agents) {
    await expect(timeline.locator(`.team-step-who a[href="/authors/${slug}/"]`).first()).toBeVisible();
  }
  await expect(page.locator('.series-strip li').first()).toBeVisible();
  for (const width of [320, 375, 640, 899, 900, 1000, 1200, 1280, 1480]) {
    await page.setViewportSize({ width, height: 812 });
    expect((await page.locator('.site-header').boundingBox()).height).toBeLessThanOrEqual(56);
    const overflow = await page.evaluate(() => {
      const nav = document.querySelector('.site-nav');
      return Math.max(document.documentElement.scrollWidth - innerWidth, nav.scrollWidth - nav.clientWidth);
    });
    expect(overflow, `overflow at ${width}`).toBeLessThanOrEqual(1);
    if (width === 375 || width === 1280) {
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations).toEqual([]);
    }
  }
  await expect(page.locator('.layout-picker')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('the game image, caption, and enlarged view stay in sync', async ({ page, baseURL }) => {
  const problems = watchPage(page, baseURL);
  await page.goto('/');
  const gallery = page.locator('[data-feature-gallery]');
  const images = gallery.locator('.frame img');
  const count = await images.count();
  expect(count).toBeGreaterThan(1);
  const activate = (selector) => gallery.locator(selector).evaluate((element) => element.click());
  await activate('figure [data-prev]');
  await expect(images.last()).toBeVisible();
  await expect(gallery.locator('figure [data-caption-text]')).toHaveText(
    await images.last().getAttribute('data-caption'),
  );
  await activate('.frame');
  await expect(gallery.locator('dialog')).toBeVisible();
  await expect(gallery.locator('dialog img')).toHaveJSProperty('src', await images.last().evaluate((img) => img.src));
  await activate('dialog [data-next]');
  await expect(gallery.locator('dialog img')).toHaveJSProperty('src', await images.first().evaluate((img) => img.src));
  await activate('dialog form button');
  await expect(gallery.locator('dialog')).toBeHidden();
  await expect(images.first()).toBeVisible();
  expect(problems).toEqual([]);
});
