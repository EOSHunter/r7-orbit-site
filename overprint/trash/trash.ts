import { DISK, FREE, GOAL, LEAST, MOST, call, gb, plan, safe, sum } from '../../src/lib/trash-pc';
import { animate, still } from './r7';

const page = document.querySelector<HTMLElement>('.trash');
if (page) {
  hero(page);
  demo(page.querySelector<HTMLElement>('.win')!);
}

/** R7 watches the visitor's mouse. When it's quiet, he watches paper fly into the bin. */
function hero(page: HTMLElement) {
  const art = page.querySelector<HTMLElement>('.stage')!;
  const box = art.querySelector<HTMLElement>('.r7')!;
  const paper = art.querySelector<SVGElement>('.paper')!;
  const can = art.querySelector<HTMLElement>('.can')!;
  const r7 = animate(box);
  r7.watch(560, 330);
  if (still()) return;

  let last = 0;
  let happy = false;
  let seen = true;
  const look = (x: number, y: number) => !happy && r7.look(x, y);
  const quiet = () => Date.now() - last > 1500;
  const at = (x: number, y: number) => ({ left: x / 7.1 + '%', top: y / 5.4 + '%' });
  const gulp = () => {
    can.classList.remove('gulp');
    void can.offsetWidth;
    can.classList.add('gulp');
  };
  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || !seen) return;
      last = Date.now();
      const frame = box.getBoundingClientRect();
      look(((event.clientX - frame.left) / frame.width) * 710, ((event.clientY - frame.top) / frame.height) * 540);
    },
    { passive: true },
  );
  new IntersectionObserver((entries) => (seen = entries[entries.length - 1].isIntersecting)).observe(art);

  const toss = () => {
    if (!seen || document.hidden) return;
    paper.animate(
      [
        { ...at(-10, 40), opacity: 0, transform: 'rotate(-30deg)' },
        { ...at(60, -8), opacity: 1, transform: 'rotate(-12deg)', offset: 0.18 },
        { ...at(290, -46), opacity: 1, transform: 'rotate(40deg)', offset: 0.45 },
        { ...at(500, 60), opacity: 1, transform: 'rotate(120deg)', offset: 0.72 },
        { ...at(548, 340), opacity: 1, transform: 'rotate(170deg)', offset: 0.99 },
        { ...at(548, 350), opacity: 0, transform: 'rotate(170deg)' },
      ],
      { duration: 1500, easing: 'linear' },
    );
    for (const [ms, x, y] of [[0, 20, 60], [420, 200, 0], [760, 420, 0], [1050, 600, 120], [1300, 640, 330], [2300, 330, 205]]) {
      setTimeout(() => quiet() && look(x, y), ms);
    }
    setTimeout(gulp, 1400);
  };
  setTimeout(toss, 1200);
  setInterval(toss, 4800);

  for (const link of page.querySelectorAll<HTMLElement>('[data-download]')) {
    link.addEventListener('pointerenter', () => {
      happy = true;
      r7.smile();
      gulp();
    });
    link.addEventListener('pointerleave', () => {
      happy = false;
      r7.watch(560, 330);
    });
  }
}

/** The app's main screen, working, with a made-up PC behind it (src/lib/trash-pc.ts). */
function demo(win: HTMLElement) {
  const $ = <T extends HTMLElement>(selector: string) => win.querySelector<T>(selector)!;
  const $$ = <T extends HTMLElement>(selector: string) => [...win.querySelectorAll<T>(selector)];
  const number = $<HTMLInputElement>('input[type=number]');
  const slider = $<HTMLInputElement>('input[type=range]');
  const act = $<HTMLButtonElement>('.act');
  const alt = $<HTMLButtonElement>('.alt');
  const side = $('.side');
  const lookScreen = $('.look');
  const r7 = animate($('.look .r7'));
  const tabs = $$<HTMLButtonElement>('[data-tab]');

  let goal = GOAL;
  let picks = new Set(plan(goal));
  const extra = new Set<number>();
  let stage: 'plan' | 'moving' | 'binned' | 'done' = 'plan';
  let free = FREE;

  const total = () => sum([...picks].map((i) => safe[i])) + sum([...extra].map((i) => call[i]));
  const chosen = (box: HTMLInputElement) => (box.dataset.list === 'safe' ? picks : extra);
  const big = (n: number) => {
    const unit = document.createElement('small');
    unit.textContent = 'GB';
    $('.total').replaceChildren(gb(n), unit);
  };

  function openTab(name: string) {
    for (const tab of tabs) {
      const on = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = $('#trash-' + tab.dataset.tab);
      panel.hidden = !on;
      if (on) $('.tabs p').textContent = panel.dataset.note ?? '';
    }
  }

  function draw() {
    const size = total();
    const count = picks.size + extra.size;
    const planning = stage === 'plan';
    for (const box of $$<HTMLInputElement>('.row input')) {
      box.checked = chosen(box).has(Number(box.dataset.i));
      box.disabled = !planning;
      box.closest('.row')!.classList.toggle('on', box.checked);
    }
    for (const stop of $$<HTMLButtonElement>('.stops button')) {
      stop.classList.toggle('on', Number(stop.dataset.n) === goal);
      stop.disabled = !planning;
    }
    number.disabled = slider.disabled = !planning;
    alt.hidden = true;
    act.disabled = false;
    big(stage === 'done' ? free : size);

    let say: string;
    if (stage === 'plan') {
      const reached = size >= goal;
      const all = picks.size === safe.length;
      if (!count) say = 'Nothing is ticked yet.';
      else if (reached) say = `${count} ${count === 1 ? 'thing gets' : 'things get'} you there${extra.size ? '' : ', and none of it is your own work'}.`;
      else say = `That's ${gb(goal - size)} GB short. ${all ? 'Everything safe is already ticked, so the rest is your call.' : 'Tick something else to get there.'}`;
      act.textContent = count ? `Move ${count} to the Recycle Bin` : 'Tick something first';
      act.disabled = !count;
      if (!reached && all && !extra.size) {
        alt.hidden = false;
        alt.textContent = 'See what else there is';
      }
    } else if (stage === 'moving') {
      say = 'Moving to the Recycle Bin.';
      act.textContent = 'Moving';
      act.disabled = true;
    } else if (stage === 'binned') {
      say = "It's in the Recycle Bin and still takes up space. Check your projects open, then empty it to get the room.";
      act.textContent = `Empty these ${gb(size)} GB for good`;
      alt.hidden = false;
      alt.textContent = 'Put everything back';
    } else {
      say = `Free now. You got ${gb(free - FREE)} GB back.`;
      act.textContent = 'Start over';
    }
    $('.say').textContent = say;

    const going = stage === 'done' ? 0 : size;
    $('.used').style.width = ((DISK - free - going) / DISK) * 100 + '%';
    $('.going').style.width = (going / DISK) * 100 + '%';
    $('.now').textContent = gb(stage === 'done' ? FREE : free) + ' GB';
    $('.then').textContent = gb(free + going) + ' GB';
    $('.now-label').textContent = stage === 'done' ? 'Before' : 'Free now';
    $('.then-label').textContent = stage === 'done' ? 'Free now' : stage === 'binned' ? 'Once emptied' : 'After';
  }

  function want(n: number) {
    goal = Math.max(LEAST, Math.min(MOST, Math.round(n) || LEAST));
    slider.value = String(goal);
    if (document.activeElement !== number) number.value = String(goal);
    number.style.width = String(goal).length + 0.1 + 'ch';
    picks = new Set(plan(goal));
    extra.clear();
    draw();
  }

  // The scan is a show: R7 looks around for a few seconds, then the made-up results appear.
  let ticker = 0;
  const scanned = (part: number) => {
    $('.load i').style.width = part * 100 + '%';
    $('.files').textContent = Math.round(part * part * 1327790).toLocaleString('en-US') + ' files so far';
  };
  const looking = (on: boolean) => {
    lookScreen.hidden = !on;
    side.classList.toggle('off', on);
    for (const part of $$('.ask, .tabs, .panels')) part.inert = on;
  };
  function scan() {
    if (stage === 'moving') return;
    clearInterval(ticker);
    free = FREE;
    stage = 'plan';
    want(goal);
    if (still()) return;
    scanned(0);
    looking(true);
    r7.search();
    const started = Date.now();
    ticker = window.setInterval(() => {
      const part = Math.min(1, (Date.now() - started) / 4200);
      scanned(part);
      if (part < 1) return;
      clearInterval(ticker);
      r7.stop();
      looking(false);
    }, 90);
  }

  slider.addEventListener('input', () => want(Number(slider.value)));
  number.addEventListener('input', () => Number(number.value) >= LEAST && want(Number(number.value)));
  number.addEventListener('change', () => (number.value = String(goal)));
  $('.tabs').addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = tabs[(tabs.indexOf(document.activeElement as HTMLButtonElement) + step + tabs.length) % tabs.length];
    openTab(next.dataset.tab!);
    next.focus();
  });
  win.addEventListener('change', (event) => {
    const box = event.target as HTMLInputElement;
    if (!box.dataset.list) return;
    const list = chosen(box);
    if (box.checked) list.add(Number(box.dataset.i));
    else list.delete(Number(box.dataset.i));
    draw();
  });
  win.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest('button');
    if (!button) return;
    const { n, tab, only } = button.dataset;
    if (n) want(Number(n));
    else if (tab) openTab(tab);
    else if ('scan' in button.dataset) scan();
    else if (button === alt) {
      if (stage === 'plan') openTab('call');
      else {
        stage = 'plan';
        draw();
      }
    } else if (button === act) {
      if (stage === 'plan') {
        stage = 'moving';
        draw();
        $('.binbox').classList.add('go');
        setTimeout(() => {
          $('.binbox').classList.remove('go');
          stage = 'binned';
          draw();
        }, 1700);
      } else if (stage === 'binned') {
        free = FREE + total();
        stage = 'done';
        draw();
      } else {
        free = FREE;
        stage = 'plan';
        want(GOAL);
      }
    } else if (only === '') {
      button.dataset.only = button.textContent ?? '';
      button.textContent = 'Only in the real app';
      setTimeout(() => {
        button.textContent = button.dataset.only ?? '';
        button.dataset.only = '';
      }, 1400);
    }
  });

  openTab('safe');
  want(GOAL);
  if (!still()) {
    scanned(0);
    looking(true);
    r7.watch(640, 330);
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        scan();
      },
      { threshold: 0.4 },
    );
    seen.observe(win);
  }
}
