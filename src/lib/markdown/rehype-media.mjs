// A picture from public/ in a post's body (`![...](/media/...)`): its size, so nothing moves when it loads; lazy, since the body is
// below the first screen; and in the built site the WebP copies scripts/media.mjs makes (../media-rules.mjs, "Smaller copies"), so a
// phone does not download the original. A picture from src/assets/ gets all of this from Astro.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';
import { VARIANT_SOURCE_EXTENSIONS, extensionOf, variantPath, variantWidths } from '../media-rules.mjs';

/** The reading column (--w-prose, 44rem) and, on a phone, the page less its gutters. */
const SIZES = '(min-width: 780px) 704px, 92vw';

const picturesIn = (node) => [
  ...(node.type === 'element' && node.tagName === 'img' ? [node] : []),
  ...(node.children ?? []).flatMap(picturesIn),
];

/** `copies`: whether the site being made will have the copies (a build, not `astro dev`). */
export function rehypeMediaPictures({ copies = process.env.NODE_ENV === 'production', root = 'public' } = {}) {
  return async (tree) => {
    for (const { properties } of picturesIn(tree)) {
      const src = String(properties.src ?? '');
      const file = join(process.cwd(), root, src);
      if (!src.startsWith('/') || src.startsWith('//') || !VARIANT_SOURCE_EXTENSIONS.includes(extensionOf(src)) || !existsSync(file)) continue;
      const { width, height } = await imageMetadata(new Uint8Array(await readFile(file)), src);
      const widths = copies ? variantWidths(width) : [];
      properties.width ??= width;
      properties.height ??= height;
      properties.loading ??= 'lazy';
      properties.decoding ??= 'async';
      if (!widths.length || properties.srcSet) continue;
      properties.srcSet = widths.map((w) => `${variantPath(src, w)} ${w}w`).join(', ');
      properties.sizes ??= SIZES;
    }
  };
}
