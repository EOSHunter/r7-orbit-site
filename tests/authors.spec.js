import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { isTool } from '../src/lib/tools.ts';

// Authors: the author pages, the byline on posts, the "By author" filter, the structured data
// and the feeds. Content-driven where it can be (the pages are found in dist/), and a fixture for an author with no posts.

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = (rel) => readFileSync(join(dist, rel, 'index.html'), 'utf8');
const KINDS = ['news', 'blog', 'vlogs', 'projects', 'repos'];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const authorFile = (slug) => JSON.parse(readFileSync(new URL(`../src/content/authors/${slug}.json`, import.meta.url), 'utf8'));
const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'));

const pathsIn = (kind) =>
  existsSync(join(dist, kind))
    ? readdirSync(join(dist, kind), { withFileTypes: true })
        .filter((e) => e.isDirectory() && existsSync(join(dist, kind, e.name, 'index.html')))
        .map((e) => `/${kind}/${e.name}/`)
    : [];
/** Every post page in dist/, as `/blog/slug/`. */
const postPaths = KINDS.flatMap(pathsIn);
const credited = (path) => (/class="author" data-author="([^"]+)"/.exec(read(path))?.[1]);
const isAgentSlug = (slug) => authorFile(slug).kind === 'agent';
/** Posts by any agent (R7 or one of the writing team), and R7's own. */
const agentPosts = postPaths.filter((p) => isAgentSlug(credited(p)));
const r7Posts = postPaths.filter((p) => credited(p) === 'r7');
const personPosts = postPaths.filter((p) => credited(p) === 'hunter-newton');
/** The small Windows apps have pages of their own design (overprint/tools/, overprint/trash/): no post column, and a byline without the agent's title. */
const ownDesign = (path) => path.startsWith('/projects/') && isTool(path.split('/')[2]);
/** Everything an author wrote, guides included: what their own page lists. */
const workBy = (slug) =>
  [...postPaths, ...pathsIn('learn')].filter((p) => credited(p) === slug);
/** Cards /latest/ shows before any filter: one page (PAGE_SIZE in src/lib/listing.ts); a filter pulls in the other pages' cards. */
const PAGE_SIZE = 12;
const firstPage = Math.min(postPaths.length, PAGE_SIZE);

const jsonLd = (page) =>
  page.$$eval('script[type="application/ld+json"]', (els) =>
    els.flatMap((e) => {
      const data = JSON.parse(e.textContent ?? '');
      return Array.isArray(data) ? data : (data['@graph'] ?? [data]);
    }),
  );
const overflowOf = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test('every post names an author that exists, and the sample content has one of each kind', () => {
  expect(postPaths.length).toBeGreaterThan(0);
  const slugs = readdirSync(new URL('../src/content/authors/', import.meta.url)).map((f) => f.replace(/\.json$/, ''));
  for (const path of postPaths) expect(slugs, path).toContain(credited(path));
  expect(agentPosts.length, 'a post by an agent').toBeGreaterThan(0);
  expect(personPosts.length, 'a post by Hunter Newton').toBeGreaterThan(0);
});

// ---- the author pages ------------------------------------------------------------------------------------------------------

/** An agent's page (overprint/Profile.astro): its name, title, described picture and bio, and the label that says what it is. */
async function expectProfile(page, slug, label) {
  const file = authorFile(slug);
  await page.goto(`/authors/${slug}/`);
  const head = page.locator('section.profile');
  await expect(head.getByRole('heading', { level: 1, name: file.name })).toBeVisible();
  await expect(head.locator('.credit-line b')).toHaveText(file.subtitle);
  await expect(head.locator('.credit-line .op-label')).toHaveText(label);
  await expect(head.locator('.bio-copy')).toHaveText(file.bio);
  const picture = head.locator('.print-bed img');
  await expect(picture).toHaveAttribute('src', new RegExp(`/${slug}\\.[\\w-]+\\.svg$`));
  await expect(picture).toHaveAttribute('alt', /\S{3,}/);
  // The row of agents marks the one being read, and the page leads back to all of them.
  await expect(head.getByRole('navigation', { name: 'Agent profiles' }).locator('[aria-current="page"]')).toHaveAttribute('href', `/authors/${slug}/`);
  await expect(head.getByRole('link', { name: 'All agents' })).toHaveAttribute('href', '/about/#agents');
  return head;
}

test('R7 page: picture, name, subtitle, bio, the AI-written label, and a plain statement that it is an AI agent', async ({ page }) => {
  const head = await expectProfile(page, 'r7', 'AI-written');
  await expect(head.locator('.bio-copy')).toContainText('AI agent');
  await expect(head.locator('.bio-copy')).toContainText("It's not a person");
  await expect(page).toHaveTitle('Orbit · R7 Orbit');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site.url}/authors/r7/`);
  await expect(page.locator('meta[property="og:url"], meta[property="og:title"]').first()).toBeAttached();
});

test("R7 page lists everything R7 wrote, and only that, a page's worth at a time", async ({ page }) => {
  await page.goto('/authors/r7/');
  const work = page.locator('#work .works > li');
  const expected = workBy('r7').sort();
  await expect(work).toHaveCount(Math.min(expected.length, PAGE_SIZE));
  // The other pages, by their links.
  const hrefs = [];
  for (let n = 1; n <= Math.ceil(expected.length / PAGE_SIZE); n++) {
    if (n > 1) await page.goto(`/authors/r7/page/${n}/`);
    hrefs.push(...(await work.locator('a.work-link').evaluateAll((els) => els.map((e) => e.getAttribute('href')))));
  }
  expect(hrefs.sort()).toEqual(expected);
});

test('Hunter Newton page: his name, bio and photo come from his author file, or site.json where it has none, with no AI-written label', async ({ page }) => {
  await page.goto('/authors/hunter-newton/');
  const head = page.locator('[data-author-page="hunter-newton"]');
  // The same fallback as resolveAuthor in src/lib/authors.ts: a field set in the author file (the editor writes it) wins.
  const file = authorFile('hunter-newton');
  await expect(head.getByRole('heading', { level: 1, name: file.name ?? site.author.name })).toBeVisible();
  await expect(head.locator('.t-lead')).toHaveText(file.bio ?? site.author.bio);
  await expect(head.locator('.avatar img')).toHaveAttribute('src', file.avatar ?? site.author.photo);
  await expect(head.locator('.chip.ai-written')).toHaveCount(0);
  const cards = page.locator('[data-items] [data-item]');
  await expect(cards).toHaveCount(personPosts.length);
  for (const path of personPosts) await expect(page.locator(`[data-items] a[href="${path}"]`)).toHaveCount(1);
});

test('author pages are ProfilePages: a Person for Hunter Newton, an Organization for R7', async ({ page }) => {
  await page.goto('/authors/hunter-newton/');
  let ld = await jsonLd(page);
  expect(ld.find((d) => d['@type'] === 'ProfilePage').mainEntity).toMatchObject({
    '@type': 'Person',
    name: site.author.name,
    url: `${site.url}/authors/hunter-newton/`,
  });
  expect(ld.some((d) => d['@type'] === 'BreadcrumbList')).toBe(true);

  await page.goto('/authors/r7/');
  ld = await jsonLd(page);
  expect(ld.find((d) => d['@type'] === 'ProfilePage').mainEntity).toMatchObject({
    '@type': 'Organization',
    name: 'Orbit',
    description: 'Orbit Lead Agent',
    url: `${site.url}/authors/r7/`,
  });
});

test('an author with no posts shows the empty state and the initials avatar (fixture)', async ({ page }) => {
  await page.goto('/styleguide/author-empty/');
  await expect(page.getByRole('heading', { level: 1, name: 'Fixture Author' })).toBeVisible();
  await expect(page.locator('.author-head .avatar')).toHaveText('FA');
  await expect(page.getByRole('heading', { level: 2, name: 'Nothing by Fixture Author is posted yet.' })).toBeVisible();
  await expect(page.locator('[data-item]')).toHaveCount(0);
});

test('the picture at the head of an author page is large, square and inside the window', async ({ page }) => {
  // Asked for 2026-11-07: the agents' icons were much shorter than the text next to them. In Overprint an agent's picture is a print
  // of its own beside the name; a person's photo is a smaller round one.
  for (const [slug, picture, least] of [
    ['pictor', '.print-bed img', 160],
    ['kepler', '.print-bed img', 160],
    ['r7', '.print-bed img', 160],
    ['hunter-newton', '.author-head > .avatar', 96],
  ]) {
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/authors/${slug}/`);
      const box = await page.locator(picture).boundingBox();
      expect(Math.abs(box.width - box.height), `${slug} at ${width}px: square`).toBeLessThanOrEqual(1);
      expect(box.width, `${slug} at ${width}px: large`).toBeGreaterThanOrEqual(least);
      expect(box.x, `${slug} at ${width}px`).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, `${slug} at ${width}px`).toBeLessThanOrEqual(width);
    }
  }
});

// Pulsar's profile held every news item (124 rows, 45 kB of HTML by 2026-12-25) and grew each day. A profile holds its own page of twelve
// now, and the filters fetch the rest (src/pages/cards/authors/).
test("an agent's profile holds one page of its work; the filters fetch the rest and find a post on another page", async ({ page, request }) => {
  const all = (await (await request.get('/cards/authors/pulsar/')).text()).match(/<li\b/g).length;
  expect(all).toBeGreaterThan(12);
  const rows = page.locator('.works > li');
  const count = page.locator('#match-count');
  await page.goto('/authors/pulsar/');
  await expect(rows).toHaveCount(12);
  await expect(count).toHaveText(String(all));
  const newest = await rows.first().locator('h3').innerText();

  await page.locator('.filters [name="sort"]').selectOption('old');
  await expect(rows).toHaveCount(all);
  await expect(rows.last().locator('h3')).toHaveText(newest);
  await expect(page.locator('.page-list')).toBeHidden();
  const oldest = await rows.first().locator('h3').innerText();

  await page.locator('.filters [type="reset"]').click();
  await expect(rows).toHaveCount(12);
  await expect(rows.first().locator('h3')).toHaveText(newest);
  await expect(page.locator('.page-list')).toBeVisible();

  await page.locator('.filters [name="term"]').fill(oldest);
  await expect(rows).toHaveCount(1);
  await expect(count).toHaveText('01');
  await page.locator('.filters [name="term"]').fill('no title has this');
  await expect(page.locator('.no-matches').first()).toBeVisible();
  await expect(rows).toHaveCount(0);
});

test("when the rest of an agent's work does not load, the filters say that they searched this page only", async ({ page }) => {
  await page.route('**/cards/authors/pulsar/', (route) => route.abort());
  await page.goto('/authors/pulsar/');
  await page.locator('.filters [name="sort"]').selectOption('old');
  await expect(page.locator('[data-partial]')).toBeVisible();
  await expect(page.locator('.works > li')).toHaveCount(12);
  await expect(page.locator('.page-list')).toBeVisible();
  await page.unroute('**/cards/authors/pulsar/');
  await page.locator('.filters [name="sort"]').selectOption('title');
  await expect(page.locator('[data-partial]')).toBeHidden();
  await expect.poll(() => page.locator('.works > li').count()).toBeGreaterThan(12);
});

test('there is no /authors/ index page', async ({ request }) => {
  expect((await request.get('/authors/')).status()).toBe(404);
});

for (const path of ['/authors/r7/', '/authors/hunter-newton/', '/styleguide/author-empty/']) {
  for (const width of [320, 375, 1280]) {
    test(`${path} has no horizontal scroll and no axe violations at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      expect(await overflowOf(page)).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    });
  }
}

// ---- the byline ----------------------------------------------------------------------------------------------------------

test("an agent's post: byline with avatar, name, subtitle and AI-written, and no footer note", async ({ page }) => {
  // One post of each kind by each agent, and one of each agent's app pages; the label and the note are checked on every post below.
  const one = new Map(agentPosts.map((path) => [`${path.split('/')[1]} ${credited(path)} ${ownDesign(path)}`, path]));
  for (const path of one.values()) {
    await page.goto(path);
    const slug = credited(path);
    const file = authorFile(slug);
    const byline = page.locator(`.author[data-author="${slug}"]`);
    await expect(byline, path).toHaveCount(1);
    await expect(byline.locator('.avatar img')).toHaveAttribute('src', new RegExp(`/${slug}\\.[\\w-]+\\.svg$`));
    await expect(byline.getByRole('link', { name: file.name, exact: true })).toHaveAttribute('href', `/authors/${slug}/`);
    if (!ownDesign(path)) await expect(byline.getByText(file.subtitle), path).toBeVisible();
    await expect(byline.locator('.chip.ai-written')).toHaveText('AI-written');
    await expect(byline.locator('.chip.ai-written'), path).toBeVisible();

    // The byline and its label are the credit (the footer note was removed on 2026-10-21, docs/DECISIONS.md), and one
    // disclosure is enough: no "How this was made" line next to the label.
    await expect(page.locator('[data-author-note]')).toHaveCount(0);
    await expect(page.getByText('How this was made')).toHaveCount(0);
  }
});

test("an agent's post leaves no empty gap where the footer note was: every block of the post's column holds something, close to the next", async ({
  page,
}) => {
  const paths = postPaths.filter((p) => credited(p) !== 'hunter-newton' && !ownDesign(p));
  test.setTimeout(30_000 + paths.length * 500); // the time grows with every post
  for (const path of paths) {
    await page.goto(path);
    const blocks = await page.evaluate(() => {
      const column = document.querySelector('.post-main') ?? document.querySelector('main .split > div:first-child');
      return [...(column?.children ?? [])]
        .map((el) => ({ el, box: el.getBoundingClientRect() }))
        .filter(({ box }) => box.height > 0)
        .map(({ el, box }) => ({
          tag: `${el.tagName.toLowerCase()}.${el.className}`,
          top: box.top + scrollY,
          bottom: box.bottom + scrollY,
          filled: !!el.textContent?.trim() || !!el.querySelector('img, svg, iframe, video, button'),
        }));
    });
    expect(blocks.length, path).toBeGreaterThan(0);
    for (const b of blocks) expect(b.filled, `${path}: ${b.tag} is empty`).toBe(true);
    // Between two blocks, the column's own spacing (a few spacing steps), never a hole where a block used to be.
    for (let i = 1; i < blocks.length; i++) expect(blocks[i].top - blocks[i - 1].bottom, `${path}: gap before ${blocks[i].tag}`).toBeLessThanOrEqual(80);
  }
});

test("a person's post: Hunter Newton in the byline, no AI-written label and no footer note", async ({ page }) => {
  for (const path of personPosts) {
    await page.goto(path);
    const byline = page.locator('.author[data-author="hunter-newton"]');
    await expect(byline, path).toHaveCount(1);
    await expect(byline.getByRole('link', { name: site.author.name })).toHaveAttribute('href', '/authors/hunter-newton/');
    await expect(byline.locator('.avatar img')).toHaveAttribute('src', site.author.photo);
    await expect(byline.locator('.chip.ai-written')).toHaveCount(0);
    await expect(page.locator('[data-author-note]')).toHaveCount(0);
  }
});

test('the AI-written label is on a byline exactly when its author is an agent, on the post and on every card under it, and no post has a footer note (every post in dist/)', () => {
  const agentNames = new Set(readdirSync(new URL('../src/content/authors/', import.meta.url)).map((f) => authorFile(f.replace(/\.json$/, ''))).filter((a) => a.kind === 'agent').map((a) => a.name));
  for (const path of postPaths) {
    const html = read(path);
    expect(html.includes('data-author-note'), path).toBe(false);
    expect(html.includes('How this was made'), path).toBe(false);
    // The byline runs to the post's date.
    const byline = html.slice(html.indexOf('class="author" data-author='));
    expect(byline.slice(0, byline.indexOf('<time')).includes('ai-written'), path).toBe(isAgentSlug(credited(path)));
    // A card's credit: "<avatar>Name<label>", the related posts included.
    for (const [, name, label] of html.matchAll(/<span class="printed-by">[\s\S]*?<\/span>([^<]+)(<span class="chip ai-written">)?/g))
      expect(Boolean(label), `${path}: the card by ${name}`).toBe(agentNames.has(name.trim()));
  }
});

test("structured data names the author: a Person for Hunter's posts, an Organization for an agent's", () => {
  for (const path of postPaths) {
    // Read from the built file: opening every post in a browser takes longer with each day's news.
    const ld = [...read(path).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
      const data = JSON.parse(json);
      return Array.isArray(data) ? data : (data['@graph'] ?? [data]);
    });
    const kinds = ['BlogPosting', 'NewsArticle', 'VideoObject', 'SoftwareApplication', 'SoftwareSourceCode'];
    const main = ld.find((d) => [d['@type']].flat().some((t) => kinds.includes(t)));
    expect(main, path).toBeTruthy();
    const slug = credited(path);
    if (isAgentSlug(slug)) {
      const file = authorFile(slug);
      expect(main.author, path).toEqual({ '@type': 'Organization', name: file.name, description: file.subtitle, url: `${site.url}/authors/${slug}/` });
    } else {
      expect(main.author, path).toMatchObject({ '@type': 'Person', name: site.author.name, url: `${site.url}/authors/hunter-newton/` });
    }
  }
});

// ---- the filter ------------------------------------------------------------------------------------------------------------

test('/latest/ has a By author filter with every author who has posts; picking one shows only their cards', async ({ page }) => {
  await page.goto('/latest/');
  const filter = page.locator('[data-filter="author"]');
  // It sits in the Filters panel (ArchiveList), closed until asked for.
  await expect(filter).toBeHidden();
  await page.locator('[data-filters-toggle]').click();
  await expect(page.getByText('By author', { exact: true })).toBeVisible();
  // People first, then agents, alphabetical inside each (sortAuthors in src/lib/authors.ts).
  const agentNames = [...new Set(agentPosts.map(credited))].map((slug) => authorFile(slug).name).sort((a, b) => a.localeCompare(b));
  await expect(filter.getByRole('button')).toHaveText(['All', site.author.name, ...agentNames]);
  const visible = () => page.locator('[data-items] [data-item]:not([hidden])');
  const total = postPaths.length;
  await expect(visible()).toHaveCount(firstPage);

  await filter.getByRole('button', { name: 'Orbit' }).click();
  await expect(filter.getByRole('button', { name: 'Orbit' })).toHaveAttribute('aria-pressed', 'true');
  await expect(visible()).toHaveCount(r7Posts.length);
  expect(await visible().evaluateAll((els) => els.map((e) => e.dataset.author))).toEqual(Array(r7Posts.length).fill('r7'));
  await expect(page.locator('[data-count]')).toHaveText(`${r7Posts.length} of ${total} posts`);
  expect(page.url()).toContain('author=r7');

  await filter.getByRole('button', { name: site.author.name }).click();
  await expect(visible()).toHaveCount(personPosts.length);
  expect(await visible().evaluateAll((els) => els.map((e) => e.dataset.author))).toEqual(Array(personPosts.length).fill('hunter-newton'));

  await filter.getByRole('button', { name: 'All' }).click();
  await expect(visible()).toHaveCount(firstPage);
  expect(page.url()).not.toContain('author=');
});

test('the filter is read from the address, and works together with the kind filter', async ({ page }) => {
  await page.goto('/latest/?author=r7');
  await expect(page.locator('[data-filter="author"] button[aria-pressed="true"]')).toHaveText('Orbit');
  await expect(page.locator('[data-items] [data-item]:not([hidden])')).toHaveCount(r7Posts.length);

  await page.goto('/latest/?author=r7&kind=vlog');
  const vlogs = r7Posts.filter((p) => p.startsWith('/vlogs/')).length;
  await expect(page.locator('[data-items] [data-item]:not([hidden])')).toHaveCount(vlogs);

  await page.goto('/latest/?author=nobody');
  await expect(page.locator('[data-filter="author"] button[aria-pressed="true"]')).toHaveText('All');
});

test("a picture in an agent's list has its frame line on every side", async ({ page }) => {
  // The line is drawn on the picture itself, which hides the one of its box; <picture> between the two once kept it from arriving.
  for (const path of ['/authors/pulsar/', '/authors/pictor/', '/']) {
    await page.goto(path);
    const lines = await page.locator('.card-media:not(.cover)').evaluateAll((boxes) =>
      boxes.map((box) => [box, box.querySelector('img')].map((el) => el && getComputedStyle(el).outline)),
    );
    expect(lines.length, path).toBeGreaterThan(0);
    for (const [box, picture] of lines) {
      expect(box, path).toContain('solid');
      expect(picture, path).toBe(box);
    }
  }
});

test('without JavaScript the toolbar is hidden and every card on the page is listed, like the other filters', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/latest/');
  await expect(page.locator('.toolbar')).toBeHidden();
  await expect(page.locator('[data-items] [data-item]')).toHaveCount(firstPage);
  await page.goto('/authors/pulsar/');
  await expect(page.locator('.filters')).toBeHidden();
  await expect(page.locator('.works > li').first()).toBeVisible();
  await context.close();
});

test('a tag page shared by both authors has the filter too, and hides the kinds it empties', async ({ page }) => {
  const tagDirs = existsSync(join(dist, 'tags'))
    ? readdirSync(join(dist, 'tags'), { withFileTypes: true }).filter((e) => e.isDirectory() && existsSync(join(dist, 'tags', e.name, 'index.html')))
    : [];
  const shared = tagDirs.map((e) => e.name).find((name) => read(`/tags/${name}`).includes('data-author-filter'));
  test.skip(!shared, 'no tag is shared by two authors in the current content');
  await page.goto(`/tags/${shared}/`);
  const filter = page.locator('[data-filter="author"]');
  await filter.getByRole('button', { name: 'Orbit' }).click();
  const cards = page.locator('[data-item]:not([hidden])');
  expect(await cards.evaluateAll((els) => els.map((e) => e.dataset.author))).not.toEqual([]);
  expect(new Set(await cards.evaluateAll((els) => els.map((e) => e.dataset.author)))).toEqual(new Set(['r7']));
  for (const group of await page.locator('[data-group]').all()) {
    expect(await group.isVisible()).toBe((await group.locator('[data-item]:not([hidden])').count()) > 0);
  }
  await filter.getByRole('button', { name: 'All' }).click();
  await expect(page.locator('[data-item][hidden]')).toHaveCount(0);
});

// ---- sitemap ----------------------------------------------------------------------------------------------------------

test('the sitemap lists both author pages', async ({ request }) => {
  const xml = await (await request.get('/sitemap-0.xml')).text();
  expect(xml).toContain(`<loc>${site.url}/authors/r7/</loc>`);
  expect(xml).toContain(`<loc>${site.url}/authors/hunter-newton/</loc>`);
  expect(xml).not.toContain('/styleguide/author-empty/');
});

// ---- the writing team --------------------------------------------------------------------------------------------------------

const TEAM = [
  ['pulsar', 'Pulsar', 'Orbit News Agent'],
  ['orion', 'Orion', 'Orbit Games Agent'],
  ['kepler', 'Kepler', 'Orbit Projects Agent'],
  ['hubble', 'Hubble', 'Orbit Video Agent'],
  ['parallax', 'Parallax', 'Orbit Fact-Check Agent'],
];
const hasPosts = (slug) => postPaths.some((p) => credited(p) === slug);

test('the five writing agents are agents with their own picture, no footer note, and their bio on their page', async ({ page }) => {
  for (const [slug, name, subtitle] of TEAM) {
    const file = authorFile(slug);
    expect(file, slug).toMatchObject({ slug, kind: 'agent', name, subtitle, avatar: `/media/authors/${slug}.png` });
    expect(file.avatarAlt, slug).toBeTruthy();
    expect(file, slug).not.toHaveProperty('note');
    await expectProfile(page, slug, workBy(slug).length ? 'AI-written' : 'AI agent');
  }
});

test('an author page with no published posts is noindex and out of the sitemap; with posts it is indexed', async ({ request }) => {
  const xml = await (await request.get('/sitemap-0.xml')).text();
  for (const slug of ['hunter-newton', 'r7', ...TEAM.map(([s]) => s)]) {
    const html = read(`/authors/${slug}`);
    const noindex = /<meta name="robots" content="noindex/.test(html);
    expect(noindex, slug).toBe(!hasPosts(slug));
    expect(xml.includes(`<loc>${site.url}/authors/${slug}/</loc>`), slug).toBe(hasPosts(slug));
  }
});

test('Parallax: its page says plainly that it is an AI agent, and shows its step in the work in place of a list of posts', async ({ page }) => {
  test.skip(workBy('parallax').length > 0, 'Parallax has a post');
  await expectProfile(page, 'parallax', 'AI agent');
  await expect(page.getByText('AI-written')).toHaveCount(0);
  await expect(page.locator('#work')).toHaveCount(0);
  await expect(page.locator('#how .team-step.is-here')).toHaveCount(1);
  await expect(page.locator('#how .team-step.is-here a[aria-current="page"]')).toHaveAttribute('href', '/authors/parallax/');
});

for (const [slug] of TEAM.filter(([s]) => s !== 'parallax')) {
  test(`/authors/${slug}/ has no horizontal scroll and no axe violations at 375px`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(`/authors/${slug}/`);
    expect(await overflowOf(page)).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  });
}

for (const width of [320, 1280]) {
  test(`/authors/parallax/ has no horizontal scroll and no axe violations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/authors/parallax/');
    expect(await overflowOf(page)).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  });
}
