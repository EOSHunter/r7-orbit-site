import { mate } from './mates';
import { anyOn, leftBehind, list, words, type State } from './running';

const win = document.querySelector<HTMLElement>('[data-demo]')!;
const $ = <T extends HTMLElement>(selector: string) => win.querySelector<T>(selector)!;
const light = mate(win.querySelector<SVGSVGElement>('.pal [data-mate]')!);
const [act, alt] = [$<HTMLButtonElement>('.act'), $<HTMLButtonElement>('.alt')];
let state: State = { off: [] };
let awake = true;

function draw(focus?: string) {
  const text = words(state);
  $('.top').innerHTML = text.title;
  $('.list').innerHTML = list(state);
  $('.big').textContent = text.big;
  $('.say').textContent = text.say;
  act.textContent = text.stop;
  alt.textContent = text.keep;
  alt.hidden = !state.all;
  if (awake !== anyOn(state)) {
    awake = !awake;
    light.to(awake ? 1 : 0);
    $('.pal').classList.toggle('asleep', !awake);
  }
  if (focus) $(focus)?.focus({ preventScroll: true });
}

win.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest('button');
  if (!button) return;
  const { flip, yes, keep } = button.dataset;
  if (flip) {
    const i = Number(flip);
    if (state.off.includes(i)) state = { off: state.off.filter((n) => n !== i) };
    else state = { off: state.off, asking: state.asking === i ? undefined : i };
    draw(state.asking === i ? `[data-keep="${i}"]` : `[data-flip="${i}"]`);
  } else if (yes || keep) {
    state = { off: yes ? [...state.off, Number(yes)] : state.off };
    draw(`[data-flip="${yes ?? keep}"]`);
  } else if (button === act) {
    if (!leftBehind(state).length) state = { off: [] };
    else if (state.all) state = { off: [...state.off, ...leftBehind(state)] };
    else state = { off: state.off, all: true };
    draw(state.all ? '.alt' : '.act');
  } else if (button === alt) {
    state = { off: state.off };
    draw('.act');
  } else if ('again' in button.dataset) {
    state = { off: [] };
    draw();
  }
});
