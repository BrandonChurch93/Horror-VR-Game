import * as THREE from 'three';
import { RULES_DT } from '../core/time.js';

// Enamel and backlit legends in world space. Millimetre dimensions;
// draw static artwork once, update the rest only on a new repair count.
export const amber = '#ffc15c', green = '#68eca2', bone = '#f6e6c8', black = '#111719';
export function disc(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
export function border(g, w, h, field, edge) {
  g.fillStyle = black; g.fillRect(0, 0, w, h);
  g.fillStyle = edge; g.fillRect(3, 3, w - 6, h - 6);
  g.fillStyle = field; g.fillRect(5, 5, w - 10, h - 10);
  for (const x of [16, w - 16]) for (const y of [16, h - 16]) {
    disc(g, x, y, 6, '#12171b'); disc(g, x, y - 1, 5, '#99896f');
    g.fillStyle = '#34312d'; g.fillRect(x - 4, y - 2, 8, 2);
  }
}

export function meter(g, x, y, width, ticks, paid, complete) {
  g.fillStyle = black; g.fillRect(x, y, width, 38);
  const pitch = (width - 8) / ticks;
  for (let i = 0; i < ticks; i++) {
    g.fillStyle = i < paid ? complete ? green : amber : '#394043';
    g.fillRect(x + 5 + i * pitch, y + 6, pitch - 2.5, 26);
  }
}

export function lettering(group) {
  const put = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  // Draw in millimetres. No DOM, canvas upload or font work per frame.
  function plate(w, h, y, z) {
    const canvas = document.createElement('canvas');
    canvas.width = w * 2; canvas.height = h * 2;
    const g = canvas.getContext('2d');
    g.scale(2, 2);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map, toneMapped: false });
    const mesh = put(new THREE.PlaneGeometry(w / 1000, h / 1000), mat, 0, y, z);
    return { g, mat, map, mesh };
  }

  function hazard(word, y, z) {
    const sign = plate(594, 138, y, z);
    border(sign.g, 594, 138, amber, '#ffd9a3');
    sign.g.fillStyle = black; sign.g.font = '900 100px Arial, sans-serif';
    sign.g.fillText(word, 297, 74, 464);
    for (const x of [27, 537]) for (let i = 0; i < 3; i++) {
      const y = 33 + i * 31;
      sign.g.beginPath();
      sign.g.moveTo(x, y); sign.g.lineTo(x + 30, y - 14);
      sign.g.lineTo(x + 30, y + 3); sign.g.lineTo(x, y + 17); sign.g.fill();
    }
    return sign;
  }
  return { put, plate, hazard };
}

// A small enamel label and a line of lamps. The lamps record the time
// the guard has earned, including when a handle springs back on release.
export function instruction(group, spec, seconds) {
  const { plate } = lettering(group);
  const face = plate(480, 180, spec.y, spec.z), { g, mesh } = face;
  mesh.position.x = spec.x ?? 0;
  const ticks = Math.round(seconds / RULES_DT);
  let last = null;
  function show(job, turn) {
    const done = job?.fixedAt >= 0, live = !!job && !done;
    const count = job ? Math.round(job.prog / RULES_DT) : 0;
    const key = !job ? -1 : done ? -2 : count * 2 + turn;
    if (last === key) return;
    last = key;
    const ink = !job ? bone : done ? green : amber;
    const text = !job ? spec.rest : done ? spec.ok : spec.verbs[turn];
    border(g, 480, 180, '#172123', '#b69462');
    g.fillStyle = ink; g.fillRect(33, 11, 414, 46);
    g.fillStyle = black; g.font = '900 39px Arial, sans-serif';
    const number = live && spec.verbs.length > 1 ? '   ' + (turn + 1) + ' / 2' : '';
    g.fillText(spec.name + number, 240, 36, 392);
    g.fillStyle = ink; g.font = '900 58px Arial, sans-serif';
    g.fillText(text, 240, 95, 426);
    meter(g, 30, 129, 420, ticks, count, done);
    face.mat.color.set(job ? '#ffffff' : '#5b554a');
    face.map.needsUpdate = true;
  }
  return { mesh, show };
}

// The middle stays transparent so the player sees the actual handle.
// A black keyline keeps the same amber mark legible against moonlit glass.
export function gripMark(group, turnLeft = false) {
  const { plate } = lettering(group);
  const { mesh, mat, g } = plate(138, 138, 0, 0);
  mat.alphaTest = 0.4;
  g.lineCap = 'round';
  for (const [ink, width] of [[black, 13], [amber, 7]]) {
    g.strokeStyle = ink; g.lineWidth = width;
    g.beginPath();
    g.arc(69, 69, 49, turnLeft ? 0.1 : 0, turnLeft ? 4.57 : Math.PI * 2);
    g.stroke();
    if (turnLeft) {
      g.lineJoin = 'round'; g.beginPath();
      g.moveTo(76, 8); g.lineTo(57, 20); g.lineTo(72, 38); g.stroke();
    }
  }
  mesh.visible = false;
  return mesh;
}
