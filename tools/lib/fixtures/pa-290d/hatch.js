// The service hatch of the amplifier cupboard (fault J9, Sculpture court): a TRIAL model, imported by nothing in the game
// (request R454, lead 963 of Dec 19, 2026). It is here to be drawn in a check beside the recordings, not to be played.
//
// What it is. The court's file builds the cupboard shut, with one fixed oak door 0.594 m wide (pipeline/blender/room.py,
// amp_cupboard). The headset turns a small stand-in door in front of it (src/xr/numbers.js, J9: hinge 0.15 m south of
// the map's point and 0.33 m off the wall, 0.3 m wide, 0.4 m high, a quarter turn out into the room, the hand 0.25 m from
// the hinge at 1.55 m). This file is oak for that same turn: the same upright line, the same hand, the same quarter turn.
// The old door is left out, the case gets a fixed inset face with an opening, and a small stepped leaf turns in it:
//   - on the plug's side a narrow board near the hand's plane, so that open it stands clear of the plug's line;
//   - behind it, across the whole leaf, a deep pocket: its floor 0.185 m behind the hand's plane, so that the glove at
//     the pull (0.12 m back from the middle of the grip) and the hand at the plug, the leaf open, meet no oak;
//   - an upright pull through the middle of the grip, from the leaf's bottom board to its top board;
//   - a brass pin on the line it turns about, held by two oak blocks on the case.
// Nothing of the leaf reaches further than 0.33 m from the line it turns about.
//
// Draws. The fixed oak and the fixed brass are made to be grafted into the court's own oak and brass (openCase): no
// draw more. The leaf is ONE mesh in the court's oak, casting and taking shadow like it. With `brassPull` the pull is a
// second mesh in the court's brass. No material, texture, light or shader is made here.
//
// Not done here, said plainly: the new faces have no baked light of their own (they all read ONE point of the court's
// baked sheet, HATCH.light, on the old door's front); the plug and its plate stay the headset's stand-ins and stand in
// the air inside the leaf; the boards are plain (no moulding). pipeline/hatch-check.mjs measures the whole turn.
import * as THREE from 'three';

const AX = 0.48, AZ = 37.05;            // the upright line the leaf turns about (map metres): x off the west wall's line, z along it
export const HATCH = Object.freeze({
  axis: [AX, AZ],
  from: 0, to: 90,                       // degrees, shut to open, out into the room
  grip: { a: 0.25, k: 0, y: 1.55 },      // the middle of the grip: along the leaf from the line, across it, up
  leaf: { y: [1.35, 1.75], board: 0.012 },          // the leaf's foot and top; its bottom and top boards are this thick
  opening: { z: [36.712, 37.043], y: [1.347, 1.753] },   // the opening in the fixed face
  face: [0.392, 0.41],                   // the fixed inset face: its back and its front (x)
  inside: { z: [36.622, 37.178], y: [1.182, 1.94] },     // between the carcass's sides, over its bottom board, under its cap
  cut: [[0.41, 1.163, 36.603], [0.477, 1.937, 37.197]],  // the old door with its knob, keyhole and knuckles: left out
  light: [0.2266, 0.0688],               // one point of the court's baked sheet (second uv): the middle of the old door's lock-side stile, front
  grain: 1,                              // the oak's first uv runs 1 to the metre in the court's file
});

/** Where a point of the leaf is at an angle: `a` along the leaf from the line it turns about, `k` across it (minus is
 *  towards the wall when shut). Returns [x, z] in map metres. The same turn as the headset's leaf (hinge -0.15, dir 1). */
export function pose(deg, a, k) {
  const g = deg * Math.PI / 180, s = Math.sin(g), c = Math.cos(g);
  return [AX + a * s + k * c, AZ - a * c + k * s];
}

const L = (a, k) => [AX + k, AZ - a];                                     // a leaf point, shut, in the map's x and z
const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const leafRect = (a0, a1, k0, k1) => [L(a0, k0), L(a1, k0), L(a1, k1), L(a0, k1)];
const round = (x, z, r, n = 8) => Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n * 2 * Math.PI; return [x + r * Math.cos(t), z + r * Math.sin(t)]; });

/** Every solid of the hatch as an upright prism: `plan` its outline in the map's x and z (the leaf's as it stands shut),
 *  `y` its foot and top, `grain` the way the wood runs ('y' upright, 'z' along the wall, 'x' off it). The meshes are
 *  built from this list and the check measures this list: one source for both. */
export function hatchSolids() {
  const [y0, y1] = HATCH.leaf.y, t = HATCH.leaf.board, g = HATCH.grip;
  const [f0, f1] = HATCH.face, [oz0, oz1] = HATCH.opening.z, [oy0, oy1] = HATCH.opening.y, [iz0, iz1] = HATCH.inside.z, [iy0, iy1] = HATCH.inside.y;
  const endA = 0.258, endB = 0.274, back = -0.197, floor = -0.185, front = -0.002;     // the floor's mitred end; its back and face; the board's face
  const fb = AX + back, ff = AX + floor;                                              // the same back and face in the map's x, shut
  const cap = [L(0.010, back), L(endA, back), L(endB, floor), L(endB, front), L(0.010, front)];
  const leaf = [
    { name: 'board', plan: leafRect(0.010, 0.105, -0.016, front), y: [y0 + t, y1 - t], grain: 'y' },
    { name: 'pocket floor', plan: [L(0.010, back), L(endA, back), L(endB, floor), L(0.010, floor)], y: [y0 + t, y1 - t], grain: 'y' },
    { name: 'bottom board', plan: cap, y: [y0, y0 + t], grain: 'z' },
    { name: 'top board', plan: cap, y: [y1 - t, y1], grain: 'z' },
    { name: 'pull foot', plan: leafRect(g.a - 0.014, g.a + 0.014, front, 0.012), y: [y0, y0 + t], grain: 'z' },
    { name: 'pull head', plan: leafRect(g.a - 0.014, g.a + 0.014, front, 0.012), y: [y1 - t, y1], grain: 'z' },
    { name: 'lower knuckle', plan: leafRect(-0.012, 0.010, -0.014, 0.012), y: [y0, y0 + 0.04], grain: 'z', turnsOn: 'pin' },
    { name: 'upper knuckle', plan: leafRect(-0.012, 0.010, -0.014, 0.012), y: [y1 - 0.04, y1], grain: 'z', turnsOn: 'pin' },
  ];
  const pull = [{ name: 'pull', plan: round(...L(g.a, g.k), 0.008), y: [y0 + t, y1 - t], grain: 'y', held: true }];
  const fixedOak = [
    { name: 'hinge stile', plan: rect(f0, f1, oz1, iz1), y: [iy0, iy1], grain: 'y' },
    { name: 'lock stile', plan: rect(f0, f1, iz0, oz0), y: [iy0, iy1], grain: 'y' },
    { name: 'top rail', plan: rect(f0, f1, oz0, oz1), y: [oy1, iy1], grain: 'z' },
    { name: 'bottom rail', plan: rect(f0, f1, oz0, oz1), y: [iy0, oy0], grain: 'z' },
    { name: 'pocket side', plan: rect(fb, f0, oz0 - 0.012, oz0), y: [oy0 - 0.012, oy1 + 0.012], grain: 'y' },
    { name: 'pocket floor, fixed', plan: [[fb, oz0], [ff, oz0], [ff, AZ - endB - 0.004], [fb, AZ - endA - 0.004]], y: [oy0, oy1], grain: 'y' },
    { name: 'pocket shelf, lower', plan: rect(fb, f0, oz0, 36.8), y: [oy0 - 0.012, oy0], grain: 'z' },
    { name: 'pocket shelf, upper', plan: rect(fb, f0, oz0, 36.8), y: [oy1, oy1 + 0.012], grain: 'z' },
    { name: 'hinge-side stop', plan: rect(f1, 0.456, oz1, oz1 + 0.012), y: [oy0, oy1], grain: 'y' },
    { name: 'lower block', plan: rect(f1, 0.495, 37.03, 37.09), y: [y0 - 0.045, y0 - 0.005], grain: 'x' },
    { name: 'upper block', plan: rect(f1, 0.495, 37.03, 37.09), y: [y1 + 0.005, y1 + 0.045], grain: 'x' },
  ];
  const fixedBrass = [
    { name: 'pin', plan: round(AX, AZ, 0.006), y: [y0 - 0.005, y1 + 0.005], grain: 'y', pin: true },
    { name: 'lower collar', plan: round(AX, AZ, 0.011), y: [y0 - 0.005, y0 - 0.0025], grain: 'y', pin: true },
    { name: 'upper collar', plan: round(AX, AZ, 0.011), y: [y1 + 0.0025, y1 + 0.005], grain: 'y', pin: true },
  ];
  return { leaf, pull, fixedOak, fixedBrass };
}

// One prism into the arrays: its foot, its top and its sides, each face flat, its normal out; first uv 1 to the metre with
// the grain along u; second uv the one point of the baked sheet. `ox`, `oz`: what is taken off x and z (the leaf's line).
function addPrism(out, p, ox, oz, light) {
  let area = 0;
  for (let i = 0; i < p.plan.length; i++) { const [x0, z0] = p.plan[i], [x1, z1] = p.plan[(i + 1) % p.plan.length]; area += x0 * z1 - x1 * z0; }
  const plan = area > 0 ? p.plan : [...p.plan].reverse();          // so that, seen from above (y up, x right, z towards the eye), it runs one way for all
  const [y0, y1] = p.y, n = plan.length, G = HATCH.grain;
  const uv = (x, y, z, nx, ny, nz) => {
    const across = Math.abs(ny) > 0.5 ? (p.grain === 'x' ? z : x) : (Math.abs(nx) > Math.abs(nz) ? (p.grain === 'z' ? y : z) : (p.grain === 'x' ? y : x));
    const along = p.grain === 'y' ? y : p.grain === 'z' ? z : x;
    const other = Math.abs(ny) > 0.5 && p.grain === 'y' ? z : across;   // an upright's end grain: plain x by z
    return [along === y && Math.abs(ny) > 0.5 ? x * G : along * G, other * G];
  };
  const tri = (a, b, c, nx, ny, nz) => {
    for (const [x, y, z] of [a, b, c]) {
      out.position.push(x - ox, y, z - oz); out.normal.push(nx, ny, nz); out.uv.push(...uv(x, y, z, nx, ny, nz)); out.uv1.push(light[0], light[1]);
    }
  };
  for (let i = 1; i < n - 1; i++) {                                // the top, then the foot
    tri([plan[0][0], y1, plan[0][1]], [plan[i + 1][0], y1, plan[i + 1][1]], [plan[i][0], y1, plan[i][1]], 0, 1, 0);
    tri([plan[0][0], y0, plan[0][1]], [plan[i][0], y0, plan[i][1]], [plan[i + 1][0], y0, plan[i + 1][1]], 0, -1, 0);
  }
  for (let i = 0; i < n; i++) {                                    // the sides
    const [x0, z0] = plan[i], [x1, z1] = plan[(i + 1) % n], len = Math.hypot(x1 - x0, z1 - z0), nx = (z1 - z0) / len, nz = -(x1 - x0) / len;
    tri([x0, y0, z0], [x0, y1, z0], [x1, y1, z1], nx, 0, nz);
    tri([x0, y0, z0], [x1, y1, z1], [x1, y0, z1], nx, 0, nz);
  }
}

function geometryOf(prisms, ox, oz, light) {
  const out = { position: [], normal: [], uv: [], uv1: [] }, parts = [];
  for (const p of prisms) { const start = out.position.length / 3; addPrism(out, p, ox, oz, light); parts.push({ name: p.name, start, count: out.position.length / 3 - start }); }
  const geo = new THREE.BufferGeometry();
  geo.userData.parts = parts;            // which corners are which solid: not indexed, so three corners a triangle, `start` and `count` in corners
  geo.setAttribute('position', new THREE.Float32BufferAttribute(out.position, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(out.normal, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(out.uv, 2));
  geo.setAttribute('uv1', new THREE.Float32BufferAttribute(out.uv1, 2));
  geo.computeBoundingBox(); geo.computeBoundingSphere();
  return geo;
}

/** The hatch. `oak`, `brass`: the court's own materials (the ones on its oak and brass meshes). `light`: the point of
 *  the baked sheet the new faces read. `brassPull`: the pull as a second mesh, in brass (three draws more by the lead's
 *  sum). Returns `leaf` (a Group standing on the line the leaf turns about: add it to the scene as it is), `set(deg)`
 *  (0 shut to 90 open, held inside those), `angle()` and `fixed.oak`, `fixed.brass` (geometry in map metres, for
 *  openCase). Nothing here is random and nothing reads a clock. */
export function buildHatch({ oak, brass, light = HATCH.light, brassPull = false } = {}) {
  const S = hatchSolids();
  const leaf = new THREE.Group(); leaf.name = 'pa hatch leaf'; leaf.position.set(AX, 0, AZ);
  const wood = new THREE.Mesh(geometryOf(brassPull ? S.leaf : [...S.leaf, ...S.pull], AX, AZ, light), oak);
  wood.name = 'pa hatch leaf: oak'; wood.castShadow = true; wood.receiveShadow = true; leaf.add(wood);
  if (brassPull) {
    const bar = new THREE.Mesh(geometryOf(S.pull, AX, AZ, light), brass);
    bar.name = 'pa hatch leaf: pull'; bar.castShadow = true; bar.receiveShadow = true; leaf.add(bar);
  }
  let now = 0;
  const set = (deg) => { now = Math.min(HATCH.to, Math.max(HATCH.from, +deg || 0)); leaf.rotation.y = -now * Math.PI / 180; leaf.updateMatrixWorld(true); return now; };
  set(0);
  return { leaf, set, angle: () => now, fixed: { oak: geometryOf(S.fixedOak, 0, 0, light), brass: geometryOf(S.fixedBrass, 0, 0, light) } };
}

// A mesh's geometry without the triangles of the old door and with `more` (plain triangles) added: a new geometry with
// the same attributes; the mesh's own is kept whole for restore().
function regraft(mesh, more) {
  const old = mesh.geometry, pos = old.getAttribute('position'), [lo, hi] = HATCH.cut, e = 0.002, front = lo[0] + 0.0002;
  const index = old.getIndex(), count = index ? index.count : pos.count, at = (i) => (index ? index.getX(i) : i);
  const inside = (i) => pos.getX(i) >= lo[0] - e && pos.getX(i) <= hi[0] + e && pos.getY(i) >= lo[1] - e && pos.getY(i) <= hi[1] + e && pos.getZ(i) >= lo[2] - e && pos.getZ(i) <= hi[2] + e;
  const keep = []; let gone = 0;
  for (let t = 0; t < count; t += 3) {
    const a = at(t), b = at(t + 1), c = at(t + 2);
    if (inside(a) && inside(b) && inside(c) && (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3 > front) gone++;     // wholly in the box and not lying in the carcass's front plane
    else keep.push(a, b, c);
  }
  const extra = more ? more.getAttribute('position').count : 0, geo = new THREE.BufferGeometry();
  for (const name of Object.keys(old.attributes)) {
    const from = old.getAttribute(name), size = from.itemSize, arr = new Float32Array((pos.count + extra) * size), add = more && more.getAttribute(name);
    for (let i = 0; i < pos.count; i++) for (let k = 0; k < size; k++) arr[i * size + k] = from.getComponent(i, k);
    if (extra && !add) throw new Error(`pa hatch: the court's ${mesh.name} has the attribute ${name}, which the hatch does not build`);
    for (let i = 0; i < extra; i++) for (let k = 0; k < size; k++) arr[(pos.count + i) * size + k] = add.getComponent(i, k);
    geo.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  for (let i = 0; i < extra; i++) keep.push(pos.count + i);
  geo.setIndex(keep); geo.computeBoundingBox(); geo.computeBoundingSphere();
  return { geo, gone, added: extra / 3 };
}

/** Opens the case for a trial: the court's oak, brass and dark meshes (as loaded; any of brass and dark may be left out)
 *  get geometry without the old door's triangles, the oak and the brass with the hatch's fixed parts grafted in. The
 *  file and the loader are not touched. Returns what was left out and added, and `restore()`, which puts the meshes'
 *  own geometry back. The meshes must stand in map metres (no turn, no shift), as the court's do. */
export function openCase({ oak, brass, dark } = {}, hatch) {
  const done = [], told = {};
  for (const [key, mesh, more] of [['oak', oak, hatch?.fixed?.oak], ['brass', brass, hatch?.fixed?.brass], ['dark', dark, null]]) {
    if (!mesh) continue;
    mesh.updateWorldMatrix(true, false);
    if (!mesh.matrixWorld.equals(new THREE.Matrix4())) throw new Error(`pa hatch: the court's ${key} mesh does not stand in map metres`);
    const was = mesh.geometry, { geo, gone, added } = regraft(mesh, more);
    mesh.geometry = geo; done.push(() => { mesh.geometry = was; geo.dispose(); }); told[key] = { leftOut: gone, added };
  }
  return { ...told, restore() { while (done.length) done.pop()(); } };
}
