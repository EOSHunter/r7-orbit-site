// Draws the Discord page's share image, public/media/discord/share.jpg, from the page's own artwork.
//   node overprint/discord/make-share.mjs   (needs Playwright's Chromium, or CHANNEL=chrome)
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { crowd } from './crowd.ts';

const file = (path) => fileURLToPath(new URL(path, import.meta.url));
const data = (path, type) => `data:${type};base64,` + readFileSync(file(path)).toString('base64');
const brand = readFileSync(file('../brand/system.css'), 'utf8')
  .replace('./plate.ttf', data('../brand/plate.ttf', 'font/ttf'))
  .replace('./plex-mono-core.woff2', data('../brand/plex-mono-core.woff2', 'font/woff2'));

const browser = await chromium.launch({ channel: process.env.CHANNEL });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.setContent(`<style>${brand}
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; }
  body > * { position: absolute; }
  .name { left: 53px; top: 40px; display: flex; align-items: center; gap: 18px; font: 400 60px/1 var(--op-type); }
  .name img { width: 52px; }
  .op-label { font-size: 21px; }
  h1.op-display { left: 53px; top: 190px; font-size: 134px; line-height: 1; white-space: nowrap; }
  h1 span { color: var(--op-signal); }
  svg { left: 570px; top: 100px; width: 600px; overflow: visible; }
</style><body class="op">
  <div class="name"><img src="${data('../../public/assets/r7-mark-ink.svg', 'image/svg+xml')}" alt="">R7 ORBIT</div>
  <p class="op-label" style="right:53px;top:62px">r7orbit.io/discord</p>
  <svg viewBox="0 0 710 540">${crowd('share')}</svg>
  <h1 class="op-display">Join the<br><span>Discord</span></h1>
  <p class="op-label" style="left:53px;bottom:40px">Games, apps and art made with AI</p>
</body>`);
await page.evaluate(() => document.fonts.ready);
mkdirSync(file('../../public/media/discord/'), { recursive: true });
await sharp(await page.screenshot())
  .resize(1200, 630)
  .jpeg({ quality: 88, chromaSubsampling: '4:4:4' })
  .toFile(file('../../public/media/discord/share.jpg'));
await browser.close();
