// Draws R7 Trash Day's cover, its hover clip and its share image from this folder's own art.
//   node overprint/trash/make-art.mjs   (needs ffmpeg and Playwright's Chromium, or CHANNEL=msedge)
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const media = here('../../public/media/');
const [paper, key, red, cobalt, yellow, mint, stock] = ['#F4EEDB', '#14191A', '#FA4224', '#214ADB', '#FFCF51', '#61D6C5', '#FFFBEF'];
const bin = readFileSync(here('bin.svg'), 'utf8');
const inner = bin.replace(/^<svg[^>]*>|<\/svg>$/g, '');

// A cut-out: a paper edge, then the ink outline and the fills.
const cut = (shapes) => `<g fill="${paper}" stroke="${paper}" stroke-width="44" stroke-linejoin="round" stroke-linecap="round">${shapes.replace(/ (fill|stroke|stroke-width)="[^"]*"/g, '')}</g><g stroke="${key}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round">${shapes}</g>`;
const items = [
  cut(`<path d="M-78-100H36l46 46V100H-78Z" fill="${stock}"/><path d="M36-100v46h46Z" fill="${yellow}"/><path d="M-42-26H44M-42 14H44M-42 54H10" fill="none"/>`),
  cut(`<path d="M-120-70h78l24 28H120V84H-120Z" fill="${yellow}"/><path d="M-120-14H120" fill="none"/>`),
  cut(`<path d="M-58-128H58V128H-58Z" fill="${key}"/>`) +
    [-92, -30, 32, 94].map((y) => `<path d="M-30 ${y - 22}h60v44h-60Z" fill="${y % 4 ? stock : mint}"/><path d="M-48 ${y - 16}h8v12h-8ZM-48 ${y + 6}h8v12h-8ZM40 ${y - 16}h8v12h-8ZM40 ${y + 6}h8v12h-8Z" fill="${stock}"/>`).join(''),
  cut(`<path d="M-86-62H86q44 0 54 60l12 62q6 40-26 40-18 0-34-22L70 48H-70l-22 30q-16 22-34 22-32 0-26-40l12-62q10-60 54-60Z" fill="${red}"/><path d="M-78-24v44M-100-2h44" fill="none" stroke-width="17"/><circle cx="68" cy="-16" r="12" fill="${yellow}"/><circle cx="94" cy="12" r="12" fill="${stock}"/>`),
  cut(`<path d="M0-104 94-52V52L0 104-94 52V-52Z" fill="${cobalt}"/><path d="M0-104 94-52 0 0-94-52Z" fill="${stock}"/><path d="M0 0 94-52V52L0 104Z" fill="${mint}"/>`),
  cut(`<path d="M-78-100H36l46 46V100H-78Z" fill="${stock}"/><path d="M36-100v46h46Z" fill="${red}"/><path d="M-14-20-44 12l30 32M22-20 52 12 22 44" fill="none"/>`),
];
const starts = [240, 1700, 620, 1420, 60, 330];
const order = [0.45, 0.28, 0.95, 0.62, 0.12, 0.78];

/** One frame of the loop, t from 0 to 1. The first is the cover. */
function frame(t) {
  const bump = Math.max(0, ...order.map((o) => 1 - Math.abs(((o + t) % 1) - 0.93) / 0.07));
  const lid = -15 - 13 * bump;
  const falling = items.map((item, i) => {
    const p = (order[i] + t) % 1;
    const ease = p * p * (3 - 2 * p);
    const x = starts[i] + (985 - starts[i]) * ease;
    const y = -190 + 780 * p ** 1.12;
    return `<g transform="translate(${x} ${y}) rotate(${(i % 2 ? -1 : 1) * (p * 150 - 62)}) scale(${1.02 - 0.3 * p ** 4})">${item}</g>`;
  });
  const angle = Math.PI * (0.13 + 2 * t);
  const [dx, dy] = [Math.cos(angle) * 850, Math.sin(angle) * 215];
  const ring = (half) => `<g clip-path="url(#${half})"><g transform="translate(960 640) rotate(-9)" fill="none"><ellipse rx="850" ry="215" stroke="${key}" stroke-width="30"/><ellipse rx="850" ry="215" stroke="${stock}" stroke-width="13"/></g></g>`;
  const dot = `<g transform="translate(960 640) rotate(-9)"><circle cx="${dx}" cy="${dy}" r="35" fill="${red}" stroke="${key}" stroke-width="13"/></g>`;
  const front = dy > 0;
  const rays = Array.from({ length: 9 }, (_, i) => {
    const [a, b] = [i * 40 - 6, i * 40 + 13].map((d) => (d * Math.PI) / 180);
    return `<path d="M960 520 ${960 + Math.cos(a) * 1500} ${520 + Math.sin(a) * 1500} ${960 + Math.cos(b) * 1500} ${520 + Math.sin(b) * 1500}Z"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><defs>
    <pattern id="half" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="11" cy="11" r="6" fill="${key}"/></pattern>
    <clipPath id="back"><path d="M0 0H1920V498L0 802Z"/></clipPath><clipPath id="near"><path d="M0 1080V802L1920 498V1080Z"/></clipPath>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".9" intercept="-.2"/></feComponentTransfer></filter></defs>
    <path d="M0 0H1920V1080H0Z" fill="${mint}"/><g fill="${paper}" opacity=".62">${rays}</g>
    <path d="M0 868Q420 790 960 836T1920 800V1080H0Z" fill="${cobalt}" stroke="${key}" stroke-width="13"/>
    <path d="M0 960Q500 900 960 930T1920 905V1080H0Z" fill="url(#half)" opacity=".5"/>
    <circle cx="960" cy="520" r="405" fill="${yellow}" stroke="${key}" stroke-width="13"/><path d="M1290 285A405 405 0 0 1 700 830 440 440 0 0 0 1290 285Z" fill="url(#half)" opacity=".85"/>
    ${ring('back')}${front ? '' : dot}${falling.join('')}
    <ellipse cx="985" cy="1000" rx="330" ry="34" fill="${key}"/>
    <g transform="translate(${960 - 345} ${bump * 10 + 316}) scale(1.35)">${inner.replaceAll('rotate(-15 96 150)', `rotate(${lid} 96 150)`)}</g>
    ${ring('near')}${front ? dot : ''}
    <path d="M0 0H1920V1080H0Z" filter="url(#grain)" opacity=".13" style="mix-blend-mode:multiply"/></svg>`;
}

const share = () => {
  const plate = readFileSync(here('../brand/plate.ttf')).toString('base64');
  const mark = readFileSync(here('../../public/assets/r7-mark-ink.svg')).toString('base64');
  const computer = readFileSync(here('computer.svg')).toString('base64');
  const dot = 'M4 0H28V4H32V32H28V36H4V32H0V4H4Z';
  return `<style>@font-face{font-family:P;src:url(data:font/ttf;base64,${plate})}body{margin:0;background:${paper};width:1200px;height:630px;position:relative;font:150px/.94 P;color:${key};overflow:hidden}*{box-sizing:border-box}
    h1{position:absolute;left:64px;top:112px;margin:0;font:inherit}h1 b{font-weight:400;color:${red}}.m{position:absolute;left:64px;top:52px;height:44px}.p{position:absolute;left:64px;bottom:44px;margin:0;font:38px/1.1 P}.a{position:absolute;right:30px;top:88px;width:630px;height:479px}.a>*{position:absolute;width:100%;height:100%;left:0;top:0}.a .c{width:36%;height:auto;left:63%;top:51%}</style>
    <img class="m" src="data:image/svg+xml;base64,${mark}"><h1>R7<br>TRASH<br><b>DAY</b></h1><p class="p">FREE FOR WINDOWS</p>
    <div class="a"><img src="data:image/svg+xml;base64,${computer}"><svg viewBox="0 0 710 540" style="overflow:visible"><g transform="rotate(-7 345 269)" fill="${stock}"><g transform="translate(13 -8)"><g transform="translate(24 -10)"><path transform="translate(255 184)" d="${dot}"/><path transform="translate(357 184)" d="${dot}"/></g><path d="M308 244h28v9h9v17h-9v9h-28v-9h-9v-17h9zM310 254v15h24v-15z" fill-rule="evenodd"/></g></g>
    <g transform="translate(560 118) rotate(24) scale(.42)">${items[0]}</g></svg><img class="c" src="data:image/svg+xml;base64,${Buffer.from(bin).toString('base64')}"></div>`;
};

const browser = await chromium.launch({ channel: process.env.CHANNEL });
const shoot = async (html, width, height, scale = 1) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const picture = await page.screenshot();
  await page.close();
  return picture;
};
const wrap = (svg) => `<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`;
const out = join(media, 'projects/r7-trash-day/');
const clip = join(media, 'motion/project-r7-trash-day/');
mkdirSync(out, { recursive: true });
mkdirSync(clip, { recursive: true });
await sharp(await shoot(wrap(frame(0)), 1920, 1080)).webp({ quality: 86 }).toFile(out + 'cover.webp');
await sharp(await shoot(share(), 1200, 630)).jpeg({ quality: 90 }).toFile(out + 'share.jpg');
if (!process.argv.includes('--stills')) {
  const frames = 120;
  const folder = mkdtempSync(join(tmpdir(), 'trash-'));
  const next = Array.from({ length: frames }, (_, i) => i);
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
      for (let i = next.shift(); i !== undefined; i = next.shift()) {
        await page.setContent(wrap(frame(i / frames)));
        await page.screenshot({ path: join(folder, String(i).padStart(3, '0') + '.png') });
      }
    }),
  );
  const input = ['-y', '-v', 'error', '-framerate', '30', '-i', join(folder, '%03d.png'), '-an', '-pix_fmt', 'yuv420p'];
  execFileSync('ffmpeg', [...input, '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-movflags', '+faststart', clip + 'hover.mp4']);
  execFileSync('ffmpeg', [...input, '-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1', clip + 'hover.webm']);
  rmSync(folder, { recursive: true });
}
await browser.close();
