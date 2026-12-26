// R725. One XR drawing change. The unchanged room export, closed-pose
// geometry, rules, flat game, skeleton and all controller code are inputs.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {sha} from './listener-walk.mjs';
import {fitted,headFit} from './crypt-clear.mjs';
import {progress,approach} from './crypt-source.mjs';

// The end transform of the temporary Statue, in the same frame as the
// eyes. Evaluate ONLY the k=1 terms of standins.lunge. No second call to
// lunge: it writes the joints, lamp, visibility and the next pose. The
// flat yaw is exact after the turn; caught().from is rounded and is the
// reference for XR, not the direction to use for the final shake.
export function lastHead(aim, yaw, face, c) {
  const t = c.face * c.gutter, w = c.weaveHeadset ?? c.weave;
  const sx = Math.sin(t * 7.3) * w, sy = Math.sin(t * 9.7) * w * 0.6;
  const sn = Math.sin(yaw), cs = Math.cos(yaw);
  const head = new THREE.Matrix4().makeRotationY(yaw + Math.PI)
    .multiply(new THREE.Matrix4().makeRotationX(-0.5 - 0.3))
    .multiply(new THREE.Matrix4().makeRotationZ(Math.sin(t * 40) * 0.06))
    .scale(new THREE.Vector3().setScalar(c.loom?.[0] ?? 1));
  head.setPosition(-sn * c.reach - cs * sx + Math.sin(t * 71) * 0.012,
    sy + Math.sin(t * 53) * 0.012, -cs * c.reach + sn * sx);
  return head.premultiply(new THREE.Matrix4().makeRotationY(-face)).premultiply(aim);
}

// Only a centred leaf ellipsoid on a uniformly scaled rig. Find the
// largest similar head outside the clearance sphere. At contact in the
// head's axes, x_i = e_i a_i / (a_i + t), with squared radii a and eye
// e. Solve |x-e| = gap from the clear side, allowing for float32 skinning.
export function sizeLimit(world, aim, ball, distance) {
  const s = world.getMaxScaleOnAxis();
  if (!(s > 0) || Math.abs(world.determinant() / (s * s * s) - 1) > 1e-6) return 1;
  const eye = new THREE.Vector3().setFromMatrixPosition(aim).sub(new THREE.Vector3().setFromMatrixPosition(world));
  const gap = distance * (1 + 2 ** -20), d = eye.length();
  if (d <= gap || d >= gap + s * Math.max(...ball)) return 1;
  const e = ball.map((_, i) => eye.dot(new THREE.Vector3().setFromMatrixColumn(world, i)) / s);
  const a = ball.map(radius => (radius * s) ** 2);
  let lo = 0, hi = Math.max(...a) * gap / (d - gap);
  for (let j = 0; j < 32; j++) {
    const t = (lo + hi) / 2;
    let squared = 0;
    for (let i = 0; i < 3; i++) squared += (e[i] * t / (a[i] + t)) ** 2;
    if (squared < gap * gap) lo = t;
    else hi = t;
  }
  return Math.min(1, Math.sqrt(a.reduce((v, q, i) => v + q * (e[i] / (q + hi)) ** 2, 0)));
}

// For a catch through the open sarcophagus only. The early guide puts
// the head inside the lined case. On the last dark stroke go straight
// from the previous hold to the actual final pose, not past it and back.
// The guide fades out if the wearer looks away. Never alter the camera.
export function passage(rig, box, aim, k, c, finish) {
  if (!box || k <= 0 || k >= 1) return;
  const ease = THREE.MathUtils.smoothstep, pulse = 1 / c.flickers;
  const eye = new THREE.Vector3().setFromMatrixPosition(aim);
  const sight = new THREE.Vector3(0, 0, -1).transformDirection(aim);
  const inside = new THREE.Vector3((box.x0 + box.x1) / 2,
    Math.min(eye.y, box.h - c.reach), box.y1 - c.reach / 2);
  const along = inside.clone().sub(eye).dot(sight);
  const weight = ease(along, c.reach, c.reach + c.clear) * ease(k, 0, pulse);
  if (weight <= 0) return;
  const hold = 1 - pulse, travel = Math.min(k, hold);
  const centre = inside.lerp(eye.addScaledVector(sight, c.reach), travel * travel);
  if (finish) centre.lerp(new THREE.Vector3().setFromMatrixPosition(finish), (k - hold) / pulse);
  rig.root.position.addScaledVector(centre.sub(rig.head.getWorldPosition(new THREE.Vector3())), weight);
}

export function catchFit() {
  let active = null;
  const previous = new THREE.Vector3();
  const clear = () => {
    if (active) active.scale.copy(previous);
    active = null;
  };
  const apply = (rig, box, aim, time, c, yaw, face) => {
    clear();
    const head = rig.head, shape = rig.shapes?.find(s => s.on === head && s.ball);
    if (!shape || shape.at.some(x => x !== 0) || head.children.length || !(c.clear > 0)) return 1;
    const k = progress(time, c), hold = 1 - 1 / c.flickers;
    const finish = k > hold && k < 1 ? lastHead(aim, yaw, face, c) : null;
    passage(rig, box, aim, k, c, finish);
    head.updateWorldMatrix(true, false);
    let scale = sizeLimit(head.matrixWorld, aim, shape.ball, c.clear);
    if (finish) {
      // The fit is a function of lunge progress, never elapsed frames.
      // Keep the live bound too, for a turn away from the opening.
      const target = sizeLimit(finish, aim, shape.ball, c.clear);
      scale = Math.min(scale, 1 + (target - 1) * THREE.MathUtils.smoothstep(k, hold, 1));
    }
    if (scale < 1) {
      previous.copy(head.scale);
      active = head;
      head.scale.multiplyScalar(scale);
    }
    return scale;
  };
  return { clear, apply };
}

export function source(root='.') {
  const path=join(root,'src/xr/index.js'),bytes=readFileSync(path,'utf8');
  if(sha(bytes)!=='2b309d88fd72e6594709ffb634148f18c9552ebeb3d7a301135b041467586ad3'){
    assert(bytes.endsWith(catchFit.toString()+'\n'));
    return bytes;
  }
  let code=fitted(root);
  assert.equal(sha(code),'057d49050942cd300c77376ecbde36881526c2e0bd5cb0b278c0e9563b4122d2');
  const once=(a,b)=>{assert.equal(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  once('  const bronze = headFit();','  const fit = catchFit();');
  assert.equal(code.split('    bronze.clear();').length,3);
  code=code.replaceAll('    bronze.clear();','    fit.clear();');
  once('    if (recess) approach(G.creatures.rigs[who], recess, _f1, t, c);\n'+
    '    if (recess) bronze.apply(G.creatures.rigs[who], _f1, c.clear);',
    '    if (recess) fit.apply(G.creatures.rigs[who], recess, _f1, t, c, v.yaw, face);');
  once(approach.toString(),'// Only the head of this stand-in is a centred ellipsoid. See standins.lunge for the final pose.\n'+
    [lastHead,sizeLimit,passage].map(fn=>fn.toString()).join('\n\n'));
  once(headFit.toString(),catchFit.toString());
  once('function interrupted(phase, state, spot, catchNow) {',
    '// R725. Only a Statue catch during entry at H17. Open the front for the visible\n'+
    '// catch, not for ordinary hiding. Undo both drawing changes on leave or black.\n'+
    'function interrupted(phase, state, spot, catchNow) {');
  once('function hinge(g, box, hand, lined) {',
    '// The room export is a solid block. Give just those faces backs and swing the front\n'+
    '// out of the opening. Keep the original geometry for the next night.\n'+
    'function hinge(g, box, hand) {');
  once('const lid = lidFor(scene, rejoin, true);','const lid = lidFor(scene, rejoin);');
  once('function lidFor(scene, rejoin, lined) {','function lidFor(scene, rejoin) {');
  once('part = hinge(original, box, hand, lined);','part = hinge(original, box, hand);');
  once('if (lined && here && !rim.has(i))','if (here && !rim.has(i))');
  once('if (lined) for (const j of shell)','for (const j of shell)');
  once('function sizeLimit(world, aim, ball, distance) {',
    '// Largest similar ellipsoid outside the eye clearance sphere. In head axes the\n'+
    '// contact point is x_i = e_i a_i / (a_i + t), with eye e and squared radii a.\n'+
    '// Solve |x-e| = gap from the clear side. Allow a few float32 ulps for the mesh.\n'+
    'function sizeLimit(world, aim, ball, distance) {');
  once('function passage(rig, box, aim, k, c, finish) {',
    '// Go from the inside of the case to the exact last pose on the final dark stroke.\n'+
    '// Ease the guide out for a player looking across or away from the opening.\n'+
    'function passage(rig, box, aim, k, c, finish) {');
  return code;
}
