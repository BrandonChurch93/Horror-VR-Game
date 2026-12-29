import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

// The three bays share a hollow body. The line from a guard in the middle
// to the Lobby passes through the vents in the NEXT bay, not this one.
// Retain the original sides, roof, back and the rest of office_metal.
export function cutLockerFront(g, staff = false) {
  const pos = g?.attributes?.position, idx = g?.index;
  if (!pos || !idx || g.groups.length || idx.count !== (staff ? 882 : 4356)) return false;
  // Staff: one sheet spans the full bank behind the six false doors.
  // Replace that whole front, retaining the surrounding baked shell.
  const [left, right, near, far] = staff ? [46.8, 49.6, .88, .90] : [20.3, 22.1, 39.15, 39.175];
  const keep = [];
  for (let i = 0; i < idx.count; i += 3) {
    let front = true;
    for (let j = i; j < i + 3; j++) {
      const k = idx.getX(j), x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k);
      front &&= x >= left - .00001 && x <= right + .00001 && y >= -.00001 && y <= 1.90001
        && z >= near - .00001 && z <= far + .00001;
    }
    if (!front) keep.push(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
  }
  if (idx.count - keep.length !== (staff ? 52 : 977) * 3) return false;
  g.setIndex(keep);
  return true;
}

export const locker = {
  name: 'Office locker', depth: 0.35, hinge: 0.29,
  metal: '#b38c55', rim: '#e9c992', shadow: '#182626', patina: '#59452d',
  // Both accepted grips are on the same plane. Recess the outside pull
  // and the inside push into opposite faces at their respective heights.
  recess: 0.078,
};
export const staffLocker = { ...locker, name: 'Staff locker', hinge: .388, pull: .45 };

const enamel = '#3f6866', edge = '#6a8b81', seam = '#182f31', dark = '#101f23';
const { depth, metal, rim } = locker;
const sides = [-1, 1];

function finish(p, name) {
  const mesh = p.finish(name, { metalness: 0.22, roughness: 0.49, emissive: '#070b0c' });
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

function rivet(p, x, y, z) {
  p.add(new THREE.CylinderGeometry(0.005, 0.006, 0.005, 8).rotateX(Math.PI / 2), rim, x, y, z);
}

// Folded metal, not a decal on a solid door. Keep a wide, uninterrupted
// band for the eyes and another clear view down to a crouching hunter.
function grille(p, x, z, w, broad = false) {
  for (const y of broad ? [1.748, 1.786] : [1.503, 1.713, 1.786]) {
    p.add(new THREE.BoxGeometry(w, 0.012, 0.018).rotateX(0.36), enamel, x, y, z);
    p.box(edge, x, y + 0.002, z - 0.009, w, 0.004, 0.003);
  }
  p.box(enamel, x, 1.82, z, w, 0.034, 0.023);
  p.box(edge, x, 1.806, z + 0.012, w, 0.004, 0.005);
}

function vents(p, x, z, w) {
  for (let i = 0; i < 5; i++) {
    const y = 0.253 + i * 0.049;
    p.box(dark, x, y, z, w, 0.023, 0.004);
    p.add(new THREE.BoxGeometry(w + 0.006, 0.026, 0.012).rotateX(-0.53), enamel, x, y + 0.011, z + 0.008);
    p.box(edge, x, y + 0.018, z + 0.012, w, 0.003, 0.005);
  }
}

function cabinet(root) {
  const p = hardware(root);
  // The exported shell has no inward-facing surfaces.
  p.box(seam, 0, 0.95, -0.337, 1.79, 1.89, 0.02);
  p.box(dark, 0, 1.882, 0, 1.79, 0.018, 0.686);
  p.box(dark, 0, 0.084, 0, 1.79, 0.024, 0.683);
  p.box(seam, 0, 0.05, depth - 0.037, 1.8, 0.1, 0.024);
  p.box(edge, 0, 0.098, depth - 0.016, 1.8, 0.012, 0.012);
  p.box(enamel, 0, 1.87, depth - 0.016, 1.8, 0.06, 0.032);
  p.box(edge, 0, 1.89, depth, 1.798, 0.008, 0.011);
  for (const side of sides) {
    p.box(seam, side * 0.892, 0.955, 0, 0.012, 1.89, 0.68);
    for (const at of [0.338, 0.814]) p.box(enamel, side * at, 0.96, -0.314, 0.024, 1.73, 0.03);
  }
  finish(p, 'Office locker · lining');
}

// A hit from the aisle breaks the side catches. Both flanks fold in,
// taking the two centre hinges with them. A normal pull moves only the
// small leaves. Keep the hardware in cabinet coordinates at rest.
function flank(root, side) {
  const pin = new THREE.Group(), bay = new THREE.Group();
  pin.position.set(side * 0.887, 0, depth);
  bay.position.copy(pin.position).negate();
  root.add(pin);
  pin.add(bay);
  const p = hardware(bay), x = side * 0.594, z = depth - 0.018;
  // Notch the two inner uprights at the low sightline to the desk.
  for (const [at, a, b] of [[0.298, 0.1, 1.397], [0.298, 1.503, 1.84], [0.887, 0.1, 1.84]]) {
    p.box(seam, side * at, (a + b) / 2, depth - 0.012, 0.018, b - a, 0.029);
    p.box(edge, side * at, (a + b) / 2, depth + 0.004, 0.006, b - a, 0.006);
  }
  p.box(enamel, x, 0.727, z, 0.571, 1.245, 0.028);
  p.box(seam, x, 0.748, z + 0.014, 0.5, 1.126, 0.006);
  p.box(enamel, x, 0.748, z + 0.019, 0.486, 1.107, 0.008);
  vents(p, x, z + 0.024, 0.378);
  grille(p, x, z + 0.016, 0.574);
  // Inactive bays have a key escutcheon instead of a usable pull.
  p.box(locker.patina, x - 0.167, 1.018, z + 0.025, 0.081, 0.124, 0.008);
  p.barrel(metal, x - 0.167, 1.018, z + 0.036, 0.027, 0.019);
  p.box(seam, x - 0.167, 1.018, z + 0.047, 0.005, 0.024, 0.004);
  for (const y of [0.117, 1.864]) for (const dx of [-0.25, 0.25]) rivet(p, x + dx, y, z + 0.018);
  finish(p, 'Office locker · side panel');
  return { pin, door: leaf(bay, side) };
}

function leaf(root, side, model = locker) {
  const { hinge, recess } = model;
  const pivot = new THREE.Group();
  pivot.position.set(side * hinge, 0, depth);
  root.add(pivot);
  const p = hardware(pivot), x = -side * hinge / 2, w = hinge - 0.004;
  p.box(enamel, x, 0.462, -0.014, w, 0.715, 0.027);
  p.box(seam, x, 0.468, 0.001, w - 0.045, 0.619, 0.005);
  p.box(enamel, x, 0.468, 0.006, w - 0.057, 0.606, 0.007);
  vents(p, x, 0.01, w - 0.097);
  // The two horizontal returns join the handle recess to the lower skin
  // and to the projecting channel that takes the push from the inside.
  p.box(seam, x, 0.816, -0.041, w, 0.016, 0.098);
  p.box(enamel, x, 1.005, -recess, w, 0.37, 0.029);
  p.box(seam, x, 1.187, 0, w, 0.014, 2 * recess + 0.029);
  p.box(enamel, x, 1.211, recess, w, 0.049, 0.03);
  p.box(edge, x, 1.197, recess + 0.016, w, 0.007, 0.005);
  p.box(enamel, x, 1.382, recess, w, 0.029, 0.03);
  p.box(seam, x, 1.391, 0.038, w, 0.011, 0.104);
  for (const height of [0.834, 1.155]) {
    p.box(metal, x, height, -0.062, w - 0.018, 0.013, 0.006);
    for (const dx of [-0.116, 0.116]) rivet(p, x + dx, height, -0.057);
  }
  grille(p, x, -0.009, w, model === staffLocker);
  // No central post across the sightline. Each half is carried entirely
  // by its jamb, so the open pair also clears the approach to a catch.
  // On the wider end bay the right eye looks straight across the left
  // hinge toward the Staff table. Terminate the stile at the upper vent.
  const top = model === staffLocker ? 1.74 : 1.503;
  for (const [a, b] of [[0.107, 1.397], [top, 1.837]]) {
    p.box(seam, -side * 0.012, (a + b) / 2, -0.01, 0.019, b - a, 0.044);
  }
  p.box(enamel, -side * 0.013, 1.092, 0, 0.024, 0.607, 0.185);
  for (const y of [0.192, 0.762, 1.812]) {
    p.barrel(locker.patina, 0, y, 0.011, 0.012, 0.089, true);
    for (const sign of sides) p.barrel(metal, 0, y + sign * 0.04, 0.011, 0.014, 0.008, true);
  }
  finish(p, model.name + ' · ' + (side < 0 ? 'pull leaf' : 'return leaf'));
  return pivot;
}

export function lockerFront(root) {
  cabinet(root);
  const bays = sides.map(side => flank(root, side));
  function fold(k) {
    const angle = k * Math.PI * 0.30;
    bays[0].pin.rotation.y = angle;
    bays[1].pin.rotation.y = -angle;
    return angle; // counter-rotate the leaves to keep pointing out
  }
  return { leaves: bays.map(b => b.door), fold };
}

// Five narrow staff bays and one double-width end bay. The guard can
// follow the patrol through the vents to the left without seeing through
// the back, the roof or a solid door panel. All fixed hardware is one draw.
export function staffFront(root) {
  const p = hardware(root), centre = -1;
  p.box(seam, centre, .95, -.337, 2.79, 1.89, .02);
  p.box(dark, centre, 1.882, 0, 2.79, .018, .686);
  p.box(dark, centre, .084, 0, 2.79, .024, .683);
  p.box(seam, centre, .05, depth - .037, 2.8, .1, .024);
  p.box(edge, centre, .098, depth - .016, 2.8, .012, .012);
  p.box(enamel, centre, 1.87, depth - .016, 2.8, .06, .032);
  p.box(edge, centre, 1.89, depth, 2.798, .008, .011);
  for (const x of [-2.392, .392]) p.box(seam, x, .955, 0, .012, 1.89, .68);
  for (let i = 0; i < 5; i++) {
    const x = -2.2 + i * .4, z = depth - .018;
    p.box(seam, x, .737, z, .4, 1.27, .028);
    p.box(enamel, x, .737, z + .013, .387, 1.251, .008);
    p.box(edge, x - .182, .736, z + .018, .005, 1.232, .004);
    p.box(seam, x, .69, z + .018, .312, 1.052, .005);
    p.box(enamel, x, .69, z + .022, .301, 1.041, .006);
    vents(p, x, z + .024, .231);
    grille(p, x, depth - .008, .396, true);
    p.box(locker.patina, x + .112, 1.014, z + .026, .073, .131, .008);
    p.barrel(metal, x + .112, 1.014, z + .037, .022, .019);
    p.box(seam, x + .112, 1.014, z + .047, .006, .023, .004);
    // Name-card frames, one empty slot, and small tabs on the keys.
    p.box(metal, x, 1.285, z + .022, .206, .068, .011);
    p.box(i === 2 ? dark : '#bead86', x, 1.285, z + .029, .19, .051, .005);
    if (i !== 2) {
      p.box(seam, x - .03, 1.29, z + .032, .069 + .009 * i, .006, .002);
      p.box(seam, x - .045, 1.276, z + .032, .044, .004, .002);
    }
    for (const y of [.126, 1.852]) for (const dx of [-.163, .163]) rivet(p, x + dx, y, z + .021);
  }
  finish(p, 'Staff locker · bank');
  return { leaves: sides.map(side => leaf(root, side, staffLocker)) };
}
