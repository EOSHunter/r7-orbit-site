import { getEntry } from 'astro:content';
import { getAllPosts, getLearn } from '../src/lib/content-queries';
import { getAuthorMap } from '../src/lib/authors-queries';
import { filterPublished, sortByDateDesc, postUrl } from '../src/lib/content';
import { postsByAuthor, imagesByAgent } from '../src/lib/authors';
import { loadSitePage } from '../src/lib/site-pages-queries';

import { proofFor, squareSrcset } from './covers';
import { mark, order } from './marks';

export async function loadEdition() {
  const [home, about, posts, guides, authors] = await Promise.all([
    loadSitePage('home'),
    getEntry('pages', 'about'),
    getAllPosts(),
    getLearn(),
    getAuthorMap(),
  ]);
  const articles = filterPublished(posts);
  const lessons = filterPublished(guides);

  if (!about) throw new Error('Missing About page');
  const roster = about.data.sections.find((s) => s.type === 'team');
  if (!roster) throw new Error('Missing team');
  const all = sortByDateDesc([...articles, ...lessons]);
  const agents = order.map((slug, index) => {
    const person = authors.get(slug);
    const member = roster.members?.find((item) => item.author === slug);
    if (!person || !member) throw new Error('Missing profile or artwork for ' + slug);
    const illustrated = imagesByAgent(articles, person.name);
    const agent = {
      ...person,
      role: member.title,
      index,
      ...mark(slug),
      posts: postsByAuthor(all, slug),
      pictures: slug === 'pictor'
        ? all.filter(p => illustrated.includes(p) || proofFor(postUrl(p)))
        : illustrated,
    };
    authors.set(slug, agent);
    return agent;
  });
  const plates = (await Promise.all([
    { slug: 'hive-coding', section: 'Design' },
    { slug: 'poolrooms-return-3', section: 'Cinema' },
    { slug: 'r7-home-desktop', section: 'R7 Home' },
  ].map(async plate => {
    const proof = proofFor('/blog/' + plate.slug + '/');
    if (!proof) return [];
    return [{
      ...plate,
      alt: proof.alt,
      wide: proof.image.src,
      wideSet: proof.cover.srcset,
      wideAvif: proof.cover.avif,
      square: proof.square,
      squareSet: await squareSrcset(proof.squareImage, 'webp'),
      squareAvif: await squareSrcset(proof.squareImage, 'avif'),
      motion: proof.cover.motion,
      post: articles.find(p => p.collection === 'blog' && p.id === plate.slug),
    }];
  }))).flat();

  return { home, about, authors, articles, lessons, all, agents, roster, plates };
}
export type Edition = Awaited<ReturnType<typeof loadEdition>>;
export type Agent = Edition['agents'][number];
