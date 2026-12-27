// Export the private Astro build as two isolated web roots plus a file:// review copy.
// Run with node scripts/relay-preview.mjs [optional path for the portable review copy].
import { readFileSync as read, writeFileSync as write, mkdirSync as mkdir, cpSync, existsSync } from 'node:fs';
import { resolve, join, relative, dirname, basename } from 'node:path';
import { parse, serialize } from 'parse5';
import { buildSync } from 'esbuild';
const compiled = resolve('.cache/relay-compiled'),
  pack = resolve('.cache/relay-output');
const offline = resolve(process.argv[2] || join(pack, 'local'));
const hub = 'https://relay.r7orbit.io',
  orbit = 'https://r7orbit.io';
const content = resolve('overprint/relay');
const manual = JSON.parse(read(join(content, 'guides.json'), 'utf8'));
const media = resolve('public/relay/media');
const mounted = '/relay/media/';
const folders = ['relay', 'relay-hub', ...manual.pages.map((p) => 'relay-hub/' + p.slug)];
const slash = (s) => s.split('\\').join('/');
const b64 = (file, type) => 'data:' + type + ';base64,' + read(file).toString('base64');
const styles = new Map();
function css(url) {
  if (!styles.has(url)) {
    const text = read(join(compiled, url), 'utf8').replace(
      /url\(["']?(\/_astro\/[^"')]+\.woff2)["']?\)/g,
      (_, font) => 'url(' + b64(join(compiled, font), 'font/woff2') + ')',
    );
    styles.set(url, text);
  }
  return styles.get(url);
}
function apply(dir, isFile) {
  const isGuide = dir !== 'relay',
    topic = dir.split('/')[1] || '';
  const base = isFile ? offline : join(pack, isGuide ? 'relay.r7orbit.io' : 'r7orbit.io/relay');
  const target = join(base, isGuide && isFile ? 'guides' : '', topic, 'index.html');
  const pathTo = (dest) => slash(relative(dirname(target), dest));
  const assetRoot = join(base, '_relay');
  const mediaUrl = (file) => (isFile ? pathTo(join(assetRoot, file)) : (isGuide ? '/' : '/relay/') + '_relay/' + file);
  mkdir(dirname(target), { recursive: true });
  if (!topic) {
    mkdir(assetRoot, { recursive: true });
    if (isGuide) cpSync(join(content, 'screens'), join(assetRoot, 'screens'), { recursive: true });
    if (!isGuide) cpSync(media, assetRoot, { recursive: true });
    for (const name of ['assets/r7-mark-ink.svg', 'assets/r7-favicon.svg', 'favicon.ico', 'apple-touch-icon.png']) {
      if (existsSync(join(compiled, name))) cpSync(join(compiled, name), join(assetRoot, basename(name)));
    }
  }
  const link = (url) => {
    if (url.startsWith('/relay-hub/')) {
      const suffix = url.slice('/relay-hub/'.length);
      const [part, hash] = suffix.split('#');
      return isFile ? pathTo(join(base, 'guides', part, 'index.html')) + (hash ? '#' + hash : '') : hub + '/' + suffix;
    }
    if (url === '/relay/') return isFile ? pathTo(join(base, 'index.html')) : orbit + url;
    return url.startsWith('/') ? orbit + url : url;
  };
  const doc = parse(read(join(compiled, dir, 'index.html'), 'utf8'));
  function walk(item) {
    const a = Object.fromEntries((item.attrs || []).map((at) => [at.name, at]));
    // The signup handler shares a module with the Orbit waitlist. Portable reviews never need it.
    if (item.tagName === 'script' && a.src?.value.startsWith('/_astro/Launch.astro_')) {
      if (isFile || !JSON.parse(read('src/data/relay-launch.json', 'utf8')).enabled) {
        item.parentNode.childNodes = item.parentNode.childNodes.filter((n) => n !== item);
      } else {
        buildSync({
          entryPoints: [join(compiled, a.src.value)],
          bundle: true,
          format: 'esm',
          minify: true,
          outfile: join(assetRoot, 'launch.js'),
        });
        a.src.value = mediaUrl('launch.js');
      }
      return;
    }
    if (item.tagName === 'link' && a.rel?.value === 'manifest') {
      item.parentNode.childNodes = item.parentNode.childNodes.filter((n) => n !== item);
      return;
    }
    if (item.tagName === 'link' && a.rel?.value === 'stylesheet') {
      if (!a.href.value.startsWith('/_astro/')) throw Error('Unexpected stylesheet');
      const text = css(a.href.value);
      item.nodeName = item.tagName = 'style';
      item.attrs = [];
      item.childNodes = [{ nodeName: '#text', value: text, parentNode: item }];
      return;
    }
    if (a.property?.value === 'og:url' || a.rel?.value === 'canonical') {
      (a.content || a.href).value = isGuide ? hub + '/' + (topic ? topic + '/' : '') : orbit + '/relay/';
    }
    if (item.tagName === 'script' && a.id?.value === 'r-index') {
      const text = item.childNodes[0];
      const index = JSON.parse(text.value);
      index.forEach((entry) => (entry.url = link(entry.url)));
      text.value = JSON.stringify(index).replaceAll('<', '\\u003c');
    }
    // Portable copies never load Turnstile or submit an address, even if signups open later.
    if (isFile && a['data-relay-launch']) {
      item.attrs = item.attrs.filter(
        (x) => !['data-waitlist', 'data-sitekey', 'data-script', 'data-endpoint'].includes(x.name),
      );
    }
    if (isFile && a['data-poster']) a['data-poster'].name = 'poster';
    for (const attr of [a.poster, a['data-poster'], a.src, a.href, a.action].filter(Boolean)) {
      const url = attr.value;
      if (url.startsWith('/overprint/relay/screens/')) {
        attr.value = mediaUrl('screens/' + basename(url));
      } else if (url.startsWith(mounted)) {
        const file = basename(url);
        attr.value = isFile && file.endsWith('.vtt') ? b64(join(media, file), 'text/vtt') : mediaUrl(file);
      } else if (
        ['/assets/r7-mark-ink.svg', '/assets/r7-favicon.svg', '/favicon.ico', '/apple-touch-icon.png'].includes(url)
      )
        attr.value = mediaUrl(basename(url));
      else if (url.startsWith('/_astro/')) throw Error('Bundle asset must be inlined for the offline preview: ' + url);
      else if (url.startsWith('/')) attr.value = link(url);
    }
    for (const node of item.childNodes || []) walk(node);
  }
  walk(doc);
  write(target, serialize(doc));
}
for (const dir of folders) {
  apply(dir, false);
  apply(dir, true);
}
console.log(
  'Wrote ' + folders.length + ' routes per variant. Private web roots in ' + pack + ' and review copy in ' + offline,
);
