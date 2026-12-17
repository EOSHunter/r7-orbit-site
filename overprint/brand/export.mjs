// Render the share cards and favicon sizes from the site's ink mark and local type.
import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const site = JSON.parse(read('src/data/site.json', 'utf8'));
const mark = read('public/assets/r7-mark-ink.svg', 'utf8').match(/<g [^>]*>[\s\S]+<\/g>/)[0];
const css = read('overprint/brand/system.css','utf8').replace(/url\(\.\/([^)]+)\)/g, (_, file) =>
  'url(data:font/' + file.split('.')[1] + ';base64,' + read('overprint/brand/' + file).toString('base64') + ')');
const ink = name => css.match(new RegExp('--op-' + name + ': (#[a-f0-9]+)', 'i'))[1];
const icon = (scale, radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <rect width="800" height="800" rx="${radius}" fill="${ink('ticket')}"/>
  <g transform="translate(400 400) scale(${scale}) translate(-305 -262)">${mark}</g>
</svg>`;
for (const target of ['public/favicon.svg','public/assets/r7-favicon.svg']) write(target,icon(1,128));
for (const [name,size] of Object.entries({
  'icon-192':192,'icon-512':512,'icon-maskable-512':512,'apple-touch-icon':180,
  'favicon-16x16':16,'favicon-32x32':32,'favicon-48x48':48,
})) {
  const small = name.startsWith('favicon-');
  await sharp(Buffer.from(icon(name.includes('maskable') ? .77 : 1,small ? 128 : 0))).resize(size).png().toFile('public/'+name+'.png');
}
const png=read('public/favicon-48x48.png');
const hdr=Buffer.from([0,0,1,0,1,0,48,48,0,0,1,0,32,0,0,0,0,0,22,0,0,0]);
hdr.writeUInt32LE(png.length,14);
write('public/favicon.ico',Buffer.concat([hdr,png]));
const manifest=JSON.parse(read('public/site.webmanifest','utf8'));
manifest.theme_color = manifest.background_color = ink('paper');
write('public/site.webmanifest',JSON.stringify(manifest,null,2)+'\n');

const browser = await chromium.launch({headless:true});
try {
  const page = await browser.newPage({viewport:{width:1200,height:630}});
  for (const mode of ['default','newsletter']) {
    const news = mode==='newsletter';
    const card = `<!doctype html><html lang="en"><meta charset="utf-8"><style>${css}
      body.op { margin:0; background:var(--op-paper); color:var(--op-key); padding:46px 53px; }
      header { display:flex; align-items:center; gap:18px; font:400 48px/1 var(--op-type);text-transform:uppercase; }
      header svg {width:51px} header span,footer {font:600 22px/1.2 var(--op-mono);text-transform:uppercase}
      header span { margin-left:auto; } .op h1 {margin:82px 0 0; letter-spacing:0; font:400 88px/1.01 var(--op-type);text-transform:uppercase;}
      b {color:var(--op-signal);font-weight:400}
      main {position:absolute;right:12px;top:103px;width:505px;height:481px}
      footer {position:absolute;bottom:38px;left:53px;font-size:20px;}
      .op .sub {font:500 26px/1.26 var(--op-sans);width:560px;margin-top:20px;}
    </style><body class="op">
      <header><svg viewBox="0 0 610 524">${mark}</svg>${site.name}<span>${new URL(site.url).host}</span></header>
      <h1>${news?'The week in<br><b>one email.</b>':'News, builds<br>and the things<br><b>in between.</b>'}</h1>
      ${news?`<p class="sub">AI news in short, new build logs, videos and projects, and what I'm building next.</p>`:''}
      <footer>${news?'The weekly newsletter':'Field notes on building with AI'}</footer>
      <main><svg viewBox="0 0 600 560">
      <circle cx="297" cy="275" r="246" fill="var(--op-cobalt)"/>
      ${Array.from({length:6},(_,i)=>`<circle cx="318" cy="287" r="${239-i*14}" fill="none" stroke="var(--op-key)" stroke-width="6"/>`).join('')}
      <circle cx="318" cy="287" r="164" fill="var(--op-ticket)"/>
      <g transform="translate(204 189) scale(.37)">${mark}</g>
      <g transform="rotate(-26 310 290)" stroke="var(--op-key)" stroke-width="8" fill="none">
      <ellipse cx="310" cy="290" rx="300" ry="114" stroke-width="18"/>
      <ellipse cx="310" cy="290" rx="300" ry="114" stroke="var(--op-stock)" stroke-width="7"/>
      <circle cx="130" cy="381" r="34" fill="var(--op-signal)"/></g></svg></main></body></html>`;
    await page.setContent(card);
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:'public/og-'+mode+'.png'});
  }
} finally { await browser.close(); }
