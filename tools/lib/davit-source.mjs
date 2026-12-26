// R717. A separate XR module for the replay, NOT a change to the game.
// Retain R715's first-entry test and both physical eye guards verbatim.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {proposal as height} from './quay-source.mjs';
import {current as prior} from './quay-build.mjs';
import {sha} from './listener-walk.mjs';

// Only while drawing the interrupted entry. Save every affected local
// transform: a held frame, the next lunge and a session exit must all
// start from the original, not from the previous bent neck.
export function davit(r, van, from, flat, frame, face, turn, c) {
  const V = THREE.Vector3, Q = THREE.Quaternion;
  const { root, neck, n2, n3, head, jaw, maw, lean, glow, stalk } = r;
  const rod = stalk.children.find(o => o.isMesh && o.geometry.type === 'BoxGeometry');
  const up = new V(0, 1, 0), eye = new V().setFromMatrixPosition(frame);
  const pos = o => o.getWorldPosition(new V());
  const smooth = t => t * t * (3 - 2 * t);
  const changed = [root, neck, neck.children[0], n2, n2.children[0], n3, jaw, maw, lean, stalk, rod];
  const saved = changed.map(o => [o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
  const restore = () => {
    for (const [o, p, q, s] of saved) {
      o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s);
    }
    root.updateWorldMatrix(true, true);
  };
  const rotation = n3.getWorldQuaternion(new Q()), delta = pos(head).sub(eye);
  const grow = root.scale.x, attack = (grow - 1) / (c.loom[1] - 1);
  const normal = new V(eye.x - Math.max(van.x0, Math.min(van.x1, eye.x)), 0,
    eye.z - Math.max(van.y0, Math.min(van.y1, eye.z)));
  const gap = normal.length();
  normal.normalize();

  // The approach belongs to the lane, not the headset. Hold the back
  // foot at contact even if the guard steps forward or turns to look up.
  root.rotation.set(0, face + Math.PI, 0); root.scale.setScalar(1);
  root.position.set(from[0], 0, from[1]);
  root.updateWorldMatrix(true, true);
  for (const leg of r.legs) {
    const box = leg.children[0], m = box.matrixWorld.elements, d = box.geometry.parameters;
    const half = (Math.abs(m[1]) * d.width + Math.abs(m[5]) * d.height + Math.abs(m[9]) * d.depth) / 2;
    root.position.y = Math.max(root.position.y, half - m[13] + .001);
  }

  // Local +Y is out of the face and +Z goes up the forehead. The stalk
  // now starts above the mouth. Swing over the crown from the right,
  // past the left temple and back up on the right as the jaw opens.
  const axis = glow.position.clone(), nod = stalk.rotation.x, sway = stalk.rotation.z;
  const angle = 1.30 - 2.65 * smooth(turn) + 2.39 * smooth(Math.max(0, 2 * attack - 1)) + .36 * sway;
  const lamp = new V(-.156 * Math.sin(angle), .052 + .02 * nod, .038 + .15 * Math.cos(angle));
  const mount = new V(0, .054, .084);
  lean.position.copy(head.position).add(mount);
  const ray = lamp.clone().sub(mount).applyQuaternion(lean.quaternion.clone().invert());
  const length = ray.length() / axis.length();
  stalk.scale.setScalar(length);
  stalk.quaternion.setFromUnitVectors(axis.clone().normalize(), ray.normalize());
  rod.position.copy(axis).multiplyScalar(.5);
  rod.scale.y = axis.length() / rod.geometry.parameters.height;
  rod.quaternion.setFromUnitVectors(up, axis.normalize());
  // Flare the mouth and lip together without altering their hinge or timing.
  jaw.scale.x *= 1 + .52 * attack;
  maw.scale.x *= 1 + .52 * attack;

  // Fit the whole assembly. At unit scale, bound the skull analytically,
  // the lip and mouth by their eight corners, the socket by the diagonal
  // of the neck, and the glass by its actual radius. Support in direction
  // n is the farthest signed offset from the centre, not a centre ray.
  const glass = stalk.children.find(o => o.isMesh && o !== rod);
  const radius = length * glass.geometry.parameters.radius;
  const neckBox = n2.children[0], dims = neckBox.geometry.parameters;
  const width = .72, collar = width * Math.hypot(dims.width, dims.depth) / 2;
  const corners = [];
  for (const joint of [jaw, maw]) {
    const m = joint.children[0], d = m.geometry.parameters;
    joint.updateMatrix(); m.updateMatrix();
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
      corners.push(new V(x * d.width / 2, y * d.height / 2, z * d.depth / 2)
        .applyMatrix4(m.matrix).applyMatrix4(joint.matrix).sub(head.position));
    }
  }
  const inverse = rotation.clone().invert();
  function extent(toward) {
    const n = toward.clone().applyQuaternion(inverse);
    return Math.max(n.clone().multiply(head.scale).length(), collar - head.position.dot(n),
      mount.dot(n) + .018 * length, lamp.dot(n) + radius, ...corners.map(p => p.dot(n)));
  }

  // Preserve the turn and shake. Dip toward the crouch on the way in,
  // then move along the resulting sightline. For each plane solve
  // travel * distance + size * extent <= gap. The minimum distance
  // also depends on size; solve both inequalities before placing it.
  const rise = up.clone().applyMatrix4(new THREE.Matrix4().extractRotation(frame));
  delta.addScaledVector(rise, -.43 * Math.max(0, delta.dot(rise)) * smooth(turn) * (1 - attack));
  const direction = delta.clone().normalize(), front = extent(direction.clone().negate());
  const separation = c.clear + .012;
  const limits = [[normal, gap], [up, eye.y]].map(([n, air]) => ({
    travel: Math.max(0, -direction.dot(n)), depth: extent(n.clone().negate()), space: air - .006
  }));
  const cap = Math.max(.05, Math.min(c.loom[1], ...limits.map(p =>
    (p.space - p.travel * separation) / (p.depth + p.travel * front))));
  const size = Math.min(cap, 1 + attack * (cap - 1));
  const min = separation + size * front;
  const max = Math.min(...limits.map(p => p.travel > 0 ? (p.space - p.depth * size) / p.travel : Infinity));
  const distance = Math.max(min, Math.min(max, delta.length() * (1 - attack) + min * attack));
  const centre = eye.clone().addScaledVector(direction, distance);
  const socket = centre.clone().sub(head.position.clone().multiplyScalar(size).applyQuaternion(rotation));
  const bend = pos(neck).lerp(socket, .45).addScaledVector(up, .14).addScaledVector(normal, .04);
  const elbow = pos(n2).lerp(bend, smooth(turn));
  function link(joint, next, to) {
    const local = joint.worldToLocal(to.clone()), span = local.length(), bar = joint.children[0];
    joint.quaternion.multiply(new Q().setFromUnitVectors(up, local.normalize()));
    bar.position.y = span / 2;
    bar.scale.y = span / bar.geometry.parameters.height;
    next.position.set(0, span, 0);
  }
  link(neck, n2, elbow); link(n2, n3, socket);
  neckBox.scale.x = neckBox.scale.z = width * Math.min(1, size);
  n3.quaternion.copy(n2.getWorldQuaternion(new Q()).invert().multiply(rotation));
  n3.scale.setScalar(size);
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
    '    if (stoppedAtVan && who === 1) unbend = davit(G.creatures.rigs[who], stoppedAtVan, caughtFrom, v.pos, _f1, face, w, c);');
  return code + '\n' + davit.toString() + '\n';
}
