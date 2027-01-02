import * as THREE from 'three';
import { ampLayout, ampPull } from './amp-layout.js';
import { wallFrame } from './grip-stations.js';
import { instruction, gripMark } from './repair-labels.js';
import { hardware, lead } from './repair-hardware.js';

function powerLead(group, socket) {
  // Two poses of the cord, interpolated by the same pull as the plug.
  const path = z => [
    new THREE.Vector3(socket.a[0], -0.022, z + 0.013),
    new THREE.Vector3(-0.05, -0.097, z + 0.011),
    new THREE.Vector3(0.002, -0.154, (z - 0.029) / 2),
    new THREE.Vector3(0.086, -0.12, -0.033),
    new THREE.Vector3(0.086, -0.10, -0.051),
  ];
  return lead(group, 'Amplifier power lead', path(socket.a[2]), path(socket.b[2]), 0.006, 26);
}

const brass = '#ce9450', gilt = '#f2cc86', iron = '#252928', black = '#110f0d';

// On the 60 mm oak stile, above the cupboard knob. The oval, screws
// and stepped bezel share the fixed socket plate's draw call. Only the
// glass changes colour, independently of the hatch or flashlight.
export function buildAmpPilot(controls, base) {
  const x = .267, y = .156, z = .28 - ampLayout.off;
  const oval = new THREE.CylinderGeometry(.026, .027, .004, 24)
    .rotateX(Math.PI / 2).scale(1, 1.7, 1);
  base.add(oval, '#73502d', x, y, z + .0015);
  for (const side of [-1, 1]) {
    base.barrel(gilt, x, y + side * .035, z + .004, .004, .002);
    base.box(black, x, y + side * .035, z + .005, .006, .001, .0005);
  }
  base.barrel(iron, x, y, z + .006, .025, .006);
  base.barrel(brass, x, y, z + .010, .024, .005);
  base.barrel(gilt, x, y, z + .013, .022, .002);
  base.barrel(black, x, y, z + .014, .0195, .002);

  // Grade the dome out to a dark edge without a texture or extra light.
  const glass = new THREE.SphereGeometry(1, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2);
  const p = glass.attributes.position;
  const tint = new THREE.BufferAttribute(new Float32Array(p.count * 3), 3);
  for (let i = 0; i < p.count; i++) {
    const k = .24 + .94 * p.getZ(i) ** 2 + .12 * p.getY(i);
    tint.setXYZ(i, k, k, k);
  }
  glass.setAttribute('color', tint).scale(.0175, .0175, .012);
  const pilot = new THREE.Mesh(glass, new THREE.MeshBasicMaterial({
    color: '#200000', vertexColors: true, toneMapped: false,
  }));
  pilot.name = 'PA pilot glass';
  pilot.position.set(x, y, z + .0148);
  controls.add(pilot);
  return pilot;
}

export function buildAmpHatch(controls, oak) {
  const [leaf] = ampLayout.parts;
  const boards = hardware(controls), middle = leaf.w / 2;
  const plank = oak ? '#ddcebf' : '#57311d', rail = oak ? '#fdf7ec' : '#76472b';
  boards.box(plank, middle, leaf.up, -0.012, leaf.w - 0.008, leaf.tall - 0.004, 0.012);
  for (let i = 0; i < 7; i++) {
    boards.box(i % 2 ? plank : rail, 0.06 + 0.022 * i, leaf.up, -0.005, 0.021, 0.224, 0.006);
  }
  for (const dir of [-1, 1]) {
    boards.box(rail, middle, leaf.up + dir * 0.127, -0.002, 0.285, 0.042, 0.014);
  }
  boards.box(plank, 0.03, leaf.up, -0.002, 0.038, 0.212, 0.012);
  boards.box(rail, 0.196, leaf.up, -0.002, 0.017, 0.212, 0.012);
  boards.box(plank, leaf.grip, leaf.up, -0.002, 0.086, 0.212, 0.012);
  const door = boards.finish('Oak service hatch', { map: oak, metalness: 0, roughness: 0.8 });
  door.position.x = leaf.hinge;
  // The cabinet's existing scan uses metre UVs. Sample it across the
  // whole leaf so adjacent slats don't all have the same knot.
  const { position, uv } = door.geometry.attributes;
  for (let i = 0; i < position.count; i++)
    uv.setXY(i, position.getX(i) + Math.abs(position.getZ(i)) + 0.64, position.getY(i) + 0.8);
  const hatch = hardware(door);
  // The shaft stands clear of the oak, with a dark backplate behind
  // it. Both collars remain visible above and below a closed glove.
  const { z, radius } = ampPull;
  hatch.box(iron, leaf.grip, 0, 0.006, 0.046, 0.194, 0.004);
  hatch.barrel(brass, leaf.grip, 0, z, radius, 0.164, true);
  for (const dir of [-1, 1]) {
    const y = leaf.up + dir * 0.106, end = dir * 0.082;
    hatch.box(brass, 0.136, y, 0.003, 0.181, 0.005, 0.008);
    hatch.box(brass, 0.044, y, 0.008, 0.08, 0.017, 0.006);
    hatch.barrel(gilt, 0.064, y, 0.012, 0.004, 0.004);
    hatch.barrel(brass, leaf.grip, end, 0.01, 0.019, 0.008);
    hatch.barrel(gilt, leaf.grip, end, z / 2, 0.01, z);
    hatch.barrel('#714729', leaf.grip, end, z, 0.020, 0.022, true);
    for (const dy of [0.063, 0.071, 0.093]) hatch.barrel(gilt, leaf.grip, dir * dy, z, 0.021, 0.004, true);
    hatch.barrel(brass, leaf.grip, dir * 0.097, z, 0.014, 0.005, true);
  }
  hatch.finish('Brass pull and hinges');
  return door;
}

export function buildAmp(job, oak = null) {
  const group = wallFrame(job);
  group.name = 'Sculpture court amplifier';
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {}, pose: () => false };
  const { off, height, parts: [leaf, socket] } = ampLayout;
  const controls = new THREE.Group();
  controls.position.set(0, height, off);
  group.add(controls);
  const base = hardware(controls);
  base.box(iron, 0, 0, -0.055, 0.322, 0.424, 0.007);
  for (const dir of [-1, 1]) {
    base.box(brass, 0, dir * 0.208, -0.033, 0.336, 0.012, 0.052);
    base.box('#573c29', dir * 0.16, 0, -0.033, 0.013, 0.402, 0.052);
    const y = leaf.up + dir * 0.106;
    base.barrel(brass, leaf.hinge, y, 0, 0.011, 0.084, true);
    base.barrel(gilt, leaf.hinge, y + dir * 0.042, 0, 0.013, 0.007, true);
  }
  // Keep the vent bank fixed. Swinging this strip toward the guard
  // used to cut diagonally through the progress lamps in both eyes.
  base.box(iron, 0, 0.156, -0.021, 0.306, 0.088, 0.027);
  for (const side of [-1, 1]) {
    base.box(brass, 0, 0.156 + side * 0.040, -0.006, 0.303, 0.006, 0.01);
    for (const y of [0.135, 0.177]) base.barrel(gilt, side * 0.136, y, -0.006, 0.004, 0.005);
  }
  for (let i = 0; i < 4; i++) {
    const y = 0.132 + 0.016 * i;
    base.box(black, 0, y, -0.007, 0.215, 0.01, 0.004);
    base.box('#82603a', 0, y + 0.005, -0.004, 0.218, 0.004, 0.008);
  }
  base.barrel(brass, socket.a[0], 0, -0.047, 0.062, 0.01);
  base.barrel(black, socket.a[0], 0, -0.041, 0.049, 0.006);
  base.barrel(brass, 0.086, -0.1, -0.047, 0.015, 0.014);
  for (const dir of [-1, 1]) base.barrel(gilt, socket.a[0] + dir * 0.012, 0, -0.037, 0.004, 0.004);
  const pilot = buildAmpPilot(controls, base);
  base.finish('Vented socket plate');
  const door = buildAmpHatch(controls, oak);
  const connector = hardware(controls);
  connector.barrel('#ad3f24', 0, 0, 0.008, 0.035, 0.034);
  connector.barrel(gilt, 0, 0, 0.025, 0.029, 0.003);
  connector.barrel('#462218', 0, 0, 0.028, 0.022, 0.004);
  connector.box(gilt, 0, 0, 0.031, 0.008, 0.028, 0.003);
  for (const dir of [-1, 1]) connector.barrel(brass, dir * 0.012, 0, -0.02, 0.004, 0.033);
  const plug = connector.finish('Power plug'), cord = powerLead(controls, socket);
  const sign = instruction(group, { name: 'PA SYSTEM', rest: 'STANDBY', verbs: ['OPEN HATCH', 'PULL PLUG'],
    ok: 'PA OFF', x: 0.034, y: height + 0.302, z: 0.283 }, job.secs);
  sign.mesh.scale.setScalar(0.81);
  const ring = gripMark(controls);
  const start = new THREE.Vector3(...socket.a), end = new THREE.Vector3(...socket.b);
  let turn = -1, lastColour = null;
  function pose(share) {
    if (!group.visible) return false;
    const swing = THREE.MathUtils.clamp(share / leaf.ends, 0, 1);
    const travel = THREE.MathUtils.clamp((share - leaf.ends) / (socket.ends - leaf.ends), 0, 1);
    const angle = THREE.MathUtils.degToRad(THREE.MathUtils.lerp(leaf.from, leaf.to, swing));
    door.rotation.y = -leaf.dir * angle;
    plug.position.lerpVectors(start, end, travel);
    cord.morphTargetInfluences[0] = travel;
    ring.visible = turn >= 0;
    if (turn === 0) {
      ring.position.set(leaf.dir * leaf.grip, 0, ampPull.z).applyQuaternion(door.quaternion).add(door.position);
      ring.position.z += ampPull.radius + 0.005;
    }
    if (turn === 1) { ring.position.copy(plug.position); ring.position.z += 0.037; }
    return true;
  }
  function show(mounted, repair, work, colour = '#200000') {
    group.visible = mounted;
    if (!mounted) return;
    if (colour !== lastColour) {
      pilot.material.color.set(colour);
      lastColour = colour;
    }
    turn = repair?.fixedAt < 0 ? Number(repair.prog / repair.secs >= leaf.ends) : -1;
    sign.show(repair, turn);
    pose(!repair ? 0 : repair.fixedAt >= 0 ? 1 : work / repair.secs);
  }
  return { group, show, pose, pilot };
}
