// node tools/eyeclear.mjs [--far 0.4,0.7,1.0,1.5] [--eye 1.62,1.7] [--least 0.05] [--fine 4]
// R162: does any part of a creature's stand-in come nearer than `least` metres to either of the player's eyes at any step of a
// catch, from its first step to the last lit one? No browser: the stand-ins are built as the game builds them and the catch is
// played as src/game/game.js plays it (the same numbers of config/rules.json, stage.catch), 60 steps a second and `fine` times
// between them, from each of `far` metres, at each eye height, with the sway of the flat view and of a headset, after a hunt of
// each of `warm` body steps (so that its limbs and neck are caught at different places of their swing). The eyes are 0.032 m to
// either side of the middle (a headset's), and the middle itself.
//   A box: its true nearest point. A ball (a head): the nearest of 64 by 48 points on it, and whether the eye is inside it.
// Prints one line a creature and a part that comes nearer than 0.25 m, the nearest first, and writes out/eyeclear.json.
// It passes when no part is nearer than `least` (the nearest a headset draws from) at any step.
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { args, ROOT } from './lib/harness.mjs';
import { buildCreatures } from '../src/creatures/standins.js';

const a = args({ far: '0.4,0.7,1.0,1.5', eye: '1.62,1.7', least: 0.05, fine: 4, warm: '0,37,173,409,911' });
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')), map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const C = rules.stage.catch, least = Number(a.least), fine = Number(a.fine), HALF = 0.032;
const made = buildCreatures(map, rules), names = ['statue', 'lamp', 'listener'];
// a name for every part: the rig's own word for it, or for the joint it hangs from
const nameOf = new Map();
made.rigs.forEach((r) => { for (const [k, v] of Object.entries(r)) for (const [j, o] of (Array.isArray(v) ? v : [v]).entries()) if (o?.isObject3D && k !== 'root') o.traverse((m) => { if (m.isMesh) { const n = k + (Array.isArray(v) ? ' ' + j : ''); if (!nameOf.has(m) || o !== r.body) nameOf.set(m, m === o || o.children.includes(m) || !nameOf.has(m) ? n : nameOf.get(m)); } }); });
made.rigs.forEach((r) => r.jaw?.traverse((m) => { if (m.isMesh) nameOf.set(m, 'mouth'); }));

// the lunge of a catch s seconds in, as src/game/game.js has it
function lungeAt(who, s) {
  const t0 = C.turn * 0.5, k = (len) => Math.min(1, Math.max(0, (s - t0) / len));
  if (who !== 0) return { k: k(C.face * C.lunge), beam: true, t: s };
  const len = C.face * C.gutter, slot = len / C.flickers, n = Math.floor((s - t0) / slot), into = (s - t0) / slot - n;
  if (s < t0) return { k: 0, beam: true, t: 0 };
  if (n >= C.flickers) return { k: 1, beam: true, t: len };
  const dark = into >= C.lit, done = (n + (dark ? (into - C.lit) / (1 - C.lit) : 0)) / C.flickers;
  return { k: done, beam: !dark, t: done * len };
}
const ballPts = []; for (let i = 0; i <= 48; i++) for (let j = 0; j < 64; j++) { const v = Math.PI * i / 48, u = 2 * Math.PI * j / 64; ballPts.push(new THREE.Vector3(Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u))); }
const inv = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Vector3(), w = new THREE.Vector3();
// metres from a point to a part (0 when the point is inside it)
function near(mesh, eye) {
  inv.copy(mesh.matrixWorld).invert(); p.copy(eye).applyMatrix4(inv);
  if (mesh.geometry.type === 'BoxGeometry') {
    const { width, height, depth } = mesh.geometry.parameters;
    q.set(Math.max(-width / 2, Math.min(width / 2, p.x)), Math.max(-height / 2, Math.min(height / 2, p.y)), Math.max(-depth / 2, Math.min(depth / 2, p.z)));
    return q.applyMatrix4(mesh.matrixWorld).distanceTo(eye);            // every box is drawn at one scale in all three directions
  }
  const R = mesh.geometry.parameters.radius;                           // a ball: a sphere of this radius, stretched by the part's own scale
  if (p.length() < R) return 0;
  let best = Infinity; for (const b of ballPts) best = Math.min(best, w.copy(b).multiplyScalar(R).applyMatrix4(mesh.matrixWorld).distanceTo(eye));
  return best;
}

const rows = [], eyeV = new THREE.Vector3(), small = {};
const span = (set) => { const s = [...set].sort((x, y) => x - y), out = []; for (const v of s) { const l = out[out.length - 1]; if (l && v === l[1] + 1) l[1] = v; else out.push([v, v]); } return out.map(([x, y]) => (x === y ? String(x) : x + ' to ' + y)).join(', '); };
for (const who of [0, 1, 2]) {
  const parts = new Map();
  for (const warm of String(a.warm).split(',').map(Number)) for (const eyeH of String(a.eye).split(',').map(Number)) for (const far of String(a.far).split(',').map(Number)) for (const [view, weave] of [['flat', C.weave], ['headset', C.weaveHeadset ?? C.weave]]) {
    const eye = [10, eyeH, 10], from = [10, 10 - far];                 // the creature stands `far` metres off, the player has turned to it by the end of the turn
    const face = Math.atan2(-(from[0] - eye[0]), -(from[1] - eye[2]));
    made.reset();
    // before the catch it hunts for `warm` body steps (its limbs, neck and ears are then where a hunt of that length leaves them)
    const others = (c) => [0, 1, 2].map((i) => (i === who ? c : { awake: false, mode: 'wait', lit: false, x: 0, z: 0, vx: 0, vz: 0 }));
    for (let n = 0; n < warm; n++) made.step(others({ awake: true, mode: 'chase', lit: false, x: from[0], z: from[1], vx: 0, vz: 1.5 }), null);
    const last = Math.round((C.turn + C.face) * 60 * fine);
    for (let n = 0; n <= last; n++) {
      const s = n / (60 * fine), l = lungeAt(who, s);
      if (n % fine === 0) made.step(others({ awake: true, mode: 'chase', lit: who === 0 && l.beam, x: from[0], z: from[1], vx: 0, vz: 0 }), null);   // a body step, as the game takes one in a catch
      made.lunge(who, from, eye, face + Math.PI, l.k, l.t, l.beam, weave, C.turn > 0 ? Math.min(1, s / (C.turn * 0.5)) : 1);
      made.rigs[who].root.updateWorldMatrix(true, true);
      // the two parts that are drawn smaller to stay clear of the eyes (stage.catch.clear): how small, and at which steps
      for (const j of ['jaw', 'stalk']) { const o = made.rigs[who][j]; if (!o) continue; const z = (small[names[who] + ' ' + j] ??= { least: 1, steps: new Set(), turns: new Set() }); if (o.scale.x < 0.999) z.steps.add(Math.floor(n / fine)); z.least = Math.min(z.least, o.scale.x); z.turns.add(o.rotation.x.toFixed(2)); }
      made.rigs[who].root.traverse((m) => {
        if (!m.isMesh) return;
        const name = nameOf.get(m) ?? 'part', rec = parts.get(name) ?? { name, nearest: Infinity, at: null, steps: new Set(), inside: new Set(), byFar: {} }, f = (rec.byFar[far] ??= { nearest: Infinity, steps: new Set() }), g = (rec.byFar[view + ', after ' + warm + ' steps of hunt'] ??= { nearest: Infinity, steps: new Set() });
        for (const side of [-HALF, 0, HALF]) {
          const d = near(m, eyeV.set(eye[0] + side, eye[1], eye[2]));   // the line to the creature runs along z here, so the eyes lie along x
          if (d < rec.nearest) { rec.nearest = d; rec.at = { step: +(n / fine).toFixed(2), far, eye: eyeH, view, side, warm }; }
          if (d < least) { rec.steps.add(Math.floor(n / fine)); f.steps.add(Math.floor(n / fine)); g.steps.add(Math.floor(n / fine)); }
          f.nearest = Math.min(f.nearest, d); g.nearest = Math.min(g.nearest, d);
          if (d === 0) rec.inside.add(Math.floor(n / fine));
        }
        parts.set(name, rec);
      });
    }
  }
  for (const r of [...parts.values()].sort((x, y) => x.nearest - y.nearest)) {
    const row = { who: names[who], part: r.name, nearest: +r.nearest.toFixed(3), at: r.at, stepsNearer: span(r.steps), stepsInside: span(r.inside) };
    rows.push(row);
    if (r.nearest < 0.25) console.log(JSON.stringify(row));
    if (r.nearest < least) for (const [far, v] of Object.entries(r.byFar)) console.log(`   ${Number.isFinite(+far) ? 'from ' + far + ' m' : far}: nearest ${v.nearest.toFixed(3)} m, nearer than ${least} m at steps ${span(v.steps) || 'none'}`);
  }
}
const smaller = Object.entries(small).map(([part, z]) => ({ part, smallest: +z.least.toFixed(3), steps: span(z.steps), placesOfItsSwing: z.turns.size }));
for (const z of smaller) console.log(`   ${z.part}: drawn at ${z.smallest} of its size at the least, smaller than its size at steps ${z.steps || 'none'}; ${z.placesOfItsSwing} places of its swing`);
const bad = rows.filter((r) => r.nearest < least);
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/eyeclear.json'), JSON.stringify({ least, far: a.far, eye: a.eye, fine, stepsASecond: 60, lastStep: Math.round((C.turn + C.face) * 60), smaller, rows }, null, 1) + '\n');
console.log(bad.length ? `EYE CLEAR: FAIL: ${bad.length} parts come nearer than ${least} m to an eye in a catch: ${bad.map((r) => r.who + ' ' + r.part + ' ' + r.nearest).join('; ')}` : `EYE CLEAR: PASS: no part of a creature comes nearer than ${least} m to an eye at any step of a catch (the nearest: ${rows.slice().sort((x, y) => x.nearest - y.nearest).slice(0, 3).map((r) => r.who + ' ' + r.part + ' ' + r.nearest).join('; ')})`);
process.exit(bad.length ? 1 : 0);
