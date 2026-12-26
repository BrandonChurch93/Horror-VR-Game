// R711, staged as src/world/splinter.js. Only the one non-throwable N22
// broken copy owns this geometry. A deterministic picture of the knock,
// not extra colliders, sounds, or a second simulation of the night.
import { Box3, DynamicDrawUsage, Matrix4, Quaternion, Vector3 } from 'three';

const degrees = Math.PI / 180, up = new Vector3(0, 1, 0), unit = new Vector3(1, 1, 1);
const radial = (a, r, y) => new Vector3(r * Math.cos(a), y, r * Math.sin(a));
const spin = (axis, angle) => new Quaternion().setFromAxisAngle(axis, angle);
const clamp = x => Math.min(1, Math.max(0, x));
const smooth = x => x * x * (3 - 2 * x);

// Local bearings in the GLB, not bearings in the museum. Radius at rest
// in mm, upward kick in m/s, final twist in degrees, rebound speed in
// m/s, side to land on. The near side opens away from the passing guard.
const paths = {
  foot:    [-126, 478, 0,    39, .43],
  mouth:   [  75, 343, 2.12, 23, .79],
  ear_l:   [  24, 684, 1.68, 71, .85],
  ear_r:   [ 180, 627, 1.75,-39, .70],
  sherd0:  [  29, 462, 1.28,-25, .55,  1],
  sherd1:  [  60, 536, 1.43, 24, .74, -1],
  sherd2:  [  97, 481, 1.17,-12, .59,  1],
  sherd3:  [ 129, 592, 1.36, 43, .83,  1],
  sherd4:  [ 158, 428, 1.33,-29, .68, -1],
  sherd5:  [ 204, 568, 1.24, 12, .72,  1],
  sherd6:  [-102, 445, 1.42, 21, .54, -1],
  sherd7:  [ -71, 449, 1.31,-16, .64,  1]
};
const cuts = [-2, 2, 5, 10, 14, 17, 22, 26, 30];

// The four ends of an inward-facing wall or the flat outside of one
// facet sit on the floor. Keep the foot on the table until it clears
// the edge. The lip turns over, the straps tip onto opposite sides.
function part(name, points) {
  const [bearing, radius, kick, twist, rebound, side] = paths[name];
  const centre = new Box3().setFromPoints(points).getCenter(new Vector3());
  const pitch = new Quaternion();
  let delay = 0, ease = .51;
  if (side) {
    const i = Number(name.slice(5)), a = cuts[i], b = cuts[i+1];
    const mid = (a+b)*Math.PI/32, half = (b-a)*Math.PI/32;
    const lower = side > 0 ? mid : (Math.floor((a+b)/2)+.5)*Math.PI/16;
    const tilt = side > 0 ? Math.atan2(205, -Math.cos(half)) : -Math.PI/2;
    pitch.setFromAxisAngle(radial(lower+Math.PI/2, 1, 0), tilt);
  } else if (name === 'mouth') {
    pitch.setFromAxisAngle(radial(.45, 1, 0), Math.PI);
  } else if (name === 'foot') {
    delay = .299;
  } else {
    pitch.setFromAxisAngle(new Vector3(1, 0, 0), name === 'ear_l' ? Math.PI/2 : -Math.PI/2);
    ease = .84;
  }
  const finish = spin(up, twist * degrees).multiply(pitch);
  const to = radial(degrees * bearing, radius / 1000, 0);
  // Compute the support plane from actual packed points, not an assumed
  // half-height. Translate by this much above the floor at rest.
  to.y = -Math.min(...points.map(p => p.clone().sub(centre).applyQuaternion(finish).y));
  return { name, centre, to, kick, delay, ease, rebound, finish, matrix: new Matrix4() };
}

const position = new Vector3(), rotation = new Quaternion(), offset = new Vector3();
export function timing(p, height, gravity) {
  const drop = height + p.centre.y - p.to.y;
  p.hit = p.delay + (p.kick + Math.sqrt(p.kick ** 2 + 2 * gravity * drop)) / gravity;
  p.hop = 2 * p.rebound / gravity;
  p.stop = p.hit + p.hop * 1.35;
}

// Evaluate from the untouched source on every call. No advancing a
// clock here: a skipped frame, paused picture, second eye or backwards
// seek cannot start, lengthen or repeat a shatter.
export function sample(p, t, height, gravity) {
  const {centre, to, hit, hop, stop, matrix} = p;
  if (t <= 0) return matrix.makeTranslation(0, height, 0);
  const a = Math.min(1, t / hit);
  const slide = clamp((t - hit) / (stop - hit));
  const s = .95 * a * (1 + (1-a)*p.ease) + .05 * slide * (2-slide);
  position.lerpVectors(centre, to, s);
  if (t < hit) {
    const f = Math.max(0, t - p.delay);
    position.y = height + centre.y + f * (p.kick - gravity*f*.5);
  } else {
    const first = t < hit + hop;
    const h = first ? hop : .35 * hop;
    const f = Math.min(h, first ? t-hit : t-hit-hop);
    position.y = to.y + .5 * gravity * f * (h-f);
  }
  // Lift the narrow neck off the sloping shoulder before rolling it.
  // Both the correction and its derivative reach zero at 70 ms.
  if (p.name === 'mouth' && t < .07) position.y += .88 * t * (1-t/.07)**2;
  rotation.identity().slerp(p.finish, smooth(clamp((a-.12)/.88)));
  offset.copy(centre).applyQuaternion(rotation);
  return matrix.compose(position.sub(offset), rotation, unit);
}

// One batch per material, shared instance matrix and soft-light sample
// just as for the fixed model. Derive the spans from the same ordered
// inputs as mergeGeometries; do not infer a piece from vertex colour.
export function bindFracture(kind, parts, record) {
  if (record.place.length !== 1 || record.place[0].code !== 'N22/broken') throw Error('N22 cannot share a moving batch');
  const byName = new Map(), batches = [];
  for (const mesh of kind.meshes) {
    const {position: xyz, normal: ns} = mesh.geometry.attributes;
    const spans = [];
    let first = 0;
    for (const p of parts.filter(v => v.surface === mesh.userData.part)) {
      const last = first + p.geo.getAttribute('position').count;
      if (!byName.has(p.piece)) byName.set(p.piece, []);
      const points = byName.get(p.piece);
      for (let i = first; i < last; i++) points.push(new Vector3().fromBufferAttribute(xyz,i));
      spans.push({name:p.piece, first, last});
      first = last;
    }
    if (first !== xyz.count || first !== ns.count) throw Error('N22 surface range');
    xyz.setUsage(DynamicDrawUsage); ns.setUsage(DynamicDrawUsage);
    batches.push({mesh, xyz, ns, spans, raw:xyz.array.slice(), normals:ns.array.slice()});
  }
  if (byName.size !== Object.keys(paths).length) throw Error('N22 pieces');
  const pieces = [...byName].map(([name, pts]) => part(name,pts));
  for (const b of batches) for (const span of b.spans) span.part = pieces.find(p => p.name === span.name);
  const point = new Vector3(), box = new Box3();
  let last = -1, end, previousHeight, previousGravity;
  function pose(seconds, height, gravity) {
    if (height !== previousHeight || gravity !== previousGravity) {
      for (const p of pieces) timing(p, height, gravity);
      end = Math.max(...pieces.map(p => p.stop));
      previousHeight = height; previousGravity = gravity; last = -1;
    }
    const t = Math.min(end, Math.max(0, seconds));
    if (last === t) return false;
    last = t;
    for (const p of pieces) sample(p, t, height, gravity);
    box.makeEmpty();
    for (const {mesh, xyz, ns, raw, normals, spans} of batches) {
      for (const span of spans) {
        const m = span.part.matrix;
        for (let i = span.first*3; i < span.last*3; i += 3) {
          point.fromArray(raw,i).applyMatrix4(m).toArray(xyz.array,i);
          box.expandByPoint(point);
          point.fromArray(normals,i).transformDirection(m).toArray(ns.array,i);
        }
      }
      xyz.needsUpdate = ns.needsUpdate = true;
      if (mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      if (mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
    }
    box.getCenter(kind.mid); kind.reach = kind.mid.distanceTo(box.max) + .001;
    return true;
  }
  return {pose, pieces, batches};
}
