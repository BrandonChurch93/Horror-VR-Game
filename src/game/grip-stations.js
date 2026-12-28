import * as THREE from 'three';
import { gripMark, instruction } from './repair-labels.js';
import { fitPhone } from './wall-phone.js';

// Offsets in metres from each wall. The case plate is on the moving
// lower board, in the door's own space, not on the glass behind it.
const legends = {
  J1: { name: 'MAIN BREAKER', rest: 'ON', verbs: ['LIFT LEVER'], ok: 'POWER ON', y: 1.77, z: 0.128 },
  J2: { name: 'STAFF PHONE', rest: 'ON HOOK', verbs: ['LIFT & HOLD'], ok: 'CALL ENDED', y: 1.65, z: 0.017 },
  J7: { name: 'DISPLAY CASE', rest: 'LOCKED', verbs: ['SWING SHUT', 'TURN KEY'], ok: 'LOCKED',
    x: 0.30, y: 0.183, z: -0.008 },
  J8: { name: 'WINDOW', rest: 'LATCHED', verbs: ['CLOSE PANE', 'TURN LATCH'], ok: 'LATCHED',
    x: 0.32, y: 1.40, z: -0.045 },
};

export function wallFrame(job) {
  const group = new THREE.Group();
  group.position.set(job.wx, 0, job.wy);
  group.rotation.y = Math.atan2(job.x - job.wx, job.y - job.wy);
  group.updateMatrix();
  return group;
}

export function buildGripStation(job) {
  const spec = legends[job.code], group = wallFrame(job);
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {} };
  group.name = spec.name + ' station';
  const door = job.code === 'J7' ? new THREE.Group() : null;
  if (door) group.add(door);
  const sign = instruction(door ?? group, spec, job.secs);
  const inverse = group.matrix.clone().invert();
  const rings = spec.verbs.map((_, i) => gripMark(group, i === 1));
  let cord;
  function show(parts, repair) {
    group.visible = parts.length === rings.length && parts.every(m => m.body);
    if (!group.visible) return;
    if (job.code === 'J2') {
      if (cord === undefined) cord = fitPhone(group, parts[0]);
      cord?.(parts[0].out.progress);
    }
    if (door) {
      const hinge = parts[0];
      door.position.copy(hinge.home.p).applyMatrix4(inverse);
      door.rotation.y = THREE.MathUtils.degToRad(hinge.out.value);
    }
    const turn = parts.findIndex(m => m.out.inTurn);
    sign.show(repair, turn);
    for (let i = 0; i < rings.length; i++) {
      const ring = rings[i];
      ring.visible = i === turn;
      if (!ring.visible) continue;
      // Follow the exact contact used by the free hand, including the
      // spring return and an interrupted swing. Clear the knob's front.
      ring.position.fromArray(parts[i].out.at).applyMatrix4(inverse);
      ring.position.z += job.code === 'J2' ? 0.042 : 0.028;
    }
  }
  return { group, show };
}
