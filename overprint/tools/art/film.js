// Copied from the R7 Roll Call app's web/film.js, so the page and the app show the same drawing.
// The film canister, drawn from real 3D shapes. out: 1 is film hanging out, 0 is all wound in, and anything between is winding.
const drawFilm = (() => {
  const rad = Math.PI / 180,
    pitch = 20 * rad,
    roll = -7 * rad;
  const see = ([x, y, z]) => {
    const b = y * Math.cos(pitch) + z * Math.sin(pitch);
    return [x * Math.cos(roll) - b * Math.sin(roll), x * Math.sin(roll) + b * Math.cos(roll)];
  };
  const n = (v) => Math.round(v * 10) / 10,
    line = (p) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L'),
    path = (p) => line(p) + 'Z';
  const arc = (r, y, a = 0, b = 360) => {
    const k = Math.max(4, Math.round(Math.abs(b - a) / 6));
    return Array.from({ length: k + 1 }, (_, i) => {
      const t = (a + ((b - a) * i) / k) * rad;
      return see([r * Math.cos(t), y, r * Math.sin(t)]);
    });
  };
  const wall = (r, top, bot, a = 0, b = 180) => path([...arc(r, top, a, b), ...arc(r, bot, b, a)]);
  const K = '#14191A',
    P = '#F4EEDB',
    S = '#FFFBEF',
    Y = '#FFCF51',
    B = '#214ADB',
    R = '#FA4224',
    T = '#61D6C5';
  const BODY = 112,
    CAP = 124,
    TOP = -150,
    LOW = -118,
    HIGH = 128,
    BOT = 160;
  // The film leaves the slot on the right, swings toward you and curls away. This is its path seen from above.
  const LEN = 214,
    trail = (() => {
      const p = [[88, 66]];
      let a = 32 * rad;
      for (let s = 0; s < 300; s += 2) {
        a += (s < 60 ? -0.55 : s < 150 ? -0.95 : 1.15) * rad;
        const [x, z] = p.at(-1);
        p.push([x + 2 * Math.cos(a), z + 2 * Math.sin(a)]);
      }
      return p;
    })();
  const at = (s, y) => {
    const i = Math.max(0, Math.min(trail.length - 1.001, s / 2)),
      k = Math.floor(i),
      f = i - k,
      [a, b] = [trail[k], trail[k + 1]];
    return see([a[0] + (b[0] - a[0]) * f, y, a[1] + (b[1] - a[1]) * f]);
  };
  const on = (x, y, w, h) => {
    const q = (u, v) => {
        const a = Math.PI / 2 - u / BODY;
        return see([BODY * Math.cos(a), v, BODY * Math.sin(a)]);
      },
      side = Array.from({ length: 5 }, (_, i) => x + (w * i) / 4);
    return path([...side.map((u) => q(u, y)), ...side.reverse().map((u) => q(u, y + h))]);
  };
  const F0 = -96,
    F1 = 106;
  return (out = 1, id = 'f', small = false, glad = false) => {
    const w = small ? 17 : 10,
      ink = `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,
      dots = `url(#${id}d)`;
    const len = (small ? 170 : LEN) * out;
    // A patch of film, measured back from its free end, so the pictures travel with the film as it winds in.
    const patch = (u0, u1, y0, y1) => {
      const a = Math.max(0, len - u1),
        b = len - u0;
      if (b <= a + 0.5) return '';
      const k = 8,
        xs = Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k);
      return path([...xs.map((s) => at(s, y0)), ...xs.reverse().map((s) => at(s, y1))]);
    };
    const sheet = len > 3 ? patch(0, len, F0, F1) : '';
    let film = '';
    if (sheet) {
      film = `<path d="${sheet}" fill="${K}" ${ink}/>`;
      const step = small ? 34 : 21;
      for (let u = small ? 14 : 9; u < len; u += step)
        film += `<path d="${patch(u, u + step * 0.48, F0 + 10, F0 + 26)}${patch(u, u + step * 0.48, F1 - 26, F1 - 10)}" fill="${S}"/>`;
      const looks = [
          [T, B],
          [Y, R],
          [S, B],
          [R, K],
        ],
        wide = small ? 150 : 76;
      const spot = (u, y) => at(len - u, y);
      for (let i = 0, u = 9; u < len; u += wide + 8, i++) {
        const fits = u + wide <= len;
        const [sky, land] = looks[i % 4];
        film +=
          `<path d="${patch(u, u + wide, F0 + 38, F1 - 38)}" fill="${sky}"/><path d="${patch(u, u + wide, F1 - 66, F1 - 38)}" fill="${land}"/>` +
          (fits
            ? `<path d="${path(
                [
                  [0.98, 40],
                  [0.68, 82],
                  [0.5, 58],
                  [0.28, 100],
                  [0.02, 40],
                ].map(([k, h]) => spot(u + wide * k, F1 - h)),
              )}" fill="${land}"/><path d="${path(Array.from({ length: 16 }, (_, q) => spot(u + wide * 0.27 + 11 * Math.cos((q * Math.PI) / 8) * (small ? 2 : 1), F0 + 56 + 11 * Math.sin((q * Math.PI) / 8))))}" fill="${i % 4 === 2 ? R : i % 4 === 3 ? Y : S}"/>`
            : '');
      }
    }
    const shapes =
      path(arc(46, TOP - 34)) +
      wall(46, TOP - 34, TOP) +
      path(arc(CAP, TOP)) +
      wall(CAP, TOP, LOW) +
      wall(BODY, LOW, HIGH) +
      path(arc(CAP, HIGH)) +
      wall(CAP, HIGH, BOT);
    const rim = `fill="${P}" stroke="${P}" stroke-width="${small ? 44 : 38}" stroke-linejoin="round"`,
      shade = (r, a, b) => (small ? '' : `<path d="${wall(r, a, b, 0, 46)}" fill="${dots}" opacity=".85"/>`);
    const e = small ? 34 : 27,
      x = 12,
      eyes = on(-74 + x, -30, e, 42) + on(74 - x - e - 6, -30, e, 42);
    const mouth = glad
      ? on(-44, 28, 82, 14) + on(-33, 41, 60, 14) + on(-20, 54, 34, 11)
      : on(-40, 32, 15, 14) + on(-27, 44, 50, 14) + on(21, 32, 15, 14);
    return `<defs><pattern id="${id}d" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="6" cy="6" r="3.3" fill="${K}"/></pattern></defs>
<path d="${shapes}" ${rim}/>${sheet && `<path d="${sheet}" ${rim}/>`}
<path d="${wall(CAP, HIGH, BOT)}" fill="${Y}" ${ink}/>${shade(CAP, HIGH, BOT)}<path d="${wall(CAP, HIGH, BOT)}" fill="none" ${ink}/><path d="${path(arc(CAP, HIGH))}" fill="${Y}" ${ink}/>
<path d="${wall(BODY, LOW - 8, HIGH)}" fill="${B}" ${ink}/>${shade(BODY, LOW, HIGH)}<path d="${on(-86, 88, 120, 12)}" fill="${Y}"/><path d="${wall(BODY, LOW - 8, HIGH)}" fill="none" ${ink}/>
<path d="${eyes}${mouth}" fill="${S}"/>${film}
<path d="${wall(CAP, TOP, LOW)}" fill="${Y}" ${ink}/>${shade(CAP, TOP, LOW)}<path d="${wall(CAP, TOP, LOW)}" fill="none" ${ink}/><path d="${path(arc(CAP, TOP))}" fill="${S}" ${ink}/>
<path d="${wall(46, TOP - 34, TOP)}" fill="${K}" ${ink}/><path d="${path(arc(46, TOP - 34))}" fill="${P}" ${ink}/>${small ? '' : `<path d="${path(arc(20, TOP - 34))}" fill="${K}"/>`}`;
  };
})();

export default drawFilm;
