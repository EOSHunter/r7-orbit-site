import { guideKeys, type Guide } from '../lib/skill-builder';

const key = (guide: Guide) => 'orbit.design-lesson.' + guide;
const changed = 'lesson-guides-changed';
const saved = (guide: Guide) => {
  try {
    return sessionStorage.getItem(key(guide));
  } catch {
    return null;
  }
};

export function saveGuide(root: HTMLElement, guide: Guide, read: () => string) {
  const container = root.querySelector<HTMLElement>('[data-store]')!;
  const note = container.querySelector<HTMLElement>('[data-store-note]')!;
  const button = container.querySelector<HTMLButtonElement>('[data-store-guide]')!;
  function refresh() {
    const copy = saved(guide);
    button.textContent = copy ? 'Update saved guide' : 'Save for skill';
    note.textContent = copy
      ? 'A copy is saved in this tab. Update it after editing.'
      : 'Keep a copy in this tab for the skill lesson.';
  }
  button.addEventListener('click', () => {
    const text = read();
    if (!text.trim()) {
      note.textContent = 'Enter a rule first.';
      return;
    }
    try {
      sessionStorage.setItem(key(guide), text);
    } catch {
      note.textContent = 'Tab storage is unavailable. Download the Markdown file and import it in the skill lesson.';
      return;
    }
    window.dispatchEvent(new Event(changed));
    note.textContent = 'Saved for the skill builder in this tab.';
  });
  window.addEventListener(changed, refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
  container.hidden = false;
}

export function loadGuides(root: HTMLElement, update: () => void) {
  const container = root.querySelector<HTMLElement>('[data-saved]')!;
  const note = container.querySelector<HTMLElement>('[data-saved-note]')!;
  const edited = new Set<Guide>();
  const fields = guideKeys.map((guide) => ({
    guide,
    field: root.querySelector<HTMLTextAreaElement>('[data-value="' + guide + '"]')!,
  }));
  for (const { guide, field } of fields) field.addEventListener('input', () => edited.add(guide));
  root.querySelector('[data-start]')!.addEventListener('click', () => {
    edited.clear();
    refresh();
  });
  function refresh() {
    const names = guideKeys.filter((guide) => saved(guide));
    container.hidden = !names.length;
    note.textContent = 'Saved in this tab · ' + names.join(', ') + '. Only untouched rules will be replaced.';
  }
  container.querySelector('[data-load]')!.addEventListener('click', () => {
    const names: string[] = [];
    for (const { guide, field } of fields) {
      const copy = saved(guide);
      if (!copy || edited.has(guide)) continue;
      field.value = copy;
      names.push(guide);
    }
    update();
    note.textContent = names.length
      ? 'Loaded ' + names.join(', ') + '. Review each file before export.'
      : 'Kept your edits. Reset to load the saved versions.';
  });
  container.querySelector('[data-clear]')!.addEventListener('click', () => {
    for (const guide of guideKeys) sessionStorage.removeItem(key(guide));
    window.dispatchEvent(new Event(changed));
    root.querySelector<HTMLInputElement>('[data-value="name"]')!.focus();
  });
  window.addEventListener(changed, refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
}
