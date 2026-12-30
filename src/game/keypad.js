import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RULES_DT } from '../core/time.js';
import { lettering, amber, green, bone, black, border, meter } from './repair-labels.js';

// The four loose keys in armour.py, not a second keypad. The indicator
// above the hand stays readable even when a glove covers the active key.
export function buildKeypad(places) {
  const group = new THREE.Group();
  group.name = 'Armour hall motion keypad';
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {} };
  const first = places[0], last = places.at(-1);
  group.position.set(first.x, (first.y + last.y) / 2, (first.z + last.z) / 2);
  group.rotation.y = THREE.MathUtils.degToRad(first.rot);
  const { plate, hazard } = lettering(group);
  const sign = hazard('KEYPAD', 0.424, -0.027);
  const display = plate(300, 90, 0.235, 0.0075);
  const face = plate(376, 334, -0.008, -0.0025);
  const labels = ['1', '5', '9', 'ENTER'];
  // The fronts lean DOWN. At arm's length a standing guard mostly sees
  // the tops. Wrap each luminous legend over that lip in one draw, just
  // clear of the metal. Only the room's original key drives contact.
  const surface = new THREE.PlaneGeometry(0.016, 0.020);
  const cap = mergeGeometries([
    surface.clone().rotateX(Math.atan2(12, 16)).translate(0, 0.0003, 0.0266),
    surface.rotateX(-Math.PI / 2).translate(0, 0.0083, 0.0226),
  ]);
  const caps = places.map((p, i) => {
    const { g, mesh } = plate(16, 20, p.y - group.position.y, 0);
    mesh.geometry = cap;
    mesh.position.x = group.position.z - p.z;
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 16, 20);
    g.font = '900 18px Arial, sans-serif'; g.fillStyle = black;
    g.fillText(i === 3 ? 'E' : labels[i], 8, 11, 14);
    return mesh;
  });
  function draw(next, count, ticks) {
    const standby = next < 0, done = next === caps.length;
    sign.mat.color.set(standby ? '#544d46' : done ? '#8f877e' : '#ffffff');
    const d = display.g;
    d.fillStyle = black; d.fillRect(0, 0, 300, 90);
    // Plain sequence, not a second row of tappable-looking buttons.
    d.fillStyle = bone; d.font = 'bold 18px Arial, sans-serif';
    d.fillText('RESET CODE', 150, 17);
    d.fillStyle = '#78847f';
    for (const x of [54, 110, 166]) {
      d.beginPath(); d.moveTo(x - 5, 47); d.lineTo(x + 5, 55); d.lineTo(x - 5, 63); d.fill();
    }
    for (const [i, word] of labels.entries()) {
      const x = i === 3 ? 235 : 26 + 56 * i;
      const color = i < next ? green : i === next ? amber : null;
      d.fillStyle = color ?? '#99a3a0';
      d.font = '900 ' + (i === 3 ? 29 : 42) + 'px Arial, sans-serif';
      d.fillText(word, x, 57, i === 3 ? 108 : 36);
      if (i === next) d.fillRect(x - 12, 78, 24, 4);
      caps[i].material.color.set(color ?? (standby ? '#364143' : '#768887'));
    }
    const g = face.g;
    border(g, 376, 334, '#20282b', '#a18f6e');
    g.fillStyle = bone; g.font = 'bold 28px Arial, sans-serif';
    g.fillText('MOTION SENSOR', 188, 36);
    g.fillStyle = done ? green : standby ? bone : amber;
    g.font = '900 40px Arial, sans-serif';
    g.fillText(standby ? 'STANDBY' : done ? 'RESET OK' : 'HOLD ' + labels[next], 188, 89, 305);
    g.fillStyle = black; g.fillRect(104, 115, 168, 88);
    meter(g, 38, 225, 300, ticks, count, done);
    g.fillStyle = done ? green : bone; g.font = 'bold 25px Arial, sans-serif';
    g.fillText(standby ? 'SECURITY' : done ? 'ALL CLEAR' : 'KEY ' + (next + 1) + ' OF 4', 188, 292);
    display.mat.color.set(standby ? '#606060' : '#ffffff');
    face.mat.color.set(standby ? '#888888' : '#ffffff');
    display.map.needsUpdate = face.map.needsUpdate = true;
  }
  let lastKey, lastCount;
  function show(keys, job) {
    group.visible = keys.length === caps.length && keys.every(m => m.body);
    if (!group.visible) return;
    for (let i = 0; i < caps.length; i++) caps[i].position.z = keys[i].out.value;
    const next = !job ? -1 : job.fixedAt >= 0 ? caps.length : keys.findIndex(m => m.out.inTurn);
    const count = job ? Math.round(job.prog / RULES_DT) : 0;
    if (next === lastKey && count === lastCount) return;
    draw(next, count, job ? Math.round(job.secs / RULES_DT) : 16);
    lastKey = next; lastCount = count;
  }
  return { group, show };
}
