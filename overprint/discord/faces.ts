// The pixel faces of the R7 Orbit Discord's own emojis (:orbit_face_smile: and so on), drawn on a 16 x 16 grid.
// `S` and the rest are the ink of one pixel, `.` shows the face's own color.
const INK = {
  S: 'var(--op-stock)',
  K: 'var(--op-key)',
  R: 'var(--op-signal)',
  P: 'var(--op-pool)',
};
const E = '................';

export const FACES = {
  smile: {
    screen: 'var(--op-cobalt)',
    rows: [
      ...[E, E, E, '..SSS......SSS..', '.SSSSS....SSSSS.', '.SS.SS....SS.SS.', '.SS.SS....SS.SS.', E],
      ...['...SS......SS...', '...SS......SS...', '...SSS....SSS...', '....SSSSSSSS....', '.....SSSSSS.....'],
    ],
  },
  laugh: {
    screen: 'var(--op-ticket)',
    rows: [
      ...[E, E, '.KK..........KK.', '..KKK......KKK..', '....KK....KK....', '..KKK......KKK..', '.KK..........KK.', E],
      ...['..KKKKKKKKKKKK..', '..KSSSSSSSSSSK..', '..KKKKKKKKKKKK..', '...KKRRRRRRKK...', '....KRRRRRRK....'],
      '.....KKKKKK.....',
    ],
  },
  love: {
    screen: 'var(--op-signal)',
    rows: [
      ...[
        E,
        E,
        '.SS.SS....SS.SS.',
        '.SSSSS....SSSSS.',
        '.SSSSS....SSSSS.',
        '..SSS......SSS..',
        '...S........S...',
        E,
        E,
      ],
      ...['...SS......SS...', '...SSS....SSS...', '....SSSSSSSS....', '.....SSSSSS.....'],
    ],
  },
  cry: {
    screen: 'var(--op-cobalt)',
    rows: [
      ...[E, E, E, '.SSSSS....SSSSS.', '.SSSSS....SSSSS.', '..PPP......PPP..', '..PPP......PPP..', '..PPP......PPP..'],
      ...['..PPP......PPP..', '..PPP.SSSS.PPP..', '..PPPSSSSSSPPP..', '..PPPSS..SSPPP..', '..PPP......PPP..'],
      ...['..PPP......PPP..', '..PPP......PPP..', '..PPP......PPP..'],
    ],
  },
  wow: {
    screen: 'var(--op-pool)',
    rows: [
      ...[E, E, '..KKKK....KKKK..', '.KKSSKK..KKSSKK.', '.KKSSKK..KKSSKK.', '.KKKKKK..KKKKKK.', '..KKKK....KKKK..', E],
      ...['......KKKK......', '.....KKKKKK.....', '.....KRRRRK.....', '.....KRRRRK.....', '.....KKKKKK.....'],
      '......KKKK......',
    ],
  },
  sideeye: {
    screen: 'var(--op-ticket)',
    rows: [
      ...[E, E, E, '.KKKKKK..KKKKKK.', '.SSSKKK..SSSKKK.', '.SSSKKK..SSSKKK.', '.SSSKKK..SSSKKK.', '..SSSS....SSSS..'],
      ...[E, E, '......KKKKKKK...', '......KKKKKKK...'],
    ],
  },
  crash: {
    screen: 'var(--op-night)',
    rows: [
      ...[E, E, E, '..SS.SS..SS.SS..', '...SSS....SSS...', '...SSS....SSS...', '..SS.SS..SS.SS..', E, E],
      ...['.....SSSSSS.....', '....SSSSSSSS....', '....SS....SS....'],
    ],
  },
} as const;

export type FaceName = keyof typeof FACES;

/** The face's pixels in a 16 x 16 box, one path per ink, so neighboring pixels never show a seam when the drawing is turned. */
export function pixels(name: FaceName): string {
  const paths: Record<string, string> = {};
  FACES[name].rows.forEach((row, y) => {
    for (const { 0: run, index: x } of row.matchAll(/([A-Z])\1*/g)) {
      paths[run[0]] = (paths[run[0]] ?? '') + `M${x} ${y}h${run.length}v1h-${run.length}z`;
    }
  });
  return Object.entries(paths)
    .map(([ink, d]) => `<path fill="${INK[ink as keyof typeof INK]}" d="${d}"/>`)
    .join('');
}
