// The apps' characters, drawn by the same code as in the apps (art/), and the one move each of them makes.
import clapper from './art/clapper.js';
import spool from './art/spool.js';
import light from './art/switch.js';

type Draw = (at: number, id: string) => string;
export const MATES: Record<'switch' | 'spool' | 'clapper', { box: string; draw: Draw }> = {
  switch: { box: '-195 -285 390 570', draw: (at, id) => light(at, id) },
  spool: { box: '-190 -230 474 460', draw: (at, id) => spool(at, id) },
  clapper: { box: '-240 -262 480 500', draw: (at, id) => clapper(at, id) },
};
export type MateName = keyof typeof MATES;

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Moves a character drawn by Mate.astro. 1 is up (switch on, thread loose, clapperboard open) and 0 is down. */
export function mate(svg: SVGSVGElement) {
  const { draw } = MATES[svg.dataset.mate as MateName];
  let at = 1;
  let frame = 0;
  const pose = (to: number) => {
    at = to;
    svg.innerHTML = draw(to, svg.dataset.id!);
  };
  const run = (ms: number, step: (part: number) => number, end: number) => {
    cancelAnimationFrame(frame);
    if (still()) return;
    const start = performance.now();
    const tick = (now: number) => {
      const part = Math.min(1, Math.max(0, now - start) / ms);
      pose(part < 1 ? step(part) : end);
      if (part < 1) frame = requestAnimationFrame(tick);
    };
    tick(start);
  };
  return {
    /** Goes to a position and stays there. */
    to(end: number, ms = 220) {
      if (still()) return pose(end);
      const from = at;
      run(ms, (part) => from + (end - from) * part * part * (3 - 2 * part), end);
    },
    /** Goes down and comes back up. */
    play(ms = 620) {
      run(ms, (part) => 1 - Math.sin(Math.PI * part) ** 2, 1);
    },
  };
}
