import * as THREE from 'three';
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
  const caps = places.map((p, i) => {
    // Each cap leans forward 12 mm over 16 mm of rise. The legend
    // travels with that face, behind the VR targeting ring.
    const { g, mesh } = plate(15, 19, p.y - group.position.y, 0.027);
    mesh.position.x = group.position.z - p.z;
    mesh.rotation.x = Math.atan2(12, 16);
    g.fillStyle = '#14191c'; g.fillRect(0, 0, 15, 19);
    g.font = 'bold 17px Arial, sans-serif'; g.fillStyle = '#ffffff';
    g.fillText(i === 3 ? 'E' : labels[i], 7.5, 10, 14);
    return mesh;
  });
  function draw(next, count, ticks) {
    const standby = next < 0, done = next === caps.length;
    sign.mat.color.set(standby ? '#544d46' : done ? '#8f877e' : '#ffffff');
    const d = display.g;
    d.fillStyle = black; d.fillRect(0, 0, 300, 90);
    let left = 6;
    for (const [i, word] of labels.entries()) {
      const width = i === 3 ? 114 : 52;
      const color = i < next ? green : i === next ? amber : '#99a3a0';
      d.fillStyle = color; d.fillRect(left, 10, width, 70);
      if (i !== next) { d.fillStyle = black; d.fillRect(left + 3, 13, width - 6, 64); }
      d.fillStyle = i === next ? black : color;
      d.font = '900 ' + (i === 3 ? 28 : 51) + 'px Arial, sans-serif';
      d.fillText(word, left + width / 2, 48, width - 9);
      left += width + 6;
      caps[i].material.color.set(color);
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
    for (let i = 0; i < caps.length; i++) caps[i].position.z = 0.027 + keys[i].out.value;
    const next = !job ? -1 : job.fixedAt >= 0 ? caps.length : keys.findIndex(m => m.out.inTurn);
    const count = job ? Math.round(job.prog / RULES_DT) : 0;
    if (next === lastKey && count === lastCount) return;
    draw(next, count, job ? Math.round(job.secs / RULES_DT) : 16);
    lastKey = next; lastCount = count;
  }
  return { group, show };
}
