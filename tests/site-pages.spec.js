import { readFileSync } from 'node:fs';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { test, expect } from '@playwright/test';

// The home page and the listing pages built from src/content/pages/*.md. Their words are tests/page-text.spec.js; this file checks
// what the entries drive: the opening's links reach their targets, the home rows use the entry's headings, and an archive draws
// the blocks above and below its list where they belong (on the fixture /styleguide/listing/, as no real page has any yet).

const homeEntry = () => parseFrontmatter(readFileSync(new URL('../src/content/pages/home.md', import.meta.url), 'utf8')).frontmatter;

test('home: the opening links reach parts of the page, and the Play button is named by the entry and goes to the apps', async ({ page, request }) => {
  await page.goto('/');
  const links = await page.locator('.opener .actions a').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
  expect(links.length).toBeGreaterThan(0);
  for (const href of links) {
    if (href.startsWith('#')) await expect(page.locator(`[id="${href.slice(1)}"]`), href).toHaveCount(1);
    else expect((await request.get(href)).status(), href).toBe(200);
  }
  const play = homeEntry().buttons?.find((b) => b.url === '/apps/');
  await expect(page.locator('.mast .tools a[href="/apps/"]')).toHaveAccessibleName(play?.label ?? 'Play');
  await expect(page.locator('section#latest')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
});

test("home: the entry's words head the news desk and the row on who makes it, and its projects are listed in order", async ({ page }) => {
  await page.goto('/');
  const block = (type) => homeEntry().sections.find((s) => s.type === type);
  await expect(page.locator('#news-desk h2')).toHaveText(block('news-desk').heading.replaceAll('*', ''));
  await expect(page.locator('#how h2')).toHaveText(block('team').heading.replaceAll('*', ''));
  const projects = page.locator('section[aria-labelledby="build-h"] li');
  await expect(projects.locator('h3')).toHaveText(block('building').items.map((item) => item.title));
  expect(await projects.locator('h3 a').evaluateAll((all) => all.map((a) => a.getAttribute('href')))).toEqual(block('building').items.map((item) => item.url));
});

test('an archive draws the blocks above its list after the lead, and the blocks below it after the list, with its own empty words', async ({ page }) => {
  await page.goto('/styleguide/listing/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A listing fixture');
  const y = async (locator) => (await locator.boundingBox())?.y ?? -1;
  const lead = await y(page.locator('.page-head .t-lead'));
  const intro = await y(page.getByRole('heading', { level: 2, name: 'Above the list' }));
  const empty = await y(page.getByRole('heading', { level: 2, name: 'Nothing in the fixture.' }));
  const outro = await y(page.getByText('An outro block, from outroSections.'));
  expect(lead).toBeGreaterThan(0);
  expect(intro, 'intro after the lead').toBeGreaterThan(lead);
  expect(empty, 'the list after the intro').toBeGreaterThan(intro);
  expect(outro, 'outro after the list').toBeGreaterThan(empty);
  await expect(page.getByText('The fixture has no posts, so its own empty words show.')).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

for (const width of [375, 1280]) {
  test(`an archive with blocks around its list has no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/styleguide/listing/');
    const { doc, view } = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, view: document.documentElement.clientWidth }));
    expect(doc).toBeLessThanOrEqual(view);
  });
}
