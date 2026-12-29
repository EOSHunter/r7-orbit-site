import { setupFinder } from './find';
// The hover clips of cards, which nearly every page has. Each component that draws one used to import this: a stub per component and the
// file it loads, two requests more on every page.
import '../src/scripts/card-motion.js';

const menu = document.querySelector<HTMLButtonElement>('.toggle')!;
const nav = document.querySelector<HTMLElement>('#primary')!;
const mast = document.querySelector<HTMLElement>('.mast')!;
const find = document.querySelector<HTMLElement>('#search-drawer')!;
const trigger = document.querySelector<HTMLAnchorElement>('.search-toggle')!;
const openFinder = setupFinder(find.querySelector<HTMLElement>('.lookup')!);
const page = document.querySelector<HTMLElement>('.lookup[data-mode="page"]');
if (page) setupFinder(page);
const branches = Array.from(nav.querySelectorAll<HTMLElement>('.branch'));
const column = matchMedia('(max-width:860px)');
const wide = matchMedia('(min-width:861px) and (hover:hover)');
let hoverTimer = 0;
function expand(chosen?: HTMLElement) {
  window.clearTimeout(hoverTimer);
  for (const branch of branches) {
    const on = branch === chosen;
    branch.querySelector('button')!.setAttribute('aria-expanded', String(on));
    branch.querySelector<HTMLElement>('.submenu')!.hidden = !on;
  }
}
function toggleMenu(open: boolean) {
  expand();
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
function search(open: boolean) {
  find.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
  trigger.setAttribute('aria-label', open ? 'Close search' : 'Search the site');
  if (open) {
    toggleMenu(false);
    find.scrollTop = 0;
    if (mast.getBoundingClientRect().top < 0) mast.scrollIntoView({ block: 'start' });
    openFinder();
  }
}
// From here the menu button works. Without this mark the phone header goes back to its plain links (paper.css, Frame.astro).
mast.classList.add('enhanced');
menu.addEventListener('click', () => {
  search(false);
  toggleMenu(!nav.classList.contains('open'));
});
trigger.addEventListener('click', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  search(!!find.hidden);
});
for (const branch of branches) {
  const button = branch.querySelector('button')!;
  button.addEventListener('click', () => {
    search(false);
    expand(button.getAttribute('aria-expanded') === 'true' ? undefined : branch);
  });
  button.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    expand(branch);
    branch.querySelector<HTMLAnchorElement>('.submenu a')?.focus();
  });
  branch.addEventListener('pointerenter', (e) => {
    if (wide.matches && e.pointerType === 'mouse' && find.hidden && !nav.querySelector('.submenu:focus-within')) {
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => expand(branch), 180);
    }
  });
  branch.addEventListener('pointerleave', () => {
    if (wide.matches && !branch.contains(document.activeElement)) {
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => expand(), 120);
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    e.target instanceof Element &&
    !e.target.closest('input,textarea,select,[contenteditable],dialog,[role=application]') &&
    !document.querySelector('dialog[open]')
  ) {
    e.preventDefault();
    search(true);
    return;
  }
  if (e.key !== 'Escape') return;
  const selected = nav.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
  if (!find.hidden) {
    search(false);
    trigger.focus();
  } else if (selected) {
    expand();
    selected.focus();
  } else if (nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
for (const event of ['click', 'focusin'])
  document.addEventListener(event, (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (!mast.contains(target)) {
      toggleMenu(false);
      search(false);
      return;
    }
    if (!find.contains(target) && !trigger.contains(target)) search(false);
    if (!target.closest('.branch')) expand();
    // Not in the phone's column, where closing the open section moves the button being pressed out from under the finger.
    else if (event === 'focusin' && !column.matches && !target.closest('.branch')?.querySelector('[aria-expanded=true]')) expand();
  });
column.addEventListener('change', () => toggleMenu(false));

const art = document.querySelector<HTMLDialogElement>('#full-art')!;
for (const enlarge of document.querySelectorAll<HTMLButtonElement>('[data-art]')) {
  enlarge.addEventListener('click', () => {
    const figure = enlarge.closest('figure')!;
    const proof = figure.querySelector('img')!;
    const image = art.querySelector('img')!;
    // The card shows a copy near its own size: open the full one, of the crop on screen. The cover review page (Covers.astro) has a
    // full file for its wide view alone.
    const crop = figure.querySelector<HTMLSourceElement>('source[media]');
    const view = proof.closest<HTMLElement>('[data-view]')?.dataset.view ?? 'wide';
    const full = crop && matchMedia(crop.media).matches ? crop.dataset.full : view === 'wide' && proof.dataset.full;
    image.src = full || proof.currentSrc || proof.src;
    image.alt = proof.alt;
    const caption =
      figure.querySelector('figcaption')?.textContent ?? figure.closest('article')?.querySelector('h3')?.textContent;
    art.querySelector('figcaption')!.textContent = caption ?? '';
    art.showModal();
  });
}
{
  const dialog = art;
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom)
      dialog.close();
  });
}
export {};
