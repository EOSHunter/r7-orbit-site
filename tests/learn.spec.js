import { readdirSync, readFileSync } from 'node:fs';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { watchPage } from './helpers.js';

// The Learning Hub (docs/LEARNING_HUB.md). /learn/ shows whatever is published (its empty state, noindex, when nothing is), so the hub's
// groups and the entry page are tested on fixtures: /styleguide/learn/ draws the real hub over the tests' entries
// (tests/fixtures/posts/learn/, one per format), and /styleguide/learn/<slug>/ draws each with the real entry page.

const front = (file) => parseFrontmatter(readFileSync(new URL(file, import.meta.url), 'utf8')).frontmatter;
// The hub's words are its page entry's (edited in /admin, Pages > Learning Hub page), so the tests read them from there.
const HUB = front('../src/content/pages/learn.md');
const HUB_FIXTURE = '/styleguide/learn/';
const entryPath = (slug) => `/styleguide/learn/${slug}/`;
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// The entries the build publishes (draft: false; none is future-dated), read the way the build reads them.
const LEARN_DIR = new URL('../src/content/learn/', import.meta.url);
const published = readdirSync(LEARN_DIR)
  .filter((f) => /\.mdx?$/.test(f))
  .filter((f) => front(new URL(f, LEARN_DIR)).draft !== true);
// The nav is the author's (Site settings in /admin): "Learn" is in it since launch (phase 4).
const NAV_LEARN = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8')).nav.find(
  (item) => item.href === '/learn/',
);

test.describe('/learn/ as published', () => {
  test('lists what is published (or says nothing is, noindex), and the nav links to it', async ({ page, baseURL }) => {
    const problems = watchPage(page, baseURL);
    await page.goto('/learn/');
    await expect(page.locator('main .page-head .eyebrow')).toHaveText('Learn');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HUB.title.replace(/\*/g, ''));
    if (published.length === 0) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page.locator('[data-learn-empty] h2')).toHaveText(HUB.emptyHeading);
      await expect(page.locator('[data-learn-empty] p')).toHaveText(HUB.emptyText);
    } else {
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('[data-learn-empty]')).toHaveCount(0);
      await expect(page.locator('[data-learn-group] a.card')).toHaveCount(published.length);
    }
    const navLink = page.locator('header nav a[href="/learn/"]');
    if (NAV_LEARN) {
      await expect(navLink.first()).toHaveText(NAV_LEARN.label);
      await expect(navLink.first()).toHaveAttribute('aria-current', 'page');
    } else {
      await expect(navLink).toHaveCount(0);
    }
    expect(problems).toEqual([]);
  });
});

test.describe('the hub over one entry of each format', () => {
  test('groups the entries by format in order, with a link to each group', async ({ page, baseURL }) => {
    const problems = watchPage(page, baseURL);
    await page.goto(HUB_FIXTURE);
    const groups = page.locator('[data-learn-group]');
    await expect(groups).toHaveCount(4);
    expect(await groups.evaluateAll((els) => els.map((el) => el.getAttribute('data-learn-group')))).toEqual([
      'basics',
      'tutorial',
      'tip',
      'tool',
    ]);
    await expect(groups.locator('h2')).toHaveText(['Start here', 'Follow along', 'Try this today', 'Know your tools']);
    const jump = page.getByRole('navigation', { name: 'Formats' }).getByRole('link');
    await expect(jump).toHaveText(['Basics 1', 'Tutorials 1', 'Tips 1', 'Tool guides 1']);
    await jump.filter({ hasText: 'Tips' }).click();
    await expect(page).toHaveURL(/#tips-h$/);
    expect(problems).toEqual([]);
  });

  test('labels each card with its format and tools; a tip is a text card', async ({ page }) => {
    await page.goto(HUB_FIXTURE);
    const card = (format) => page.locator(`[data-learn-group="${format}"] a.card`);
    await expect(card('tip').locator('.rail b')).toHaveText('Tip');
    await expect(card('tip').locator('.story-info > small')).toHaveText('Claude, ChatGPT');
    await expect(card('tip').locator('.card-media, .media-ph')).toHaveCount(0);
    await expect(card('tutorial').locator('.story-credit')).toContainText('15 min');
    await expect(card('tool').locator('.rail b')).toHaveText('Tool guide');
    await expect(card('tool').locator('.story-info > small')).toHaveText('Cursor');
    await expect(card('basics')).toHaveAttribute('href', entryPath('basics-fixture'));
  });

  for (const width of [320, 375, 1280]) {
    test(`no axe violations and no sideways scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(HUB_FIXTURE, { waitUntil: 'networkidle' });
      const { doc, view } = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        view: document.documentElement.clientWidth,
      }));
      expect(doc).toBeLessThanOrEqual(view);
      const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }))).toEqual([]);
    });
  }
});

test.describe('an entry page', () => {
  test('a tutorial: its format, when and with what it was checked, its tools and topics, what you need, and its sources', async ({ page, baseURL }) => {
    const problems = watchPage(page, baseURL);
    await page.goto(entryPath('sections-fixture'));
    const head = page.locator('header.post-head');
    await expect(head.locator('.eyebrow .kind')).toHaveText('Tutorial');
    await expect(page.locator('nav.breadcrumb a[href="/learn/"]')).toHaveText('Learn');
    const facts = head.locator('.learn-facts');
    await expect(facts).toContainText('Checked');
    await expect(facts).toContainText('Oct 5, 2026 with Fixture tool, fixture version');
    await expect(facts).toContainText('Claude Code');
    await expect(facts).toContainText('Coding with AI, Agents');
    await expect(facts).toContainText('Beginner');
    const needs = page.locator('aside.learn-needs');
    await expect(needs.locator('li')).toHaveText(['A fixture account', 'A terminal']);
    await expect(needs).toContainText('Takes about 15 min');
    const sources = page.locator('.learn-sources');
    await expect(sources.getByRole('heading', { name: 'Sources' })).toBeVisible();
    await expect(sources.getByRole('link')).toHaveAttribute('href', 'https://example.com/fixture-docs/');
    expect(problems).toEqual([]);
  });

  test('a basics entry has no "What you need" box, and lists every source', async ({ page }) => {
    await page.goto(entryPath('basics-fixture'));
    await expect(page.locator('header.post-head .eyebrow .kind')).toHaveText('Basics');
    await expect(page.locator('aside.learn-needs')).toHaveCount(0);
    await expect(page.locator('.learn-sources li')).toHaveCount(2);
  });

  test('an entry checked long ago says some details may have changed; a recent one does not', async ({ page }) => {
    await page.goto(entryPath('tool-fixture'));
    await expect(page.locator('header.post-head .eyebrow .kind')).toHaveText('Tool guide');
    await expect(page.locator('.learn-stale')).toContainText('Some details may have changed.');
    await page.goto(entryPath('tip-fixture'));
    await expect(page.locator('.learn-facts')).toContainText('Claude, ChatGPT');
    await expect(page.locator('.learn-sources')).toHaveCount(0);
  });

  test('is a TechArticle under Learn in its structured data', async ({ page }) => {
    await page.goto(entryPath('basics-fixture'));
    const nodes = await page.$$eval('script[type="application/ld+json"]', (els) =>
      els.flatMap((e) => {
        const data = JSON.parse(e.textContent);
        return data['@graph'] ?? [data];
      }),
    );
    expect(nodes.find((n) => n['@type'] === 'TechArticle')).toBeTruthy();
    const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList');
    expect(crumbs.itemListElement[1]).toMatchObject({ name: 'Learn' });
  });

  for (const width of [320, 1280]) {
    test(`a tutorial has no axe violations and no sideways scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(entryPath('sections-fixture'), { waitUntil: 'networkidle' });
      const { doc, view } = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        view: document.documentElement.clientWidth,
      }));
      expect(doc).toBeLessThanOrEqual(view);
      const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }))).toEqual([]);
    });
  }
});
