import { expect, test } from '@playwright/test';
import { pageCopy } from './fixture-inputs.js';

// About and articles load different CSS bundles. Check the final cascade in both.
test.use({ javaScriptEnabled: false });

for (const [path, selector] of [
  ['/about/', '.bio-copy a[href]'],
  ['/styleguide/posts/blog/', '#article .prose p a[href]:not(.btn)'],
  ['/styleguide/posts/news/', '.source-box a[href]'],
  ['/styleguide/posts/projects/', '.play-nojs a[href]'],
]) {
  test(`inline links are blue and underlined on ${path}`, async ({ page }) => {
    if (path === '/about/') {
      const bio = pageCopy('about').sections.find((block) => block.type === 'portrait');
      test.skip(!bio?.text.includes(']('), 'The current biography has no Markdown links');
    }
    await page.goto(path);
    const cobalt = await page.evaluate(() => {
      const sample = document.createElement('span');
      sample.style.color = 'var(--op-cobalt)';
      document.body.append(sample);
      const color = getComputedStyle(sample).color;
      sample.remove();
      return color;
    });
    const links = page.locator(selector);
    await expect(links.first()).toBeVisible();
    for (const link of await links.all()) {
      await expect(link).toHaveCSS('color', cobalt);
      await expect(link).toHaveCSS('text-decoration-line', 'underline');
    }
    if (path === '/styleguide/posts/blog/') {
      const button = page.locator('#article .prose a.btn').first();
      await expect(button).not.toHaveCSS('color', cobalt);
      await expect(button).toHaveCSS('text-decoration-line', 'none');
    }
  });
}
