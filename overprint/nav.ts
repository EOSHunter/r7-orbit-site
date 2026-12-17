import { postUrl } from '../src/lib/content';
import { plainTitle } from '../src/lib/text';
import type { Edition } from './edition';

// A deliberately small subset of the tags the archive filters already recognise.
const topics = {
  blog: [
    ['r7-orbit', 'R7 Orbit'],
    ['r7-home', 'R7 Home'],
    ['games', 'Games'],
    ['smart-home', 'Smart home'],
    ['godot', 'Godot'],
  ],
  news: [
    ['ai-agents', 'AI agents'],
    ['security', 'Security'],
    ['ai-policy', 'AI policy'],
    ['anthropic', 'Anthropic'],
    ['google', 'Google'],
    ['nvidia', 'NVIDIA'],
  ],
};
export function sections(edition: Edition) {
  const children = (kind: keyof typeof topics) =>
    topics[kind].flatMap(([tag, label]) => {
      const count = edition.articles.filter((post) => post.collection === kind && post.data.tags.includes(tag)).length;
      return count >= 2 ? [{ href: '/' + kind + '/?tag=' + tag, label, count }] : [];
    });
  const projects = edition.articles.filter((p) => p.collection === 'projects');
  const lists: Record<string, { label: string; items: { label: string; href: string; count?: number }[] }> = {
    '/blog/': { label: 'Topics', items: children('blog') },
    '/news/': { label: 'Topics', items: children('news') },
    '/projects/': {
      label: 'Recent projects',
      items: projects
        .slice(0, 4)
        .map((p) => ({ href: postUrl(p), label: plainTitle(p.data.title) }))
        .concat([{ label: 'Playable apps', href: '/apps/' }]),
    },
  };
  return lists;
}
