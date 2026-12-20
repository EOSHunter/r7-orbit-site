import { fieldsFor, formatPrompt, type Lesson, type Mode } from '../lib/design-prompt';

export function mountBuilders() {
  document.querySelectorAll<HTMLElement>('.pb[data-lesson]:not([data-ready])').forEach(mount);
}

function mount(root: HTMLElement) {
  const lesson: Lesson = JSON.parse(root.dataset.lesson!);
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const answers = [...root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-answer]')];
  const examples = find<HTMLInputElement>('[data-examples]');
  const checks = find<HTMLInputElement>('[data-checks]');
  const preview = find<HTMLTextAreaElement>('[data-preview]');
  const status = find('[data-status]');
  const modes = root.querySelectorAll<HTMLButtonElement>('[data-mode]');
  const views = root.querySelectorAll<HTMLButtonElement>('[data-view]');
  let mode: Mode = 'custom';
  let view = 'project';

  function update() {
    const own = view === 'project';
    const sample = view === 'sample';
    for (const button of modes) button.setAttribute('aria-pressed', String(mode === button.dataset.mode));
    for (const button of views) button.setAttribute('aria-pressed', String(view === button.dataset.view));
    find('[data-project]').hidden = !own;
    find('[data-reset]').hidden = !own;
    find('[data-note]').hidden = sample;
    find('[data-caption]').hidden = own;
    find('[data-caption]').textContent = sample
      ? 'An illustrative excerpt from a possible response to the R7 example.'
      : 'An example written for this lesson. Switch back to Your project to see your own answers.';
    find('[data-instructions]').textContent =
      mode === 'guided'
        ? 'Fill in what you know or leave everything blank. The prompt asks the AI to interview you one question at a time.'
        : 'Fill in the blanks below. Any unanswered fields stay in brackets for you to finish later.';
    find('[data-label]').textContent = sample ? 'Sample excerpt' : own ? 'Your prompt' : 'Example prompt';
    find('[data-copy]').textContent = sample ? 'Copy excerpt' : 'Copy prompt';
    preview.value = sample
      ? lesson.sample
      : own
        ? formatPrompt(
            lesson,
            mode,
            answers.map((a) => a.value),
            examples.checked,
            checks.checked,
          )
        : formatPrompt(
            lesson,
            'custom',
            fieldsFor(lesson).map((f) => f.example),
          );
    preview.rows = sample ? 6 : 10;
    status.textContent = '';
  }

  root.addEventListener('lesson-example', (event) => {
    const presets = (event as CustomEvent<string[]>).detail;
    let added = 0;
    answers.forEach((answer, i) => {
      if (!answer.value.trim() && presets[i]) {
        answer.value = presets[i];
        added++;
      }
    });
    view = 'project';
    update();
    status.textContent = added
      ? 'Example added to empty fields. Your answers were kept.'
      : 'No matching blank fields. Your answers were kept.';
    root.scrollIntoView({ block: 'start' });
    answers[0].focus({ preventScroll: true });
  });
  for (const el of [...answers, examples, checks]) el.addEventListener('input', update);
  for (const button of modes)
    button.addEventListener('click', () => {
      mode = button.dataset.mode as Mode;
      update();
    });
  for (const button of views)
    button.addEventListener('click', () => {
      view = button.dataset.view!;
      update();
    });
  find('[data-reset]').addEventListener('click', () => {
    for (const a of answers) a.value = '';
    examples.checked = checks.checked = false;
    mode = 'custom';
    update();
    answers[0].focus();
    status.textContent = 'Project fields cleared.';
  });
  find('[data-save]').addEventListener('click', () => {
    const url = URL.createObjectURL(
      new Blob([view === 'sample' ? '~~~markdown\n' + preview.value + '\n~~~\n' : preview.value + '\n'], {
        type: 'text/markdown;charset=utf-8',
      }),
    );
    const link = document.createElement('a');
    link.download =
      lesson.output.replace(/\.md$/, '') +
      (view === 'sample' ? '-excerpt' : view === 'example' ? '-example-prompt' : '-prompt') +
      '.md';
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
    button.addEventListener('click', async () => {
      const group = button.closest('.pb-extra, .pb-result')!;
      const message = group.querySelector<HTMLElement>('[data-status]')!;
      const follow = group.querySelector<HTMLElement>('[data-follow]');
      const text = follow ? follow.innerText : preview.value;
      try {
        await navigator.clipboard.writeText(text);
        message.textContent = 'Copied to clipboard.';
      } catch {
        if (follow) {
          const range = document.createRange();
          range.selectNodeContents(follow);
          window.getSelection()?.removeAllRanges();
          window.getSelection()?.addRange(range);
        } else {
          preview.focus();
          preview.select();
        }
        message.textContent = 'Text selected. Use your device’s Copy command.';
      }
    });
  }
  update();
  find('.pb-static').hidden = true;
  root.querySelectorAll<HTMLElement>('[data-enhance]').forEach((el) => (el.hidden = false));
  root.dataset.ready = '';
}
