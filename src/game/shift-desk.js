import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { floorLit } from '../core/play.js';
import { faultLabel, shiftLog } from './directions.js';
import { hardware } from './repair-hardware.js';

// Keep the desk instrument below the one-metre sill. From the locker
// the guard can read the clock without losing the view into the Lobby.
const width = 2040, split = 148, height = 328, deskPixels = 1400;
const gold = '#d69d53', bronze = '#845432', black = '#151c20', mint = '#82d6b0', amber = '#ffae50';
const tilt = -0.19, centre = 23, glassZ = 35.54, glassY = 0.875, glassWidth = 3.08;
// The tablet legend sits on the west wall, under the lamp, not on the
// player's view. The desk and wall share one texture and one set of fittings.
const plate = { x: 20.214, y: 1.59, z: 35.89, w: 1.17, h: 0.60 };
// Allow for the width of the directions as well as the sightline itself.
// The starting view faces the court, not the desk. Don't move that cue.
function facing(x, z, yaw) {
  const ahead = z - glassZ;
  if (ahead <= 0 || Math.cos(yaw) <= 0) return false;
  const look = Math.atan2(Math.sin(yaw), Math.cos(yaw));
  const margin = Math.atan2(0.45, 1.2);
  return look >= Math.atan2(x - centre - glassWidth / 2, ahead) - margin &&
    look <= Math.atan2(x - centre + glassWidth / 2, ahead) + margin;
}

function face(plane, top, bottom, left = 0, right = deskPixels) {
  const { uv } = plane.attributes;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, (uv.getX(i) ? right : left) / width, 1 - (uv.getY(i) ? top : bottom) / height);
  return plane;
}

function fittings(parent) {
  const p = hardware(parent);
  const trim = (ink, x, y, w, h, depth, front) => {
    const a = Math.cos(tilt), b = Math.sin(tilt), d = front - depth / 2;
    p.add(new THREE.BoxGeometry(w, h, depth).rotateX(tilt), ink,
      centre + x, glassY + y * a - d * b, glassZ + y * b + d * a);
  };
  // Raked glass, rolled brass lip, bakelite end caps and separate feet.
  p.box(black, centre, 0.84, 35.394, 3.11, 0.17, 0.245);
  trim(black, 0, 0, 3.12, 0.23, 0.05, -0.003);
  for (const s of [-1, 1]) {
    trim(bronze, 0, s * 0.111, 3.1, 0.013, 0.044, 0.007);
    trim(gold, 0, s * 0.107, 3.08, 0.003, 0.008, 0.009);
    trim('#532d25', s * 1.573, 0, 0.067, 0.237, 0.069, 0.015);
    trim(gold, s * 1.547, 0, 0.009, 0.236, 0.077, 0.017);
    trim(bronze, s * 0.705, 0, 0.014, 0.216, 0.018, 0.008);
    p.box(bronze, centre + s * 1.36, 0.756, 35.423, 0.31, 0.012, 0.241);
    // Drawer pulls sit on the existing recessed blocks, not in the aisle.
    for (const y of [0.1525, 0.31875]) {
      const x = centre + s * 1.25;
      for (const side of [-1, 1]) p.barrel(bronze, x + side * 0.082, y, 36.006, 0.019, 0.03);
      p.add(new THREE.CylinderGeometry(0.011, 0.011, 0.185, 10).rotateZ(Math.PI / 2), gold, x, y, 36.021);
    }
  }
  // A leather writing pad, brass corners, clipped log leaves and pencil.
  p.box('#312022', 23, 0.754, 35.771, 1.57, 0.008, 0.405);
  p.box('#17433c', 23, 0.759, 35.771, 1.51, 0.003, 0.38);
  for (const s of [-1, 1]) for (const t of [-1, 1]) {
    p.box(bronze, 23 + s * 0.747, 0.761, 35.771 + t * 0.17, 0.075, 0.005, 0.058);
  }
  for (let j = 0; j < 3; j++) {
    p.add(new THREE.BoxGeometry(0.217, 0.003, 0.295).rotateY(0.11 - 0.055 * j),
      ['#825736', '#a79062', '#c4b58e'][j], 22.64, 0.762 + j * 0.003, 35.775);
  }
  p.box(gold, 22.64, 0.773, 35.643, 0.106, 0.006, 0.023);
  for (let j = 0; j < 9; j++) p.box('#635447', 22.64, 0.77, 35.69 + j * 0.024, j ? 0.184 : 0.109, 0.0008, j ? 0.0016 : 0.008);
  p.add(new THREE.CylinderGeometry(0.005, 0.005, 0.181, 6).rotateX(Math.PI / 2).rotateY(-0.17),
    '#dc9139', 22.82, 0.766, 35.795);
  // A cast housing, raised lip and four slotted brass fasteners.
  const { x, y, z, w, h } = plate;
  p.box(black, x - .037, y, z, .068, h + .071, w + .071);
  for (const s of [-1, 1]) {
    p.box(bronze, x - .009, y + s * (h / 2 + .014), z, .045, .031, w + .06);
    p.box(bronze, x - .009, y, z + s * (w / 2 + .014), .045, h, .031);
    p.box(gold, x + .014, y + s * (h / 2 + .003), z, .004, .005, w);
    for (const t of [-1, 1]) {
      const cy = y + s * (h / 2 - .032), cz = z + t * (w / 2 - .032);
      p.add(new THREE.CylinderGeometry(.012, .012, .008, 10).rotateZ(Math.PI / 2), gold, x + .003, cy, cz);
      p.box(black, x + .007, cy, cz, .002, .003, .017);
    }
  }
  const trimMesh = p.finish('Security · watch station', { roughness: 0.49, metalness: 0.16 });
  trimMesh.userData.room = 'office';
  trimMesh.receiveShadow = true;
  floorLit(trimMesh.material);
}

// Seven segments per digit. Dormant cells stay just visible in the glass.
const segments = [119, 36, 93, 109, 46, 107, 123, 37, 127, 111];
const strokes = [[8, 0, 45, 10], [0, 8, 10, 38], [51, 8, 10, 38], [8, 44, 45, 10],
  [0, 52, 10, 38], [51, 52, 10, 38], [8, 88, 45, 10]];
function paint(g, reading) {
  const rect = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const type = (s, x, y, size, w, ink) => {
    g.fillStyle = ink;
    g.font = 'bold ' + size + 'px "DejaVu Sans", sans-serif';
    g.fillText(s.toUpperCase(), x, y, w);
  };
  const lamp = (x, y, colour) => {
    for (const [r, ink] of [[24, '#543825'], [21, '#080d0f'], [15, colour], [7, '#fff1bc']]) {
      g.fillStyle = ink;
      g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.fill();
    }
  };
  rect('#070c10', 0, 0, width, height);
  if (!reading) return;
  const { clock, room, alarm, key, fixed, total, outage } = reading;
  const done = fixed === total;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save();
  g.scale(deskPixels / width, 1);
  rect('#0b191d', 6, 5, 535, 138);
  rect(alarm ? '#301710' : '#081c1b', 564, 5, 912, 138);
  rect('#0b191d', 1499, 5, 535, 138);
  for (const [i, ch] of [...clock.split(' ')[0].padStart(5)].entries()) {
    if (ch === ':') {
      for (const y of [48, 89]) rect(mint, 228, y, 12, 12);
      continue;
    }
    const mask = ch === ' ' ? 0 : segments[Number(ch)];
    const start = [57, 139, 0, 267, 349][i];
    strokes.forEach(([x, y, w, h], j) => rect(mask & (1 << j) ? mint : '#122c2c', start + x, 25 + y, w, h));
  }
  type('AM', 473, 102, 39, 77, mint);
  // Use words and a warning triangle, not a colour-only fault light.
  if (alarm) {
    g.fillStyle = amber;
    g.beginPath(); g.moveTo(596, 113); g.lineTo(647, 24); g.lineTo(698, 113); g.fill();
    type('!', 647, 83, 62, 28, '#351710');
    type(room, 1083, 53, 85, 728, amber);
    type(alarm, 1083, 114, 39, 714, '#f0b67d');
  } else {
    lamp(652, 74, mint);
    type(done ? 'All fixed' : 'No alarms', 1070, 78, 93, 734, mint);
  }
  type(fixed + '/' + total, 1666, 79, 113, 252, done ? mint : '#dad0ac');
  type('Fixed', 1911, 80, 51, 189, '#b5bca3');
  // Fine phosphor lines only on the clock and signal glass.
  for (let y = 6; y < 143; y += 4) rect('rgba(0,0,0,.15)', 0, y, width, 1);

  // The fascia replaces the original white quad. Brass grilles between
  // the two end plates leave the legends readable past the chair.
  rect('#473527', 0, split + 3, width, 174);
  rect('#10191c', 4, split + 7, width - 8, 166);
  for (const x of [24, 1455]) {
    rect('#775637', x, 175, 561, 126);
    rect('#101e23', x + 3, 178, 555, 120);
    for (const u of [x + 12, x + 543]) for (const y of [187, 284]) rect('#947451', u, y, 6, 6);
  }
  for (let x = 625; x < 1416; x += 16) {
    rect('#423329', x, 178, 9, 119);
    rect('#05090b', x, 178, 6, 117);
  }
  rect('#b79766', 66, 197, 151, 82); rect('#192125', 70, 201, 143, 74);
  type(key, 142, 242, key === 'Tab' ? 48 : 67, 119, '#e5c695');
  type('Tablet', 389, 242, 64, 296, '#d4b480');
  lamp(1525, 238, outage ? amber : mint);
  type('Cameras', 1763, 214, 37, 372, '#ac9e84');
  type(outage ?? 'Live', 1763, 262, 59, 389, outage ? amber : mint);
  g.restore();

  // A key cap on keyboard, a round button in VR. Keep the control
  // visible even after both the opening hint and the alarm have faded.
  g.save();
  g.translate(deskPixels, 0);
  const enamel = '#0c1c22', ivory = '#f5dfad';
  rect('#a97c46', 5, 5, 630, 318);
  rect(enamel, 9, 9, 622, 310);
  if (key === 'Tab') {
    rect('#9c7648', 40, 47, 174, 124);
    rect(ivory, 44, 51, 166, 110);
    type(key, 127, 111, 68, 148, enamel);
  } else {
    for (const [r, ink] of [[74, '#906439'], [69, enamel], [62, ivory]]) {
      g.fillStyle = ink;
      g.beginPath(); g.arc(127, 107, r, 0, 2 * Math.PI); g.fill();
    }
    type(key, 127, 113, 106, 100, enamel);
  }
  type('Tablet', 415, 114, 104, 372, ivory);
  const { next, door } = reading;
  if (next) {
    // The court is immediately left of this plate. Both the Lobby
    // door and the local recorder require turning back into Security.
    rect(amber, 30, 193, 580, 105);
    g.fillStyle = enamel;
    g.beginPath();
    const arrow = door === 'D20'
      ? [[47, 246], [89, 210], [89, 234], [149, 234], [149, 258], [89, 258], [89, 282]]
      : [[54, 275], [54, 224], [73, 205], [120, 205], [139, 224], [139, 249],
         [157, 249], [127, 285], [96, 249], [115, 249], [115, 233], [110, 228], [83, 228], [78, 233], [78, 275]];
    for (const [u, v] of arrow) g.lineTo(u, v);
    g.fill();
    type(next, 383, 252, 82, 421, enamel);
  } else {
    rect('#9e774b', 33, 191, 574, 4);
    type('Cameras + alarms', 320, 252, 65, 562, '#a9d7c6');
  }
  g.restore();
}

export function buildShiftDesk(panel, rules) {
  if (!panel?.isMesh || !globalThis.document?.createElement) return null;
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const g = canvas.getContext('2d');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  // All three faces reuse the office's one unlit draw, so the room, wall
  // and locker still occlude it. Never render an extra camera per eye.
  const { x, y, z, w, h } = plate;
  const top = face(new THREE.PlaneGeometry(glassWidth, .213).rotateX(tilt).translate(centre, glassY, glassZ), 0, split);
  const front = face(new THREE.PlaneGeometry(3.4, .3).translate(centre, .5625, 36), split, height);
  const wall = face(new THREE.PlaneGeometry(w, h).rotateY(Math.PI / 2).translate(x, y, z), 0, height, deskPixels, width);
  panel.geometry.dispose();
  panel.geometry = mergeGeometries([top, front, wall]);
  top.dispose(); front.dispose(); wall.dispose();
  panel.material.map = map;
  panel.material.color.set(0xffffff);
  panel.material.needsUpdate = true;
  fittings(panel.parent);
  paint(g, null);
  let last = null;
  function show(session, key, route) {
    if (!session) {
      if (!last) return;
      last = null;
    } else {
      const { clock, left, fixed, total, outage } = shiftLog(session, rules);
      const code = left[0]?.code ?? null;
      // Follow the same live, walkable route as the amber door signs.
      // Never show a hint for a future job, or an exit from another room.
      const here = code && route?.room === 'office' && route.code === code;
      const next = here ? route.next : null, door = here ? route.door : null;
      const job = code && session.body.jobs.find(j => j.code === code);
      const alarm = job ? faultLabel(job, left[0], session.body.handStageEnd) : null;
      if (last && last.clock === clock && last.fixed === fixed && last.total === total &&
          last.code === code && last.alarm === alarm && last.key === key && last.outage === outage && last.next === next && last.door === door) return;
      last = { clock, code, room: job ? session.roomName(job) : null, alarm,
        key, fixed, total, outage, next, door };
    }
    paint(g, last);
    map.needsUpdate = true;
  }
  return { show, facing, words: () => last && { ...last } };
}
