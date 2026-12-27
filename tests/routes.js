// The single list of routes every quality check runs against (Playwright smoke + axe + budgets, Lighthouse CI).
// Other tasks extend it: add one entry per page type as the page lands.
//
//   path     URL path with trailing slash
//   noindex  page is deliberately noindex (skips the Lighthouse SEO category; robots meta is expected)
//   status   expected HTTP status (default 200; the 404 page uses 404)
//   lighthouse  URL Lighthouse audits instead of path (it refuses non-200 pages; preview serves /404.html with 200)
//
// To try a route without editing this file: EXTRA_ROUTES="/some/path/,/other/" npm test

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @typedef {{ path: string, noindex?: boolean, status?: number, lighthouse?: string }} Route */

// Posts are not listed here: the site's content is whatever the author has published (and may be empty of a kind, or of
// everything), so the post and tag pages are found in dist/ after the build. The archives, /latest/ and /tags/ always exist,
// with their empty states when there is nothing to list.
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
// `learn` is the Learning Hub (docs/LEARNING_HUB.md): /learn/ is noindex while it is empty, like an archive's empty state.
const KINDS = ['news', 'blog', 'vlogs', 'projects', 'repos', 'learn'];
const PER_GROUP = 2; // pages checked per kind (and per tag group), newest slugs first

/** Directory names under dist/<dir>/ that hold an index.html (a post or tag page; `page/` only holds numbered pages). */
function pagesIn(dir) {
  const base = join(dist, dir);
  if (!existsSync(base)) return [];
  return readdirSync(base, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(base, e.name, 'index.html')))
    .map((e) => e.name)
    .sort()
    .reverse();
}

/** Numbered archive pages (`/blog/page/2/`) exist once an archive has more than a page of posts: check the first of each. */
const secondPages = ['latest', ...KINDS].filter((dir) => existsSync(join(dist, dir, 'page', '2', 'index.html')));

/** The post pages checked, per kind: `/blog/some-post/`. Empty when nothing is published. */
const postPaths = (kind) =>
  pagesIn(kind)
    .slice(0, PER_GROUP)
    .map((slug) => `/${kind}/${slug}/`);

/** Blog posts and news items: the pages built from ArticlePage (hero, table of contents, share row, prev/next). */
export const articlePaths = [...postPaths('blog'), ...postPaths('news')];

/** The articles with a featured image (an `.article-hero` behind the headline). */
export const heroPaths = articlePaths.filter((path) =>
  readFileSync(join(dist, path, 'index.html'), 'utf8').includes('class="article-hero"'),
);

/**
 * A listing (an archive, /latest/, /apps/, /tags/) is noindex while it has nothing to list, and indexable once it does, so
 * whether it is noindex is read from the build, not written here: `{ path, noindex: true }` for an empty one.
 */
const listing = (/** @type {string} */ path) => {
  const file = join(dist, path, 'index.html');
  const noindex = existsSync(file) && /<meta name="robots" content="[^"]*noindex/.test(readFileSync(file, 'utf8'));
  return noindex ? { path, noindex } : { path };
};

/** @type {Route[]} */
const routes = [
  { path: '/' },
  listing('/latest/'),
  ...KINDS.flatMap((kind) => [listing(`/${kind}/`), ...postPaths(kind).map((path) => ({ path }))]),
  ...secondPages.map((dir) => ({ path: `/${dir}/page/2/` })),
  { path: '/tools/' },
  { path: '/discord/' },
  listing('/apps/'), // noindex while no app is published (empty state); the layout variants are tested on /styleguide/apps/
  listing('/tags/'),
  ...pagesIn('tags')
    .slice(0, PER_GROUP)
    .map((tag) => ({ path: `/tags/${tag}/` })),
  // Every author page in dist/. One with no posts (Parallax, which writes notes, not posts, or a writing agent before its
  // first post) is noindex and out of the sitemap while it has none, so like a listing it is read from the build.
  ...pagesIn('authors')
    .reverse()
    .map((slug) => listing(`/authors/${slug}/`)),
  { path: '/about/' },
  { path: '/privacy/' },
  { path: '/ascent/' }, // R7: Ascent, the game (docs/ASCENT.md); the game itself is tested on /styleguide/ascent/
  { path: '/search/', noindex: true },
  // Built only while the waitlist is shown (on in Site settings, or a WAITLIST_PREVIEW=1 build): tests/waitlist.spec.js.
  ...(existsSync(join(dist, 'waitlist', 'remove', 'index.html')) ? [{ path: '/waitlist/remove/', noindex: true }] : []),
  // Any unknown path: `astro preview` serves dist/404.html with HTTP 404.
  { path: '/no-such-page/', status: 404, noindex: true, lighthouse: '/404.html' },
  { path: '/styleguide/', noindex: true },
  { path: '/styleguide/specimen/', noindex: true },
  { path: '/styleguide/article-components/', noindex: true },
  { path: '/styleguide/apps/', noindex: true }, // fixture for tests/apps.spec.js: the apps hub with 0, 1, 2 and 5 apps, one type and two
  { path: '/styleguide/author-empty/', noindex: true }, // fixture for tests/authors.spec.js: an author with no posts
  { path: '/styleguide/playable/', noindex: true }, // fixture for tests/playable.spec.js: a playable project with a fake play URL
  { path: '/styleguide/sections/', noindex: true }, // fixture: every page block (the About page's model), drawn by Sections
  { path: '/styleguide/listing/', noindex: true }, // fixture for tests/site-pages.spec.js: an archive with blocks above and below its list
  { path: '/styleguide/news-signals/', noindex: true }, // the seven news topics' pictures, for review (NewsSignal.astro)
  { path: '/styleguide/nav/', noindex: true }, // fixture for tests/site-settings.spec.js: the nav with every label renamed
  { path: '/styleguide/imagery/', noindex: true }, // prototype: three directions for article imagery over the real covers (docs/IMAGE_STYLE.md)
  { path: '/styleguide/imagery/v2/', noindex: true }, // prototype, round 2: variety, the editor's picker, the brand in the words, agent cards
  { path: '/styleguide/runner/', noindex: true }, // prototype for tests/runner.spec.js: the 404 page's game, mounted on the first key or tap (docs/RUNNER.md)
  { path: '/styleguide/ascent/', noindex: true }, // prototype for tests/ascent.spec.js: R7: Ascent with a debug readout, mounted on Play (docs/ASCENT.md)
  // fixtures for tests/post-sections.spec.js: one post per kind written as sections (tests/fixtures/posts/), drawn by the real post pages
  ...KINDS.map((kind) => ({ path: `/styleguide/posts/${kind}/`, noindex: true })),
  // fixtures for tests/learn.spec.js: the Learning Hub over the tests' entries (one per format), and each entry's page
  { path: '/styleguide/learn/', noindex: true },
  ...pagesIn('styleguide/learn').map((slug) => ({ path: `/styleguide/learn/${slug}/`, noindex: true })),
];

const extra = (process.env.EXTRA_ROUTES ?? '')
  .split(',')
  .map((p) => p.trim())
  .filter(Boolean)
  .map((path) => ({ path }));

export default [...routes, ...extra];
