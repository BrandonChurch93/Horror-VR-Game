// node tools/lib/fixtures/pa-290d/hatch-check.mjs
// Measures the trial hatch of the amplifier cupboard (src/world/hatch.js, request R454, lead 963) through its whole
// turn, with no browser and no picture. It builds the hatch's real geometry, opens the court's built file in memory
// (public/rooms/sculpture.glb, read as triangles; the file is not changed) and turns the leaf from shut to open in
// steps of a quarter of a degree. Everything is measured in plan between upright prisms, so a gap told here is never
// more than the true gap: a triangle of the court is taken as the prism over its outline between its lowest and
// highest corner.
//   CHECK lines are the hatch's own business (its wood against the case and the court, its triangles, the cut).
//   NOTE lines are other owners' things, measured and told, not passed or failed here: the headset's plate and plug
//   (src/xr/numbers.js J9), the glove envelopes the lead measured (lead 963, Dec 19, 2026) and the guard's eye.
import fs from 'node:fs';
import * as THREE from 'three';
import { HATCH, buildHatch, openCase, pose, hatchSolids } from './hatch.js';

const STEP = 0.25, [AX, AZ] = HATCH.axis;
let failed = 0;
const check = (what, ok, more = '') => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}${more ? '  ' + more : ''}`); };
const note = (what, more) => console.log(`NOTE  ${what}  ${more}`);
const mm = (m) => (m * 1000).toFixed(1) + ' mm';

// ---- plan geometry
function segSeg(p1, q1, p2, q2) {                    // least distance between two segments in the plane
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p2, p1), den = cross(d1, d2);
  if (Math.abs(den) > 1e-15) { const t = cross(r, d2) / den, u = cross(r, d1) / den; if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return 0; }
  const pt = (p, a, b) => { const ab = sub(b, a), l = dot(ab, ab), t = l > 0 ? Math.max(0, Math.min(1, dot(sub(p, a), ab) / l)) : 0; return Math.hypot(p[0] - a[0] - t * ab[0], p[1] - a[1] - t * ab[1]); };
  return Math.min(pt(p1, p2, q2), pt(q1, p2, q2), pt(p2, p1, q1), pt(q2, p1, q1));
}
function inside(p, poly) {                           // a point in a polygon (even-odd)
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > p[1]) !== (zj > p[1]) && p[0] < (xj - xi) * (p[1] - zi) / (zj - zi) + xi) c = !c;
  }
  return c;
}
function planGap(A, B) {                             // least distance between two outlines; 0 when they meet or one holds the other
  if (inside(A[0], B) || inside(B[0], A)) return 0;
  let d = Infinity;
  for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) d = Math.min(d, segSeg(A[i], A[(i + 1) % A.length], B[j], B[(j + 1) % B.length]));
  return d;
}
const yGap = (a, b) => Math.max(0, a[0] - b[1], b[0] - a[1]);
const gap = (A, B) => { const dy = yGap(A.y, B.y), d = planGap(A.plan, B.plan); return Math.hypot(d, dy); };     // between two prisms
const turned = (p, deg) => ({ ...p, plan: p.plan.map(([x, z]) => pose(deg, AZ - z, x - AX)) });
const box = (name, x0, x1, y0, y1, z0, z1) => ({ name, plan: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y: [y0, y1] });

// ---- the hatch and the court
const S = hatchSolids(), moving = [...S.leaf, ...S.pull], fixed = [...S.fixedOak, ...S.fixedBrass];
const hatch = buildHatch({ oak: new THREE.MeshStandardMaterial(), brass: new THREE.MeshStandardMaterial() });

function readGlb(path) {
  const b = fs.readFileSync(path), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8')), bin = 20 + n + 8, out = {};
  const acc = (i) => {
    const a = j.accessors[i], v = j.bufferViews[a.bufferView], k = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
    const T = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array }[a.componentType];
    if (v.byteStride && v.byteStride !== T.BYTES_PER_ELEMENT * k) throw new Error('interleaved view: not read here');
    const off = bin + (v.byteOffset || 0) + (a.byteOffset || 0);
    return { array: new T(b.buffer.slice(b.byteOffset + off, b.byteOffset + off + a.count * k * T.BYTES_PER_ELEMENT)), size: k };
  };
  for (const nd of j.nodes) {
    if (nd.mesh === undefined) continue;
    if (nd.matrix || nd.rotation || nd.scale || (nd.translation && nd.translation.some((v) => v !== 0))) throw new Error('a node of the court is moved: not read here');
    const p = j.meshes[nd.mesh].primitives[0], geo = new THREE.BufferGeometry();
    for (const [name, key] of [['position', 'POSITION'], ['normal', 'NORMAL'], ['uv', 'TEXCOORD_0'], ['uv1', 'TEXCOORD_1']]) {
      if (p.attributes[key] === undefined) continue;
      const a = acc(p.attributes[key]); geo.setAttribute(name, new THREE.BufferAttribute(a.array, a.size));
    }
    geo.setIndex(new THREE.BufferAttribute(acc(p.indices).array, 1));
    const m = new THREE.Mesh(geo); m.name = nd.name; out[nd.name] = m;
  }
  return out;
}
const file = new URL('../../../../public/rooms/sculpture.glb', import.meta.url), court = readGlb(file);
const own = { oak: court.sculpture_oak, brass: court.sculpture_brass, dark: court.sculpture_dark };
const before = Object.fromEntries(Object.entries(own).map(([k, m]) => [k, m.geometry]));
const opened = openCase(own, hatch);

// ---- 1. the hatch's own triangles
{
  let wrong = 0, total = 0;
  for (const geo of [...hatch.leaf.children.map((m) => m.geometry), hatch.fixed.oak, hatch.fixed.brass]) {
    const P = geo.getAttribute('position'), N = geo.getAttribute('normal'), v = (i) => new THREE.Vector3().fromBufferAttribute(P, i);
    for (const part of geo.userData.parts) {
      const mid = new THREE.Vector3(); for (let i = part.start; i < part.start + part.count; i++) mid.add(v(i)); mid.divideScalar(part.count);
      for (let i = part.start; i < part.start + part.count; i += 3) {
        const a = v(i), b = v(i + 1), c = v(i + 2), n = new THREE.Vector3().fromBufferAttribute(N, i); total++;
        if (a.clone().add(b).add(c).divideScalar(3).sub(mid).dot(n) <= 0 || b.clone().sub(a).cross(c.clone().sub(a)).dot(n) <= 0) wrong++;
      }
    }
  }
  check('every triangle of the hatch looks out of its solid and winds with its normal', wrong === 0, `${total} triangles, ${wrong} wrong`);
  const leafTris = hatch.leaf.children.reduce((s, m) => s + m.geometry.getAttribute('position').count / 3, 0);
  check('the leaf is one mesh in one material', hatch.leaf.children.length === 1, `${leafTris} triangles; fixed oak ${hatch.fixed.oak.getAttribute('position').count / 3}, fixed brass ${hatch.fixed.brass.getAttribute('position').count / 3} (grafted, no draw more)`);
  let off = 0;
  for (const g of [0, 22.5, 45, 67.5, 90]) { hatch.set(g); const v = new THREE.Vector3(HATCH.grip.k, HATCH.grip.y, -HATCH.grip.a).applyMatrix4(hatch.leaf.matrixWorld), [x, z] = pose(g, HATCH.grip.a, HATCH.grip.k); off = Math.max(off, Math.hypot(v.x - x, v.z - z)); }
  hatch.set(0);
  const [gx, gz] = pose(0, HATCH.grip.a, 0), [hx, hz] = pose(90, HATCH.grip.a, 0);
  check('the grip\'s middle goes the headset\'s way: (0.48, 36.80) shut, (0.73, 37.05) open, the mesh agreeing with pose()', off < 1e-9 && Math.hypot(gx - 0.48, gz - 36.8) < 1e-9 && Math.hypot(hx - 0.73, hz - 37.05) < 1e-9, `largest difference ${off.toExponential(1)} m`);
}

// ---- 2. the cut
{
  const said = Object.entries(opened).filter(([k]) => k !== 'restore').map(([k, v]) => `${k} ${v.leftOut} left out, ${v.added} added`).join('; ');
  const [lo, hi] = HATCH.cut; let left = 0;
  for (const [, m] of Object.entries(own)) {
    const P = m.geometry.getAttribute('position'), I = m.geometry.getIndex(), first = before[Object.keys(own).find((k) => own[k] === m)].getAttribute('position').count;
    for (let t = 0; t < I.count; t += 3) {
      const ids = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; if (ids[0] >= first) continue;        // the hatch's own
      const cx = ids.reduce((s, i) => s + P.getX(i), 0) / 3, cy = ids.reduce((s, i) => s + P.getY(i), 0) / 3, cz = ids.reduce((s, i) => s + P.getZ(i), 0) / 3;
      if (cx > lo[0] + 0.0005 && cx < hi[0] && cy > lo[1] && cy < hi[1] && cz > lo[2] && cz < hi[2]) left++;
    }
  }
  check('the old door is left out whole: no triangle of the court\'s oak, brass or dark stays with its middle in the cut box', left === 0, `${said}; ${left} left`);
}

// ---- 3. the leaf's wood against the fixed parts and against the court, the whole turn
const reach = Math.max(...moving.flatMap((p) => p.plan.map(([x, z]) => Math.hypot(x - AX, z - AZ))));
const near = [];                                     // the court's triangles the leaf could come to, as prisms
for (const [name, m] of Object.entries(court)) {
  const P = m.geometry.getAttribute('position'), I = m.geometry.getIndex(), base = before[Object.keys(own).find((k) => own[k] === m)]?.getAttribute('position').count ?? Infinity;
  for (let t = 0; t < I.count; t += 3) {
    const ids = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; if (ids[0] >= base) continue;
    const pts = ids.map((i) => [P.getX(i), P.getY(i), P.getZ(i)]), ys = pts.map((p) => p[1]);
    const y = [Math.min(...ys), Math.max(...ys)]; if (y[1] < HATCH.leaf.y[0] - 0.1 || y[0] > HATCH.leaf.y[1] + 0.1) continue;
    const plan = pts.map((p) => [p[0], p[2]]);
    if (Math.min(...plan.map(([x, z]) => Math.hypot(x - AX, z - AZ))) > reach + 0.5) continue;
    near.push({ name, plan, y });
  }
}
function sweep(movers, others, skip = () => false) {  // the least gap of each pair over the turn
  const best = new Map();
  for (let g = HATCH.from; g <= HATCH.to + 1e-9; g += STEP) {
    for (const m0 of movers) {
      const m = turned(m0, g);
      for (const o of others) {
        if (skip(m0, o)) continue;
        const d = gap(m, o), key = m0.name + ' | ' + o.name, was = best.get(key);
        if (!was || d < was.d) best.set(key, { d, g, hit: was?.hit ?? null });
        if (d === 0) { const b = best.get(key); b.hit = b.hit ? [b.hit[0], g] : [g, g]; }
      }
    }
  }
  return best;
}
const least = (best) => [...best.entries()].sort((a, b) => a[1].d - b[1].d)[0];
const tell = (best, n = 3) => [...best.entries()].sort((a, b) => a[1].d - b[1].d).slice(0, n).map(([k, v]) => `${k}: ${mm(v.d)} at ${v.g}°`).join('; ');
{
  const onPin = (m, o) => m.turnsOn === 'pin' && o.pin;              // the knuckles turn on the pin: that meeting is the hinge
  const a = sweep(moving, fixed, onPin), [, la] = least(a);
  check('the leaf\'s wood meets no fixed part of the hatch at any angle (the knuckles on their pin apart)', la.d >= 0.002, `nearest ${tell(a)}`);
  const pin = sweep(moving.filter((m) => m.turnsOn !== 'pin'), S.fixedBrass), [, lp] = least(pin);
  check('the rest of the leaf stays off the pin and its collars', lp.d >= 0.002, `nearest ${tell(pin, 1)}`);
  const byMesh = new Map();
  for (const [k, v] of sweep(moving, near)) { const name = k.split(' | ')[1], was = byMesh.get(name); if (!was || v.d < was.d) byMesh.set(name, { ...v, pair: k }); }
  const rows = [...byMesh.entries()].sort((x, y) => x[1].d - y[1].d);
  check('the leaf\'s wood meets nothing of the court that stays (carcass, cap board, wall, conduit; ' + near.length + ' triangles within reach)', rows.length > 0 && rows[0][1].d >= 0.002, rows.slice(0, 4).map(([n, v]) => `${n}: ${mm(v.d)} at ${v.g}° (${v.pair.split(' | ')[0]})`).join('; '));
  note('the leaf reaches', `${mm(reach)} from the line it turns about at most (the old door's free edge: 594 mm and more)`);
}

// ---- 4. other owners' things, told
{
  const WX = 0.15, WZ = 36.9, OFF = 0.33, UP = 1.55;                 // src/xr/numbers.js J9, read Dec 19, 2026: frame at the map's point, 0.33 off the wall, 1.55 up; along the wall = -z
  const plate = box('plate', WX + OFF - 0.045 - 0.005, WX + OFF - 0.045 + 0.005, UP - 0.05, UP + 0.05, WZ + 0.05 - 0.05, WZ + 0.05 + 0.05);
  const plugAt = (off) => box('plug', WX + OFF + off - 0.03, WX + OFF + off + 0.03, UP - 0.025, UP + 0.025, WZ + 0.05 - 0.025, WZ + 0.05 + 0.025);
  for (const [label, thing] of [['the headset\'s plate', plate], ['the headset\'s plug, pushed in', plugAt(-0.05)], ['the headset\'s plug, pulled out', plugAt(0.07)]]) {
    const b = sweep(moving, [thing]), hits = [...b.entries()].filter(([, v]) => v.hit);
    note(label + ' against the turning leaf', hits.length ? 'MEETS ' + hits.map(([k, v]) => `${k.split(' | ')[0]} from ${v.hit[0]}° to ${v.hit[1]}°`).join(', ') : `clear the whole turn; nearest ${tell(b, 2)}`);
    const st = fixed.map((f) => [f.name, gap(f, thing)]).sort((x, y) => x[1] - y[1])[0];
    note(label + ' against the hatch\'s fixed parts', `nearest ${st[0]}: ${mm(st[1])}`);
  }
  const G = HATCH.grip, gloves = {                                   // lead 963, MEASURED by the lead from drawn vertices, mm about the grip's middle, the same at every angle
    'left glove, working': [[-114.647, 118.824], [-46.342, 48.516], [-70.037, 18.054]],
    'left glove, open': [[-120.47, 118.824], [-46.587, 59.719], [-45.57, 18.054]],
    'right glove, working': [[-112.408, 118.824], [-46.342, 48.516], [-31.623, 72.691]],
  };
  for (const [label, [x, y, z]] of Object.entries(gloves)) {
    const best = new Map(), still = new Map();
    for (let g = HATCH.from; g <= HATCH.to + 1e-9; g += STEP) {
      const [gx, gz] = pose(g, G.a, G.k), hand = box(label, gx + x[0] / 1000, gx + x[1] / 1000, G.y + y[0] / 1000, G.y + y[1] / 1000, gz + z[0] / 1000, gz + z[1] / 1000);
      for (const m0 of moving) { if (m0.held) continue; const d = gap(turned(m0, g), hand), was = best.get(m0.name); if (!was || d < was.d) best.set(m0.name, { d, g, hit: was?.hit ?? null }); if (d === 0) { const b = best.get(m0.name); b.hit = b.hit ? [b.hit[0], g] : [g, g]; } }
      for (const f of [...fixed, ...near]) { const d = gap(f, hand), was = still.get(f.name); if (!was || d < was.d) still.set(f.name, { d, g, hit: was?.hit ?? null }); if (d === 0) { const b = still.get(f.name); b.hit = b.hit ? [b.hit[0], g] : [g, g]; } }
    }
    const say = (m) => { const hits = [...m.entries()].filter(([, v]) => v.hit); return hits.length ? 'box MEETS ' + hits.map(([k, v]) => `${k} from ${v.hit[0]}° to ${v.hit[1]}°`).join(', ') : `box clear; nearest ${[...m.entries()].sort((a, b) => a[1].d - b[1].d).slice(0, 2).map(([k, v]) => `${k}: ${mm(v.d)} at ${v.g}°`).join('; ')}`; };
    note(label + ' (its box) against the leaf, the pull apart', say(best));
    note(label + ' (its box) against what stays', say(still));
  }
  {                                                                  // lead 963, MEASURED by the lead: the working hand at the plug over its whole pull, the leaf open
    const hand = box('hand at the plug', 0.31535, 0.66883, 1.50366, 1.59852, 36.87996, 37.0227), rows = moving.map((m0) => [m0.name, gap(turned(m0, 90), hand)]).sort((a, b) => a[1] - b[1]);
    note('the working hand at the plug (its box, the leaf open at 90°) against the leaf', rows[0][1] === 0 ? 'box MEETS ' + rows.filter((r) => r[1] === 0).map((r) => r[0]).join(', ') : `box clear; nearest ${rows.slice(0, 3).map((r) => `${r[0]}: ${mm(r[1])}`).join('; ')}`);
    const st = fixed.map((f) => [f.name, gap(f, hand)]).sort((a, b) => a[1] - b[1]);
    note('the working hand at the plug (its box) against the hatch\'s fixed parts', st[0][1] === 0 ? 'box MEETS ' + st.filter((r) => r[1] === 0).map((r) => r[0]).join(', ') : `box clear; nearest ${st[0][0]}: ${mm(st[0][1])}`);
  }
  const eyes = { 'middle': [0.95, 1.62, 36.85] }, yaw = 1.6332151367906111, r = [Math.cos(yaw), 0, -Math.sin(yaw)];
  eyes['left eye'] = eyes.middle.map((v, i) => v - 0.032 * r[i]); eyes['right eye'] = eyes.middle.map((v, i) => v + 0.032 * r[i]);
  for (const [label, e] of Object.entries(eyes)) {
    let best = { d: Infinity };
    for (let g = HATCH.from; g <= HATCH.to + 1e-9; g += STEP) for (const m0 of moving) { const d = gap(turned(m0, g), { plan: [[e[0], e[2]]], y: [e[1], e[1]] }); if (d < best.d) best = { d, g, name: m0.name }; }
    note(`the guard's ${label} point (stand 0.95, 36.85, eye 1.62) to the leaf`, `least ${mm(best.d)} at ${best.g}° (${best.name}); a point, not a face or a headset`);
  }
}

// ---- 5. put back
opened.restore();
check('restore() puts the court\'s own geometry back', Object.entries(own).every(([k, m]) => m.geometry === before[k]));
console.log(failed ? `HATCH CHECK FAILED (${failed})` : 'HATCH CHECK PASS');
process.exit(failed ? 1 : 0);
