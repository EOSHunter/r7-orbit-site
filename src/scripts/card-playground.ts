import { saveGuide } from './lesson-guides';
import { cardExample, type CardSettings } from '../lib/card-playground';

export function mountCardLabs() {
  document.querySelectorAll<HTMLElement>('[data-card-playground]:not([data-ready])').forEach(mount);
}

function mount(root: HTMLElement) {
  const find = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const stage = find('.lab-stage');
  const cards = [...stage.querySelectorAll<HTMLElement>('.file')];
  const wrap = find<HTMLInputElement>('[data-lab-wrap]');
  const add = find<HTMLInputElement>('[data-lab-add]');
  const name = find<HTMLInputElement>('[data-lab-name]');
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-frame]');
  const status = find('[data-lab-status]');
  const reset = find('[data-lab-reset]');
  const send = find('[data-lab-send]');
  const builder = root.closest('article')?.querySelector<HTMLElement>('.pb[data-topic="system"]');
  let frame: CardSettings['frame'] = 'ink';

  function example() {
    return cardExample({ wrap: wrap.checked, frame, third: add.checked ? name.value : undefined });
  }

  function measure() {
    const active = cards.filter((c) => !c.hidden);
    const count = active.filter((c) => c.scrollWidth > c.clientWidth).length;
    status.toggleAttribute('data-overflow', count > 0);
    const message = count
      ? count === 1
        ? '1 name crosses its border.'
        : count + ' names cross their borders.'
      : 'All ' +
        active.length +
        ' names fit. ' +
        (frame === 'ink' ? 'Ink borders, ink text.' : 'Cobalt borders, ink text.');
    if (status.textContent !== message) status.textContent = message;
  }

  function update() {
    const { names, css, html, guide } = example();
    stage.toggleAttribute('data-unwrapped', !wrap.checked);
    stage.dataset.color = frame;
    for (const b of buttons) b.setAttribute('aria-pressed', String(frame === b.dataset.frame));
    find('.lab-name').hidden = !add.checked;
    cards[2].hidden = !add.checked;
    cards[2].textContent = names[2] ?? '';
    find('[data-lab-css]').textContent = css;
    find<HTMLAnchorElement>('[download="cards.html"]').href =
      'data:text/html;charset=utf-8,' + encodeURIComponent(html);
    find<HTMLAnchorElement>('[download="design-system.md"]').href =
      'data:text/markdown;charset=utf-8,' + encodeURIComponent(guide);
    measure();
  }

  for (const control of [wrap, add, name]) control.addEventListener('input', update);
  for (const button of buttons)
    button.addEventListener('click', () => {
      frame = button.dataset.frame as CardSettings['frame'];
      update();
    });
  reset.addEventListener('click', () => {
    frame = 'ink';
    wrap.checked = add.checked = false;
    name.value = name.defaultValue;
    find<HTMLDetailsElement>('details').open = false;
    update();
  });
  if (builder) {
    send.hidden = false;
    send.addEventListener('click', () => {
      builder.dispatchEvent(new CustomEvent('lesson-example', { detail: example().answers }));
    });
  }
  saveGuide(root, 'system', () => example().guide);
  reset.hidden = false;
  find('.lab-controls').hidden = false;
  find('[data-lab-static]').hidden = true;
  root.dataset.ready = '';
  update();
  new ResizeObserver(measure).observe(stage);
}
