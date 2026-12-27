import { list, todo, type Sort } from './loose';
import { mate } from './mates';

const win = document.querySelector<HTMLElement>('[data-demo]')!;
const $ = <T extends HTMLElement>(selector: string) => win.querySelector<T>(selector)!;
const spool = mate(win.querySelector<SVGSVGElement>('.pal [data-mate]')!);
const act = $<HTMLButtonElement>('.act');
let sort: Sort = 'days';
let open: string | undefined;
const words = ['.top', '.big', '.say'].map((part) => [$(part), $(part).innerHTML] as const);
const waiting = ['Looking', 'One moment', 'Bigger projects take a few seconds.'];

const draw = () => {
  $('.list').innerHTML = list(sort, open);
  for (const column of win.querySelectorAll<HTMLElement>('[data-sort]')) {
    column.setAttribute('aria-pressed', String(column.dataset.sort === sort));
  }
};

/** The thread winds in while it looks. */
function look() {
  open = undefined;
  draw();
  const show = (looking: boolean) => {
    words.forEach(([part, text], i) => (part.innerHTML = looking ? waiting[i] : text));
    $('.finding').hidden = !looking;
    $('.found').inert = act.disabled = looking;
    $('.found').classList.toggle('waiting', looking);
    $<HTMLButtonElement>('[data-again]').disabled = looking;
    spool.to(looking ? 0 : 1, 700);
  };
  show(true);
  $('.load i').animate([{ width: '0%' }, { width: '100%' }], { duration: 1500, fill: 'forwards' });
  setTimeout(() => show(false), 1600);
}

win.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest('button');
  if (!button) return;
  if (button.dataset.open) {
    const name = button.dataset.open;
    open = open === name ? undefined : name;
    draw();
    $(`[data-open="${name}"]`).focus({ preventScroll: true });
  } else if (button.dataset.sort) {
    sort = button.dataset.sort as Sort;
    draw();
  } else if (button === act) {
    navigator.clipboard?.writeText(todo(sort)).then(
      () => (act.textContent = 'Copied'),
      () => (act.textContent = "Couldn't copy"),
    );
    setTimeout(() => (act.textContent = 'Copy as a to-do list'), 1800);
  } else if ('again' in button.dataset) look();
});
