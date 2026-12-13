// Editorial selections for the homepage. Resolve them against the site's published
// collections so titles, reading times, credits, artwork and destinations follow the posts.
import { toAppCard } from '../../lib/app-cards';
import { getAuthorMap } from '../../lib/authors-queries';
import { filterPublished, seriesFor, type Post } from '../../lib/content';
import { getApps, getLearn, getPosts } from '../../lib/content-queries';
import { toCards } from '../../lib/post-cards';

const featureId = '715-am';
const chapterNames: Record<string, string> = {
  '715-am': 'Origins',
  '715-am-poolrooms': 'Poolrooms',
  '715-am-office': 'Office',
  '715-am-mall': 'Mall',
  '715-am-school': 'School',
  '715-am-hills': 'Hills',
};

// The project-specific fields are checked in content-schemas.ts.
interface ProjectArt {
  shareImage?: string;
  shareImageAlt?: string;
  gallery: { src: string; alt: string; caption?: string }[];
}

function select<T extends Post>(posts: T[], ids: string[]) {
  return ids.flatMap((id) => posts.find((p) => p.id === id) ?? []);
}

export async function getEdition() {
  const [apps, blog, learn, authors] = await Promise.all([
    getApps().then((items) => filterPublished(items)),
    getPosts('blog').then((items) => filterPublished(items)),
    getLearn().then((items) => filterPublished(items)),
    getAuthorMap(),
  ]);
  const project = apps.find((app) => app.id === featureId);
  const story = blog.find((post) => post.id === featureId);
  const series = story && seriesFor(story, blog);
  // An editor can unpublish the project or a chapter without blocking the rest of the site.
  const game = project && toAppCard(project);
  const art = project?.data as unknown as ProjectArt | undefined;
  const shots = [
    ...(art?.shareImage && art.shareImageAlt
      ? [{ src: art.shareImage, alt: art.shareImageAlt, caption: 'Poolrooms' }]
      : []),
    ...(art?.gallery ?? []).slice(0, 3).map((shot) => ({ ...shot, caption: shot.caption ?? shot.alt })),
  ];
  if (!shots.length && game?.cover) {
    shots.push({ src: game.cover.src, alt: game.cover.alt, caption: game.title });
  }
  const [parts, journal] = await Promise.all([
    toCards(series?.posts ?? []),
    toCards(
      select(blog, [
        'how-duck-hunter-was-built',
        'r7-home-desktop',
        'how-an-ai-agent-makes-on-brand-imagery-with-r7-orbit-studio',
      ]),
    ),
  ]);
  return {
    game,
    shots,
    series: series?.name,
    parts: series ? parts.map((card, i) => ({ ...card, label: chapterNames[series.posts[i].id] ?? card.title })) : [],
    authors,
    journal,
    lessons: select(learn, ['install-claude-code-windows', 'claude-md-project-rules', 'claude-code-headless']),
  };
}
