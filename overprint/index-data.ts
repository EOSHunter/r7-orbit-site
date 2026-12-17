import { proofFor } from './covers';
import type { APIRoute } from 'astro';
import { loadEdition } from './edition';
import { toCards } from '../src/lib/post-cards';
import { plainTitle, longDate } from '../src/lib/text';

export interface Hit {
  type: string;
  title: string;
  href: string;
  date: string;
  extra: string;
  thumbnail: string;
  portrait: boolean;
}

// Fetched on first use. Only the visible matches request images, never a hover clip.
export const GET: APIRoute = async () => {
  const { agents, authors, all, plates } = await loadEdition();
  const cards = await toCards(all);
  const rows: Hit[] = cards.map((c, i) => {
    const p = all[i];
    const author = c.author ? authors.get(c.author) : undefined;
    const photo = 'cover' in c ? c.cover : undefined;
    const plate = plates.find((m) => m.post?.id === p.id && p.collection === 'blog');
    const thumb = proofFor(c.href)?.thumb || plate?.wide || photo?.srcset?.split(', ')[0]?.split(' ')[0] || photo?.src;
    return {
      title: plainTitle(c.title),
      href: c.href,
      date: longDate(c.date),
      type: p.collection,
      extra: [
        c.summary,
        author?.name,
        ...(c.tags ?? []),
        ...(c.kind === 'learn' ? c.tools : []),
        ...(c.kind === 'project' ? (c.stack ?? []) : []),
      ]
        .filter(Boolean)
        .join(' '),
      thumbnail: thumb || author?.avatar || '/assets/r7-mark-ink.svg',
      portrait: !thumb,
    };
  });
  rows.push(
    ...agents.map((a) => ({
      type: 'agents',
      title: a.name,
      date: a.role,
      href: a.path,
      extra: a.role + ' ' + a.subtitle + ' ' + a.bio,
      thumbnail: a.avatar,
      portrait: true,
    })),
  );
  return Response.json(rows, { headers: { 'Cache-Control': 'no-store' } });
};
