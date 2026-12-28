import * as THREE from 'three';
import { RULES_DT } from '../core/time.js';
import { lettering, amber, green, bone, black, disc, border, meter } from './repair-labels.js';

// Dimensions of the existing dock, fire and recorder cabinets. The sign
// and legends sit on the metal, below the real warning lights and caps.
// All three have a meter ABOVE the glove, readable while pressing.
const panels = {
  J5:  { sign: 'HOIST',      labelY: 0.37,  labelZ: -0.054, face: [206, 344, 0.07, 0.0015],  capZ: 0.0284, draw: hoist },
  J10: { sign: 'FIRE PANEL', labelY: 0.39,  labelZ:  0.032, face: [542, 398, 0.026, 0.0015], capZ: 0.0204, draw: fire },
  J11: { sign: 'RECORDER',   labelY: 0.355, labelZ:  0.010, face: [526, 310, 0.067, 0.0015], capZ: 0.0204, draw: recorder },
};

function label(g, words, x, y, size, width, color) {
  g.fillStyle = color;
  g.font = '900 ' + size + 'px Arial, sans-serif';
  g.fillText(words, x, y, width);
}

function hoist(g, state) {
  const { standby, done, color, ticks, count } = state;
  border(g, 206, 344, '#242b2b', '#ad926b');
  meter(g, 15, 27, 176, ticks, count, done);
  // The top button of the original cast station is fixed. Give the
  // lower one a distinctive bezel and point down on both sides of it.
  disc(g, 103, 102, 34, black);
  label(g, standby ? 'ALARM' : done ? 'CLEAR' : 'HOLD', 103, 164, 44, 158, color);
  for (const x of [36, 170]) {
    g.fillStyle = color;
    g.fillRect(x - 4, 195, 8, 36);
    g.beginPath(); g.moveTo(x - 16, 228); g.lineTo(x + 16, 228); g.lineTo(x, 248); g.fill();
  }
  disc(g, 103, 242, 42, color); disc(g, 103, 242, 35, black);
  label(g, done ? 'SILENT' : 'HOIST', 103, 307, 27, 140, done ? green : bone);
}

function fire(g, state) {
  const { standby, done, next, color, ticks, count } = state;
  border(g, 542, 398, '#321c1c', '#bd775c');
  label(g, 'FIRE ALARM', 271, 42, 32, 390, bone);
  label(g, standby ? 'STANDBY' : done ? 'RESET OK' : next === 0 ? 'HOLD SILENCE' : 'HOLD RESET',
    271, 101, 53, 454, color);
  meter(g, 55, 144, 432, ticks, count, done);
  // The original red/green tell-tale stands proud between the buttons.
  g.fillStyle = black; g.fillRect(199, 191, 144, 68);
  for (const i of [0, 1]) {
    const ink = i < next ? green : i === next ? amber : bone;
    const x = i === 0 ? 182 : 360;
    g.fillStyle = ink;
    g.beginPath(); g.moveTo(x, 207); g.lineTo(x, 243); g.lineTo(i === 0 ? 202 : 340, 225); g.fill();
    label(g, i === 0 ? 'SILENCE' : 'RESET', i === 0 ? 103 : 439, 227, 29, 132, ink);
    const left = i === 0 ? 55 : 277;
    g.fillStyle = i === next ? amber : black; g.fillRect(left, 289, 210, 65);
    label(g, i === 0 ? '1  SILENCE' : '2  RESET', left + 105, 324, 34, 186, i === next ? black : ink);
  }
}

function recorder(g, state) {
  const { standby, done, color, ticks, count } = state;
  border(g, 526, 310, '#1c292c', '#937e61');
  label(g, standby || done ? 'CAMERAS ONLINE' : 'CAMERAS OFFLINE', 263, 40, 31, 420, done ? green : bone);
  label(g, standby ? 'STANDBY' : done ? 'RESTART OK' : 'HOLD RESTART', 263, 99, 52, 464, color);
  meter(g, 45, 143, 436, ticks, count, done);
  // Leave the metal seat, flashing alarm to its left and boot lamp to
  // its right exposed; the drive drawer is below the bottom edge.
  g.fillStyle = black; g.fillRect(159, 188, 166, 68);
  label(g, 'ALARM', 96, 224, 24, 104, bone);
  label(g, 'LINK', 389, 224, 24, 104, done ? green : bone);
  label(g, 'RESTART', 263, 279, 27, 208, color);
}

export function buildButtonPanel(places, seconds) {
  const group = new THREE.Group();
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {} };
  const first = places[0], last = places.at(-1), spec = panels[first.code];
  const round = first.code === 'J5';
  group.name = spec.sign + ' station';
  group.position.set((first.x + last.x) / 2, first.y, (first.z + last.z) / 2);
  group.rotation.y = THREE.MathUtils.degToRad(first.rot);
  const { plate, hazard, put } = lettering(group);
  const sign = hazard(spec.sign, spec.labelY, spec.labelZ);
  // The recorder lives between two projecting rack rails.
  if (first.code === 'J11') sign.mesh.scale.x = 0.87;
  const face = plate(...spec.face);
  const caps = places.map(p => {
    const geometry = round ? new THREE.CircleGeometry(0.016, 24) : new THREE.PlaneGeometry(0.022, 0.022);
    const x = (p.x - group.position.x) * Math.cos(group.rotation.y) - (p.z - group.position.z) * Math.sin(group.rotation.y);
    return put(geometry, new THREE.MeshBasicMaterial(), x, 0, spec.capZ);
  });
  let lastNext, lastCount, lastTicks;
  function show(parts, job) {
    group.visible = parts.length === caps.length && parts.every(m => m.body);
    if (!group.visible) return;
    for (let i = 0; i < caps.length; i++) caps[i].position.z = spec.capZ + parts[i].out.value;
    // Use the mounted button shares (not the fallback model's) and the
    // paid count. A released spring is not a request to empty the meter.
    const standby = !job, done = job?.fixedAt >= 0;
    const next = standby ? -1 : done ? caps.length : parts.findIndex(m => m.out.inTurn);
    const ticks = Math.round((job?.secs ?? seconds) / RULES_DT);
    const count = job ? Math.round(job.prog / RULES_DT) : 0;
    if (next === lastNext && count === lastCount && ticks === lastTicks) return;
    lastNext = next; lastCount = count; lastTicks = ticks;
    const color = standby ? bone : done ? green : amber;
    spec.draw(face.g, { standby, done, next, color, ticks, count });
    sign.mat.color.set(standby ? '#544d46' : done ? '#8f877e' : '#ffffff');
    face.mat.color.set(standby ? '#777777' : '#ffffff');
    caps.forEach((m, i) => m.material.color.set(i < next ? green : i === next ? amber : '#525a5b'));
    face.map.needsUpdate = true;
  }
  return { group, show };
}
