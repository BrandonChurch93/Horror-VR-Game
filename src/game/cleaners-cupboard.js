import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

// Both handles face the aisle. The cleaner looks west, the riser east.
// Only cut the baked cupboard if the whole expected shell is present.
function removeCase(g, h, riser) {
  const p = g?.attributes?.position, idx = g?.index;
  if (!p || !idx || g.groups.length || idx.count !== (riser ? 4398 : 1176)) return false;
  const near = h.z - (riser ? .301 : .351);
  const keep = [];
  for (let i = 0; i < idx.count; i += 3) {
    let inside = true;
    for (let j = i; j < i + 3; j++) {
      const k = idx.getX(j), x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      inside &&= Math.abs(x - h.x) <= .451 && z >= near && z <= h.z + .351 && y >= -.001 && y <= 2.101;
    }
    if (!inside) keep.push(idx.getX(i), idx.getX(i+1), idx.getX(i+2));
  }
  if (idx.count - keep.length !== (riser ? 256 : 190) * 3) return false;
  g.setIndex(keep);
  return true;
}

const oak = '#613e2c', dark = '#281e19', bead = '#99623b', green = '#235551';
const brass = '#bc8746', edge = '#ebc382', bronze = '#725230', sides = [-1, 1];
const pin = 0.412, full = Math.PI * 0.49;
// The diagonal 15 cm push carries the far glove past the end of the
// side grille. Keep the rail behind both fists, even at full travel.
const returnRail = -0.61;
const smooth = t => THREE.MathUtils.smoothstep(t, 0, 1);

function finish(p, name, metal = false) {
  const mesh = p.finish(name, { metalness: metal ? 0.44 : 0.04, roughness: metal ? 0.41 : 0.72,
    emissive: metal ? '#191207' : '#0c0a09' });
  mesh.receiveShadow = true;
  floorLit(mesh.material);
  return mesh;
}

function body(root, name, face) {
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

// A steel utility cabinet, with a wraparound vent at head height. Leave
// the return clear: this is the direction the hidden guard first sees.
function steelCase(root, door, name, face) {
  const p = hardware(root), leaf = hardware(door);
  const iron = '#303f4b', tin = '#889d9e', paint = '#396065', rust = '#9d4a2a', black = '#101d24';
  p.box(iron, 0, 1.04, -.335, .894, 2.08, .03);
  p.box(black, 0, .041, -.021, .88, .082, .63);
  p.box(paint, 0, 2, -.021, .898, .163, .638);
  p.box(tin, 0, 2.089, -.021, .9, .022, .644);
  p.box(iron, 0, 2, .379, .646, .199, .198);
  p.box(rust, 0, 1.904, .379, .652, .014, .204);
  for (const s of sides) {
    const x = .433*s;
    p.box(iron, x, 1.01, -.3, .032, 1.9, .051);
    p.box(paint, x, .576, -.019, .031, 1.04, .62);
    p.box(paint, x, 1.885, -.019, .031, .098, .62);
    for (const y of [.119, 1.087, 1.856]) p.box(tin, x, y, -.019, .036, .035, .62);
    for (const z of [-.25, -.125, 0, .125, .25]) p.box(iron, s*.448, .578, z, .006, .804, .032);
    for (const y of [1.127, 1.164, 1.783, 1.82]) {
      p.add(new THREE.BoxGeometry(.044, .012, .593).rotateZ(s*.48), tin, x, y, -.013);
    }
    for (const y of [.235, 1.021, 1.888]) {
      p.barrel(iron, s*pin, y, face+.02, .021, .117, true);
      for (const t of sides) p.barrel(brass, s*pin, y+t*.052, face+.02, .022, .012, true);
    }
  }
  finish(p, name + ' · vented steel case', true);
  leaf.box(paint, 0, .624, 0, .811, 1.139, .034);
  leaf.box(paint, 0, 1.881, 0, .811, .099, .034);
  for (const s of sides) {
    leaf.box(iron, .39*s, .623, 0, .034, 1.144, .048);
    leaf.box(tin, .37*s, .615, .017, .009, 1.114, .011);
    for (const y of [.11, .851, 1.17, 1.86]) {
      leaf.box(iron, 0, y, .018*s, .78, .034, .016);
      for (const x of [-.334, .334]) leaf.barrel(tin, x, y, .028*s, .009, .01);
    }
  }
  for (const y of [1.21, 1.25, 1.779, 1.819]) {
    leaf.add(new THREE.BoxGeometry(.803, .014, .045).rotateX(.49), tin, 0, y, 0);
  }
  leaf.box(black, 0, .449, .02, .655, .452, .009);
  for (let j = 0; j < 10; j++) {
    const y = .257 + j*.044;
    leaf.add(new THREE.BoxGeometry(.648, .036, .021).rotateX(-.62), iron, 0, y, .036);
    leaf.box(tin, 0, y-.014, .054, .642, .004, .005);
  }
  for (const s of sides) {
    leaf.box(rust, 0, .759, s*.018, .765, .078, .007);
    for (let i = -5; i <= 5; i++)
      leaf.add(new THREE.BoxGeometry(.032, .085, .003).rotateZ(-.52), edge, .063*i, .759, s*.023);
  }
  finish(leaf, name + ' · grille door', true);
}

// A reversible pull on the front and a separate spring push on the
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
  function place(at, active) {
    grip.visible = !active;
    grip.position.copy(at);
    link.position.copy(at);
    if (push) {
      link.position.x = returnRail;
      link.scale.z = at.x - returnRail;
    } else {
      link.position.z = 0.019;
      link.scale.z = at.z - 0.019;
    }
  }
  if (!push) place.mark = open => {
    grip.material.emissive.setHex(open ? 0x948465 : 0x191207);
    link.material.emissive.setHex(open ? 0x6a4e2f : 0x191207);
  };
  return place;
}

export function buildCleanersCupboard(group, mesh, h) {
  const riser = h.code === 'H10', out = riser ? -1 : 1;
  const face = riser ? .287 : .337, reach = Math.abs(h.ez - h.z) - .45;
  if (!removeCase(mesh, h, riser)) return null;
  const root = new THREE.Group(), hinge = new THREE.Group(), door = new THREE.Group();
  root.name = h.name;
  root.position.set(h.x, 0, h.z);
  root.rotation.y = riser ? Math.PI : 0;
  const inverse = root.quaternion.clone().invert();
  group.add(root);
  root.add(hinge);
  hinge.add(door);
  if (riser) steelCase(root, door, h.name, face);
  else {
    body(root, h.name, face);
    front(door, h.name);
  }
  const pull = hardwareBar(door, h.name + ' · pull', false), push = hardwareBar(root, h.name + ' · push', true);
  const rail = hardware(root);
  for (const y of [1.225, 1.415]) rail.box(bronze, returnRail, y, 0.045, 0.019, 0.023, 0.425);
  for (const z of [-0.147, 0.237]) {
    rail.box(brass, returnRail, 1.266, z, 0.023, 0.347, 0.019);
    rail.box(bronze, (returnRail - .427)/2, 1.098, z, -.427 - returnRail, .024, .02);
  }
  finish(rail, h.name + ' · latch rails', true);
  const point = new THREE.Vector3(), pad = new THREE.Vector3(), stamp = new THREE.Vector3();
  const length = Math.hypot(h.lx-h.x, h.lz-h.z), dx = out*(h.lx-h.x)/length, dz = out*(h.lz-h.z)/length;
  let outer = -1, inner = 1, opening = 0, held = 0, last = 'free';
  function set(k, contact) {
    opening = k;
    hinge.position.set(-outer * pin, 0, face);
    hinge.rotation.y = -outer * full * k;
    door.position.x = outer * pin;
    if (contact === 'in') pad.copy(point).sub(hinge.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -hinge.rotation.y).sub(door.position);
    else pad.set(outer * 0.18, 1.05, reach - face);
    pull(pad, contact === 'in');
    if (contact === 'out') pad.copy(point);
    else pad.set(dx * 0.35 + inner * dz * 0.15, h.eye-0.3, dz * 0.35 - inner * dx * 0.15);
    push(pad, contact === 'out');
  }
  function show(b, elapsed = 0, caught = false, light = 'right') {
    // The front faces the aisle; the push bar faces down it. Set both
    // stays on the free hand's side before the live XR grip takes over.
    inner = light === 'right' ? 1 : -1;
    outer = -inner;
    const phase = b?.hidden !== h.i ? 'free' : caught ? 'caught' : b.phase;
    if (phase !== last) { held = opening; last = phase; }
    if (phase === 'free') set(0);
    else if (caught) set(1);
    else if (phase === 'hidden') set(held * (1 - smooth(elapsed / 0.32)));
    else set(held + (1 - held) * smooth(elapsed / 0.19));
  }
  function follow(c, p, panel) {
    point.fromArray(p).sub(root.position).applyQuaternion(inverse);
    if (c.mode === 'out') {
      inner = Math.sign(dz * point.x - dx * point.z) || inner;
      set(Math.max(opening, 0.36 * c.d/c.need), 'out');
      return;
    }
    outer = out * Math.sign(c.rest[0] - h.x) || outer;
    const start = Math.atan2(reach - face, pin + 0.18);
    const angle = Math.atan2(point.z - face, pin + outer * point.x) - start;
    set(c.open && c.d > 0 ? Math.max(0, angle/full) : 0, 'in');
    stamp.set(door.position.x, point.y, 0.038).applyQuaternion(hinge.quaternion).add(hinge.position);
    panel.position.copy(stamp).applyQuaternion(root.quaternion).add(root.position);
    panel.rotation.set(0, root.rotation.y + hinge.rotation.y, 0);
    panel.scale.set(0.174, 0.229, 0.012);
    panel.visible = true;
  }
  set(0);
  return { code: h.code, i: h.i, show, follow, crown: 2, fittedPush: true, mark: pull.mark,
    state: () => ({ opening, inside: inner, outside: outer }) };
}
