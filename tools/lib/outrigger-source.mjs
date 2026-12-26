// R716. A separate XR module for the replay, NOT a change to the game.
// Retain R715's first-entry test and both physical eye guards verbatim.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {proposal as height} from './quay-source.mjs';
import {current as prior} from './quay-build.mjs';
import {sha} from './listener-walk.mjs';

// Input: ordinary, already animated catch. The flat game owns time, jaw,
// head rotation, shake and lamp power. Only fit the drawing in the strip
// of air between the viewer and the outside of the van. No pose feedback.
export function outrigger(r, van, from, flat, frame, face, turn, c) {
  const V = THREE.Vector3, Q = THREE.Quaternion;
  const { root, neck, n2, n3, head, glow, stalk } = r;
  const rod = stalk.children.find(o => o.isMesh && o.geometry.type === 'BoxGeometry');
  const up = new V(0, 1, 0), eye = new V().setFromMatrixPosition(frame);
  const pos = o => o.getWorldPosition(new V());
  const smooth = t => t * t * (3 - 2 * t);
  const normal = new V(eye.x - Math.max(van.x0, Math.min(van.x1, eye.x)), 0,
    eye.z - Math.max(van.y0, Math.min(van.y1, eye.z)));
  const gap = normal.length();
  normal.normalize();
  const changed = [root, neck, neck.children[0], n2, n2.children[0], n3, stalk, rod];
  const saved = changed.map(o => [o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
  const restore = () => {
    for (const [o, p, q, s] of saved) {
      o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s);
    }
    root.updateWorldMatrix(true, true);
  };
  const rotation = n3.getWorldQuaternion(new Q()), delta = pos(head).sub(eye), tip = pos(glow);
  const swing = stalk.rotation.z, nod = stalk.rotation.x, grow = root.scale.x;
  // Reserve the near clearance first. Budget a half-depth at the jaw
  // and at the back of the skull (including the neck socket). Blend on
  // the original turn and loom, rather than snapping to the final pose.
  const radius = Math.max(...head.scale) + .01;
  const room = Math.min(gap, eye.y) - .016;
  const cap = Math.max(.5, Math.min(c.loom[1], (room - c.clear) / (2 * radius)));
  const size = 1 + (cap - 1) * (grow - 1) / (c.loom[1] - 1);
  const reach = Math.max(c.clear + radius * size, Math.min(c.reach, room - radius * size));
  const ratio = Math.min(1, reach / Math.max(1e-6, Math.hypot(delta.x, delta.z)));
  delta.multiplyScalar(Math.min(1 + (ratio - 1) * smooth(turn),
    reach / Math.max(1e-6, -delta.dot(normal))));
  const centre = eye.clone().add(delta);
  const socket = centre.clone().sub(head.position.clone().multiplyScalar(size).applyQuaternion(rotation));

  // Keep the shoulders on the approach side. Never pitch the feet or
  // scale the body about the viewer. A settling stride may dip a toe.
  root.rotation.set(0, face + Math.PI, 0); root.scale.setScalar(1);
  root.position.set(from[0] + eye.x - flat[0], 0, from[1] + eye.z - flat[2]);
  root.updateWorldMatrix(true, true);
  for (const leg of r.legs) {
    const box = leg.children[0], m = box.matrixWorld.elements, d = box.geometry.parameters;
    const half = (Math.abs(m[1]) * d.width + Math.abs(m[5]) * d.height + Math.abs(m[9]) * d.depth) / 2;
    root.position.y = Math.max(root.position.y, half - m[13] + .001);
  }
  // Stretch only the two neck boxes along their long axis. Rotate the
  // joints themselves, so the child starts at the end of the last link.
  const bend = pos(neck).lerp(socket, .5).addScaledVector(up, .13).addScaledVector(normal, .04);
  const elbow = pos(n2).lerp(bend, smooth(turn));
  function link(joint, next, to) {
    const local = joint.worldToLocal(to.clone()), length = local.length(), bar = joint.children[0];
    joint.quaternion.multiply(new Q().setFromUnitVectors(up, local.normalize()));
    bar.position.y = length / 2;
    bar.scale.y = length / bar.geometry.parameters.height;
    next.position.set(0, length, 0);
  }
  link(neck, n2, elbow);
  link(n2, n3, socket);
  n3.quaternion.copy(n2.getWorldQuaternion(new Q()).invert().multiply(rotation));
  n3.scale.setScalar(size);

  // The old rod stopped short of the glass. Point the same rod down
  // the hinge-to-bulb line. Sway around the jaw, not through the floor.
  // Keep the spot and the visible sphere on their original shared joint.
  const bob = new V(.09 + .06 * swing, -.16 + .024 * nod, .043);
  bob.multiplyScalar(size).applyQuaternion(new Q().setFromRotationMatrix(frame));
  tip.lerp(centre.clone().add(bob), smooth(Math.max(0, turn * 2 - 1)));
  const local = r.lean.worldToLocal(tip), axis = glow.position.clone();
  stalk.scale.setScalar(local.length() / axis.length());
  stalk.quaternion.setFromUnitVectors(axis.clone().normalize(), local.normalize());
  rod.position.copy(axis).multiplyScalar(.5);
  rod.scale.y = axis.length() / rod.geometry.parameters.height;
  rod.quaternion.setFromUnitVectors(up, axis.normalize());
  root.updateWorldMatrix(true, true);
  return restore;
}

export function proposal(root = '.') {
  let code = height(root);
  assert.equal(sha(code), prior.trial);
  function after(mark, lines) {
    assert.equal(code.split(mark).length, 2, mark);
    code = code.replace(mark, () => mark + '\n' + lines);
  }
  after('  let stoppedAtVan = null;', [
    '  let unbend = null;',
    '  function releaseNeck() { if (unbend) unbend(); unbend = null; }'
  ].join('\n'));
  after("  session.on('leave', () => {", '    releaseNeck();');
  after('  function frame(dt) {', '    releaseNeck();');
  after('    _m.copy(_f0).invert().multiply(root.matrix).premultiply(_f1).decompose(root.position, root.quaternion, _s);',
    '    if (stoppedAtVan && who === 1) unbend = outrigger(G.creatures.rigs[who], stoppedAtVan, caughtFrom, v.pos, _f1, face, w, c);');
  return code + '\n' + outrigger.toString() + '\n';
}
