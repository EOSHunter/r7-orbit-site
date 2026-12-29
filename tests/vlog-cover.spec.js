import { readdirSync, readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

// A vlog's card and the player on its page show the same picture: the art made for it (overprint/covers.ts, Dec 17, 2026), or the
// post's cover on the card and its poster (a frame of the video) in the player where a vlog has no art.
const dir = new URL('../src/content/vlogs/', import.meta.url);
const field = (text, key) => text.match(new RegExp(String.raw`^${key}:\s*(\S+)`, 'm'))?.[1]?.replace(/^["']|["']$/g, '');
const vlogs = readdirSync(dir)
  .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
  .map((f) => ({ slug: f.replace(/\.mdx?$/, ''), text: readFileSync(new URL(f, dir), 'utf8') }))
  .filter((v) => !/^draft:\s*true/m.test(v.text))
  .map((v) => ({ ...v, cover: field(v.text, 'cover'), poster: field(v.text, 'poster') }))
  .filter((v) => v.cover && v.poster && v.cover !== v.poster);

test('a vlog card and the player on its page show the art made for it, else the cover and the poster', async ({ page }) => {
  test.skip(!vlogs.length, 'no published vlog with both a cover and a different poster');
  for (const v of vlogs) {
    await page.goto('/vlogs/');
    const card = page.locator(`a.card[href="/vlogs/${v.slug}/"]`).first();
    const picture = await card.locator('.card-media img').first().getAttribute('src');
    const art = /^\/_astro\/art\.[\w-]+\.webp$/.test(picture);
    if (!art) expect(picture, `${v.slug}: card picture`).toBe(v.cover);
    await page.goto(`/vlogs/${v.slug}/`);
    await expect(page.locator('.yt-poster').first(), `${v.slug}: player poster`).toHaveAttribute('src', art ? picture : v.poster);
  }
});
