// Targeted local proof check. Only reads the local preview and its proof cache.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = 'http://127.0.0.1:4321';
const proofs = JSON.parse(readFileSync(new URL('./prints/index.json', import.meta.url)));
const allowPartial = process.argv.includes('--partial');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  // Verify the poster-to-frame transition offline. No game or third-party request leaves this browser.
  await page.route('**/*', route => {
    if (route.request().url().startsWith(base + '/')) return route.continue();
    return route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Local frame check</title>' });
  });
  const html = async path => {
    const res = await fetch(base + path);
    assert.equal(res.status, 200, path);
    return res.text();
  };
  const results = JSON.parse(await html('/overprint/find.json'));
  const rows = (Array.isArray(results) ? results : results.rows).filter(p =>
    ['blog', 'vlogs', 'projects', 'learn'].includes(p.type));
  const pages = new Map();
  for (const path of ['/blog/', '/vlogs/', '/projects/', '/apps/', '/learn/', '/authors/pictor/', '/cover-proofs/']) pages.set(path, await html(path));
  const ids = new Set(proofs.map(p => p.id));
  assert.equal(ids.size, proofs.length);
  if (!allowPartial) assert.deepEqual(new Set(proofs.map(p => p.path)), new Set(rows.map(p => p.href)));
  for (const proof of proofs) {
    const key = '/prints/' + proof.id + '/';
    const section = '/' + proof.path.split('/')[1] + '/';
    const result = rows.find(r => r.href === proof.path);
    assert.ok(result?.thumbnail.includes(key + 'art-card.webp'), proof.path + ' search');
    const locations = [section, '/authors/pictor/', '/cover-proofs/'];
    if (section === '/projects/' && pages.get('/apps/').includes('href="' + proof.path + '"')) locations.push('/apps/');
    for (const path of locations) {
      assert.ok(pages.get(path).includes(key), path + ' missing ' + proof.id);
      if (!allowPartial) assert.ok(pages.get(path).includes(key + 'hover.mp4'), path + ' motion for ' + proof.id);
    }
    const body = (await html(proof.path)).replace(/%2f/gi, '/');
    assert.ok(body.includes(key + 'art.webp'), 'Wrong lead image for ' + proof.path);
    if (!allowPartial && ['/blog/', '/learn/'].includes(section)) assert.ok(body.includes(key + 'hover.webm'), proof.path + ' hover');
  }

  const lessons = proofs.filter(p => p.path.startsWith('/learn/'));
  for (const width of [320, 375, 1280, 1480]) {
    await page.setViewportSize({ width, height: 840 });
    await page.goto(base + '/cover-proofs/', { waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('.book-cover').count(), proofs.length);
    for (const size of ['wide', 'square', 'old']) {
      await page.evaluate(mode => document.querySelector('[data-size="' + mode + '"]').click(), size);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, size + ' at ' + width);
      const first = page.locator('.book-cover').first();
      const rect = await first.boundingBox();
      assert.ok(rect && Math.abs(rect.width / rect.height - (size === 'square' ? 1 : 16 / 9)) < .02);
      await first.locator('img').evaluate(img => img.decode());
    }
    await page.evaluate(() => {
      const filter = document.querySelector('.book-tools select');
      filter.value = 'vlog';
      filter.dispatchEvent(new Event('change'));
    });
    assert.equal(await page.locator('.book-grid li:visible').count(), proofs.filter(p => p.path.startsWith('/vlogs/')).length);
    assert.equal(await page.locator('.book-cover video source').count(), 0);
    const projects = proofs.filter(p => p.path.startsWith('/projects/'));
    if (projects.length) {
      await page.goto(base + '/cover-proofs/?kind=project');
      assert.equal(await page.locator('.book-grid li:visible').count(), projects.length);
      assert.equal(await page.locator('.book-grid li:not([data-kind=project]):visible').count(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    if (lessons.length) {
      await page.goto(base + '/cover-proofs/?kind=learn');
      assert.equal(await page.locator('.book-grid li:visible').count(), lessons.length);
      assert.equal(await page.locator('.book-grid li:not([data-kind=learn]):visible').count(), 0);
      await page.goto(base + '/learn/');
      const tipCount = await page.locator('[data-learn-group="tip"] .imprint-story').count();
      if (!allowPartial) assert.equal(await page.locator('[data-learn-group="tip"] .card-media').count(), tipCount);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, 'Learning Hub');
      for (const lesson of lessons) {
        const lead = page.locator('[data-learn-group] a[href="' + lesson.path + '"] .card-media img');
        assert.ok((await lead.getAttribute('src')).includes('/prints/' + lesson.id + '/'), lesson.path);
        assert.equal(await lead.getAttribute('alt'), lesson.alt, lesson.path);
      }
      if (!allowPartial) {
        await page.goto(base + '/cover-proofs/?kind=tip');
        assert.equal(await page.locator('.book-grid li:visible').count(), tipCount);
        assert.equal(await page.locator('.book-grid li:visible:not([data-format="tip"])').count(), 0);
      }
    }
  }
  for (const lesson of lessons) {
    await page.goto(base + lesson.path);
    const lead = page.locator('.reading-art img');
    await lead.evaluate(img => img.decode());
    assert.equal(await lead.getAttribute('alt'), lesson.alt, lesson.path);
    assert.ok(decodeURIComponent(await lead.getAttribute('src')).includes('/prints/' + lesson.id + '/art.webp'), lesson.path);
    assert.equal(await page.locator('.reading-art figcaption a').getAttribute('href'), '/authors/pictor/');
    for (const width of [1280, 375, 320]) {
      await page.setViewportSize({ width, height: 840 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, lesson.path);
      const image = await lead.boundingBox();
      assert.ok(image && image.width > 0 && Math.abs(image.width / image.height - 16 / 9) < .04, lesson.path);
    }
  }
  if (lessons.length && !allowPartial) {
    await page.setViewportSize({ width: 1280, height: 840 });
    await page.goto(base + '/learn/');
    const links = page.locator('[data-learn-group] .imprint-story:has(video)');
    assert.equal(await links.count(), lessons.length);
    await links.first().evaluate(a => a.focus());
    assert.equal(await links.locator('video source').count(), 0, 'Reduced motion must keep the still');
    await links.first().evaluate(a => a.blur());
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const card of await links.all()) {
      await card.evaluate(a => a.focus());
      const clip = card.locator('.card-media.is-playing video');
      await clip.waitFor({ state: 'attached', timeout: 4000 });
      assert.equal(await clip.evaluate(video => video.videoWidth), 800);
      await card.evaluate(a => a.blur());
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
  }
  await page.goto(base + '/authors/pictor/');
  const work = page.locator('.works .work-link:visible').first();
  assert.equal(await work.evaluate(link => getComputedStyle(link).backgroundColor), 'rgba(0, 0, 0, 0)');
  assert.ok(await work.locator('h3').evaluate(h => getComputedStyle(h).fontFamily.includes('OP Sans')));
  await page.goto(base + '/');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('.entry .zoom').first().evaluate(button => button.focus());
  await page.locator('.entry .card-media.is-playing').first().waitFor({ state: 'attached', timeout: 4000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const project of proofs.filter(p => p.path.startsWith('/projects/'))) {
    await page.goto(base + project.path);
    const stage = page.locator('.play-stage');
    const embedded = await stage.count() > 0;
    const lead = page.locator(embedded ? '.play-stage .play-poster' : '.media.framed img').first();
    await lead.evaluate(img => img.decode());
    assert.ok((await lead.getAttribute('src')).includes('/prints/' + project.id + '/art.webp'), project.path);
    assert.equal(await page.locator('.play-stage iframe').count(), 0);
    for (const width of [1280, 375, 320]) {
      await page.setViewportSize({ width, height: 840 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, project.path);
      const image = await lead.boundingBox();
      assert.ok(image && image.width > 0, project.path);
      if (embedded && width <= 375) {
        const start = await stage.locator('[data-play-start]').boundingBox();
        assert.ok(start && start.y + 1 >= image.y + image.height, 'Play covers the artwork on ' + project.path);
      }
    }
    if (embedded) {
      const target = await page.locator('[data-play]').getAttribute('data-play-url');
      await stage.locator('[data-play-start]').evaluate(button => {
        if (button instanceof HTMLButtonElement) button.click();
      });
      assert.equal(await stage.locator('iframe').getAttribute('src'), target);
      assert.equal(await stage.locator('[data-play-facade]').count(), 0);
      assert.ok((await stage.boundingBox()).height > 100);
    }
  }
  assert.deepEqual(errors, []);
  console.log('Checked ' + proofs.length + ' story images, archives, search thumbnails, gallery controls and widths.');
} finally {
  await browser.close();
}
