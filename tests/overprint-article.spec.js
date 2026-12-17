import { expect, test } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Exercise the reader's actual prose styles, including its generic SVG and list rules.
function examples(kind, marker) {
  const folder = join('dist', kind);
  return readdirSync(folder).flatMap((slug) => {
    const page = join(folder, slug, 'index.html');
    return existsSync(page) && readFileSync(page, 'utf8').includes(marker) ? ['/' + kind + '/' + slug + '/'] : [];
  });
}

const quotes = examples('blog', 'class="art-ring"');
const loops = examples('learn', 'class="art-flow-loop"');
for (const width of [375, 1280]) {
  test.describe('Overprint articles at ' + width, () => {
    test.use({ viewport: { width, height: 850 } });

    for (const url of quotes) {
      test('the emphasis ring clears the phrase on ' + url, async ({ page }) => {
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        const rings = page.locator('.article-print .art-pullquote .art-ring');
        await expect(rings.first()).toBeVisible();
        for (const ring of await rings.all()) {
          const clear = await ring.evaluate((el) => {
            const range = document.createRange();
            range.selectNodeContents(el.firstChild);
            const text = range.getBoundingClientRect();
            const oval = el.querySelector('ellipse');
            const box = oval.getBoundingClientRect();
            return (
              box.left < text.left &&
              box.right > text.right &&
              box.top < text.top &&
              box.bottom > text.bottom &&
              box.left >= 0 &&
              box.right <= innerWidth &&
              getComputedStyle(oval).strokeDasharray === 'none' &&
              getComputedStyle(el.querySelector('.art-ring-dot')).display === 'none'
            );
          });
          expect(clear).toBe(true);
        }
      });
    }

    for (const url of loops) {
      test('loop label clears the steps on ' + url, async ({ page }) => {
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        const flows = page.locator('.article-print .art-flow[data-loop]');
        await expect(flows.first()).toBeVisible();
        for (const flow of await flows.all()) {
          const { gap, spread } = await flow.evaluate((el) => {
            const steps = el.querySelector('.art-flow-steps');
            const icon = el.querySelector('.art-flow-loop svg');
            const tops = [...el.querySelectorAll('.art-flow-n')].map((n) => n.getBoundingClientRect().top);
            return {
              gap: icon.getBoundingClientRect().top - steps.getBoundingClientRect().bottom,
              spread: Math.max(...tops) - Math.min(...tops),
            };
          });
          expect(gap).toBeGreaterThanOrEqual(16);
          if (width === 1280) expect(spread).toBeLessThan(1);
        }
      });
    }
  });
}
