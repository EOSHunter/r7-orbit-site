/* eslint-disable @typescript-eslint/no-unused-vars */
// Copied from the R7 Loose Ends app's web/spool.js, so the page and the app show the same drawing.
// The spool of thread, drawn from real 3D shapes. out: 1 is a loose end hanging free, 0 is all wound up, and anything between is winding in.
const drawSpool = (() => {
  const rad = Math.PI / 180,
    yaw = 0,
    pitch = 24 * rad,
    roll = 9 * rad;
  const see = ([x, y, z]) => {
    const b = y * Math.cos(pitch) + z * Math.sin(pitch),
      depth = -y * Math.sin(pitch) + z * Math.cos(pitch);
    return [x * Math.cos(roll) - b * Math.sin(roll), x * Math.sin(roll) + b * Math.cos(roll), depth];
  };
  const n = (v) => Math.round(v * 10) / 10;
  const line = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
  const path = (pts) => line(pts) + 'Z';
  // A ring around the spool at height y. 90 degrees faces you.
  const arc = (r, y, from = 0, to = 360, step = 6) =>
    Array.from({ length: Math.round(Math.abs(to - from) / step) + 1 }, (_, i) => {
      const a = (from + ((to - from) * i) / Math.round(Math.abs(to - from) / step)) * rad;
      return see([r * Math.cos(a), y, r * Math.sin(a)]);
    });
  const wall = (r, top, bottom, from = 0, to = 180, r2 = r) =>
    path([...arc(r, top, from, to), ...arc(r2, bottom, to, from)]);
  const K = '#14191A',
    P = '#F4EEDB',
    S = '#FFFBEF',
    Y = '#FFCF51',
    B = '#214ADB',
    G = '#C5C2B4';
  const R = 142,
    BODY = 104,
    T = 36,
    TOP = -168,
    BOT = 168; // the round ends, the thread between them, and how thick the ends are
  // The loose end comes off near the top, falls past the side and wanders off along the floor. Small icons get a plainer one.
  const knots = [
    [BODY - 30, -96],
    [BODY + 10, -92],
    [158, -62],
    [172, -6],
    [158, 50],
    [162, 108],
    [196, 146],
    [240, 136],
    [246, 96],
    [216, 84],
    [202, 116],
    [222, 172],
  ];
  const plain = [
    [BODY - 30, -92],
    [BODY + 14, -90],
    [172, -50],
    [186, 26],
    [176, 100],
    [202, 160],
    [256, 160],
  ];
  const curve = (sway, knots) => {
    const p = knots.map(([x, y], i) => {
        const k = i / (knots.length - 1);
        return [x + sway * k * k * 16, y + sway * k * 7];
      }),
      out = [];
    for (let i = 0; i < p.length - 1; i++)
      for (let s = 0; s < 14; s++) {
        const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]],
          t = s / 14;
        out.push(
          [0, 1].map(
            (k) =>
              0.5 *
              (2 * b[k] +
                (c[k] - a[k]) * t +
                (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
                (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t),
          ),
        );
      }
    return [...out, p.at(-1)];
  };
  // Face pixels are wrapped around the thread, so they bend with it.
  const on = (x, y, w, h) => {
    const at = (u, v) => {
        const a = Math.PI / 2 - u / BODY;
        return see([BODY * Math.cos(a), v, BODY * Math.sin(a)]);
      },
      side = Array.from({ length: 5 }, (_, i) => x + (w * i) / 4);
    return path([...side.map((u) => at(u, y)), ...side.reverse().map((u) => at(u, y + h))]);
  };
  return (out = 1, id = 's', small = false, sway = 0) => {
    const w = small ? 17 : 10,
      edge = `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
    const low = TOP + T,
      high = BOT - T,
      awake = out > 0.5;
    const shape = [
      path(arc(R, TOP)),
      wall(R, TOP, low),
      wall(BODY, low, high),
      path(arc(R, high)),
      wall(R, high, BOT),
    ].join('');
    const full = curve(sway, small ? plain : knots),
      tail = full.slice(0, Math.max(2, Math.round(full.length * out))),
      loose = out > 0.03 ? line(tail) : '';
    const thick = small ? 28 : 17,
      rope = (c, more) =>
        loose &&
        `<path d="${loose}" fill="none" stroke="${c}" stroke-width="${thick + more}" stroke-linecap="round" stroke-linejoin="round"/>`;
    // Winds: short strokes in from both sides, leaving room for the face.
    const winds = small
      ? ''
      : Array.from({ length: 14 }, (_, i) => {
          const y = low + 14 + i * 17,
            near = y > -62 && y < 78,
            tilt = 9;
          const cut = (a, b) =>
            line(
              arc(BODY, 0, a, b, 6).map(([x, q], j, l) => [
                x - Math.sin(roll) * (y + (tilt * (a + ((b - a) * j) / (l.length - 1))) / 180) * Math.cos(pitch),
                q + Math.cos(roll) * (y + (tilt * (a + ((b - a) * j) / (l.length - 1))) / 180) * Math.cos(pitch),
              ]),
            );
          return near ? cut(2, 38 + ((i * 7) % 12)) + cut(178, 142 - ((i * 5) % 12)) : cut(2, 178);
        }).join('');
    const eye = small ? 34 : 27,
      face = awake
        ? on(-62, -40, eye, 44) +
          on(62 - eye, -40, eye, 44) +
          on(-46, 28, 17, 15) +
          on(-31, 41, 62, 15) +
          on(29, 28, 17, 15)
        : on(-66, -10, 38, 13) + on(28, -10, 38, 13) + on(-46, 28, 17, 15) + on(-31, 41, 62, 15) + on(29, 28, 17, 15);
    const dots = `url(#${id}d)`,
      shade = (r, a, b, r2) => (small ? '' : `<path d="${wall(r, a, b, 0, 50, r2)}" fill="${dots}" opacity=".85"/>`);
    return `<defs><pattern id="${id}d" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="6" cy="6" r="3.3" fill="${K}"/></pattern></defs>
<path d="${shape}" fill="${P}" stroke="${P}" stroke-width="${small ? 44 : 38}" stroke-linejoin="round"/>${rope(P, small ? 46 : 38)}
<path d="${wall(R, high, BOT)}" fill="${B}" ${edge}/>${shade(R, high, BOT)}<path d="${wall(R, high, BOT)}" fill="none" ${edge}/><path d="${path(arc(R, high))}" fill="${S}" ${edge}/>
${small ? '' : `<path d="${path([...arc(BODY + 16, high + 2, 0, 180), ...arc(BODY, high, 180, 0)])}" fill="${dots}" opacity=".8"/>`}
<path d="${wall(BODY, low - 10, high)}" fill="${Y}" ${edge}/>${shade(BODY, low, high)}<path d="${winds}" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" opacity=".9"/><path d="${wall(BODY, low - 10, high)}" fill="none" ${edge}/>
<path d="${face}" fill="${K}"/>
${rope(K, small ? 26 : 20)}${rope(Y, 0)}
<path d="${wall(R, TOP, low)}" fill="${B}" ${edge}/>${shade(R, TOP, low)}<path d="${wall(R, TOP, low)}" fill="none" ${edge}/><path d="${path(arc(R, TOP))}" fill="${S}" ${edge}/>
<path d="${path(arc(small ? 44 : 40, TOP))}" fill="${K}"/>${small ? '' : `<path d="${line(arc(94, TOP, 200, 300))}" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round"/>`}`;
  };
})();
export default drawSpool;
