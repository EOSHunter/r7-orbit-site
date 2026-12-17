// The verified Studio exports are local assets, keyed by the full story URL.
import type { ImageMetadata } from 'astro';
import type { Cover } from '../src/lib/cards';

type Entry = { path: string; id: string; alt: string; credit: string; motionReady: boolean };
const index = import.meta.glob<Entry[]>('./prints/index.json', { eager: true, import: 'default' });
const wide = import.meta.glob<ImageMetadata>('./prints/*/art.webp', { eager: true, import: 'default' });
const media = import.meta.glob<string>('./prints/*/{art-card.webp,square-art.webp,still.webp,hover.mp4,hover.webm}', {
  eager: true, import: 'default', query: '?url',
});

export const proofs = Object.values(index).flat().map(entry => {
  const base = './prints/' + entry.id + '/';
  const image = wide[base + 'art.webp'];
  const square = media[base + 'square-art.webp'];
  const thumb = media[base + 'art-card.webp'];
  const medium = entry.motionReady ? media[base + 'still.webp'] : undefined;
  const motion = entry.motionReady ? { mp4: media[base + 'hover.mp4'], webm: media[base + 'hover.webm'] } : undefined;
  if (!image || !square || !thumb || (motion && (!motion.mp4 || !motion.webm || !medium))) throw Error('Incomplete local proof for ' + entry.path);
  const cover: Cover = {
    src: image.src, alt: entry.alt, width: image.width, height: image.height, motion,
    srcset: [thumb + ' 320w', medium && medium + ' 800w', image.src + ' ' + image.width + 'w'].filter(Boolean).join(', '),
  };
  return { ...entry, image, square, thumb, medium, cover };
});

const byRoute = new Map(proofs.map(p => [p.path, p]));
export const proofFor = (href: string) => byRoute.get(href);
