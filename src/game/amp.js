import * as THREE from 'three';
import { ampLayout } from './amp-layout.js';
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

export function buildAmp(job, oak = null) {
  const group = wallFrame(job);
  group.name = 'Sculpture court amplifier';
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {}, pose: () => false };
  const { off, height, parts: [leaf, socket] } = ampLayout;
  const controls = new THREE.Group();
  controls.position.set(0, height, off);
  group.add(controls);
  const brass = '#ce9450', gilt = '#f2cc86', iron = '#252928', black = '#110f0d';
  const base = hardware(controls);
  base.box(iron, 0, 0, -0.055, 0.322, 0.424, 0.007);
  for (const dir of [-1, 1]) {
    base.box(brass, 0, dir * 0.208, -0.033, 0.336, 0.012, 0.052);
    base.box('#573c29', dir * 0.16, 0, -0.033, 0.013, 0.402, 0.052);
    base.barrel(brass, leaf.hinge, dir * 0.152, 0, 0.011, 0.096, true);
    base.barrel(gilt, leaf.hinge, dir * 0.199, 0, 0.013, 0.007, true);
  }
  for (let i = 0; i < 6; i++) base.box(black, 0, 0.082 + 0.016 * i, -0.05, 0.215, 0.009, 0.004);
  base.barrel(brass, socket.a[0], 0, -0.047, 0.062, 0.01);
  base.barrel(black, socket.a[0], 0, -0.041, 0.049, 0.006);
  base.barrel(brass, 0.086, -0.1, -0.047, 0.015, 0.014);
  for (const dir of [-1, 1]) base.barrel(gilt, socket.a[0] + dir * 0.012, 0, -0.037, 0.004, 0.004);
  base.finish('Vented socket plate');

  // Leave a handhold behind the pull. A solid slab here cut through
  // the fingers when the guard turned the hatch edge-on.
  const boards = hardware(controls), middle = leaf.w / 2;
  const plank = oak ? '#ddcebf' : '#57311d', rail = oak ? '#fdf7ec' : '#76472b';
  const opening = leaf.grip - 0.049;
  boards.box(plank, (opening + 0.004) / 2, 0, -0.012, opening - 0.004, leaf.tall - 0.004, 0.012);
  for (let i = 0; i < 7; i++) {
    boards.box(i % 2 ? plank : rail, 0.06 + 0.022 * i, 0, -0.005, 0.021, 0.304, 0.006);
  }
  for (const dir of [-1, 1]) {
    boards.box(plank, (opening + leaf.w - 0.004) / 2, dir * 0.13, -0.012, leaf.w - opening - 0.004, 0.136, 0.012);
    boards.box(rail, middle, dir * 0.172, -0.002, 0.285, 0.042, 0.014);
    boards.box(plank, leaf.grip, dir * 0.106, -0.002, 0.085, 0.09, 0.012);
  }
  boards.box(plank, 0.03, 0, -0.002, 0.038, 0.30, 0.012);
  boards.box(rail, 0.196, 0, -0.002, 0.017, 0.30, 0.012);
  const door = boards.finish('Oak service hatch', { map: oak, metalness: 0, roughness: 0.8 });
  door.position.x = leaf.hinge;
  // The cabinet's existing scan uses metre UVs. Sample it across the
  // whole leaf so adjacent slats don't all have the same knot.
  const { position, uv } = door.geometry.attributes;
  for (let i = 0; i < position.count; i++)
    uv.setXY(i, position.getX(i) + Math.abs(position.getZ(i)) + 0.64, position.getY(i) + 0.8);
  const hatch = hardware(door);
  for (const dir of [-1, 1]) {
    hatch.box(brass, middle, dir * 0.148, 0.003, 0.206, 0.005, 0.008);
    hatch.barrel(brass, leaf.grip, dir * 0.08, 0.009, 0.019, 0.021);
    hatch.barrel(gilt, leaf.grip, dir * 0.08, 0.021, 0.011, 0.005);
    hatch.box(brass, 0.044, dir * 0.15, 0.008, 0.08, 0.017, 0.006);
    hatch.barrel(gilt, 0.064, dir * 0.15, 0.012, 0.004, 0.004);
  }
  hatch.barrel(gilt, leaf.grip, 0, 0.012, 0.011, 0.16, true);
  hatch.finish('Brass pull and hinges');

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
  let turn = -1;
  function pose(share) {
    if (!group.visible) return false;
    const swing = THREE.MathUtils.clamp(share / leaf.ends, 0, 1);
    const travel = THREE.MathUtils.clamp((share - leaf.ends) / (socket.ends - leaf.ends), 0, 1);
    const angle = THREE.MathUtils.degToRad(THREE.MathUtils.lerp(leaf.from, leaf.to, swing));
    door.rotation.y = -leaf.dir * angle;
    plug.position.lerpVectors(start, end, travel);
    cord.morphTargetInfluences[0] = travel;
    ring.visible = turn >= 0;
    if (turn === 0) ring.position.set(leaf.hinge + leaf.dir * leaf.grip * Math.cos(angle), 0, leaf.grip * Math.sin(angle) + 0.032);
    if (turn === 1) { ring.position.copy(plug.position); ring.position.z += 0.037; }
    return true;
  }
  function show(mounted, repair, work) {
    group.visible = mounted;
    if (!mounted) return;
    turn = repair?.fixedAt < 0 ? Number(repair.prog / repair.secs >= leaf.ends) : -1;
    sign.show(repair, turn);
    pose(!repair ? 0 : repair.fixedAt >= 0 ? 1 : work / repair.secs);
  }
  return { group, show, pose };
}
