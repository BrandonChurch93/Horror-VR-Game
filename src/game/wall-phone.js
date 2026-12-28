import * as THREE from 'three';
import { hardware, lead } from './repair-hardware.js';

// Keep the Staff phone's actual hinge, controller grip, shadows and
// visibility. Replace just the single rectangular receiver, never the
// painted-metal material it shared with the rest of the room.
export function fitPhone(group, part) {
  const original = part.body.children.find(m => m.userData.piece === 'handset');
  if (!original) return null;
  const V = THREE.Vector3, pivot = part.home.p.clone().applyMatrix4(group.matrix.clone().invert());
  const [x, y, z] = part.grip;
  const set = hardware(), shell = '#191e20', rim = '#976b38', Bakelite = '#272627';
  const curve = new THREE.CatmullRomCurve3([
    new V(0, -0.086, 0), new V(0, -0.06, 0.009), new V(0, 0, 0.015),
    new V(0, 0.06, 0.009), new V(0, 0.086, 0),
  ]);
  set.add(new THREE.TubeGeometry(curve, 12, 0.016, 12), shell, x, y, z);
  for (const dir of [-1, 1]) {
    const cy = y + dir * 0.084;
    set.add(new THREE.SphereGeometry(1, 20, 12).scale(0.035, 0.034, 0.025), Bakelite, x, cy, z + 0.003);
    set.barrel(shell, x, cy, z - 0.012, 0.037, 0.024);
    set.barrel(rim, x, cy, z - 0.005, 0.038, 0.004);
    set.barrel(shell, x, cy, z - 0.02, 0.039, 0.005);
    set.barrel(rim, x, cy, z + 0.027, 0.012, 0.004);
    set.barrel(shell, x, cy, z + 0.03, 0.009, 0.004);
    set.barrel(rim, x, y + dir * 0.048, z + 0.012, 0.0175, 0.004, true);
  }
  set.barrel(shell, x, y - 0.122, z, 0.007, 0.018, true);
  const receiver = set.finish('Staff receiver', { roughness: 0.42, metalness: 0.1 });
  original.geometry = receiver.geometry;
  original.material = receiver.material;

  // Bring the cable out to the side of the red/green lamp. Its lower
  // plug stays on the wall. Sample the arc at mid-lift as well so that
  // the other end doesn't slide out of the receiver halfway up.
  const axis = new V(...part.axis);
  const path = share => {
    const a = THREE.MathUtils.degToRad(THREE.MathUtils.lerp(part.from, part.to, share));
    const tip = new V(x, y - 0.128, z).applyAxisAngle(axis, a).add(pivot);
    const points = [tip, tip.clone().add(new V(0, -0.036, 0))];
    for (let i = 0; i <= 96; i++) {
      const h = i / 96, turn = h * 24 * Math.PI;
      points.push(new V(0.012 * Math.sin(turn), THREE.MathUtils.lerp(tip.y - 0.05, 0.91, h),
        THREE.MathUtils.lerp(tip.z, 0.077, h) + 0.012 * Math.cos(turn)));
    }
    points.push(new V(0.02, 0.863, 0.072), new V(0.074, 0.875, 0.048),
      new V(0.079, 1.036, 0.036), new V(0.072, 1.103, 0.011));
    return points;
  };
  const cord = lead(group, 'Staff phone cord', path(0), path(1), 0.0035, 224, path(0.5));
  return progress => {
    cord.morphTargetInfluences[0] = progress * (2 * progress - 1);
    cord.morphTargetInfluences[1] = 4 * progress * (1 - progress);
  };
}
