import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, readFileSync } from 'node:fs';
import { watchPage } from './helpers.js';
import { pageCopy } from './fixture-inputs.js';

// The home page (overprint/Home.astro): the opening, the featured stories, the news desk, Projects beside Learn, and how a piece
// gets made. What each part shows comes from the posts, the authors and the page files, so the tests read those.

test.use({ reducedMotion: 'reduce' });

const agents = readdirSync('src/content/authors')
  .filter((file) => file.endsWith('.json'))
  .map((file) => JSON.parse(readFileSync(`src/content/authors/${file}`, 'utf8')))
  .filter((author) => author.kind === 'agent');
const steps = pageCopy('about').sections.find((section) => section.type === 'team').steps;

test('the home page keeps the opening, the stories, the news desk, the projects, the guides and the agents distinct', async ({
  page,
  baseURL,
}) => {
  test.slow(); // nine widths, two axe scans
  const problems = watchPage(page, baseURL);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.opener h1')).toBeVisible();
  // The opening's two links go to parts of this page.
  for (const id of ['latest', 'how']) {
    await expect(page.locator(`.opener a[href="#${id}"]`)).toBeVisible();
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
  // News is on the desk alone, stories are above it.
  await expect(page.locator('#latest h3 a[href^="/blog/"]').first()).toBeVisible();
  await expect(page.locator('#latest a[href^="/news/"]')).toHaveCount(0);
  await expect(page.locator('#news-desk .dispatch li').first()).toBeVisible();
  await expect(page.locator('#news-desk a[href^="/blog/"]')).toHaveCount(0);
  await expect(page.locator('section[aria-labelledby="learn-h"] li a[href^="/learn/"]').first()).toBeVisible();
  // How a piece gets made: every step, in order, then every agent, each a link to its page.
  await expect(page.locator('#how .steps h3')).toHaveText(steps.map((step) => step.label));
  await expect(page.locator('#how .steps li > p')).toHaveText(steps.map((step) => step.note));
  const crew = page.locator('#how').getByRole('navigation', { name: 'Agent profiles' });
  await expect(crew.getByRole('link')).toHaveCount(agents.length);
  for (const { slug, name } of agents) await expect(crew.locator(`a[href="/authors/${slug}/"]`)).toHaveText(name);

  for (const width of [320, 375, 640, 860, 861, 1000, 1200, 1280, 1480]) {
    await page.setViewportSize({ width, height: 812 });
    const { over, bar } = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      // Every link and button of the header is inside the window, on one row.
      bar: [...document.querySelectorAll('.mast .bar :is(a, button)')]
        .map((el) => el.getBoundingClientRect())
        .filter((box) => box.width > 0)
        .every((box) => box.left >= 0 && box.right <= innerWidth && box.bottom <= document.querySelector('.mast').offsetHeight),
    }));
    expect(over, `overflow at ${width}`).toBeLessThanOrEqual(1);
    expect(bar, `the header fits at ${width}`).toBe(true);
    if (width === 375 || width === 1280) {
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    }
  }
  // Resizing swaps a picture for a copy of another size, which drops the one still loading.
  expect(problems.filter((problem) => !/\.webp \(net::ERR_ABORTED\)$/.test(problem))).toEqual([]);
});

test("each featured story's picture opens enlarged, with its own words, and closes back to its button", async ({
  page,
  baseURL,
}) => {
  const problems = watchPage(page, baseURL);
  await page.goto('/');
  const stories = page.locator('#latest .entry');
  expect(await stories.count()).toBeGreaterThan(1);
  const dialog = page.locator('#full-art');
  await expect(dialog).toBeHidden();
  for (const story of await stories.all()) {
    const button = story.getByRole('button', { name: /^Enlarge / });
    const picture = story.locator('.cover img');
    await button.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('img')).toHaveAttribute('alt', /\S/);
    await expect(dialog.locator('img')).toHaveAttribute('alt', await picture.getAttribute('alt'));
    await expect.poll(() => dialog.locator('img').evaluate((img) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
    await expect(dialog.locator('figcaption')).toHaveText(await story.locator('h3').innerText());
    await dialog.getByRole('button', { name: 'Close cover' }).click();
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  }
  expect(problems).toEqual([]);
});

test('a phone gets the closed menu from the first paint, and the plain links back when the menu script does not load', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const links = page.locator('#primary');
  const button = page.locator('.mast .toggle');
  // The script arrives late: the header already has the height it keeps.
  let release;
  const held = new Promise((resolve) => (release = resolve));
  await page.route(/\/_astro\/.*\.js$/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(button).toBeVisible();
  await expect(links).toBeHidden();
  const before = await page.locator('.mast').evaluate((header) => header.offsetHeight);
  release();
  await expect(page.locator('.mast')).toHaveClass(/enhanced/);
  expect(await page.locator('.mast').evaluate((header) => header.offsetHeight)).toBe(before);
  await button.click();
  await expect(links).toBeVisible();

  await page.unroute(/\/_astro\/.*\.js$/);
  await page.route(/\/_astro\/.*\.js$/, (route) => route.abort());
  await page.goto('/');
  await expect(links.locator('a').first()).toBeVisible();
  await expect(button).toBeHidden();
  await expect(links.locator('.expand').first()).toBeHidden();
});
