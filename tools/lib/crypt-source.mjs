// R723. Isolated proposal, never imported by src. Use exactly these
// functions on both the loaded room and the depth reconstruction.
import * as THREE from 'three';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {original} from './quay-source.mjs';
import {sha} from './listener-walk.mjs';

export function interrupted(phase, state, spot, catchNow) {
  if (phase !== 'caught' || state.phase !== 'entering' || spot?.code !== 'H17' ||
      catchNow?.who !== 'statue' || catchNow.black !== false) return null;
  const box = spot.piece;
  return box?.room === 'antiq' && box.id === 'sarcophagus' && box.shape === 'rect' ? box : null;
}

// The GLB has no interior. Test the standing, one-sided model first,
// then back EVERY face of this piece. Do not double-side a material
// shared with the shrine. Measure the two results separately.
export function hinge(g, box, hand, lined) {
  const p = g.attributes.position, n = g.attributes.normal, ix = g.index;
  if (!ix || !n || g.groups.length || !['left', 'right'].includes(hand)) return null;
  const x0 = Math.fround(box.x0), x1 = Math.fround(box.x1);
  const z0 = Math.fround(box.y0), z1 = Math.fround(box.y1), top = Math.fround(box.h);
  const shell = [], fixed = new Set(), moving = new Set(), rim = new Map();
  const within = i => p.getX(i) >= x0 && p.getX(i) <= x1 && p.getZ(i) >= z0 &&
    p.getZ(i) <= z1 && p.getY(i) >= 0 && p.getY(i) <= top;
  let panels = 0;
  for (let j = 0; j < ix.count; j += 3) {
    const ids = [ix.getX(j), ix.getX(j + 1), ix.getX(j + 2)];
    const here = ids.every(within), front = here && ids.every(i => p.getZ(i) === z0 && n.getZ(i) === -1);
    if (front) panels++;
    if (here) shell.push(j);
    for (const i of ids) {
      (front ? moving : fixed).add(i);
      if (lined && here && !rim.has(i)) rim.set(i, p.count + rim.size);
    }
  }
  // Fail closed on another room export or a seam shared with the jamb.
  if (panels !== 18 || shell.length !== 58 || moving.size !== 36 ||
      [...moving].some(i => fixed.has(i))) return null;
  const copy = new THREE.BufferGeometry(), ids = Array.from(ix.array);
  const pin = hand === 'left' ? x0 : x1, turn = hand === 'left' ? 1 : -1;
  if (lined) for (const j of shell) for (const k of [2, 1, 0]) ids.push(rim.get(ix.getX(j + k)));
  copy.setIndex(ids);
  for (const [key, a] of Object.entries(g.attributes)) {
    const f = new THREE.BufferAttribute(new Float32Array((a.count + rim.size) * a.itemSize), a.itemSize);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) f.setComponent(i, k, a.getComponent(i, k));
    // A quarter turn out, about the jamb opposite the grip. Retain the
    // original texture coordinates, rigid distances and face winding.
    if (key === 'position') for (const i of moving) f.setXYZ(i, pin, p.getY(i), z0 - Math.abs(p.getX(i) - pin));
    if (key === 'normal') for (const i of moving) f.setXYZ(i, -turn, 0, 0);
    for (const [i, j] of rim) for (let k = 0; k < a.itemSize; k++)
      f.setComponent(j, k, f.getComponent(i, k) * (key === 'normal' ? -1 : 1));
    copy.setAttribute(key, f);
  }
  copy.computeBoundingBox();
  copy.computeBoundingSphere();
  return { copy, shell, moving };
}

export function lidFor(scene, rejoin, lined) {
  let live = null;
  return (box, hand) => {
    if (live && (live.box !== box || live.hand !== hand)) {
      const { metal, original, copy } = live;
      if (metal.geometry === copy) { metal.geometry = original; rejoin(metal.parent); }
      copy.dispose();
      live = null;
    }
    if (!box || live) return !!live;
    const metal = scene.getObjectByName('antiq_metal');
    if (!metal?.isMesh || metal.parent?.name !== box.room) return;
    const original = metal.geometry, part = hinge(original, box, hand, lined);
    if (!part) return;
    const { copy } = part;
    metal.geometry = copy;
    live = { box, hand, metal, original, copy };
    rejoin(metal.parent);
    return true;
  };
}

// Match frame(alpha), not the rounded caught().k from the prior body
// tick. The new path, like the old one, must hold on a lit pulse.
export function progress(s, c) {
  const x = (s - c.turn / 2) / (c.face * c.gutter / c.flickers);
  if (x <= 0) return 0;
  if (x >= c.flickers) return 1;
  const n = Math.floor(x);
  return (n + Math.max(0, x - n - c.lit) / (1 - c.lit)) / c.flickers;
}

// Test a shorter *drawn* approach inside the lined case. The guard,
// catch time, joints, scale, flicker schedule and last reach do not move.
// Bring the figure in on the first dark sweep. Keep the original reach
// when the opening is behind, across or too close to the player's eyes.
export function approach(rig, box, aim, s, c, holdBack = true) {
  if (!box) return;
  const k = progress(s, c), pulse = 1 / c.flickers;
  if (k <= 0 || k >= 1) return;
  const ease = THREE.MathUtils.smoothstep;
  const eye = new THREE.Vector3().setFromMatrixPosition(aim);
  const sight = new THREE.Vector3(0, 0, -1).transformDirection(aim);
  const inside = new THREE.Vector3((box.x0 + box.x1) / 2,
    Math.min(eye.y, box.h - c.reach), box.y1 - c.reach / 2);
  const along = inside.clone().sub(eye).dot(sight);
  const weight = ease(along, c.reach, c.reach + c.clear) *
    ease(k, 0, pulse) * (1 - ease(k, 1 - pulse, 1));
  if (weight <= 0) return;
  const end = eye.addScaledVector(sight, c.reach);
  // The first version eased all the way to the eyes before releasing
  // the guide. Keep some distance in reserve for the last dark sweep.
  const shift = inside.lerp(end, holdBack ? k * k : ease(k, 0, 1))
    .sub(rig.head.getWorldPosition(new THREE.Vector3()));
  rig.root.position.addScaledVector(shift, weight);
}

export function proposal(root='.',lined=true,guide=false){
  assert(lined || !guide);
  let code=readFileSync(root+'/src/xr/index.js','utf8');
  assert.equal(sha(code),original);
  const after=(s,t)=>{assert.equal(code.split(s).length,2,s);code=code.replace(s,()=>s+'\n'+t);};
  after("import * as THREE from 'three';","import { rejoin } from '../world/joined.js';");
  after('  const veil = makeVeil(camera);','  const lid = lidFor(scene, rejoin, '+lined+');');
  after("  session.on('leave', () => {","    lid(null);");
  const draw="      if (ph === 'caught') catchOnHead(v, clock.alpha); else catchAim = null;";
  const functions=[interrupted,hinge,lidFor];
  assert.equal(code.split(draw).length,2);
  code=code.replace(draw,[
    "      const recess = ph === 'caught' ? interrupted(ph, gb.state, gb.hides[gb.state.hidden], G.caught()) : null;",
    "      const openLid = lid(recess, XR.hands.light === 'right' ? 'left' : 'right');",
    guide?draw.replace('v, clock.alpha','v, clock.alpha, openLid ? recess : null'):draw
  ].join('\n'));
  if(guide){
    const head='function catchOnHead(v, alpha) {';
    assert.equal(code.split(head).length,2);
    code=code.replace(head,'function catchOnHead(v, alpha, recess) {');
    after('    _m.copy(_f0).invert().multiply(root.matrix).premultiply(_f1).decompose(root.position, root.quaternion, _s);',
      '    if (recess) approach(G.creatures.rigs[who], recess, _f1, t, c);');
    functions.push(progress,approach);
  }
  return code+'\n'+functions.map(f=>f.toString()).join('\n\n')+'\n';
}
