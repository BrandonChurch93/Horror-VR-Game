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
// It is drawn over everything but the words, without asking what is nearer: the spot's own stand-in and whatever else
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

const ACROSS = 16 / 9;                              // the page's view is taken as this many times as wide as it is high

export function makeHide({ scene, view }) {
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.name = 'xr hide'; mesh.renderOrder = 997; mesh.frustumCulled = false; mesh.visible = false;
  scene.add(mesh);
  let built = '';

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
    const H = XR.hide, black = w.black, R = Math.max(H.room, -w.x[0] + w.soft.x[0], w.x[1] + w.soft.x[1]), pos = [], col = [], idx = [];
    // the front: a grid of 6 by 6 corners. The four in the middle are the opening (the pane), all others black;
    // between the pane and the next ring the black comes in over the soft edge.
    const xs = [-R, w.x[0] - w.soft.x[0], w.x[0], w.x[1], w.x[1] + w.soft.x[1], R], ys = [Math.min(-3, w.y[0] - w.soft.y[0]), w.y[0] - w.soft.y[0], w.y[0], w.y[1], w.y[1] + w.soft.y[1], Math.max(3, w.y[1] + w.soft.y[1])];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      pos.push(xs[i], ys[j], -H.far);
      col.push(0, 0, 0, (i === 2 || i === 3) && (j === 2 || j === 3) ? black : 1);
    }
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const a = j * 6 + i, b = a + 1, c = a + 6, d = c + 1; idx.push(a, b, c, b, d, c); }
    // the two sides, the back, the top and the floor: black
    const quad = (p) => { const a = pos.length / 3; for (const q of p) { pos.push(...q); col.push(0, 0, 0, 1); } idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); };
    quad([[-R, -3, -H.far], [-R, -3, R], [-R, 3, -H.far], [-R, 3, R]]);
    quad([[R, -3, -H.far], [R, -3, R], [R, 3, -H.far], [R, 3, R]]);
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
  };
  // the way out of a spot, as a turn of the head (where the body goes when it gets out: the game's own, not changed here)
  const wayOut = (h) => Math.atan2(-(h.ex - h.x), -(h.ez - h.z));
  // Where the eye looks from inside a spot (R116, R141). The map may give a spot a look point (`look` in data/map.json; on the
  // body's hides `lx`, `lz`): then the opening faces it and the head rig is turned to it. A spot without one looks along its
  // way out, as before (the body gives such a spot its way out as `lx`, `lz`: that is not a look point of its own). A look
  // point on the spot's own place says no direction, and is not used.
  const aim = (h) => (Number.isFinite(h.lx) && Number.isFinite(h.lz) && Math.hypot(h.lx - h.x, h.lz - h.z) > 1e-6 && Math.hypot(h.lx - h.ex, h.lz - h.ez) > 1e-6 ? [h.lx, h.lz, true] : [h.ex, h.ez, false]);
  const lookOut = (h) => { const [ax, az] = aim(h); return Math.atan2(-(ax - h.x), -(az - h.z)); };
  // once a picture. spot: the game's hiding spot (src/game/body.js, hides[i]) while the body is in it, else null;
  // eye: how high the eyes are over the floor now
  function frame({ spot, eye }) {
    if (!spot) { if (s.on) hide(); return; }
    if (s.on && s.i === spot.i) return;                       // it stands where it was put: nothing follows the head
    const w = opening(spot.kind), key = JSON.stringify(w);
    if (built !== key) { build(w); built = key; }
    const [ax, az, aimed] = aim(spot), look = lookOut(spot), d = Math.hypot(ax - spot.x, az - spot.z) || 1;
    mesh.position.set(spot.x, eye, spot.z); mesh.rotation.set(0, look, 0); mesh.visible = true;
    s.on = true; s.i = spot.i; s.look = look; s.aimed = aimed; s.wide = w.x[1] - w.x[0]; s.tall = w.y[1] - w.y[0]; s.over = w.y[1]; s.under = -w.y[0]; s.byBand = w.byBand; s.dim = w.black;
    s.left = -w.x[0]; s.right = w.x[1]; s.soft = { over: w.soft.y[1], under: w.soft.y[0], left: w.soft.x[0], right: w.soft.x[1] };
    s.room = Math.max(XR.hide.room, s.left + s.soft.left, s.right + s.soft.right); s.place = [spot.x, eye, spot.z];
    s.at = [spot.x + ((ax - spot.x) / d) * XR.hide.far, eye, spot.z + ((az - spot.z) / d) * XR.hide.far];
  }
  function hide() { s.on = false; s.i = -1; s.at = null; s.place = null; s.aimed = false; mesh.visible = false; }
  return { frame, hide, wayOut, lookOut, aim, state: s, mesh };
}
