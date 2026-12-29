import * as THREE from 'three';
import { XR } from './numbers.js';

// Inside a hiding spot. The page shows a black mask with a dim band across it (src/game/screens.js, `hide`). A mask
// that rides on the head is wrong in a headset: it turns with every look, and the player looks out wherever he likes.
// Here a plain dark shell stands in the WORLD round the spot, black on all sides, with one opening on the side the
// eye looks from inside (the spot's own look point where the map gives one, R116 and R141; else the way out), at the
// height the eyes had when the player got in. The head turns and leans freely in the dark and the
// opening stays where it is; turned away from it there is black. It is a stand-in (plain shapes), replaced in Phase 5
// by what each spot really looks like from inside (the map has a word for each: `view`).
//
// It is drawn over the room, behind the exit grip, tablet and words: the spot's own stand-in and whatever else
// is inside the shell must not show through the dark. It decides nothing: whether the player is seen is the rules' own.
// Numbers: `hide` in numbers.js. Nothing here is drawn outside a headset, or outside a hiding spot.
// What the eyes get in there is the game's, one set of numbers for the page and the headset (`stage.hide` in
// config/rules.json, read from the rules in force each time the shell is put up; handed over by index.js as `view`):
//   dim    how black the pane in the opening is: the share of BLACK laid over what is seen (0 none, 1 all; at 0.25 three
//          quarters of the light come through).
//   band   how high the opening is. The page lays a band across its view: four heights in hundredths of the view's height
//          from the top (black down to the first, clear from the second to the third, black from the fourth), and its lens
//          sees `hand.fov` degrees up and down. Here the opening shows the same degrees over and under the level of the
//          eyes from the resting head, 0.5 m in front of it, and the black comes in over the same degrees. A creature that
//          the page's band shows is so not hidden by the shell in the headset (before this the opening was a slot 0.1 or
//          0.16 m high whatever the band, and a creature lower than the eyes could not be seen from a spot at all).
//   byKind, views   when the game's switch `byKind` is on, each kind of spot has its own dim and band, and a band marked
//          `upright` is a gap down the view (four places from the left; the page's view is taken as 16 wide by 9 high).
//   How wide: the page's band runs across its whole view, so to the side the page shows all its lens sees: in a view 16 wide by
//          9 high, 53.7 degrees to each side with the lens at 75. The opening is as wide (1.36 m at 0.5 m), in every kind of spot,
//          so that the shell hides no share of the view that the page shows (the lead, Dec 13, 7:13 AM MT; before this it was
//          1.0 m for a shut spot and 1.2 m for the others, 45 and 50 degrees to each side, and a creature the page shows at 45
//          degrees off the middle stood half behind the shell's edge). The page's camera takes its window's own shape
//          (src/main.js), so a wider window shows more than this and a narrower one less: 16 by 9 is the shape taken here.
//
// (R494, the lead, Dec 20) One spot has a second pane, in the shell's RIGHT wall: the one numbers.js names (`hide.side.spots`, by
// the map's code: H2, under the delivery van, whose view in the map is "feet, between the wheels"). There the van is open under
// its sill between the wheels toward the way out and the lane a search comes by, and the black wall stood in front of that. The
// pane is worked out once, when the shell is put up, from what stands still (sideOf): it does not follow the head, and asks for
// no creature, node or route. It is as dim as the front's pane and only lets the eye through: the van, its wheels and the floor
// are the world's own and hide what they hide. Every other spot, and every other wall of this one, is as it was.

const ACROSS = 16 / 9;                              // the page's view is taken as this many times as wide as it is high

export function makeHide({ scene, view }) {
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.name = 'xr hide'; mesh.renderOrder = 997; mesh.frustumCulled = false; mesh.visible = false;
  scene.add(mesh);
  let built = '';
  const roomOf = (w) => Math.max(XR.hide.room, -w.x[0] + w.soft.x[0], w.x[1] + w.soft.x[1]);   // m from the spot's place to the shell's sides and back

  // The opening of a spot of this kind, in the shell's own space (m from the point straight in front of the eyes):
  // x: [left, right], y: [under, over] of its clear part; soft: over how many metres the black comes in outside each edge.
  function opening(kind) {
    const H = XR.hide, o = kind === 'shut' ? H.shut : H.open, v = view(kind), t = Math.tan((v.fov * Math.PI) / 360);
    const up = (p) => H.far * t * (1 - p / 50), b = v.band, good = H.byBand !== false && !!b && b[0] <= b[1] && b[1] < b[2] && b[2] <= b[3];
    const w = { x: [-o.wide / 2, o.wide / 2], y: [-o.tall / 2, o.tall / 2], soft: { x: [H.soft, H.soft], y: [H.soft, H.soft] }, black: Math.min(1, Math.max(0, v.dim)), byBand: good };
    if (good && !v.upright) { const side = H.far * t * ACROSS; w.x = [-side, side]; w.y = [up(b[2]), up(b[1])]; w.soft.y = [up(b[2]) - up(b[3]), up(b[0]) - up(b[1])]; }
    if (good && v.upright) { const across = (p) => -up(p) * ACROSS; w.x = [across(b[1]), across(b[2])]; w.soft.x = [across(b[1]) - across(b[0]), across(b[3]) - across(b[2])]; w.y = [up(100), up(0)]; w.soft.y = [0, 0]; }
    return w;
  }

  // The shell in its own space: the spot's place at the height of the eyes is 0 0 0, the opening faces -z.
  function build(w) {
    const H = XR.hide, black = w.black, R = roomOf(w), pos = [], col = [], idx = [];
    // the front: a grid of 6 by 6 corners. The four in the middle are the opening (the pane), all others black;
    // between the pane and the next ring the black comes in over the soft edge.
    const xs = [-R, w.x[0] - w.soft.x[0], w.x[0], w.x[1], w.x[1] + w.soft.x[1], R], ys = [Math.min(-3, w.y[0] - w.soft.y[0]), w.y[0] - w.soft.y[0], w.y[0], w.y[1], w.y[1] + w.soft.y[1], Math.max(3, w.y[1] + w.soft.y[1])];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      pos.push(xs[i], ys[j], -H.far);
      col.push(0, 0, 0, (i === 2 || i === 3) && (j === 2 || j === 3) ? black : 1);
    }
    for (let j = w.corner ? 1 : 0; j < 5; j++) for (let i = 0; i < 5; i++) { const a = j * 6 + i, b = a + 1, c = a + 6, d = c + 1; idx.push(a, b, c, b, d, c); }   // (R638) with a pane round the corner the band under the opening is laid further down
    // the two sides, the back, the top and the floor: black
    const quad = (p) => { const a = pos.length / 3; for (const q of p) { pos.push(...q); col.push(0, 0, 0, 1); } idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); };
    quad([[-R, -3, -H.far], [-R, -3, R], [-R, 3, -H.far], [-R, 3, R]]);
    if (w.corner) {
      // (R638) the spot numbers.js names (cornerOf): one pane round the right front corner, low. The band of the front under the opening (left out above) and the right wall are laid anew
      // round a block of corners on each wall: the pane, and its soft edge on the sides that are not the corner. The two blocks share their corners on the corner's own line, so no black
      // stands between them. All between a block and the old corners is whole black; no old corner is moved, and none is added on a line shared with another wall but the corner's
      const C = w.corner, X = [C.x[0] - C.soft, C.x[0], R], Z = [-H.far, -C.fwd[0], -(C.fwd[0] - C.soft)], Y = [C.y[1] + C.soft, C.y[1], C.y[0], C.y[0] - C.soft];
      const at = (p, a) => { pos.push(...p); col.push(0, 0, 0, a); return pos.length / 3 - 1; }, pane = (i, j) => (i && (j === 1 || j === 2) ? black : 1);
      const strip = (A, B) => { for (let i = 0; i + 1 < A.length; i++) idx.push(A[i], B[0], A[i + 1]); for (let j = 0; j + 1 < B.length; j++) idx.push(A.at(-1), B[j], B[j + 1]); };
      const cells = (g) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) idx.push(g[j][i], g[j][i + 1], g[j + 1][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]); };
      const fr = Y.map((y, j) => X.map((x, i) => at([x, y, -H.far], pane(i, j))));                    // the front's block: rows from the top, corners from the left
      const sd = Y.map((y, j) => Z.map((z, i) => (i ? at([R, y, z], pane(2 - i, j)) : fr[j][2])));   // the right wall's: corners from the corner backward
      const o = [[R, 3, -H.far], [R, 3, R], [R, -3, R], [R, -3, -H.far]].map((p) => at(p, 1));        // the right wall's own four corners
      cells(fr); strip([6, 7, 8, 9, 10, 11], fr[0]); strip([6, 0], fr.map((r) => r[0])); strip([0, 1, 2, 3, 4, 5], fr[3]);
      cells(sd); strip([o[0], o[1]], sd[0]); strip([o[1], o[2]], sd.map((r) => r[2])); strip([o[3], o[2]], sd[3]);
    } else if (!w.side) quad([[R, -3, -H.far], [R, -3, R], [R, 3, -H.far], [R, 3, R]]);
    else {
      // (R494) the right side of a spot with a pane in it (sideOf): the same wall as a grid of 6 by 6 corners, as the front's. The four
      // in the middle are the pane, all others black; from the front corner (first) to the back corner, from under to over
      const S = w.side, a = pos.length / 3, zs = [-H.far, -(S.fwd[1] + S.soft.front), -S.fwd[1], -S.fwd[0], -(S.fwd[0] - S.soft.back), R], hs = [-3, S.y[0] - S.soft.under, S.y[0], S.y[1], S.y[1] + S.soft.over, 3];
      for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { pos.push(R, hs[j], zs[i]); col.push(0, 0, 0, (i === 2 || i === 3) && (j === 2 || j === 3) ? black : 1); }
      for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const p = a + j * 6 + i, q = p + 1, c = p + 6, d = c + 1; idx.push(p, q, c, q, d, c); }
    }
    quad([[-R, -3, R], [R, -3, R], [-R, 3, R], [R, 3, R]]);
    quad([[-R, 3, -H.far], [R, 3, -H.far], [-R, 3, R], [R, 3, R]]);
    quad([[-R, -3, -H.far], [R, -3, -H.far], [-R, -3, R], [R, -3, R]]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
    g.setIndex(idx);
    mesh.geometry.dispose(); mesh.geometry = g;
  }

  const s = {
    on: false,
    i: -1,                 // which hiding spot
    at: null,              // the point of the opening straight in front of the eyes, on the map [x, y, z]
    look: 0,               // the way the opening faces, as a turn of the head (radians; 0 looks along -z)
    aimed: false,          // true when that is the spot's own look point (R141), false when it is the way out
    wide: 0, tall: 0,      // the opening's clear part, m
    over: 0, under: 0,     // how far it reaches over and under the level of the eyes, m
    left: 0, right: 0,     // how far it reaches to the left and the right of the point straight in front, m
    soft: { over: 0, under: 0, left: 0, right: 0 },   // over how many metres more the black comes in outside each edge
    room: 0,               // m from the spot's place to the shell's sides and back
    byBand: false,         // true when its height is the game's band (`stage.hide.band`), false when it is numbers.js's own
    dim: 0,                // how black its pane is (0 clear, 1 black)
    place: null,           // the spot's place at the height of the eyes, on the map [x, y, z]: the middle of the shell
    side: null,            // (R494) the pane in the shell's right wall where the spot has one (sideOf), else null
    corner: null,          // (R638) the pane round the shell's right front corner where the spot has one (cornerOf), else null
  };
  // the way out of a spot, as a turn of the head (where the body goes when it gets out: the game's own, not changed here)
  const wayOut = (h) => Math.atan2(-(h.ex - h.x), -(h.ez - h.z));
  // Where the eye looks from inside a spot (R116, R141). The map may give a spot a look point (`look` in data/map.json; on the
  // body's hides `lx`, `lz`): then the opening faces it and the head rig is turned to it. A spot without one looks along its
  // way out, as before (the body gives such a spot its way out as `lx`, `lz`: that is not a look point of its own). A look
  // point on the spot's own place says no direction, and is not used.
  const aim = (h) => (Number.isFinite(h.lx) && Number.isFinite(h.lz) && Math.hypot(h.lx - h.x, h.lz - h.z) > 1e-6 && Math.hypot(h.lx - h.ex, h.lz - h.ez) > 1e-6 ? [h.lx, h.lz, true] : [h.ex, h.ez, false]);
  const lookOut = (h) => { const [ax, az] = aim(h); return Math.atan2(-(ax - h.x), -(az - h.z)); };
  // (R494) The pane in the RIGHT wall of a spot that numbers.js names (`hide.side.spots`), or null: every other spot, and this one
  // too where its numbers give no strip past that wall. Worked out once, when the shell is put up, from what stands still: the
  // spot's place, look, roof and eye height, the two ends of the strip on the map and the shell's size (w: its front opening). A
  // head at the middle of the shell that looks square at the wall has its two eyes `eyes` apart along the wall; the pane is what
  // the lines from both eyes to the strip, from the floor to the roof between its two ends, cut out of the wall.
  // fwd: [from, to] m along the wall toward the front of the shell (the wall runs from -room at the back to `far` at the front);
  // y: [under, over] m from the level of the shell's middle; soft: m over which the black comes in outside each edge. The soft
  // edge stops at the wall's two ends and, below, `gap` over the top of the prompt: that lies low on this wall when the head is
  // turned to it (words.js, putInSpot: its middle at `up`, `height` high, both smaller by room / far), and stays in solid black.
  function sideOf(spot, eye, w) {
    const H = XR.hide, S = H.side, q = S?.spots?.[spot.code], ok = Number.isFinite;
    if (!q || !ok(eye) || !ok(spot.roof) || !(eye > 0) || !(spot.roof > eye)) return null;
    const R = roomOf(w), a = lookOut(spot), e = ok(S.eyes) && S.eyes > 0 ? S.eyes / 2 : 0, P = XR.words.prompt;
    // an end of the strip from the spot's place: f m toward the shell's front, d m toward its right
    const end = (p) => (Array.isArray(p) && ok(p[0]) && ok(p[1]) ? { f: -(p[0] - spot.x) * Math.sin(a) - (p[1] - spot.z) * Math.cos(a), d: (p[0] - spot.x) * Math.cos(a) - (p[1] - spot.z) * Math.sin(a) } : null);
    const ends = [end(q.from), end(q.to)];
    if (!ok(R) || !ok(a) || ends.some((p) => !p || !(p.d > R))) return null;                 // the strip lies past the RIGHT wall, or there is no pane
    const cut = ends.flatMap((p) => [-e, e].map((c) => c + (p.f - c) * (R / p.d))), near = Math.max(...ends.map((p) => R / p.d));
    const f = [Math.min(...cut), Math.max(...cut)], y = [-eye * near, (spot.roof - eye) * near];
    const floor = (P.up + P.height / 2) * (R / P.far) + XR.words.inSpot.gap;                 // no pane and no soft edge under this
    const out = { f: [Math.max(-R, f[0] - H.soft), Math.min(H.far, f[1] + H.soft)], y: [Math.max(floor, y[0] - H.soft), Math.min(3, y[1] + H.soft)] };
    const fwd = [Math.max(f[0], out.f[0]), Math.min(f[1], out.f[1])], high = [Math.max(y[0], out.y[0]), Math.min(y[1], out.y[1])];
    if (![...fwd, ...high, ...out.f, ...out.y].every(ok) || !(fwd[1] > fwd[0]) || !(high[1] > high[0])) return null;
    return { wall: 'right', fwd, y: high, soft: { back: fwd[0] - out.f[0], front: out.f[1] - fwd[1], under: high[0] - out.y[0], over: out.y[1] - high[1] } };
  }
  // (R638) The pane round the RIGHT FRONT corner of a spot that numbers.js names (`hide.corner`), or null: every other spot, a spot with a pane in its side (R494), and this one too
  // where its numbers give no pane that lies whole under the prompt's board on both walls (words.js, putInSpot) and inside the walls. Worked out once, when the shell is put up, from
  // the shell's size alone. x: [from, to] m along the front wall (to: the corner); fwd: [from, to] m along the right wall toward the front (to: the corner); y: [under, over] m from
  // the level of the shell's middle; soft: m over which the black comes in outside the edges that are not the corner
  function cornerOf(spot, w) {
    const H = XR.hide, q = H.corner?.[spot.code], ok = Number.isFinite, R = roomOf(w), P = XR.words.prompt, G = XR.words.inSpot.gap, s = H.soft;
    if (!q || w.side || ![q.front, q.side, q.over, q.under, R, s, G].every(ok)) return null;
    const words = Math.max(-w.y[0] + w.soft.y[0] + G + P.height * (H.far / P.far), (P.height / 2 - P.up) * (R / P.far)) + G;   // m under the eyes: the foot of the board on the front wall, or on the right wall, and the gap under it
    if (!(q.front > 0 && q.side > 0 && s >= 0 && q.under > q.over && q.over - s >= words && q.under + s < 3 && R - q.front - s > -R && H.far - q.side - s > -R)) return null;
    return { x: [R - q.front, R], fwd: [H.far - q.side, H.far], y: [-q.under, -q.over], soft: s };
  }
  // once a picture. spot: the game's hiding spot (src/game/body.js, hides[i]) while the body is in it, else null;
  // eye: how high the eyes are over the floor now
  function frame({ spot, eye, physical = false }) {
    if (!spot) { if (s.on) hide(); return; }
    if (s.on && s.i === spot.i) return;                       // it stands where it was put: nothing follows the head
    const w = opening(spot.kind), low = XR.hide.under?.[spot.code];
    // (R635) a spot numbers.js names (`hide.under`; H12): only the under edge of its clear part is lower, and the soft edge under it is its own. Never higher, never deeper, than the band's
    if (low && Number.isFinite(low.edge) && low.edge > -w.y[0]) { w.y[0] = -low.edge; if (Number.isFinite(low.soft) && low.soft >= 0 && low.soft < w.soft.y[0]) w.soft.y[0] = low.soft; }
    // H16: lift only the top of the fixed window. Keep the band's fade, sill and sides.
    const high = XR.hide.over?.[spot.code];
    if (Number.isFinite(high?.edge) && high.edge > w.y[1]) w.y[1] = high.edge;
    const side = sideOf(spot, eye, w);
    if (side) w.side = side;                                    // (R494) only then: every other spot's shell and its key are as they were
    const corner = cornerOf(spot, w); if (corner) w.corner = corner;   // (R638) only then, as with the side
    const key = JSON.stringify(w);
    if (built !== key) { build(w); built = key; }
    const [ax, az, aimed] = aim(spot), look = lookOut(spot), d = Math.hypot(ax - spot.x, az - spot.z) || 1;
    // Keep the prompt's frame of reference even when the room itself
    // surrounds the player. Only the artificial dark shell is redundant.
    mesh.position.set(spot.x, eye, spot.z); mesh.rotation.set(0, look, 0); mesh.visible = !physical;
    s.on = true; s.i = spot.i; s.look = look; s.aimed = aimed; s.wide = w.x[1] - w.x[0]; s.tall = w.y[1] - w.y[0]; s.over = w.y[1]; s.under = -w.y[0]; s.byBand = w.byBand; s.dim = w.black;
    s.left = -w.x[0]; s.right = w.x[1]; s.soft = { over: w.soft.y[1], under: w.soft.y[0], left: w.soft.x[0], right: w.soft.x[1] };
    s.room = Math.max(XR.hide.room, s.left + s.soft.left, s.right + s.soft.right); s.place = [spot.x, eye, spot.z];
    s.at = [spot.x + ((ax - spot.x) / d) * XR.hide.far, eye, spot.z + ((az - spot.z) / d) * XR.hide.far];
    s.side = side; s.corner = corner;
  }
  function hide() { s.on = false; s.i = -1; s.at = null; s.place = null; s.side = null; s.corner = null; s.aimed = false; mesh.visible = false; }
  return { frame, hide, wayOut, lookOut, aim, state: s, mesh };
}
