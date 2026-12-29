import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

// The handle faces the aisle, but the guard inside looks west along it.
// Replace just this cupboard, including the solid ends behind the vents.
// Leave the other cupboard and every remaining light-map vertex alone.
function removeCase(g) {
  const p = g?.attributes?.position, idx = g?.index;
  if (!p || !idx || g.groups.length || idx.count !== 1176) return false;
  const keep = [];
  for (let i = 0; i < idx.count; i += 3) {
    let inside = true;
    for (let j = i; j < i + 3; j++) {
      const k = idx.getX(j), x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      inside &&= x >= 9.999 && x <= 10.901 && z >= 10.149 && z <= 10.851 && y >= -0.001 && y <= 2.101;
    }
    if (!inside) keep.push(idx.getX(i), idx.getX(i+1), idx.getX(i+2));
  }
  if (idx.count - keep.length !== 190 * 3) return false;
  g.setIndex(keep);
  return true;
}

const oak = '#613e2c', dark = '#281e19', bead = '#99623b', green = '#235551';
const brass = '#bc8746', edge = '#ebc382', bronze = '#725230', sides = [-1, 1];
const pin = 0.412, face = 0.337, full = Math.PI * 0.49;
const smooth = t => THREE.MathUtils.smoothstep(t, 0, 1);

function finish(p, name, metal = false) {
  const mesh = p.finish(name, { metalness: metal ? 0.44 : 0.04, roughness: metal ? 0.41 : 0.72,
    emissive: metal ? '#191207' : '#0c0a09' });
  mesh.receiveShadow = true;
  floorLit(mesh.material);
  return mesh;
}

function body(root, name) {
  const p = hardware(root);
  p.box(dark, 0, 1.04, -0.334, 0.889, 2.08, 0.032);
  for (let i = -3; i <= 3; i++) p.box(oak, 0.116*i, 1, -0.311, 0.112, 1.91, 0.016);
  p.box(dark, 0, 0.043, 0, 0.88, 0.086, 0.68);
  p.box(bead, 0, 0.092, 0, 0.897, 0.015, 0.706);
  p.box(oak, 0, 2.012, 0, 0.898, 0.124, 0.696);
  p.box(bead, 0, 2.082, 0, 0.925, 0.036, 0.731);
  p.box(green, 0, 2, 0.38, 0.617, 0.188, 0.077);
  for (const side of sides) {
    const x = 0.432*side;
    for (const z of [-0.315, 0.318]) p.box(oak, x, 1, z, 0.036, 1.94, 0.063);
    p.box(oak, x, 0.61, 0, 0.031, 1.07, 0.61);
    p.box(green, x, 0.63, 0, 0.037, 0.89, 0.493);
    p.box(oak, x, 1.916, 0, 0.031, 0.132, 0.592);
    for (const y of [0.142, 1.141, 1.858]) p.box(bead, x, y, 0, 0.046, 0.034, 0.592);
    // Real blades, with the missing middle ones providing a continuous
    // view of a low Listener in either direction and of standing hunters.
    for (const y of [1.184, 1.778, 1.816]) {
      p.add(new THREE.BoxGeometry(0.045, 0.017, 0.592).rotateZ(side * 0.49), green, x, y, 0);
      p.box(bead, x - side*0.021, y-0.009, 0, 0.005, 0.008, 0.59);
    }
    for (const y of [0.285, 1.045, 1.881]) {
      p.barrel(bronze, side*pin, y, face+0.018, 0.016, 0.119, true);
      for (const dy of [-0.051, 0.051]) p.barrel(edge, side*pin, y+dy, face+0.018, 0.018, 0.009, true);
    }
  }
  finish(p, name + ' · louvred case');
}

function front(parent, name) {
  const p = hardware(parent);
  p.box(dark, 0, 0.668, 0, 0.816, 1.126, 0.032);
  p.box(oak, 0, 1.896, 0, 0.816, 0.101, 0.032);
  for (const side of sides) {
    p.box(oak, side * 0.383, 1.028, 0, 0.054, 1.835, 0.047);
    for (const [a, b] of [[0.154, 0.828], [0.884, 1.203]]) {
      p.box(oak, 0, (a+b)/2, side*0.016, 0.697, b-a, 0.009);
      for (const x of [-0.327, 0.327]) p.box(bead, x, (a+b)/2, side*0.023, 0.017, b-a, 0.012);
      for (const y of [a, b]) p.box(bead, 0, y, side*0.023, 0.667, 0.015, 0.012);
    }
    for (const y of [0.121, 0.855, 1.226, 1.855]) p.box(bronze, 0, y, side*0.019, 0.811, 0.029, 0.021);
  }
  for (const y of [1.259, 1.782, 1.821]) {
    p.add(new THREE.BoxGeometry(0.719, 0.019, 0.041).rotateX(0.45), green, 0, y, 0);
    p.box(bead, 0, y+0.008, -0.02, 0.719, 0.006, 0.004);
  }
  p.box(dark, 0, 0.469, 0.025, 0.582, 0.447, 0.009);
  for (let i = 0; i < 9; i++) {
    const y = 0.29 + i * 0.048;
    p.add(new THREE.BoxGeometry(0.591, 0.041, 0.016).rotateX(-0.47), green, 0, y, 0.038);
    p.box(bead, 0, y-0.015, 0.053, 0.584, 0.004, 0.005);
  }
  finish(p, name + ' · door');
}

// A reversible pull on the front and a separate spring push on the west
// return. The latter must retract into the side opening, not the front.
function hardwareBar(parent, name, push) {
  const p = hardware(parent), bracket = hardware(parent);
  p.barrel(brass, 0, 0, 0, 0.017, 0.241, true);
  for (const side of sides) {
    p.barrel(edge, 0, side * 0.107, 0, 0.021, 0.015, true);
    const y = side * 0.095;
    bracket.barrel(bronze, 0, y, 0.5, 0.011, 1);
    bracket.barrel(edge, 0, y, 0.88, 0.015, 0.079);
    bracket.barrel(brass, 0, y, 0.025, 0.024, 0.048);
  }
  const grip = finish(p, name + ' grip', true), link = finish(bracket, name + ' stays', true);
  if (push) link.rotation.y = Math.PI/2;
  return (at, active) => {
    grip.visible = !active;
    grip.position.copy(at);
    link.position.copy(at);
    if (push) {
      link.position.x = -0.53;
      link.scale.z = at.x + 0.53;
    } else {
      link.position.z = 0.019;
      link.scale.z = at.z - 0.019;
    }
  };
}

export function buildCleanersCupboard(group, mesh, h) {
  if (!removeCase(mesh)) return null;
  const root = new THREE.Group(), hinge = new THREE.Group(), door = new THREE.Group();
  root.name = h.name;
  root.position.set(h.x, 0, h.z);
  group.add(root);
  root.add(hinge);
  hinge.add(door);
  body(root, h.name);
  front(door, h.name);
  const pull = hardwareBar(door, h.name + ' · pull', false), push = hardwareBar(root, h.name + ' · push', true);
  const rail = hardware(root);
  for (const y of [1.225, 1.415]) rail.box(bronze, -0.533, y, 0.045, 0.019, 0.023, 0.425);
  for (const z of [-0.147, 0.237]) rail.box(brass, -0.533, 1.266, z, 0.023, 0.347, 0.019);
  finish(rail, h.name + ' · latch rails', true);
  const point = new THREE.Vector3(), pad = new THREE.Vector3(), stamp = new THREE.Vector3();
  const length = Math.hypot(h.lx-h.x, h.lz-h.z), dx = (h.lx-h.x)/length, dz = (h.lz-h.z)/length;
  let outer = -1, inner = 1, opening = 0, held = 0, last = 'free';
  function set(k, contact) {
    opening = k;
    hinge.position.set(-outer * pin, 0, face);
    hinge.rotation.y = -outer * full * k;
    door.position.x = outer * pin;
    if (contact === 'in') pad.copy(point).sub(hinge.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -hinge.rotation.y).sub(door.position);
    else pad.set(outer * 0.18, 1.05, 0.45 - face);
    pull(pad, contact === 'in');
    if (contact === 'out') pad.copy(point);
    else pad.set(dx * 0.35 + inner * dz * 0.15, h.eye-0.3, dz * 0.35 - inner * dx * 0.15);
    push(pad, contact === 'out');
  }
  function show(b, elapsed = 0, caught = false) {
    const phase = b?.hidden !== h.i ? 'free' : caught ? 'caught' : b.phase;
    if (phase !== last) { held = opening; last = phase; }
    if (phase === 'free') set(0);
    else if (caught) set(1);
    else if (phase === 'hidden') set(held * (1 - smooth(elapsed / 0.32)));
    else set(held + (1 - held) * smooth(elapsed / 0.19));
  }
  function follow(c, p, panel) {
    point.fromArray(p).sub(root.position);
    if (c.mode === 'out') {
      inner = Math.sign(dz * point.x - dx * point.z) || inner;
      set(Math.max(opening, 0.36 * c.d/c.need), 'out');
      return;
    }
    outer = Math.sign(c.rest[0] - h.x) || outer;
    const start = Math.atan2(0.45 - face, pin + 0.18);
    const angle = Math.atan2(point.z - face, pin + outer * point.x) - start;
    set(c.open && c.d > 0 ? Math.max(0, angle/full) : 0, 'in');
    stamp.set(door.position.x, point.y, 0.038).applyQuaternion(hinge.quaternion).add(hinge.position);
    panel.position.copy(root.position).add(stamp);
    panel.rotation.set(0, hinge.rotation.y, 0);
    panel.scale.set(0.174, 0.229, 0.012);
    panel.visible = true;
  }
  set(0);
  return { code: h.code, i: h.i, show, follow, crown: 2,
    state: () => ({ opening, inside: inner, outside: outer }) };
}
