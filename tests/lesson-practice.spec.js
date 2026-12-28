import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { watchPage } from './helpers.js';

// Take the examples and credits from the content being built, including edits made in the CMS.
const proofs = JSON.parse(readFileSync('overprint/prints/index.json', 'utf8'));
for (const proof of proofs.filter((p) =>
  p.path.startsWith('/blog/') && (p.credit.startsWith('Game screenshots by ') || p.credit.includes(' illustration and cover design by '))
)) {
  test(`the cover and zoom both credit the source on ${proof.path}`, async ({ page }) => {
    await page.goto(proof.path);
    const caption = page.locator('.article-hero-credit');
    await expect(caption).toHaveText(proof.credit);
    await expect(caption.locator('a')).toHaveAttribute('href', '/authors/pictor/');
    await expect(page.locator('.toc-picture-open').first()).toHaveAttribute('data-zoom-caption', proof.credit);
  });
}

const lessons = readdirSync('src/content/learn')
  .filter((name) => name.endsWith('.mdx'))
  .map((name) => ({
    path: '/learn/' + name.slice(0, -4) + '/',
    text: readFileSync('src/content/learn/' + name, 'utf8'),
  }))
  .filter((lesson) => /^draft: false\s*$/m.test(lesson.text));

const examples = [
  '<PromptCompare ',
  ...['context', 'models', 'loop', 'rules', 'project'].map((kind) => `<LessonPractice kind="${kind}"`),
];
for (const example of examples) {
  const lesson = lessons.find((item) => item.text.includes(example));
  if (!lesson) continue;
  test(`reader can try and reset ${example} on ${lesson.path}`, async ({ page, baseURL }) => {
    const problems = watchPage(page, baseURL);
    await page.goto(lesson.path);
    const root = page.locator('[data-practice]').first();
    const press = (locator) => locator.evaluate((button) => button.click());
    const change = (locator, value) =>
      locator.evaluate((el, text) => {
        el.value = text;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }, value);
    if (example.startsWith('<PromptCompare')) {
      const editor = page.locator('.prompt-edit').first();
      await press(editor.locator('summary'));
      const original = await page.locator('[data-side="after"] .art-prompt-text').first().textContent();
      const input = editor.locator('textarea');
      await expect(input).toHaveValue(original);
      await change(input, '');
      await expect(editor.locator('[data-copy-prompt]')).toBeDisabled();
      await press(editor.locator('[data-reset-prompt]'));
      await expect(input).toHaveValue(original);
    } else if (example.includes('"project"')) {
      await expect(root.locator('a[download]')).toHaveAttribute('href', /^data:application\/zip;base64,UEs/);
    } else {
      const status = root.getByRole('status');
      const initial = await root.locator('.lab-status').textContent();
      if (example.includes('"rules"')) {
        await change(root.locator('textarea'), '');
        await expect(root.locator('a[download]')).toBeHidden();
      } else if (example.includes('"loop"')) {
        await press(root.locator('.practice-step:visible [data-answer=no]').first());
        await expect(root.locator('.practice-next')).toBeHidden();
        await press(root.locator('.practice-step:visible [data-answer=yes]'));
        await expect(root.locator('.practice-next')).toBeVisible();
      } else {
        await change(root.locator('input').first(), '100');
        await expect(status).toHaveAttribute('data-overflow', '');
      }
      await press(root.locator('.lab-reset'));
      await expect(root.locator('.lab-status')).toHaveText(initial);
      if (example.includes('"rules"')) {
        const href = await root.locator('a[download]').getAttribute('href');
        expect(decodeURIComponent(href.slice(href.indexOf(',') + 1))).toBe(
          await root.locator('[data-preview]').textContent(),
        );
      }
    }
    expect(problems).toEqual([]);
  });
}
