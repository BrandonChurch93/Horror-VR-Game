import * as THREE from 'three';
import { border } from '../game/repair-labels.js';

// A single revolving profile for all the outside handholds. The grip
// centre and long axis are the ones used by the hand, not a screen cue.
export function coverGrip() {
  const profile = [];
  const point = (r, y) => profile.push(new THREE.Vector2(r, y));
  point(0, -0.5);
  for (const [r, y] of [[0.49, -0.5], [0.62, -0.478], [0.62, -0.405],
    [0.44, -0.395], [0.44, -0.355], [0.54, -0.349], [0.54, -0.324]]) point(r, y);
  for (let i = 0; i < 12; i++) {
    const y = i * 0.054 - 0.324;
    point(0.47, y + 0.002); point(0.508, y + 0.012);
    point(0.508, y + 0.046); point(0.47, y + 0.051);
  }
  for (const {x, y} of profile.slice(0, 8).reverse()) point(x, -y);
  const g = new THREE.LatheGeometry(profile, 16);
  const p = g.attributes.position;
  const colors = new THREE.BufferAttribute(new Float32Array(p.count * 3), 3);
  for (let i = 0; i < p.count; i++) {
    const h = Math.abs(p.getY(i));
    const k = h > 0.40 || (h < 0.324 && profile[i % profile.length].x < 0.5) ? 0.22 : 1;
    colors.setXYZ(i, k, k, k);
  }
  return g.setAttribute('color', colors);
}

// The legend turns with the actual hinge. The player can approach a
// closed spot before it's near enough for the text prompt. Don't invite
// a pull there; the cross also distinguishes it without relying on red.
export function addCoverPlate(panel) {
  if (!globalThis.document?.createElement) return () => {}; // controller-only simulation
  const maps = new Map();
  function stamp(action, right) {
    const canvas = document.createElement('canvas');
    canvas.width = 360; canvas.height = 500;
    const g = canvas.getContext('2d'), shut = action === 'CLOSED';
    const box = (x, y, w, h, ink) => { g.fillStyle = ink; g.fillRect(x, y, w, h); };
    const type = (text, y, size, ink) => {
      g.fillStyle = ink; g.font = 'bold ' + size + 'px Arial, sans-serif';
      g.fillText(text, 180, y, 252);
    };
    g.textAlign = 'center'; g.textBaseline = 'middle';
    border(g, 360, 500, '#282e2c', '#856f4e');
    const fabric = action === 'SLIDE';
    if (fabric) {
      for (let x = 20; x < 340; x += 40) {
        const fold = g.createLinearGradient(x, 0, x + 40, 0);
        fold.addColorStop(0, '#201d18'); fold.addColorStop(.4, '#615744'); fold.addColorStop(1, '#201d18');
        box(x, 7, 40, 486, fold);
      }
    } else {
      for (let y = 0; y < 4; y++) {
        const top = 60 + y * 24;
        box(61, top, 238, 13, '#101618'); box(61, top, 238, 4, '#625e50');
        box(61, 475 - top, 238, 13, '#101618'); box(61, 475 - top, 238, 4, '#625e50');
      }
    }
    // Brass mountings beside the ends of the grip. A static pattern in
    // the metal avoids grain crawling in stereo when the panel turns.
    for (const y of [135, 336]) {
      const x = right ? 302 : 0;
      box(x, y, 58, 32, '#171714'); box(x, y, 58, 26, '#886437');
      box(x, y + 2, 58, 5, '#d9af70'); box(x, y + 21, 58, 4, '#4c3a23');
    }
    for (let i = 0; i < 1700; i++) box(i * 251 % 358, i * 133 % 499, 1 + i % 4, 1, '#dec89b25');
    box(34, 164, 292, 171, '#101616'); box(38, 168, 284, 161, '#c8aa70');
    box(41, 171, 278, 155, shut ? '#5f221b' : '#0d372f');
    type(shut ? 'CLOSED' : 'HIDE', 219, 76, '#ffedc8');
    box(67, 257, 226, 2, '#b9935e');
    if (shut) {
      g.lineWidth = 11; g.strokeStyle = '#ff9e80'; g.beginPath();
      g.moveTo(158, 272); g.lineTo(202, 313); g.moveTo(202, 272); g.lineTo(158, 313); g.stroke();
    } else if (fabric) {
      // A soft grip goes across the cloth, away from its starting edge.
      g.save(); g.translate(right ? 29 : -29, 0); type(action, 295, 43, '#a3e5c5'); g.restore();
      g.save(); g.translate(right ? 85 : 275, 294); g.scale(right ? -1 : 1, 1);
      g.fillStyle = '#a3e5c5'; g.beginPath();
      for (const [x, y] of [[-23,-6],[0,-6],[0,-19],[23,0],[0,19],[0,6],[-23,6]]) g.lineTo(x,y);
      g.fill(); g.restore();
    } else type(action, 295, 50, '#a3e5c5');
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 0.32, 0.32), toneMapped: false });
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(.995, .995), mat);
  plate.name = 'Hiding place latch';
  panel.add(plate);
  return c => {
    const a = panel.rotation.y;
    const front = Math.sin(a) * c.out2[0] + Math.cos(a) * c.out2[1] > 0;
    const right = (c.kind === 'shut') === front;
    const action = !c.open ? 'CLOSED' : c.kind === 'shut' ? 'PULL' : 'SLIDE';
    const key = action + (right ? 'R' : 'L');
    if (!maps.has(key)) maps.set(key, stamp(action, right));
    if (!mat.map) mat.needsUpdate = true;
    mat.map = maps.get(key);
    plate.position.z = front ? .56 : -.56;
    plate.rotation.y = front ? 0 : Math.PI;
  };
}
