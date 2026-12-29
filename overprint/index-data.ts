import { proofFor } from './covers';
import type { APIRoute } from 'astro';
import { loadEdition } from './edition';
import { publicSrcset } from '../src/lib/media-srcset';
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

// A result's picture is drawn 128px wide: the smallest copy that is sharp there on most screens.
const copyFor = (srcset = '') =>
  srcset.split(', ').map(copy => copy.split(' ')).find(([, width]) => parseInt(width) >= 256)?.[0];

// Fetched on first use. Only the visible matches request images, never a hover clip.
export const GET: APIRoute = async () => {
  const { agents, authors, all, plates } = await loadEdition();
  const cards = await toCards(all);
  const rows: Hit[] = await Promise.all(cards.map(async (c, i) => {
    const p = all[i];
    const author = c.author ? authors.get(c.author) : undefined;
    const photo = 'cover' in c ? c.cover : undefined;
    const plate = plates.find((m) => m.post?.id === p.id && p.collection === 'blog');
    const thumb = proofFor(c.href)?.thumb || plate?.wide || copyFor(photo?.srcset ?? (await publicSrcset(photo?.src))) || photo?.src;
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
  }));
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
