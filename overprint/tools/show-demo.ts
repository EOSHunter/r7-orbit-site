import { mate } from './mates';
import { cards } from './show';

const box = document.querySelector<HTMLElement>('[data-demo]')!;
const $ = <T extends HTMLElement>(selector: string) => box.querySelector<T>(selector)!;
const board = mate(box.querySelector<SVGSVGElement>('.pal [data-mate]')!);
let on = false;
let video = false;
let card = 0;

function draw() {
  $('.screen').classList.toggle('on', on);
  $('.toast').hidden = on;
  $('.cue').hidden = !on || video;
  $('.live').hidden = !video;
  $('.num').textContent = `${card + 1} of ${cards.length}`;
  $('.words').textContent = cards[card];
  $<HTMLButtonElement>('[data-turn="-1"]').disabled = card === 0;
  $<HTMLButtonElement>('[data-turn="1"]').disabled = card === cards.length - 1;
  $('.big').textContent = on ? 'Showtime' : 'All set?';
  if (on) $('.say').textContent = video ? "The cue card isn't in it." : 'Your desktop is clean. Go record.';
  else
    $('.say').textContent = video ? 'Everyone sees your desktop, and Sam.' : 'Press Start, then start your recorder.';
  $('.act').textContent = on ? 'Put it all back' : 'Start the show';
  for (const view of box.querySelectorAll<HTMLElement>('[data-view]')) {
    view.setAttribute('aria-pressed', String((view.dataset.view === 'video') === video));
  }
}

box.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest('button');
  if (!button) return;
  const { turn, view } = button.dataset;
  if (turn) card += Number(turn);
  else if (view) video = view === 'video';
  else {
    on = !on;
    video = false;
    card = 0;
    board.to(on ? 0 : 1, on ? 130 : 260);
  }
  draw();
});
