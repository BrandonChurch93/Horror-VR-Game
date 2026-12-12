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
// How black the pane in the opening is, is the game's one number for the page and the headset: `stage.hide.dim` in
// config/rules.json, the share of BLACK laid over what is seen (0 none, 1 all; at 0.25 three quarters of the light come
// through). It is read from the rules in force (dim(), handed over by index.js) each time the shell is put up.

export function makeHide({ scene, dim }) {
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.name = 'xr hide'; mesh.renderOrder = 997; mesh.frustumCulled = false; mesh.visible = false;
  scene.add(mesh);
  let built = '';

  // The shell in its own space: the spot's place at the height of the eyes is 0 0 0, the opening faces -z.
  function build(wide, tall, black) {
    const H = XR.hide, w = wide / 2, h = tall / 2, R = Math.max(H.room, w + H.soft), pos = [], col = [], idx = [];
    // the front: a grid of 6 by 6 corners. The four in the middle are the opening (the pane), all others black;
    // between the pane and the next ring the black comes in over `soft` metres.
    const xs = [-R, -(w + H.soft), -w, w, w + H.soft, R], ys = [-3, -(h + H.soft), -h, h, h + H.soft, 3];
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
    at: null,              // the middle of the opening on the map [x, y, z]
    look: 0,               // the way the opening faces, as a turn of the head (radians; 0 looks along -z)
    aimed: false,          // true when that is the spot's own look point (R141), false when it is the way out
    wide: 0, tall: 0,      // the opening, m
    dim: 0,                // how black its pane is (0 clear, 1 black)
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
    const o = spot.kind === 'shut' ? XR.hide.shut : XR.hide.open, black = Math.min(1, Math.max(0, dim())), key = `${o.wide} ${o.tall} ${black}`;
    if (built !== key) { build(o.wide, o.tall, black); built = key; }
    const [ax, az, aimed] = aim(spot), look = lookOut(spot), d = Math.hypot(ax - spot.x, az - spot.z) || 1;
    mesh.position.set(spot.x, eye, spot.z); mesh.rotation.set(0, look, 0); mesh.visible = true;
    s.on = true; s.i = spot.i; s.look = look; s.aimed = aimed; s.wide = o.wide; s.tall = o.tall; s.dim = black;
    s.at = [spot.x + ((ax - spot.x) / d) * XR.hide.far, eye, spot.z + ((az - spot.z) / d) * XR.hide.far];
  }
  function hide() { s.on = false; s.i = -1; s.at = null; s.aimed = false; mesh.visible = false; }
  return { frame, hide, wayOut, lookOut, aim, state: s, mesh };
}
