import * as THREE from 'three';
import { RULES_DT } from '../core/time.js';
import { lettering, amber, green, bone, black, border, meter } from './repair-labels.js';

// Local to the east basin in rest.py. The spout ends 110 mm out and
// 27 mm below the pivot; the floor of the basin is another 115 mm down.
function runningWater() {
  const group = new THREE.Group();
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
  const { put, plate } = lettering(group);
  const label = plate(380, 144, 0.128, -0.072);
  const lever = new THREE.BoxGeometry(0.052, 0.019, 0.021).translate(0.045, 0.017, 0);
  const sleeve = put(lever, new THREE.MeshBasicMaterial(), 0, 0, 0);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.02, 0.022), new THREE.MeshBasicMaterial({ color: black }));
  band.position.set(0.054, 0.017, 0);
  sleeve.add(band);
  const water = runningWater();
  group.add(water.group);
  let lastCount;
  function show(handle, job, time) {
    group.visible = !!handle?.body;
    if (!group.visible) return;
    const active = !!job && job.fixedAt < 0;
    sleeve.rotation.y = THREE.MathUtils.degToRad(handle.out.value);
    water.group.visible = active;
    if (active) water.flow(time, handle.out.progress);
    // At the wrist stop there can still be an unpaid step. The water,
    // the last segment and OFF are driven by the job, not the angle.
    const count = job ? Math.round(job.prog / RULES_DT) : -1;
    if (lastCount === count) return;
    lastCount = count;
    const ticks = job ? Math.round(job.secs / RULES_DT) : 8;
    const g = label.g, field = active ? amber : job ? green : bone;
    border(g, 380, 144, field, '#ffdda0');
    g.fillStyle = black; g.font = '900 74px Arial, sans-serif';
    g.fillText('TAP', 104, 74, 143);
    g.fillRect(197, 17, 5, 110);
    g.font = '900 40px Arial, sans-serif';
    g.fillText(!active ? 'OFF' : count === ticks - 1 ? 'HOLD' : 'CLOSE', 284, 48, 142);
    meter(g, 217, 82, 134, ticks, count, !active);
    label.mat.color.set(job ? '#ffffff' : '#514a41');
    sleeve.material.color.set(active ? amber : job ? green : '#876c42');
    label.map.needsUpdate = true;
  }
  return { group, show };
}
