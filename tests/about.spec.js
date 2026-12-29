import { readFileSync, writeFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import site from '../src/data/site.json' with { type: 'json' };
import { aboutTextLines } from './about-text.js';
import { aboutTitle } from './about-title.js';
import { contentTextProblems, inputsDigest, pageCopy, readTextFixture, staleNote, textFixture } from './fixture-inputs.js';

// The About page is built from src/content/pages/about.md (edited in /admin). Its wording must not change by accident:
// tests/fixtures/about-text.txt is the text of the page, line for line, with the digest of the files it came from on its first
// line (tests/fixture-inputs.js). If the author has edited them since, the page is checked against them instead and the test says
// the fixture is out of date. Changed the page on purpose? Rebuild, refresh the fixture and read its diff:
//   npm run build && UPDATE_PAGE_TEXT=1 npx playwright test about
const fixtureUrl = new URL('./fixtures/about-text.txt', import.meta.url);
const INPUTS = ['src/data/site.json', 'src/content/pages/about.md', 'src/content/authors/'];

test('the rendered /about/ text is exactly the fixture: title, description, headings, paragraphs, bold lead-ins, alt text', async ({
  page,
}) => {
  await page.goto('/about/');
  const lines = await aboutTextLines(page);
  const inputs = inputsDigest(INPUTS);
  if (process.env.UPDATE_PAGE_TEXT) return writeFileSync(fixtureUrl, textFixture(inputs, lines));
  const fixture = readTextFixture(fixtureUrl);
  if (fixture.inputs === inputs) expect(lines).toEqual(fixture.lines);
  else {
    test.info().annotations.push({
      type: 'note',
      description: staleNote('tests/fixtures/about-text.txt', 'UPDATE_PAGE_TEXT=1 npx playwright test about'),
    });
    expect(contentTextProblems(lines, 'about', { heading: `${site.author.name}.` }), 'the words its file holds').toEqual([]);
  }
});

test('the Person structured data still comes from site.json, and the page head is unchanged', async ({ page }) => {
  await page.goto('/about/');
  const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent())['@graph'];
  const person = graph.find((n) => n['@type'] === 'Person');
  expect(person.name).toBe(site.author.name);
  expect(person.description).toBe(site.author.bio);
  const profile = graph.find((n) => n['@type'] === 'ProfilePage');
  expect(profile.name).toBe(`${aboutTitle} · ${site.name}`);
  const crumbs = graph.find((n) => n['@type'] === 'BreadcrumbList').itemListElement.map((i) => i.name);
  expect(crumbs).toEqual(['Home', aboutTitle]);
  await expect(page.getByRole('navigation', { name: 'Main' }).locator('[aria-current="page"]')).toHaveText('About');
});

// The page itself (overprint/About.astro): the author first, then the agents, then how a piece gets made. The words, titles and steps
// come from about.md, the names from the author files (a person's from site.json), so the tests follow the author's edits in /admin.
const authorFile = (slug) => JSON.parse(readFileSync(new URL(`../src/content/authors/${slug}.json`, import.meta.url), 'utf8'));
const nameOf = (slug) => authorFile(slug).name ?? site.author.name;
const teamBlock = () => pageCopy('about').sections.find((b) => b.type === 'team');

test('About leads with the author: name, described portrait and bio, side by side on a wide screen and stacked on a phone', async ({ page }) => {
  await page.goto('/about/');
  const lead = page.locator('main > section').first();
  await expect(lead.getByRole('heading', { level: 1, name: site.author.name })).toBeVisible();
  const portrait = pageCopy('about').sections.find((b) => b.type === 'portrait');
  const picture = lead.getByRole('img', { name: portrait.alt });
  await expect(picture).toBeVisible();
  await expect(picture.locator('image')).toHaveAttribute('href', portrait.image);
  const bio = lead.locator('.bio-copy');
  await expect(bio.locator('p')).not.toHaveCount(0);

  const boxes = async () => [await picture.boundingBox(), await bio.boundingBox()];
  await page.setViewportSize({ width: 1280, height: 800 });
  let [image, text] = await boxes();
  expect(image.x >= text.x + text.width - 1 || image.x + image.width <= text.x + 1, 'side by side').toBe(true);
  await page.setViewportSize({ width: 375, height: 800 });
  [image, text] = await boxes();
  expect(image.y + image.height, 'the portrait is above the text').toBeLessThanOrEqual(text.y + 1);
});

test('the directory lists every agent of about.md once, with its name and title, each a link to its page', async ({ page }) => {
  await page.goto('/about/');
  const members = teamBlock().members;
  const listed = await page.locator('.directory > li').evaluateAll((items) =>
    items.map((li) => ({
      href: li.querySelector('a').getAttribute('href'),
      name: li.querySelector('h3').textContent.trim(),
      title: li.querySelector('p').textContent.trim(),
    })),
  );
  const expected = members.map((m) => ({ href: `/authors/${m.author}/`, name: nameOf(m.author), title: m.title }));
  const byHref = (a, b) => a.href.localeCompare(b.href);
  expect(listed.sort(byHref)).toEqual(expected.sort(byHref));
  await expect(page.locator('main .chip.ai-written')).toHaveCount(0); // this is not a post
});

test('how a piece gets made: every step of about.md in order, each naming who does it with a link to their page', async ({ page }) => {
  await page.goto('/about/');
  const block = teamBlock();
  await expect(page.getByRole('heading', { level: 2, name: block.stepsHeading })).toBeVisible();
  const steps = await page.locator('#how .team-step').evaluateAll((items) =>
    items.map((li) => ({
      label: li.querySelector('.team-step-label').textContent.trim(),
      note: li.querySelector('.team-step-note').textContent.trim(),
      people: [...li.querySelectorAll('.team-step-who a')].map((a) => [a.textContent.trim(), a.getAttribute('href')]),
    })),
  );
  expect(steps).toEqual(
    block.steps.map((step) => ({
      label: step.label,
      note: step.note,
      people: step.people.map(({ author }) => [nameOf(author), `/authors/${author}/`]),
    })),
  );
});

for (const width of [320, 375, 1280]) {
  test(`/about/ has no axe violations at ${width}px, the agents included`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/about/');
    await page.locator('.directory').scrollIntoViewIfNeeded();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  });
}

test('the agents are one column on a phone and two or more on a wide screen, under their heading, and every one is a link in tab order', async ({ page }) => {
  const columns = () =>
    page.locator('.directory > li').evaluateAll((els) => {
      const rows = Map.groupBy(els, (e) => Math.round(e.getBoundingClientRect().top));
      return Math.max(...[...rows.values()].map((row) => row.length));
    });
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/about/');
  expect(await columns()).toBe(1);
  await page.setViewportSize({ width: 1280, height: 800 });
  expect(await columns()).toBeGreaterThanOrEqual(2);
  const heading = await page.locator('#directory-heading').boundingBox();
  const grid = await page.locator('.directory').boundingBox();
  expect(heading.y + heading.height).toBeLessThanOrEqual(grid.y);
  expect(Math.abs(heading.x - grid.x)).toBeLessThanOrEqual(1);
  const links = page.locator('.directory a');
  await links.first().focus();
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(links.nth(1)).toBeFocused();
});

// The Team block (TeamBlock.astro) draws cards on any page built from blocks: checked on the block gallery, with its example.
test('a Team block card has a name linked to its author page, a title, the bio, a picture, and "AI agent" on agents only', async ({ page }) => {
  await page.goto('/styleguide/sections/');
  const cards = page.locator('[data-team] [data-team-member]');
  expect(await cards.count()).toBeGreaterThan(0);
  for (const card of await cards.all()) {
    const slug = await card.getAttribute('data-team-member');
    const file = authorFile(slug);
    await expect(card.getByRole('link', { name: nameOf(slug) })).toHaveAttribute('href', `/authors/${slug}/`);
    await expect(card.locator('.team-role')).toHaveText(/\S/);
    if (file.subtitle) await expect(card.locator('.team-role .author-sub')).toHaveText(file.subtitle);
    await expect(card.locator('.team-bio')).toHaveText(/\S/);
    await expect(card.locator('.avatar img')).toHaveCount(1);
    await expect(card.locator('.chip.ai-agent')).toHaveCount(file.kind === 'person' ? 0 : 1);
    await expect(card.locator('.chip.ai-written')).toHaveCount(0);
  }
});

// Same as post titles: one *phrase* in a heading is italic, in its accent color (Overprint gives the page title and a section heading
// each their own); **bold** is plain bold.
test('a *phrase* in a Heading block is set apart in an accent color, and ** stays bold', async ({ page }) => {
  await page.goto('/styleguide/sections/');
  const heading = page.getByRole('heading', { level: 2 }).first();
  await expect(heading).toHaveText('A row of text');
  const em = heading.locator('em');
  await expect(em).toHaveText('text');
  const accent = await em.evaluate((el) => getComputedStyle(el).color);
  await expect(em).toHaveCSS('font-style', 'italic');
  expect(accent, 'not the color of the rest of the heading').not.toBe(await heading.evaluate((el) => getComputedStyle(el).color));
  const strong = page.locator('.sections strong').first();
  expect(await strong.evaluate((el) => getComputedStyle(el).color)).not.toBe(accent);
  expect(await page.locator('.sections h2, .sections h3').allInnerTexts()).not.toContainEqual(expect.stringContaining('*'));
});

for (const width of [320, 375, 1280]) {
  test(`no horizontal scroll and no layout shift at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/about/', { waitUntil: 'networkidle' });
    const sizes = await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      view: document.documentElement.clientWidth,
      cls: window.__cls,
    }));
    expect(sizes.doc).toBeLessThanOrEqual(sizes.view);
    // The project's own tolerance for a sub-pixel font swap (docs/DECISIONS.md, Lighthouse CLS); a real shift is far above it.
    expect(sizes.cls).toBeLessThan(0.005);
  });
}
