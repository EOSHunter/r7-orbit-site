// The Discord artwork: a speech bubble with a pixel face, and four smaller ones answering it. Used by the homepage, the
// Discord page and its share image (make-share.mjs), so it is plain SVG text.
import { FACES, pixels, type FaceName } from './faces.ts';

interface Bubble {
  face: FaceName;
  /** Middle of the bubble in the 710 x 540 drawing. */
  x: number;
  y: number;
  size: number;
  turn: number;
  /** The corner the tail points to. */
  tail: 'left' | 'right';
}

/** The big bubble first. */
export const CROWD: Bubble[] = [
  { face: 'smile', x: 352, y: 252, size: 252, turn: -6, tail: 'left' },
  { face: 'laugh', x: 590, y: 122, size: 122, turn: 9, tail: 'left' },
  { face: 'love', x: 118, y: 148, size: 112, turn: -11, tail: 'right' },
  { face: 'wow', x: 594, y: 384, size: 134, turn: -7, tail: 'left' },
  { face: 'sideeye', x: 122, y: 398, size: 104, turn: 8, tail: 'right' },
];

/** A square sheet with a tail at the bottom, around 0,0. */
function outline(size: number, tail: Bubble['tail']) {
  const [h, r, t] = [size / 2, size * 0.09, size * 0.2];
  const side = tail === 'left' ? -1 : 1;
  const foot =
    side < 0
      ? `H${-h + t * 1.9}L${-h + t * 0.35} ${h + t}L${-h + t * 0.75} ${h}`
      : `H${h - t * 0.75}L${h - t * 0.35} ${h + t}L${h - t * 1.9} ${h}`;
  return `M${-h + r} ${-h}H${h - r}Q${h} ${-h} ${h} ${-h + r}V${h - r}Q${h} ${h} ${h - r} ${h}${foot}H${-h + r}Q${-h} ${h} ${-h} ${h - r}V${-h + r}Q${-h} ${-h} ${-h + r} ${-h}Z`;
}

function bubble({ face, x, y, size, turn, tail }: Bubble, i: number, id: string) {
  const shape = outline(size, tail);
  const [ink, drop] = i ? [4.5, 9] : [6, 18];
  const glass = size * 0.86;
  return `<g transform="translate(${x} ${y}) rotate(${turn})"><g class="bubble" data-bubble="${i}">
    <path d="${shape}" transform="translate(${drop} ${drop})" fill="var(--op-key)" stroke="var(--op-key)" stroke-width="${ink}" stroke-linejoin="round"/>
    <path d="${shape}" fill="var(--op-stock)" stroke="var(--op-key)" stroke-width="${ink}" stroke-linejoin="round"/>
    <rect data-screen x="${-glass / 2}" y="${-glass / 2}" width="${glass}" height="${glass}" fill="${FACES[face].screen}" stroke="var(--op-key)" stroke-width="${ink * 0.6}"/>
    ${i ? '' : `<rect x="${-glass / 2}" y="${-glass / 2}" width="${glass}" height="${glass}" fill="url(#${id}-lines)"/>`}
    <g data-face transform="scale(${glass / 16}) translate(-8 -8)">${pixels(face)}</g>
  </g></g>`;
}

/** The whole drawing. `id` keeps its patterns apart when a page has two. */
export function crowd(id: string): string {
  const rings = Array.from(
    { length: 8 },
    (_, i) => `<ellipse cx="353" cy="269" rx="${350 - i * 7}" ry="${134 - i * 7}"/>`,
  ).join('');
  const cross = [
    [14, 15],
    [696, 15],
    [14, 525],
    [696, 525],
  ]
    .map(([x, y]) => `M${x - 13} ${y}h26M${x} ${y - 13}v26`)
    .join('');
  return `<defs>
    <pattern id="${id}-dots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.5" cy="3.5" r="1.22" fill="var(--op-key)"/></pattern>
    <pattern id="${id}-lines" width="3" height="5" patternUnits="userSpaceOnUse"><path d="M0 4.4H3" stroke="var(--op-night)" stroke-width="1.1" opacity=".34"/></pattern>
  </defs>
  <path d="${cross}" stroke="var(--op-key)" stroke-width="2.5"/>
  <path fill="url(#${id}-dots)" d="M96 116h520v320H96z"/>
  <circle cx="356" cy="262" r="226" fill="var(--op-signal)"/>
  <g transform="rotate(-21 353 269)" fill="none" stroke="var(--op-key)" stroke-width="3.6">${rings}</g>
  ${CROWD.map((b, i) => bubble(b, i, id)).join('')}`;
}
