// Moves R7's face (R7.astro). The same moves as in the app, in small steps, like his screen would draw them.
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Where the pointer goes on the scan screen, clockwise. It only steps to a neighbour, so it never crosses his face.
const spots = [[318, -14], [560, 60], [586, 236], [540, 400], [250, 432], [10, 340], [14, 190], [28, 40]];

export function animate(box: HTMLElement) {
  const pointer = box.querySelector<SVGGElement>('.pointer');
  let timer = 0;
  let blinker = 0;
  let last = 2;
  let way = 1;

  const later = (fn: () => void, ms: number) => (timer = window.setTimeout(fn, ms));
  const mood = (name: 'hm' | 'oh' | 'smile') => (box.dataset.mood = name);
  const point = (x: number, y: number) => pointer && (pointer.style.transform = `translate(${x}px,${y}px)`);
  /** Look at a point of the 710 by 540 drawing. */
  const look = (x: number, y: number) => {
    const dx = x - 330;
    const dy = y - 205;
    const distance = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, distance / 190);
    const px = Math.round(((dx / distance) * reach * 30) / 6) * 6;
    const py = Math.round(((dy / distance) * reach * 20) / 5) * 5;
    for (const [name, value] of Object.entries({ px, py, fx: px * 0.55, fy: py * 0.4 })) {
      box.style.setProperty('--' + name, value + 'px');
    }
  };
  const blink = () => {
    box.classList.add('blink');
    window.setTimeout(() => box.classList.remove('blink'), 130);
    blinker = window.setTimeout(blink, 1800 + Math.random() * 2600);
  };
  const stop = () => {
    clearTimeout(timer);
    clearTimeout(blinker);
  };
  const hunt = (n = 0) => {
    if (n % 9 === 8) {
      mood('smile');
      later(() => hunt(n + 1), 900);
      return;
    }
    if (Math.random() < 0.25) way = -way;
    last = (last + way + spots.length) % spots.length;
    const [x, y] = spots[last];
    mood(n % 4 === 2 ? 'oh' : 'hm');
    look(x, y);
    window.setTimeout(() => point(x, y), 140);
    later(() => hunt(n + 1), 620 + Math.random() * 620);
  };
  return {
    look,
    stop,
    search() {
      stop();
      blinker = window.setTimeout(blink, 1500);
      hunt();
    },
    watch(x: number, y: number) {
      stop();
      mood('hm');
      look(x, y);
      if (!still()) blinker = window.setTimeout(blink, 1500);
    },
    smile() {
      stop();
      mood('smile');
      look(330, 205);
    },
  };
}
