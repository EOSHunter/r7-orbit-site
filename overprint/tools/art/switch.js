// Copied from the R7 Still Running app's web/switch.js, so the page and the app show the same drawing.
// The light switch, drawn from real 3D shapes. on: 1 is up and awake, 0 is down and asleep, and anything between is mid-flip.
const drawSwitch = (() => {
  const rad = Math.PI / 180,
    yaw = 26 * rad,
    pitch = -7 * rad,
    roll = -7 * rad;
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
  const round = (w, h, r, z, cy = 0) =>
    [
      [1, 1, 0],
      [-1, 1, 90],
      [-1, -1, 180],
      [1, -1, 270],
    ].flatMap(([sx, sy, s]) =>
      Array.from({ length: 7 }, (_, i) => [
        sx * (w / 2 - r) + r * Math.cos((s + i * 15) * rad),
        cy + sy * (h / 2 - r) + r * Math.sin((s + i * 15) * rad),
        z,
      ]),
    );
  // Puts flat drawing onto the plate at height z.
  const flat = (z) => {
    const o = see([0, 0, z]),
      x = see([1, 0, z]),
      y = see([0, 1, z]);
    return `matrix(${[x[0] - o[0], x[1] - o[1], y[0] - o[0], y[1] - o[1], o[0], o[1]].map((v) => v.toFixed(4)).join(' ')})`;
  };
  const AT = -84,
    K = '#14191A',
    P = '#F4EEDB',
    S = '#FFFBEF';
  return (on = 1, id = 's', plain = false) => {
    // plain: thicker lines and no dots or screws, for small icons
    const ink = `stroke="${K}" stroke-width="${plain ? 17 : 11}" stroke-linejoin="round"`;
    const back = round(300, 474, 30, 0),
      mid = round(300, 474, 30, 26),
      front = round(268, 442, 22, 48);
    const side = (test) => path(hull([...back, ...mid, ...front].filter(test).map(see)));
    const outline = path(hull([...back, ...front, ...mid].map(see)));
    const tilt = (-42 + 84 * on) * rad,
      up = [0, -Math.sin(tilt), Math.cos(tilt)],
      across = [0, Math.cos(tilt), Math.sin(tilt)];
    const ring = (w, h, l) =>
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([a, b]) => [
        (a * w) / 2,
        AT + up[1] * l + (across[1] * b * h) / 2,
        60 + up[2] * l + (across[2] * b * h) / 2,
      ]);
    const base = ring(50, 42, -4),
      tip = ring(68, 54, 122);
    const faces = [0, 1, 2, 3].map((i) => [base[i], base[(i + 1) % 4], tip[(i + 1) % 4], tip[i]]).concat([tip]);
    const fills = ['#FF7A5C', '#982F1B', '#FA4224', '#C93318', '#FF8F75'];
    const lever = (list) => list.map(({ f, i }) => `<path d="${path(f)}" fill="${fills[i]}"/>`).join('');
    const facing = [across.map((v) => -v), [1, 0, 0], across, [-1, 0, 0], up];
    const vis = faces.map((f, i) => ({ f: f.map(see), i })).filter(({ i }) => see(facing[i])[2] > 0);
    const shade = path(hull([...base, ...tip].map(([x, y, z]) => [x + (z - 48) * 0.42, y + (z - 48) * 0.5])));
    const screw = (y, a) =>
      `<g transform="translate(0 ${y})"><circle r="15" fill="#C5C2B4" stroke="${K}" stroke-width="8"/><path transform="rotate(${a})" d="M-10 0H10" stroke="${K}" stroke-width="7"/></g>`;
    const awake = on > 0.5;
    const eyes = awake ? 'M-82 42h34v42h-34zM48 42h34v42H48z' : 'M-90 70h48v14h-48zM42 70h48v14H42z';
    const mouth = awake
      ? 'M-50 104h18v11h12v8h40v-8h12v-11h18v20H38v11H25v7h-50v-7h-13v-11h-12z'
      : 'M-16 112h32v18h-32z';
    const bezel = [round(98, 146, 12, 48, AT), round(86, 134, 10, 62, AT)];
    return `<defs><pattern id="${id}d" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="6.5" cy="6.5" r="3.9" fill="${K}"/></pattern></defs>
<path d="${outline}" fill="${P}" stroke="${P}" stroke-width="44" stroke-linejoin="round"/><path d="${path(hull([...base, ...tip].map(see)))}" fill="${P}" stroke="${P}" stroke-width="44" stroke-linejoin="round"/>
<path d="${outline}" fill="#214ADB" ${ink}/><path d="${side(([x]) => x > 100)}" fill="#214ADB"/><path d="${side(([x]) => x > 100)}" fill="${plain ? 'none' : `url(#${id}d)`}" opacity=".75"/><path d="${outline}" fill="none" ${ink}/>
<path d="${path(front.map(see))}" fill="${S}" ${ink}/>
<g transform="${flat(48)}">${plain ? '' : `${screw(-190, 24)}${screw(192, -52)}<path d="${shade}" fill="url(#${id}d)" opacity=".85"/>`}<path d="${eyes}${mouth}" fill="${K}"/></g>
<path d="${path(hull(bezel.flat().map(see)))}" fill="#C5C2B4" ${ink}/><path d="${path(bezel[1].map(see))}" fill="${P}" stroke="${K}" stroke-width="8"/><path d="${path(round(58, 104, 5, 62, AT).map(see))}" fill="${K}"/>
<g ${ink}>${lever(vis)}</g>`;
  };
})();
export default drawSwitch;
