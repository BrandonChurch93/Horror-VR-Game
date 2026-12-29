import * as THREE from 'three';
import { HALL_RUNNER, WOOL_HEIGHT } from '../core/hall-runner.js';
import { mulberry32 } from '../core/random.js';

// One strip of wool. Weave the border, stylised leaves and worn central
// path once, rather than drawing a row of separate decals in each eye.
function weave() {
  const canvas = document.createElement('canvas');
  const w = canvas.width = 1664, h = canvas.height = 384;
  const g = canvas.getContext('2d');
  const gold = '#d5a45f', flax = '#f1ce88', plum = '#391423';
  function band(pad, colour) {
    g.fillStyle = colour;
    g.fillRect(pad, pad, w - 2 * pad, h - 2 * pad);
  }
  function diamond(x, y, a, b, colour) {
    g.fillStyle = colour;
    g.beginPath();
    g.moveTo(x - a, y); g.lineTo(x, y - b);
    g.lineTo(x + a, y); g.lineTo(x, y + b);
    g.fill();
  }
  band(0, '#1f1016'); band(4, '#771e29'); band(10, gold);
  band(15, plum); band(39, gold); band(44, '#802023');
  band(48, flax); band(50, '#a52b30');
  for (let i = 0; i < 51; i++) for (const y of [27, h - 27]) {
    diamond(32 + i * 32, y, 14, 9, gold);
    diamond(32 + i * 32, y, 6, 5, '#852023');
  }
  for (let i = 2; i <= 10; i++) for (const x of [27, w - 27]) diamond(x, i * 32, 8, 14, gold);
  for (let i = -3; i <= 3; i++) {
    const x = w / 2 + i * 220, y = h / 2;
    diamond(x, y, 108, 122, '#711529');
    diamond(x, y, 101, 115, '#bf733d');
    diamond(x, y, 97, 111, '#8d2031');
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) {
        diamond(x + side * 86, y + end * 90, 20, 36, '#79172a');
        diamond(x + side * 86, y + end * 90, 10, 21, '#bf733d');
      }
    }
    g.save();
    g.translate(x, y);
    for (let j = 0; j < 8; j++) {
      g.rotate(Math.PI / 4);
      diamond(0, 42, 12, 27, gold);
      diamond(0, 42, 6, 17, plum);
    }
    g.restore();
    diamond(x, y, 22, 22, flax);
    diamond(x, y, 12, 12, plum);
  }
  // Flat pile along the trodden lane, with darker selvages. Keep each
  // thread in the mip chain so the border stays still on a head turn.
  const rng = mulberry32(1912), pixels = g.getImageData(0, 0, w, h);
  for (let y = 0; y < h; y++) {
    const track = 1 - Math.abs(2 * y / h - 1);
    const nap = (y % 3 ? 0.94 : 0.77) + 0.1 * track + 0.07 * rng();
    for (let x = 0; x < w; x++) {
      const j = (y * w + x) * 4;
      const thread = nap * (0.83 + 0.27 * rng() + 0.08 * ((x + y) % 2));
      for (let c = 0; c < 3; c++) pixels.data[j + c] *= thread;
    }
  }
  g.putImageData(pixels, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function buildRunner(group) {
  if (!globalThis.document?.createElement) return;
  const { west, east, north, south } = HALL_RUNNER;
  const map = weave();
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(east - west, south - north),
    new THREE.MeshStandardMaterial({ map, roughness: 1, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.038 }));
  rug.name = 'Great Hall · wool runner';
  rug.rotation.x = -Math.PI / 2;
  rug.position.set((east + west) / 2, WOOL_HEIGHT, (north + south) / 2);
  rug.receiveShadow = true;
  group.add(rug);
}
