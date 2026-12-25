// The verified Studio exports are local assets, keyed by the full story URL.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Cover } from '../src/lib/cards';

type Entry = { path: string; id: string; alt: string; credit: string; motionReady: boolean };
const index = import.meta.glob<Entry[]>('./prints/index.json', { eager: true, import: 'default' });
const wide = import.meta.glob<ImageMetadata>('./prints/*/art.webp', { eager: true, import: 'default' });
const squares = import.meta.glob<ImageMetadata>('./prints/*/square-art.webp', { eager: true, import: 'default' });
const media = import.meta.glob<string>('./prints/*/{art-card.webp,still.webp,hover.mp4,hover.webm}', {
  eager: true, import: 'default', query: '?url',
});

// The exports are 320, 800 and 1600 wide, and the 1600 is about 600 kB. The build adds a copy near a phone's card at 1x and one near
// it at 3x, so a phone never needs the largest.
const COPIES = [480, 1200];
const copiesOf = (src: ImageMetadata, widths: number[]) =>
  Promise.all(widths.map(async width => [width, (await getImage({ src, width, format: 'webp', quality: 80 })).src] as const));
const srcsetOf = (files: (readonly [number, string])[]) =>
  files.sort((a, b) => a[0] - b[0]).map(([width, src]) => `${src} ${width}w`).join(', ');

export const proofs = await Promise.all(Object.values(index).flat().map(async entry => {
  const base = './prints/' + entry.id + '/';
  const image = wide[base + 'art.webp'];
  const squareImage = squares[base + 'square-art.webp'];
  const thumb = media[base + 'art-card.webp'];
  const medium = entry.motionReady ? media[base + 'still.webp'] : undefined;
  const motion = entry.motionReady ? { mp4: media[base + 'hover.mp4'], webm: media[base + 'hover.webm'] } : undefined;
  if (!image || !squareImage || !thumb || (motion && (!motion.mp4 || !motion.webm || !medium))) throw Error('Incomplete local proof for ' + entry.path);
  const cover: Cover = {
    src: image.src, alt: entry.alt, width: image.width, height: image.height, motion,
    srcset: srcsetOf([[320, thumb], ...(medium ? [[800, medium] as const] : []), ...await copiesOf(image, COPIES), [image.width, image.src]]),
  };
  return { ...entry, image, square: squareImage.src, squareImage, thumb, medium, cover };
}));

const byRoute = new Map(proofs.map(p => [p.path, p]));
export const proofFor = (href: string) => byRoute.get(href);
const byImage = new Map(proofs.map(p => [p.image.src, p.cover.srcset]));
/** The copies of a piece of art, by its address, for a poster that is passed on as an address alone. */
export const artSrcset = (src?: string) => (src ? byImage.get(src) : undefined);
/** The square crop in the two sizes a phone needs: its column at 1x, and at 3x. */
export const squareSrcset = async (art: ImageMetadata) => srcsetOf([...await copiesOf(art, [480, 1080])]);
