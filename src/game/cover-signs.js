import * as THREE from 'three';
import { border } from './repair-labels.js';

// Fixed to the entrance, not the eye or the glove. The two plates have
// different silhouettes as well as colours, including with the torch off.
const W = 512, H = 144;
function enamel() {
  const canvas = document.createElement('canvas');
  canvas.width = W * 2; canvas.height = H;
  const g = canvas.getContext('2d');
  for (const open of [true, false]) {
    g.save();
    g.translate(open ? 0 : W, 0);
    const field = g.createLinearGradient(0, 0, 0, H);
    field.addColorStop(0, open ? '#20614d' : '#84382c');
    field.addColorStop(1, open ? '#092c25' : '#411713');
    border(g, W, H, field, '#c2a16b');
    g.fillStyle = '#e4c488';
    for (const y of [13, H - 15]) g.fillRect(42, y, W - 84, 2);
    g.lineWidth = 13;
    g.strokeStyle = open ? '#83ffc1' : '#ff9986';
    for (const x of [65, W - 65]) {
      g.beginPath();
      if (open) {
        for (const y of [45, 75]) {
          g.moveTo(x - 28, y); g.lineTo(x, y + 21); g.lineTo(x + 28, y);
        }
      } else {
        g.moveTo(x - 24, 47); g.lineTo(x + 24, 97);
        g.moveTo(x + 24, 47); g.lineTo(x - 24, 97);
      }
      g.stroke();
    }
    g.font = 'bold 98px Arial, sans-serif';
    g.letterSpacing = open ? '7px' : '2px';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fff2d4';
    g.fillText(open ? 'HIDE' : 'CLOSED', W / 2, H / 2 + 5, 304);
    g.restore();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// One draw, two finishes, ordinary depth testing. Changing nights only
// changes UVs. Omit the occupied plate entirely, including during the cut.
export function buildCoverSigns(group, count) {
  if (!globalThis.document?.createElement) return () => () => {}; // input-only simulation
  const surface = new THREE.BufferGeometry();
  const points = new THREE.BufferAttribute(new Float32Array(12 * count), 3);
  const uv = new THREE.BufferAttribute(new Float32Array(8 * count), 2);
  const index = new THREE.BufferAttribute(new Uint16Array(6 * count), 1);
  surface.setAttribute('position', points);
  surface.setAttribute('uv', uv);
  surface.setIndex(index);
  const mesh = new THREE.Mesh(surface, new THREE.MeshBasicMaterial({
    map: enamel(), color: new THREE.Color(0.48, 0.48, 0.48), toneMapped: false,
  }));
  mesh.name = 'Hiding place signs';
  group.add(mesh);
  return (i, spot, frame, crown = null, width = null) => {
    const first = 4 * i;
    // Match the backing on the van's sliding door. The two lockers
    // have narrower leaves than the cupboards and stalls.
    const y = crown ?? (spot.posture === 'lie' ? 0.75 : spot.posture === 'crouch' ? 1.15 : 1.52);
    const w = width ? width / 2 : spot.code === 'H22' || spot.code === 'H6' ? 0.23 : 0.29, h = w * H / W;
    // Local +z points into cover: the right edge seen from the aisle is -x.
    const corners = [[w, -h], [-w, -h], [-w, h], [w, h]];
    corners.forEach(([x, dy], j) => {
      const p = new THREE.Vector3(x, y + dy, -0.072).applyMatrix4(frame);
      points.setXYZ(first + j, p.x, p.y, p.z);
    });
    return (open, inside) => {
      const u = open ? 0 : 0.5;
      uv.setXY(first, u, 0); uv.setXY(first + 1, u + 0.5, 0);
      uv.setXY(first + 2, u + 0.5, 1); uv.setXY(first + 3, u, 1);
      index.array.set(inside ? [first, first, first, first, first, first]
        : [first, first + 1, first + 2, first, first + 2, first + 3], 6 * i);
      uv.needsUpdate = index.needsUpdate = true;
    };
  };
}
