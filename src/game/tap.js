import * as THREE from 'three';
import { RULES_DT } from '../core/time.js';
import { lettering, amber, green, bone, black, border, disc, meter } from './repair-labels.js';
import { form, finish } from './pressed-metal.js';
import { TAP_STEP } from './repair-guide.js';

// The sink in rest.py already has a pillar and a narrow iron pipe. Fit
// their exterior, not the moving lever, so the outlet stays over the jet.
function spout() {
  const metal = finish(.34, .34);
  metal.emissive.set('#19283a');
  const brass = '#c79a56', nickel = '#cededc', rim = '#f8ebc9';
  return form('East tap spout', metal, [0, 0, 0], ({ pin }) => {
    pin('foot', brass, [0, -42, 0], [0, -36, 0], 24, 16);
    pin('pillar', nickel, [0, -36, 0], [0, 1, 0], 16, 16);
    pin('collar', brass, [0, -4, 0], [0, 3, 0], 18, 16);
    pin('spindle', rim, [0, 3, 0], [0, 11, 0], 9);
    pin('neck', nickel, [0, -14, 0], [0, -27, 110], 12.5, 16);
    pin('outlet', brass, [0, -42, 110], [0, -16, 110], 15, 16);
    pin('seal', black, [0, -44, 110], [0, -39, 110], 15.5, 16);
    pin('lip', rim, [0, -48, 110], [0, -43, 110], 16, 16);
  });
}

// Keep the grip at (60,17,0) mm on the 70 mm lever. Two dark ribs
// frame the bright end even seen edge-on from the crouched position.
function lever() {
  const enamel = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const mesh = form('East tap grip', enamel, [0, 0, 0], ({ pin, bar }) => {
    pin('boss', '#907f6a', [0, 9, 0], [0, 25, 0], 15, 16);
    pin('screw', '#fff5dc', [0, 25, 0], [0, 27, 0], 9);
    bar('slot', black, 0, 27, 0, 13, 1, 3);
    bar('shank', '#978978', 21, 17, 0, 23, 16, 18);
    bar('grip', '#ffffff', 48, 17, 0, 44, 19, 25);
    for (const x of [32, 49]) bar('rib', black, x, 17, 0, 5, 21, 27);
    bar('end bevel', '#c7b8a1', 69, 17, 0, 4, 20, 26);
  });
  const { normal, color } = mesh.geometry.attributes;
  for (let i = 0; i < normal.count; i++) {
    const light = .81 + .19 * normal.getY(i) - .10 * normal.getX(i);
    color.setXYZ(i, color.getX(i) * light, color.getY(i) * light, color.getZ(i) * light);
  }
  mesh.castShadow = mesh.receiveShadow = false;
  return mesh;
}

// A plan view above the hand: right along the wall when open, down
// over the spout when closed. Only the needle moves between ticks.
const dialX = 63, dialY = 58;
function dialFace(g, active) {
  disc(g, 75, 72, 57, black);
  g.fillStyle = '#627377';
  g.fillRect(dialX - 4, dialY, 8, 38);
  if (!active) return;
  g.strokeStyle = bone; g.lineWidth = 8;
  g.beginPath(); g.arc(dialX, dialY, 52, -.26, 1.1); g.stroke();
  g.fillStyle = bone;
  g.beginPath(); g.moveTo(68, 112); g.lineTo(90, 92); g.lineTo(99, 116); g.fill();
}
function dialNeedle() {
  const paint = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const needle = form('East tap dial', paint, [0, 0, 0], ({ pin, bar }) => {
    bar('lever', '#ffffff', 18, 0, 0, 36, 11, 1);
    bar('grip', '#ffffff', 32, 0, 0, 16, 19, 2);
    pin('hinge', '#ffffff', [0, 0, 0], [0, 0, 2], 11, 16);
    pin('screw', black, [0, 0, 2], [0, 0, 3], 5);
  });
  needle.castShadow = needle.receiveShadow = false;
  return needle;
}

// Local to the east basin in rest.py. The spout ends 110 mm out and
// 27 mm below the pivot; the floor of the basin is another 115 mm down.
function runningWater() {
  const group = new THREE.Group();
  group.name = 'East tap water';
  group.position.set(0, -0.027, 0.11);
  const jet = new THREE.CylinderGeometry(0.009, 0.006, 0.114, 12, 1, true);
  const color = [], ink = new THREE.Color();
  for (let i = 0; i < jet.attributes.position.count; i++) {
    const v = i % 13;
    ink.set(v === 2 || v === 10 ? '#ecfcff' : v === 1 || v === 11 ? '#467b90' : '#8dc5d8');
    color.push(ink.r, ink.g, ink.b);
  }
  jet.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  const stream = new THREE.Mesh(jet, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false }));
  stream.position.y = -0.057;
  const drops = 36, pos = new THREE.BufferAttribute(new Float32Array(drops * 9), 3);
  pos.setUsage(THREE.DynamicDrawUsage);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', pos);
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -0.06, 0), 0.12);
  const spray = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    color: '#d5f5ff', side: THREE.DoubleSide, transparent: true, opacity: 0.8, depthWrite: false,
  }));
  spray.material.forceSinglePass = true;
  group.add(stream, spray);
  // No random numbers, allocations or wall clock in either eye.
  function flow(time, closed) {
    const pressure = 1 - closed * 0.64;
    stream.scale.x = stream.scale.z = pressure;
    stream.rotation.y = 0.15 * Math.sin(time * 19);
    const n = Math.ceil(drops * pressure);
    geometry.setDrawRange(0, n * 3);
    for (let i = 0; i < n; i++) {
      const phase = (time * (4.3 + i % 4 * 0.46) + i * 0.418) % 1;
      const a = i * 2.4, x = Math.cos(a), z = Math.sin(a);
      const distance = i % 4 ? (0.006 + 0.056 * phase) * pressure : 0.008 * pressure;
      const height = i % 4 ? -0.113 + phase * (1 - phase) * (0.04 + 0.015 * (i % 7)) * pressure : -0.106 * phase;
      const u = x * distance, v = z * distance, j = i * 3;
      pos.setXYZ(j, u - 0.0016, height, v);
      pos.setXYZ(j + 1, u + 0.0016, height, v);
      pos.setXYZ(j + 2, u - 0.003 * x, height + (i % 4 ? 0.005 : 0.013), v - 0.003 * z);
    }
    pos.needsUpdate = true;
  }
  return { group, flow };
}

export function buildTap(pivot) {
  const group = new THREE.Group();
  group.name = 'Restrooms east tap';
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {} };
  group.position.set(pivot.x, pivot.y, pivot.z);
  const { plate } = lettering(group);
  const label = plate(380, 144, 0.128, -0.072);
  const sleeve = lever(), needle = dialNeedle();
  needle.position.set((dialX - 190) / 1000, (72 - dialY) / 1000, .002);
  label.mesh.add(needle);
  const water = runningWater();
  group.add(spout(), sleeve, water.group);
  let lastCount, lastWord;
  function show(handle, job, time, step) {
    group.visible = !!handle?.body;
    if (!group.visible) return;
    const active = !!job && job.fixedAt < 0;
    needle.rotation.z = sleeve.rotation.y = THREE.MathUtils.degToRad(handle.out.value);
    water.group.visible = active;
    if (active) water.flow(time, handle.out.progress);
    // At the wrist stop there can still be an unpaid step. The water,
    // the last segment and OFF are driven by the job, not the angle.
    const count = job ? Math.round(job.prog / RULES_DT) : -1;
    const word = !active ? 'OFF' : step === TAP_STEP.hold ? 'HOLD' : step === TAP_STEP.turn ? 'TURN' : 'CLOSE';
    if (lastCount === count && lastWord === word) return;
    lastCount = count; lastWord = word;
    const ticks = job ? Math.round(job.secs / RULES_DT) : 8;
    const g = label.g, field = active ? amber : job ? green : bone;
    border(g, 380, 144, field, '#ffdda0');
    dialFace(g, active && word !== 'HOLD');
    g.fillStyle = black; g.font = '900 48px Arial, sans-serif';
    g.fillText('TAP', 185, 51, 84);
    g.fillRect(234, 26, 4, 45);
    g.font = '900 42px Arial, sans-serif';
    g.fillText(word, 298, 51, 108);
    meter(g, 144, 82, 210, ticks, count, !active);
    label.mat.color.set(job ? '#ffffff' : '#514a41');
    sleeve.material.color.set(active ? amber : job ? green : '#876c42');
    needle.material.color.copy(sleeve.material.color);
    label.map.needsUpdate = true;
  }
  return { group, show };
}
