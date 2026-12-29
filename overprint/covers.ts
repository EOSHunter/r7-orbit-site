// The verified Studio exports are local assets, keyed by the full story URL.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { CardData, Cover } from '../src/lib/cards';
import { publicAvif, publicSrcset } from '../src/lib/media-srcset';

type Entry = { path: string; id: string; alt: string; credit: string; motionReady: boolean };
const index = import.meta.glob<Entry[]>('./prints/index.json', { eager: true, import: 'default' });
const wide = import.meta.glob<ImageMetadata>('./prints/*/art.webp', { eager: true, import: 'default' });
const squares = import.meta.glob<ImageMetadata>('./prints/*/square-art.webp', { eager: true, import: 'default' });
const media = import.meta.glob<string>('./prints/*/{art-card.webp,still.webp,hover.mp4,hover.webm}', {
  eager: true, import: 'default', query: '?url',
});

// The exports are 320, 800 and 1600 wide, about 26, 110 and 600 kB. The build adds AVIF copies near a phone's card at 1x, 2x and 3x (about
// 12, 21 and 65 kB; 1200 is also a card on a large screen at 2x). The exports serve a browser without AVIF.
const COPIES = [480, 672, 1200];
// At this quality only the finest grain of the print is smoothed; dots and lines stay as drawn.
export const AVIF_QUALITY = 50;
const copiesOf = (src: ImageMetadata, format: 'avif' | 'webp', widths: number[]) =>
  Promise.all(widths.map(async width => [width, (await getImage({ src, width, format, quality: format === 'avif' ? AVIF_QUALITY : 60 })).src] as const));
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
    srcset: srcsetOf([[320, thumb], ...(medium ? [[800, medium] as const] : []), [image.width, image.src]]),
    avif: srcsetOf(await copiesOf(image, 'avif', COPIES)),
  };
  return { ...entry, image, square: squareImage.src, squareImage, thumb, medium, cover };
}));

const byRoute = new Map(proofs.map(p => [p.path, p]));
export const proofFor = (href: string) => byRoute.get(href);
/**
 * The picture of the card a list opens with, for PreloadCover: the largest thing in a phone's first screen. The art has AVIF copies; a cover
 * from public/media is given them here, on the card too, so both ask for the same file. The card is then drawn with `priority`.
 */
export async function openingCover(card: CardData | undefined): Promise<Cover | undefined> {
  const art = card && proofFor(card.href)?.cover;
  if (art || !card || !('cover' in card) || !card.cover) return art;
  card.cover = { ...card.cover, avif: await publicAvif(card.cover.src) };
  return card.cover;
}
const byImage = new Map(proofs.map(p => [p.image.src, p]));
/** The copies of a poster, a picture across the page that is passed on as an address alone: of the art, or a file from public/. */
export async function posterCopies(src: string): Promise<Pick<Cover, 'srcset' | 'avif'>> {
  const proof = byImage.get(src);
  return proof
    ? { srcset: proof.cover.srcset, avif: srcsetOf(await copiesOf(proof.image, 'avif', [672, 1200, proof.image.width])) }
    : { srcset: await publicSrcset(src) };
}
/** The square crop in the sizes a phone needs: its column at 1x, 2x and 3x. */
export const squareSrcset = async (art: ImageMetadata, format: 'avif' | 'webp') => srcsetOf(await copiesOf(art, format, [480, 672, 1080]));
