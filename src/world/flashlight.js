import { BufferGeometry, Float32BufferAttribute } from 'three';

// A guard's angle-head lamp. Dimensions in mm from the foot of the old
// model, upright along +Y. Keep the 36 mm grip and lens centre: the latter
// is also the origin of the controller ray. No extra lights or materials.
export function flashlightGeometry() {
  const position = [], normal = [], uv = [], color = [], indices = [];
  // Linear multipliers on the museum's worn metal scan. Dark enamel,
  // vulcanised grip, polished edges and brass showing through the paint.
  const enamel = [.077, .126, .129], rubber = [.042, .046, .052], seam = [.012, .014, .019];
  const steel = [.54, .57, .56], brass = [1.36, .709, .194], tarnish = [.59, .302, .083];
  const glass = [.33, .55, .67];
  const tau = Math.PI * 2;
  function vertex(x, y, z, nx, ny, nz, u, v, tint, light = 1) {
    position.push(x * .001, y * .001, z * .001);
    normal.push(nx, ny, nz);
    uv.push(u, v);
    color.push(tint[0] * light, tint[1] * light, tint[2] * light);
  }
  // A row is [radius, distance along axis, finish from previous row,
  // optional fluting]. Share vertices around each turn but split at the
  // profile edges for crisp bevels. Skip the collapsed triangle at a pole.
  function turn(head, sides, rows) {
    let v = head ? .41 : .16;
    for (let j = 1; j < rows.length; j++) {
      const [r0, h0] = rows[j - 1], [r1, h1, tint, fluted] = rows[j];
      const len = Math.hypot(r1 - r0, h1 - h0);
      const across = (h1 - h0) / len, axial = (r0 - r1) / len;
      const start = position.length / 3;
      for (let i = 0; i <= sides; i++) {
        const a = (i % sides) * tau / sides, x = Math.sin(a), z = Math.cos(a);
        const u = .37 + i / sides * (head ? .42 : .34);
        const nick = Math.sin(17 * a + h1) * Math.sin(5 * a + j);
        const light = (fluted && i % 2 ? .45 : 1) * (.9 + .23 * nick);
        for (let end = 0; end < 2; end++) {
          const r = end ? r1 : r0, h = end ? h1 : h0, t = v + end * len * .003;
          if (head) vertex(r * x, 150 + r * z, 24 - h, across * x, across * z, -axial, u, t, tint, light);
          else vertex(r * x, h, r * z, across * x, axial, across * z, u, t, tint, light);
        }
        if (i) {
          const p = start + 2 * (i - 1);
          if (r0) indices.push(p, p + 2, p + 3);
          if (r1) indices.push(p, p + 3, p + 1);
        }
      }
      v += len * .003;
    }
  }

  // Tail nut and gasket, leather-dark ribbed grip, narrow neck under the lamp.
  turn(false, 24, [
    [0, 2], [13, 2, rubber], [15, 0, tarnish], [18, 0, steel], [20, 2, brass],
    [20, 6, tarnish], [19, 7, seam], [20, 8, enamel], [20, 17, enamel, true],
    [19, 19, steel], [18, 19, seam], [18, 21, seam], [19, 22, brass],
    [18, 24, tarnish], [18, 30, rubber], [18, 32, seam], [18, 95, rubber, true],
    [18, 97, seam], [18, 122, rubber], [18, 125, brass], [18, 128, seam],
    [20, 130, tarnish], [20, 138, enamel], [17, 148, enamel], [0, 148, enamel],
  ]);
  // Rear retaining ring, shoulder, cooling ribs, flared bezel and sunken lens.
  turn(true, 24, [
    [0, 2], [8, 2, brass], [9, 3, tarnish], [10.5, 3, seam], [11.5, 2, steel],
    [15, 2, enamel], [16.5, 0, tarnish], [19, 0, brass], [21, 2, steel],
    [21, 6, enamel, true], [20, 7, seam], [20, 9, seam], [22, 11, tarnish],
    [23, 14, enamel], [23, 39, enamel], [24, 40, steel], [24, 43, enamel],
    [22, 44, seam], [22, 47, seam], [24, 48, steel], [24, 51, enamel],
    [22, 52, seam], [22, 55, seam], [25, 58, tarnish], [27, 60, brass],
    [27, 63, brass], [26, 64, seam], [28, 66, enamel], [28, 75, enamel, true],
    [26, 78, steel], [24, 78, brass], [23, 74, seam], [18, 73, steel],
    [6, 74, glass], [0, 74, glass],
  ]);
  // The dark slot and its worn lower lip on the recessed rear fastener.
  for (const [lo, hi, tint] of [[-1.8, -1, steel], [-1, 1.35, seam]]) {
    const i = position.length / 3;
    for (const y of [lo, hi]) for (const x of [-7, 7]) {
      vertex(x * .8 - y * .6, 150 + x * .6 + y * .8, 22.15, 0, 0, 1, x * .003, y * .003, tint);
    }
    indices.push(i, i + 1, i + 3, i, i + 3, i + 2);
  }
  const g = new BufferGeometry();
  for (const [key, data] of Object.entries({ position, normal, color, uv })) {
    g.setAttribute(key, new Float32BufferAttribute(data, key === 'uv' ? 2 : 3));
  }
  g.setIndex(indices);
  return g;
}
