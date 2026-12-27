// Package only the checked static guide routes. Never upload the main site's functions or admin.
import './check-relay-preview.mjs';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, serialize } from 'parse5';

const root = '.cache/relay-output/relay.r7orbit.io';
const output = mkdtempSync('.cache/relay-guides-');
const origin = 'https://relay.r7orbit.io';
const guides = JSON.parse(readFileSync('overprint/relay/guides.json', 'utf8'));
const routes = ['/', ...guides.pages.map(({ slug }) => '/' + slug + '/')];
const assets = new Set();

for (const route of routes) {
  const doc = parse(readFileSync(join(root, route, 'index.html'), 'utf8'));
  let canonical = '';
  function publish(node) {
    const attr = Object.fromEntries((node.attrs || []).map(({ name, value }) => [name, value]));
    if (attr.name === 'robots' && attr.content === 'noindex') {
      node.parentNode.childNodes = node.parentNode.childNodes.filter((n) => n !== node);
    }
    if (attr.rel === 'canonical') canonical = attr.href;
    for (const target of [attr.href, attr.src, attr.poster]) {
      if (target?.startsWith('/_relay/')) {
        assert(/^\/_relay\/(screens\/)?[\w.-]+\.(webp|svg|ico|png|jpg)$/.test(target));
        assets.add(target);
      }
    }
    for (const child of node.childNodes || []) publish(child);
  }
  publish(doc);
  assert.equal(canonical, origin + route);
  const html = serialize(doc);
  assert(!html.includes('/relay-hub/') && !html.includes('content="noindex"'));
  mkdirSync(join(output, route), { recursive: true });
  writeFileSync(join(output, route, 'index.html'), html);
}
mkdirSync(join(output, '_relay/screens'), { recursive: true });
for (const path of assets) copyFileSync(join(root, path), join(output, path));
writeFileSync(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
writeFileSync(join(output, 'sitemap.xml'), '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  routes.map((route) => '<url><loc>' + origin + route + '</loc></url>').join('') + '</urlset>');
writeFileSync(join(output, '404.html'), '<!doctype html><html lang="en"><meta charset="utf-8"><title>Guide not found</title><h1>Guide not found</h1><a href="/">Relay guides</a></html>');
writeFileSync(join(output, '_headers'), '/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()\n');
console.log('Guide pages:', routes.length, 'Assets:', assets.size);
console.log(output);
