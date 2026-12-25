import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { describe, expect, it } from 'vitest';
import { rehypeMediaPictures } from './rehype-media.mjs';

async function render(markdown: string, copies: boolean): Promise<string> {
  const processor = await createMarkdownProcessor({ rehypePlugins: [[rehypeMediaPictures, { copies }]] });
  return (await processor.render(markdown)).code;
}

// The brand's own picture, always in public/: 1200 x 630.
const PICTURE = '![The mark](/og-default.png)';

describe('a picture from public/ in a body', () => {
  it('has its size and waits until it is near the screen', async () => {
    const html = await render(PICTURE, false);
    expect(html).toMatch(/width="1200" height="630"/);
    expect(html).toMatch(/loading="lazy"/);
    expect(html).not.toMatch(/srcset/);
  });
  it('offers the small copies in the built site and keeps the original as src', async () => {
    const html = await render(PICTURE, true);
    expect(html).toMatch(/src="\/og-default\.png"/);
    expect(html).toMatch(/srcset="\/og-default\.160w\.webp 160w, \/og-default\.480w\.webp 480w, [^"]*\/og-default\.1200w\.webp 1200w"/);
    expect(html).toMatch(/sizes="[^"]+"/);
  });
  it('leaves a drawing and a missing file alone', async () => {
    for (const src of ['/favicon.svg', '/media/not-there.png']) {
      expect(await render(`![x](${src})`, true)).toMatch(new RegExp(`<img src="${src.replace('.', '\\.')}" alt="x">`));
    }
  });
});
