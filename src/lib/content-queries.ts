// Astro-bound loaders: read the collections, apply the draft / future-date rules, and warn about content problems.
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  bodyConflict,
  contentWarnings,
  filterPublished,
  sortByDateDesc,
  type CollectionName,
  type Post,
  type PostData,
} from './content';
import { getAuthors } from './authors-queries';
import { unknownAuthorErrors } from './authors';
import { selectApps } from './apps';
import { duplicateGuideErrors, reservedSlugErrors, type LearnPost } from './learn';

type Entry<C extends CollectionName> = CollectionEntry<C>;
/** A collection entry in the shape the pure helpers take; `entry` is what `render()` needs. */
export type SitePost<C extends CollectionName = CollectionName> = Post<Entry<C>['data'] & PostData> & {
  entry: Entry<C>;
};

// `learn` is not here yet: the Learning Hub's entries join /latest/, the main feed and the sitemap in its phase 2 (docs/LEARNING_HUB.md),
// tips left out. Until then they are read by getLearn() alone.
const NAMES: CollectionName[] = ['news', 'blog', 'vlogs', 'projects', 'repos'];
let warned = false;

function toPost<C extends CollectionName>(collection: C, entry: Entry<C>): SitePost<C> {
  return { collection, id: entry.id, data: entry.data as Entry<C>['data'] & PostData, body: entry.body, entry };
}

/** What stops the build in a list of entries: an author that does not exist, a post with both sections and a Markdown body. */
async function entryProblems<C extends CollectionName>(posts: SitePost<C>[]): Promise<string[]> {
  return [
    ...unknownAuthorErrors(posts, (await getAuthors()).map((a) => a.slug)),
    ...posts.flatMap((post) => bodyConflict(post.entry.filePath ?? `${post.collection}/${post.id}`, post) ?? []),
  ];
}

/** Published posts of one kind, newest first. In `astro dev`, drafts and scheduled posts are included. */
export async function getPosts<C extends CollectionName>(collection: C): Promise<SitePost<C>[]> {
  const entries = (await getCollection(collection)) as Entry<C>[];
  const posts = entries.map((entry) => toPost(collection, entry));
  // Every entry, drafts included: a mistyped author or a post written two ways is an error now, not the day the post goes live.
  const problems = await entryProblems(posts);
  if (problems.length) throw new Error(problems.join('\n'));
  return sortByDateDesc(filterPublished(posts, { includeUnpublished: import.meta.env.DEV }));
}

/** Where the tests' fixture posts of each kind are read from (src/content.config.ts, tests/fixtures/posts/<kind>/). */
const FIXTURES = {
  news: 'fixtureNews',
  blog: 'fixtureBlog',
  vlogs: 'fixtureVlogs',
  projects: 'fixtureProjects',
  repos: 'fixtureRepos',
  learn: 'fixtureLearn',
} as const satisfies Record<CollectionName, string>;

/**
 * The tests' fixture posts of one kind (tests/fixtures/posts/<kind>/), shaped like the real ones and checked by the same rules, newest
 * first, drafts and future-dated ones left out. Only /styleguide/posts/ reads them: they are never listed, fed or indexed with the site.
 */
export async function getFixturePosts<C extends CollectionName>(kind: C): Promise<SitePost<C>[]> {
  // The fixture collections use the real kind's schema, so their entries have its shape; only the collection's name differs.
  const entries = (await getCollection(FIXTURES[kind])) as unknown as Entry<C>[];
  const posts = entries.map((entry) => toPost(kind, entry));
  const problems = await entryProblems(posts);
  if (problems.length) throw new Error(problems.join('\n'));
  return sortByDateDesc(filterPublished(posts));
}

/** Published posts of every kind, newest first. Warns once per build about content problems. */
export async function getAllPosts(): Promise<SitePost[]> {
  const all = (await Promise.all(NAMES.map((name) => getPosts(name)))).flat() as SitePost[];
  if (!warned) {
    warned = true;
    for (const warning of contentWarnings(all)) console.warn(`[content] ${warning}`);
  }
  return sortByDateDesc(all);
}

/** Published apps (projects with a playUrl) in hub order: `order`, then newest. Goes through the same draft / scheduled rules as every list. */
export async function getApps(): Promise<SitePost<'projects'>[]> {
  return selectApps(await getPosts('projects'), { includeUnpublished: import.meta.env.DEV });
}

/** Published Learning Hub entries, newest first (docs/LEARNING_HUB.md). Stops the build on a slug the hub keeps for its own pages
 *  and on a second guide to the same tool; drafts count for both, so the problem shows before the entry goes live. */
export async function getLearn(): Promise<SitePost<'learn'>[]> {
  const everyEntry = ((await getCollection('learn')) as Entry<'learn'>[]).map((entry) => toPost('learn', entry));
  const problems = [...reservedSlugErrors(everyEntry), ...duplicateGuideErrors(everyEntry as unknown as LearnPost[])];
  if (problems.length) throw new Error(problems.join('\n'));
  return getPosts('learn');
}
