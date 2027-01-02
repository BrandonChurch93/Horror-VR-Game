import * as THREE from 'three';
import { hardware } from './repair-hardware.js';

// Metres from the existing J7 grips, in each moving part's frame. The
// returns land on the narrow oak stile; the shaft steps in toward the
// glass so there's room to turn the key beside it with either hand.
export const casePull = { x: -.022, z: .061, radius: .018 };
const brass = '#b58043', edge = '#e2ba73', dark = '#593b25', inset = '#232123';

export function buildCasePull(parent) {
  const h = hardware(parent), { x, z, radius } = casePull;
  h.barrel(brass, x, 0, z, radius, .174, true);
  for (const side of [-1, 1]) {
    const y = side * .087;
    h.barrel(dark, 0, y, .002, .019, .005);
    h.barrel(edge, 0, y, .005, .016, .003);
    h.barrel(brass, 0, y, .009, .013, .006);
    const bend = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0, 0, .01), new THREE.Vector3(0, 0, .04),
      new THREE.Vector3(x, 0, .033), new THREE.Vector3(x, 0, z));
    h.add(new THREE.TubeGeometry(bend, 9, .009, 12), dark, 0, y, 0);
    h.barrel(dark, x, y, z, .020, .019, true);
    for (const dy of [.063, .073, .096]) h.barrel(edge, x, side * dy, z, .0195, .003, true);
    h.add(new THREE.SphereGeometry(1, 16, 8).scale(.016, .014, .016), brass, x, side * .097, z);
    h.barrel(edge, x, side * .111, z, .006, .003, true);
  }
  return h.finish('Antiquities case pull', { roughness: .38, metalness: .42 });
}

// A brass thumbturn over the existing black shank. Its upright bow turns
// with the lock, not with the open glass or the player's wrist.
export function buildCaseKey(parent) {
  const h = hardware(parent);
  h.barrel(dark, 0, 0, -.014, .022, .007);
  h.barrel(edge, 0, 0, -.009, .019, .004);
  h.barrel(brass, 0, 0, -.003, .014, .010);
  h.box(brass, 0, 0, .017, .018, .048, .032);
  h.box(inset, 0, 0, .0335, .012, .038, .0015);
  for (const side of [-1, 1]) {
    h.barrel(edge, 0, side * .015, .0345, .003, .0015);
    h.box(edge, 0, side * .022, .033, .018, .004, .002);
  }
  return h.finish('Antiquities case key', { roughness: .35, metalness: .38 });
}
