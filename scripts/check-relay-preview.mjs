// Run after relay-preview.mjs. Check generated URLs in the two production-shaped private roots.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';
const data = JSON.parse(readFileSync('overprint/relay/guides.json', 'utf8'));
const mark = 'data:image/svg+xml;base64,' + readFileSync('overprint/relay/relay.svg').toString('base64');
const base = '.cache/relay-output';
const root = 'https://r7orbit.io/relay/';
const hub = 'https://relay.r7orbit.io/';
const paths = [root, hub, ...data.pages.map((p) => hub + p.slug + '/')];
const allowed = ['https://r7orbit.io', 'https://relay.r7orbit.io'];
const fragments = [];
const anchors = new Map();
let checked = 0;
for (const url of paths) {
  const host = new URL(url);
  const html = readFileSync(join(base, host.hostname, host.pathname, 'index.html'), 'utf8');
  const ids = new Set();
  anchors.set(url, ids);
  const check = (href, kind) => {
    const u = new URL(href, url);
    if (u.protocol === 'data:') return;
    assert(allowed.includes(u.origin), 'Unexpected origin ' + u.origin);
    assert(!u.pathname.includes('/relay-hub/'), 'Preview mount left in ' + url);
    if (kind === 'page' && u.origin === allowed[0] && !u.pathname.startsWith('/relay/')) return;
    if (kind === 'page') {
      const dest = u.origin + u.pathname;
      assert(paths.includes(dest), 'Invalid page ' + dest);
      if (u.hash) fragments.push([dest, u.hash.slice(1)]);
    } else {
      assert(existsSync(join(base, u.hostname, u.pathname)), 'Missing ' + u.href);
    }
    checked++;
  };
  let canonical = '',
    noindex = false,
    main = false,
    logo = false;
  const text = (node) => node.value ?? (node.childNodes || []).map(text).join('');
  const links = (node) => (node.tagName === 'a' ? [node] : (node.childNodes || []).flatMap(links));
  const walk = (node) => {
    const a = Object.fromEntries((node.attrs || []).map((x) => [x.name, x.value]));
    if (a.id) {
      assert(!ids.has(a.id), 'Duplicate id ' + a.id);
      ids.add(a.id);
    }
    if (node.tagName === 'a' && a.href) check(a.href, 'page');
    if (node.tagName === 'nav' && a['aria-label'] === 'Main') {
      const entries = node.childNodes.flatMap((child) => links(child).slice(0, 1));
      const labels = entries.map((entry) => text(entry).trim());
      const index = labels.indexOf('News');
      assert(index >= 0 && labels[index + 1] === 'Get Relay', 'Get Relay must follow News on ' + url);
      assert(!labels.includes('Benchmarks') && labels.lastIndexOf('Get Relay') === index + 1);
      assert.equal(entries[index + 1].attrs.find((x) => x.name === 'href').value, root);
      main = true;
    }
    if (node.tagName === 'a' && a.class === 'r-word') {
      const icon = node.childNodes.find((child) => child.tagName === 'img');
      logo = icon?.attrs.find((x) => x.name === 'src')?.value === mark;
    }
    if (a.rel === 'canonical') canonical = a.href;
    if (a.name === 'robots' && a.content === 'noindex') noindex = true;
    if (a.id === 'r-index') {
      const links = JSON.parse(node.childNodes[0].value);
      assert.equal(
        links.length,
        data.pages.reduce((n, p) => n + p.sections.length, 0),
      );
      for (const q of links) check(q.url, 'page');
    }
    for (const k of ['src', 'data-poster', 'poster']) if (a[k]) check(a[k], 'asset');
    for (const child of node.childNodes || []) walk(child);
  };
  walk(parse(html));
  assert.equal(canonical, url);
  assert(logo, 'Relay app icon missing on ' + url);
  assert(noindex && main, 'Missing noindex or global navigation on ' + url);
}
for (const [p, anchor] of fragments) assert(anchors.get(p).has(anchor), 'Bad anchor ' + p + '#' + anchor);
console.log(
  paths.length +
    ' private pages, ' +
    checked +
    ' internal links and assets, ' +
    fragments.length +
    ' fragment destinations verified.',
);
