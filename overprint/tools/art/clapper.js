/* eslint-disable @typescript-eslint/no-unused-vars */
// Copied from the R7 Showtime app's web/clapper.js, so the page and the app show the same drawing.
// The clapperboard, drawn from real 3D shapes. open: 1 is arm up and ready, 0 is clapped shut, and anything between is mid-clap.
const drawClapper = (() => {
  const rad = Math.PI / 180,
    yaw = 24 * rad,
    pitch = 19 * rad,
    roll = -6 * rad;
  const see = ([x, y, z]) => {
    const a = x * Math.cos(yaw) - z * Math.sin(yaw),
      d = x * Math.sin(yaw) + z * Math.cos(yaw);
    const b = y * Math.cos(pitch) + d * Math.sin(pitch),
      depth = -y * Math.sin(pitch) + d * Math.cos(pitch);
    return [a * Math.cos(roll) - b * Math.sin(roll), a * Math.sin(roll) + b * Math.cos(roll), depth];
  };
  const n = (v) => Math.round(v * 10) / 10;
  const path = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z';
  const hull = (pts) => {
    const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list) =>
      list.reduce((h, c) => {
        while (
          h.length > 1 &&
          (h.at(-1)[0] - h.at(-2)[0]) * (c[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (c[0] - h.at(-2)[0]) <= 0
        )
          h.pop();
        return [...h, c];
      }, []);
    return [...half(p).slice(0, -1), ...half(p.reverse()).slice(0, -1)];
  };
  const K = '#14191A',
    P = '#F4EEDB',
    S = '#FFFBEF',
    BLUE = '#214ADB';
  const L = -178,
    R = 178,
    T = -78,
    B = 168,
    D = 80,
    BAR = 64; // left, right, top and bottom of the board, its thickness, and the height of each striped bar
  const flat = (z) => {
    const o = see([0, 0, z]),
      x = see([1, 0, z]),
      y = see([0, 1, z]);
    return `matrix(${[x[0] - o[0], x[1] - o[1], y[0] - o[0], y[1] - o[1], o[0], o[1]].map((v) => v.toFixed(4)).join(' ')})`;
  };
  return (open = 1, id = 'c', small = false) => {
    const w = small ? 17 : 10,
      ink = `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`,
      bars = small ? 3 : 4;
    const box = (x0, x1, y0, y1) =>
      [0, D].flatMap((z) => [
        [x0, y0, z],
        [x1, y0, z],
        [x1, y1, z],
        [x0, y1, z],
      ]);
    // The arm turns around a pin near its left end.
    const pin = [L + 26, T - BAR / 2],
      turn = -25 * open * rad;
    const swing = ([x, y, z]) => {
      const a = x - pin[0],
        b = y - pin[1];
      return [pin[0] + a * Math.cos(turn) - b * Math.sin(turn), pin[1] + a * Math.sin(turn) + b * Math.cos(turn), z];
    };
    const still = (p) => p,
      quad = (pts, move, fill, extra = '') =>
        `<path d="${path(pts.map((p) => see(move(p))))}" fill="${fill}" ${extra}/>`;
    // One striped bar: front, top and right end, with stripes that lean and carry on over the top.
    const bar = (y, lean, move) => {
      const mid = see(move([0, y, D / 2])),
        out1 = see(move([0, y - 1, D / 2])),
        lit = out1[2] > mid[2];
      const y1 = y + BAR,
        step = (R - L) / bars,
        half = step / 2,
        clamp = (x) => Math.max(L, Math.min(R, x)),
        out = [];
      out.push(
        quad(
          [
            [L, y, D],
            [R, y, D],
            [R, y1, D],
            [L, y1, D],
          ],
          move,
          S,
        ),
        lit
          ? quad(
              [
                [L, y, 0],
                [R, y, 0],
                [R, y, D],
                [L, y, D],
              ],
              move,
              S,
            )
          : '',
      );
      out.push(
        quad(
          [
            [R, y, 0],
            [R, y, D],
            [R, y1, D],
            [R, y1, 0],
          ],
          move,
          BLUE,
        ),
        quad(
          [
            [R, y, 0],
            [R, y, D],
            [R, y1, D],
            [R, y1, 0],
          ],
          move,
          `url(#${id}d)`,
          'opacity=".75"',
        ),
      );
      for (let i = -1; i <= bars; i++) {
        const a = L + i * step + (lean > 0 ? 0 : half * 0.3),
          b = a + half,
          s = lean * BAR * 0.62;
        // Clip each slanted stripe to the bar's ends.
        const cut = (pts) => {
          let q = pts;
          for (const [e, g] of [
            [L, 1],
            [R, -1],
          ])
            q = q.flatMap((p, k) => {
              const o = q[(k + 1) % q.length],
                ip = (p[0] - e) * g >= 0,
                io = (o[0] - e) * g >= 0,
                t = (e - p[0]) / (o[0] - p[0]),
                m = [e, p[1] + (o[1] - p[1]) * t, p[2] + (o[2] - p[2]) * t];
              return ip ? (io ? [p] : [p, m]) : io ? [m] : [];
            });
          return q;
        };
        const front = cut([
            [a + s, y, D],
            [b + s, y, D],
            [b, y1, D],
            [a, y1, D],
          ]),
          top = cut([
            [a + s, y, D],
            [b + s, y, D],
            [b + s, y, 0],
            [a + s, y, 0],
          ]);
        for (const f of lit ? [front, top] : [front]) if (f.length > 2) out.push(quad(f, move, K));
      }
      out.push(
        quad(
          [
            [L, y, D],
            [R, y, D],
            [R, y1, D],
            [L, y1, D],
          ],
          move,
          'none',
          ink,
        ),
        lit
          ? quad(
              [
                [L, y, 0],
                [R, y, 0],
                [R, y, D],
                [L, y, D],
              ],
              move,
              'none',
              ink,
            )
          : '',
        quad(
          [
            [R, y, 0],
            [R, y, D],
            [R, y1, D],
            [R, y1, 0],
          ],
          move,
          'none',
          ink,
        ),
      );
      return out.join('');
    };
    const board = path(hull(box(L, R, T, B).map(see))),
      arm = path(hull(box(L, R, T - BAR, T).map((p) => see(swing(p)))));
    const rim = `fill="${P}" stroke="${P}" stroke-width="${small ? 46 : 40}" stroke-linejoin="round"`;
    const side = [
        [R, T, 0],
        [R, T, D],
        [R, B, D],
        [R, B, 0],
      ],
      y0 = T + BAR;
    const shut = open < 0.35;
    // Dot eyes and a pixel smile. The smile opens into a grin when the board claps.
    const eyes = small ? 'M-104 12h50v58h-50zM54 12h50v58H54z' : 'M-96 14h38v46h-38zM58 14h38v46H58z';
    const mouth = small
      ? 'M-56 88h28v16h56V88h28v30H28v18h-56v-18h-28z'
      : shut
        ? 'M-52 80h104v24H38v16H22v10h-44v-10h-16v-16h-14z'
        : 'M-58 78h20v12h14v9h48v-9h14V78h20v22H44v12H28v8h-56v-8h-16v-12h-14z';
    const spot = see(swing([pin[0], pin[1], D])),
      pinR = small ? 0 : 11;
    return `<defs><pattern id="${id}d" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="6.5" cy="6.5" r="3.9" fill="${K}"/></pattern></defs>
<path d="${board}" ${rim}/><path d="${arm}" ${rim}/>
<path d="${board}" fill="${K}" ${ink}/>
${quad(side, still, BLUE, ink)}${quad(side, still, `url(#${id}d)`, 'opacity=".75"')}
${quad(
  [
    [L, y0, D],
    [R, y0, D],
    [R, B, D],
    [L, B, D],
  ],
  still,
  S,
  ink,
)}
${bar(T, -1, still)}
<g transform="${flat(D)}"><path d="${eyes}${mouth}" fill="${K}"/></g>
${bar(T - BAR, 1, swing)}
${pinR ? `<circle cx="${n(spot[0])}" cy="${n(spot[1])}" r="${pinR}" fill="#FFCF51" stroke="${K}" stroke-width="7"/>` : ''}`;
  };
})();
export default drawClapper;
