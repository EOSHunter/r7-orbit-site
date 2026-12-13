import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

// Run from the checkout with node tools/hive-coding/capture.mjs.
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 980, height: 780 }, deviceScaleFactor: 1.5 });
  for (const version of ['before', 'after']) {
    const url = new URL('./city-stage.html#' + version, import.meta.url);
    await page.goto(url.href);
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: fileURLToPath(new URL('../../src/assets/blog/city-stage-' + version + '.png', import.meta.url)),
    });
  }
} finally {
  await browser.close();
}
