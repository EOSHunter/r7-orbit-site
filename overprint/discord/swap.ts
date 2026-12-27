// The Discord page's artwork: press a small bubble and its face trades places with the big one.
import { CROWD } from './crowd';
import { FACES, pixels, type FaceName } from './faces';

const LABELS: Record<FaceName, string> = {
  smile: 'smiling',
  laugh: 'laughing',
  love: 'heart-eyed',
  cry: 'crying',
  wow: 'surprised',
  sideeye: 'side-eye',
  crash: 'crashed',
};

export function swapFaces(root: HTMLElement) {
  const now = CROWD.map((bubble) => bubble.face);
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-swap]')];
  const draw = (i: number) => {
    const bubble = root.querySelector(`[data-bubble="${i}"]`)!;
    bubble.querySelector('[data-screen]')!.setAttribute('fill', FACES[now[i]].screen);
    bubble.querySelector('[data-face]')!.innerHTML = pixels(now[i]);
    return bubble;
  };
  const label = (button: HTMLButtonElement) =>
    button.setAttribute('aria-label', `Show the ${LABELS[now[Number(button.dataset.swap)]]} face`);
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  for (const button of buttons) {
    label(button);
    button.hidden = false;
    button.addEventListener('click', () => {
      const i = Number(button.dataset.swap);
      [now[0], now[i]] = [now[i], now[0]];
      label(button);
      for (const bubble of [draw(0), draw(i)]) {
        if (still.matches) continue;
        bubble.animate(
          [{ transform: 'scale(.86)' }, { transform: 'scale(1.06)', offset: 0.6 }, { transform: 'none' }],
          { duration: 260, easing: 'ease-out' },
        );
      }
    });
  }
}
