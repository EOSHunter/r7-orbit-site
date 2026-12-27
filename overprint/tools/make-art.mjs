// Draws the covers, hover clips and share images of the apps on the Tools page, from the same drawings the apps use (art/).
//   node overprint/tools/make-art.mjs [name] [--stills]   (needs ffmpeg and Playwright's Chromium, or CHANNEL=msedge)
// R7 Trash Day has its own: ../trash/make-art.mjs.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import clapper from './art/clapper.js';
import spool from './art/spool.js';
import light from './art/switch.js';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const media = here('../../public/media/');
const [paper, key, red, cobalt, yellow, mint, stock] = [
  '#F4EEDB',
  '#14191A',
  '#FA4224',
  '#214ADB',
  '#FFCF51',
  '#61D6C5',
  '#FFFBEF',
];
const ease = (v) => ((c) => c * c * (3 - 2 * c))(Math.min(1, Math.max(0, v)));

// A cut-out: a paper edge, then the ink outline and the fills.
const cut = (shapes) =>
  `<g fill="${paper}" stroke="${paper}" stroke-width="44" stroke-linejoin="round" stroke-linecap="round">${shapes.replace(/ (fill|stroke|stroke-width)="[^"]*"/g, '')}</g><g stroke="${key}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round">${shapes}</g>`;
const page = (fold, lines = '<path d="M-42-26H44M-42 14H44M-42 54H10" fill="none"/>') =>
  cut(`<path d="M-78-100H36l46 46V100H-78Z" fill="${stock}"/><path d="M36-100v46h46Z" fill="${fold}"/>${lines}`);
const code = '<path d="M-14-20-44 12l30 32M22-20 52 12 22 44" fill="none"/>';
const folder = cut(`<path d="M-120-70h78l24 28H120V84H-120Z" fill="${yellow}"/><path d="M-120-14H120" fill="none"/>`);
/** A program's window. Its screen goes dark when it is off. */
const program = (on, bar, inside) =>
  cut(
    `<path d="M-150-104H150V104H-150Z" fill="${on ? stock : key}"/><path d="M-150-104H150V-56H-150Z" fill="${on ? bar : '#4E5B5C'}"/>${on ? inside : `<path d="M-46 22H46" stroke="${stock}" fill="none"/>`}`,
  );
const put = (x, y, turn, size, what) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${what}</g>`;
const rays = (color, opacity, y = 540) =>
  `<g fill="${color}" opacity="${opacity}">${Array.from({ length: 9 }, (_, i) => {
    const [a, b] = [i * 40 - 6, i * 40 + 13].map((d) => (d * Math.PI) / 180);
    return `<path d="M960 ${y} ${960 + Math.cos(a) * 1500} ${y + Math.sin(a) * 1500} ${960 + Math.cos(b) * 1500} ${y + Math.sin(b) * 1500}Z"/>`;
  }).join('')}</g>`;
const floor = (color, dots = 0.5) =>
  `<path d="M0 868Q420 790 960 836T1920 800V1080H0Z" fill="${color}" stroke="${key}" stroke-width="13"/><path d="M0 960Q500 900 960 930T1920 905V1080H0Z" fill="url(#half)" opacity="${dots}"/>`;
const disc = (color, y = 520, r = 405) =>
  `<circle cx="960" cy="${y}" r="${r}" fill="${color}" stroke="${key}" stroke-width="13"/><path transform="translate(0 ${y - 520})" d="M1290 285A405 405 0 0 1 700 830 440 440 0 0 0 1290 285Z" fill="url(#half)" opacity=".85"/>`;
const print = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><defs>
  <pattern id="half" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="11" cy="11" r="6" fill="${key}"/></pattern>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".9" intercept="-.2"/></feComponentTransfer></filter></defs>
  ${body}<path d="M0 0H1920V1080H0Z" filter="url(#grain)" opacity=".13" style="mix-blend-mode:multiply"/></svg>`;

// Each frame(t) is one picture of a loop, t from 0 to 1. The first is the cover.
const apps = {
  'r7-still-running': {
    lines: ['STILL', 'RUNNING'],
    box: '-195 -285 390 570',
    draw: (id) => light(1, id),
    size: [0.6, 0.86],
    /** The programs go dark one by one after the switch goes off, and come back when it goes on. */
    frame(t) {
      const on = 1 - ease((t - 0.2) / 0.05) + ease((t - 0.78) / 0.05);
      const lit = (i) => t < 0.27 + i * 0.05 || t > 0.8 + i * 0.03;
      const bob = (i) => (lit(i) ? Math.sin((t * 4 + i * 0.27) * Math.PI * 2) * 9 : 0);
      const bars = (color) =>
        `<path d="M-104 60V8M-52 60V-22M0 60V-4M52 60V-28M104 60V14" stroke="${color}" stroke-width="26" fill="none"/>`;
      const text = `<path d="M-108-14-76 12l-32 26M-46 42H22" fill="none"/>`;
      const globe = `<circle cx="0" cy="24" r="54" fill="${mint}"/><path d="M-54 24H54M0-30q-44 54 0 108M0-30q44 54 0 108" fill="none"/>`;
      const day = on > 0.5;
      return print(`<path d="M0 0H1920V1080H0Z" fill="${day ? mint : cobalt}"/>${rays(day ? paper : key, day ? 0.62 : 0.3)}${floor(day ? red : key, day ? 0.5 : 0)}${disc(day ? yellow : '#4E5B5C')}
        ${put(330, 330 + bob(0), -9, 1.12, program(lit(0), red, text))}${put(1600, 300 + bob(1), 8, 1.12, program(lit(1), cobalt, bars(cobalt)))}
        ${put(300, 770 + bob(2), 7, 0.98, program(lit(2), yellow, globe))}${put(1630, 750 + bob(3), -7, 0.98, program(lit(3), mint, text))}
        <ellipse cx="985" cy="1000" rx="250" ry="30" fill="${key}"/><g transform="translate(960 545) scale(1.62)">${light(on, 'art')}</g>`);
    },
  },
  'r7-loose-ends': {
    lines: ['LOOSE', 'ENDS'],
    box: '-190 -230 474 460',
    draw: (id) => spool(1, id),
    size: [0.84, 0.9],
    /** Pages ride along a loose thread to the spool. */
    frame(t) {
      const at = (x) => 300 + Math.sin(x / 250 + 0.6) * 74 + (x / 1920) * 250;
      const line = Array.from(
        { length: 62 },
        (_, i) => `${i ? 'L' : 'M'}${i * 20 - 60} ${at(i * 20 - 60).toFixed(1)}`,
      ).join('');
      const things = [page(red), folder, page(mint, code), page(yellow)];
      const riding = things.map((thing, i) => {
        const p = (i / 4 + t + 0.1) % 1;
        const x = -190 + p * 1160;
        const swing = Math.sin((t * 2 + i * 0.3) * Math.PI * 2) * 7;
        const size = 1.1 * (1 - ease((p - 0.8) / 0.2) * 0.85);
        return `<g transform="translate(${x} ${at(x)}) rotate(${swing}) scale(${size})"><g transform="translate(0 ${i === 1 ? 92 : 124})">${thing}</g><path d="M-17-26H17V34H-17Z" fill="${red}" stroke="${key}" stroke-width="12" stroke-linejoin="round"/></g>`;
      });
      return print(`<path d="M0 0H1920V1080H0Z" fill="${cobalt}"/>${rays(mint, 0.34)}${floor(yellow)}<g transform="translate(300 0)">${disc(mint)}</g>
        <path d="${line}" fill="none" stroke="${paper}" stroke-width="46" stroke-linecap="round"/><path d="${line}" fill="none" stroke="${key}" stroke-width="30" stroke-linecap="round"/><path d="${line}" fill="none" stroke="${yellow}" stroke-width="13" stroke-linecap="round"/>
        ${riding.join('')}<ellipse cx="1240" cy="985" rx="330" ry="32" fill="${key}"/><g transform="translate(1230 555) scale(1.85)">${spool(1, 'art', false, Math.sin(t * Math.PI * 4) * 0.8)}</g>`);
    },
  },
  'r7-showtime': {
    lines: ['SHOWTIME'],
    box: '-240 -262 480 500',
    draw: (id) => clapper(1, id),
    size: [0.86, 0.94],
    /** The clapperboard claps and the clutter jumps out of the picture, then comes back. */
    frame(t) {
      const arm = t < 0.2 ? 1 : t < 0.25 ? 1 - ((t - 0.2) / 0.05) ** 2 : t < 0.72 ? 0 : ease((t - 0.72) / 0.07);
      const hit = Math.max(0, 1 - Math.abs(t - 0.27) / 0.05);
      const things = [
        [300, 290, -14, 1.15, folder],
        [255, 640, 9, 1.1, page(red)],
        [590, 190, 8, 0.92, page(yellow, code)],
        [1640, 270, 12, 1.12, page(mint)],
        [1665, 640, -10, 1.15, folder],
        [1350, 170, -9, 0.9, page(red, code)],
        [520, 850, -6, 0.95, folder],
        [1430, 860, 11, 0.92, page(yellow)],
      ].map(([x, y, turn, size, what], i) => {
        const gone = ease((t - 0.25 - i * 0.012) / 0.12) - ease((t - 0.76 - i * 0.02) / 0.1);
        const wobble = Math.sin((t * 2 + i * 0.21) * Math.PI * 2) * 4;
        return gone > 0.99
          ? ''
          : put(
              x + (x - 960) * gone * 1.5,
              y + (y - 540) * gone * 1.7,
              turn + wobble + gone * 120,
              size * (1 - gone * 0.3),
              what,
            );
      });
      return print(`<path d="M0 0H1920V1080H0Z" fill="${red}"/>${rays(paper, 0.32 + hit * 0.4)}${floor(cobalt)}${disc(yellow, 520, 405 + hit * 26)}${things.join('')}
        <ellipse cx="975" cy="1000" rx="380" ry="34" fill="${key}"/><g transform="translate(960 ${560 + hit * 12}) scale(1.78)">${clapper(arm, 'art')}</g>`);
    },
  },
};

const data = (path, type) => `data:${type};base64,${readFileSync(here(path)).toString('base64')}`;
const mark = data('../../public/assets/r7-mark-ink.svg', 'image/svg+xml');
const base = `<style>@font-face{font-family:P;src:url(${data('../brand/plate.ttf', 'font/ttf')})}body{margin:0;background:${paper};width:1200px;height:630px;position:relative;font:150px/.94 P;color:${key};overflow:hidden}*{box-sizing:border-box}
  h1{position:absolute;left:64px;top:112px;margin:0;font:inherit}h1 b{font-weight:400;color:${red}}.m{position:absolute;left:64px;top:52px;height:44px}.p{position:absolute;left:64px;bottom:44px;margin:0;font:38px/1.1 P}svg{overflow:visible}</style><img class="m" src="${mark}">`;
const dots = `<defs><pattern id="d" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="6" cy="6" r="3" fill="${key}"/></pattern></defs>`;

function share({ lines, box, draw, size }) {
  const [last, ...rest] = [...lines].reverse();
  const wide = last.length > 7;
  const [w, h] = size.map((part) => part * (wide ? 500 : 560));
  return `${base}<style>.a{position:absolute;right:${wide ? -46 : -6}px;top:${wide ? 82 : 36}px;width:560px;height:560px}.a>*{position:absolute}.a .c{width:${w}px;height:${h}px;left:${(560 - w) / 2}px;top:${(560 - h) / 2}px}h1{font-size:${wide ? 132 : 134}px}</style>
    <div class="a"><svg viewBox="0 0 560 560" width="560" height="560">${dots}<path d="M0 40h170v170H0zM400 390h150v150H400z" fill="url(#d)" opacity=".75"/><circle cx="280" cy="280" r="232" fill="${yellow}"/><g fill="none" stroke="${key}" stroke-width="4" transform="rotate(-20 280 290)">${[0, 1, 2].map((i) => `<ellipse cx="280" cy="290" rx="${310 - 12 * i}" ry="${104 - 10 * i}"/>`).join('')}</g></svg><svg class="c" viewBox="${box}">${draw('share')}</svg></div>
    <h1>R7<br>${rest
      .reverse()
      .map((l) => l + '<br>')
      .join('')}<b>${last}</b></h1><p class="p">FREE FOR WINDOWS</p>`;
}
const together = () => {
  const bin = data('../trash/bin.svg', 'image/svg+xml');
  const tile = (bg, circle, inside, i) =>
    `<div style="position:absolute;top:352px;left:${64 + i * 276}px;width:244px;height:230px;border:4px solid ${key};background:${bg};overflow:hidden"><i style="position:absolute;left:30px;top:26px;width:176px;height:176px;border-radius:50%;background:${circle}"></i>${inside}</div>`;
  const at = 'style="position:absolute;left:18px;top:14px;width:200px;height:200px"';
  const drawn = ({ box, draw }, id) => `<svg ${at} viewBox="${box}">${draw(id)}</svg>`;
  return `${base}<h1 style="font-size:122px;top:112px">SMALL TOOLS<br>FOR YOUR <b>PC</b></h1><p class="p" style="bottom:auto;top:58px;left:auto;right:64px;font-size:32px">FREE FOR WINDOWS</p>
    ${tile(yellow, red, `<img ${at} src="${bin}">`, 0)}${tile(mint, yellow, drawn(apps['r7-still-running'], 'a'), 1)}${tile(cobalt, mint, drawn(apps['r7-loose-ends'], 'b'), 2)}${tile(red, yellow, drawn(apps['r7-showtime'], 'c'), 3)}`;
};

const browser = await chromium.launch({ channel: process.env.CHANNEL });
const shoot = async (html, width, height) => {
  const tab = await browser.newPage({ viewport: { width, height } });
  await tab.setContent(html);
  await tab.evaluate(() => document.fonts.ready);
  const picture = await tab.screenshot();
  await tab.close();
  return picture;
};
const wrap = (svg) => `<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`;
const only = process.argv.slice(2).find((word) => !word.startsWith('--'));
if (!only) {
  mkdirSync(join(media, 'tools'), { recursive: true });
  await sharp(await shoot(together(), 1200, 630))
    .jpeg({ quality: 90 })
    .toFile(join(media, 'tools/share.jpg'));
}
for (const [slug, app] of Object.entries(apps)) {
  if (only && slug !== only) continue;
  const out = join(media, `projects/${slug}/`);
  mkdirSync(out, { recursive: true });
  await sharp(await shoot(wrap(app.frame(0)), 1920, 1080))
    .webp({ quality: 86 })
    .toFile(out + 'cover.webp');
  await sharp(await shoot(share(app), 1200, 630))
    .jpeg({ quality: 90 })
    .toFile(out + 'share.jpg');
  if (process.argv.includes('--stills')) continue;
  const clip = join(media, `motion/project-${slug}/`);
  mkdirSync(clip, { recursive: true });
  const frames = 120;
  const temp = mkdtempSync(join(tmpdir(), 'tools-'));
  const next = Array.from({ length: frames }, (_, i) => i);
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      const tab = await browser.newPage({ viewport: { width: 1280, height: 720 } });
      for (let i = next.shift(); i !== undefined; i = next.shift()) {
        await tab.setContent(wrap(app.frame(i / frames)));
        await tab.screenshot({ path: join(temp, String(i).padStart(3, '0') + '.png') });
      }
    }),
  );
  const input = ['-y', '-v', 'error', '-framerate', '30', '-i', join(temp, '%03d.png'), '-an', '-pix_fmt', 'yuv420p'];
  execFileSync('ffmpeg', [
    ...input,
    '-c:v',
    'libx264',
    '-crf',
    '25',
    '-preset',
    'slow',
    '-movflags',
    '+faststart',
    clip + 'hover.mp4',
  ]);
  execFileSync('ffmpeg', [
    ...input,
    '-c:v',
    'libvpx-vp9',
    '-crf',
    '36',
    '-b:v',
    '0',
    '-row-mt',
    '1',
    clip + 'hover.webm',
  ]);
  rmSync(temp, { recursive: true });
}
await browser.close();
