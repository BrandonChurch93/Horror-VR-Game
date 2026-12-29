import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { hardware } from './repair-hardware.js';

// The room loader clones the baked wood into world coordinates. Remove
// just the front six courses of the trunk in play. Keep every other
// triangle, normal and light-map coordinate. A different bake or the
// grey museum falls back to the original cover, never a half-cut trunk.
function doorway(wood, h) {
  if (!wood?.index || !h || wood.groups.length) return false;
  const pos = wood.attributes.position, index = wood.index.array;
  const front = new Uint8Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - h.x, y = pos.getY(i), z = pos.getZ(i) - h.z;
    const r = Math.hypot(x, z);
    front[i] = y >= -0.001 && y <= 2.151 && r >= 0.86 && r <= 1.152 && Math.abs(z) < 1.38 * x;
  }
  const keep = [];
  for (let j = 0; j < index.length; j += 3) {
    const a = index[j], b = index[j + 1], c = index[j + 2];
    if (!(front[a] && front[b] && front[c])) keep.push(a, b, c);
  }
  if (index.length - keep.length !== 18 * 6 * 6) return false;
  wood.setIndex(keep);
  return true;
}

const brass = '#c58b46', gold = '#f8cb83', oak = '#603122', dark = '#35211e';
const sides = [-1, 1], tau = Math.PI * 2;
const smooth = THREE.MathUtils.smoothstep;

// Local +X points out to the red carpet. The curved staves are solid
// from inside as well as outside, including when looking straight up.
function lining(root) {
  const p = hardware(root);
  const staves = 21, start = 0.96, span = (tau - 2 * start) / staves;
  for (let i = 0; i < staves; i++) {
    const a = start + (i + 0.5) * span;
    const plank = (r, y, w, tall, depth, ink) => p.add(
      new THREE.BoxGeometry(depth, tall, w).rotateY(-a), ink, r * Math.cos(a), y, r * Math.sin(a));
    plank(1.028, 1.075, 0.227, 2.15, 0.114, [dark, '#43261a', '#503122'][i % 3]);
    plank(0.966, 1.075, 0.067, 2.15, 0.018, '#301b17');
    for (const y of [0.18, 1.94]) plank(0.947, y, 0.204, 0.065, 0.029, '#7c4f31');
  }
  p.barrel(dark, 0, 2.108, 0, 1.078, 0.092, true);
  p.barrel('#49291c', 0, 0.016, 0, 1.088, 0.032, true);
  p.box(oak, 0.86, 0.034, 0, 0.57, 0.068, 1.93);
  p.box(brass, 1.105, 0.068, 0, 0.042, 0.009, 1.88);
  p.box(oak, 0.877, 2.101, 0, 0.624, 0.216, 1.955);
  p.box(dark, 1.196, 2.1, 0, 0.052, 0.194, 1.95);
  for (const y of [1.993, 2.207]) p.box(brass, 1.183, y, 0, 0.12, 0.023, 2.012);
  for (const s of sides) {
    const z = s * 0.909;
    p.box(dark, 0.776, 1.04, z, 0.532, 2.08, 0.15);
    p.barrel(oak, 1.04, 1.03, z, 0.106, 1.99, true);
    for (const y of [0.14, 1.938]) {
      p.barrel(dark, 1.04, y, z, 0.124, 0.17, true);
      for (const k of [-1, 1]) p.barrel(brass, 1.04, y + k * 0.067, z, 0.128, 0.02, true);
    }
    for (const r of [-1, 0, 1]) p.barrel(brass, 1.144 - Math.abs(r) * 0.018, 1.04, z + 0.06 * r, 0.007, 1.67, true);
    for (const k of [-1, 1]) {
      p.box(brass, 1.137, 1.05 + k * 0.104, z, 0.105, 0.062, 0.109);
      p.box(brass, 0.436, 1.32 + k * 0.104, z, 0.066, 0.061, 0.111);
    }
    for (let i = 0; i < 3; i++) {
      const u = s * (0.433 + 0.18 * i);
      p.add(new THREE.BoxGeometry(0.016, 0.087, 0.087).rotateX(Math.PI / 4), brass, 1.228, 2.10, u);
      p.add(new THREE.BoxGeometry(0.018, 0.056, 0.056).rotateX(Math.PI / 4), oak, 1.236, 2.10, u);
      p.add(new THREE.SphereGeometry(0.019, 8, 6), gold, 1.245, 2.10, u);
    }
  }
  const mesh = p.finish('Hollow tree · lining and cornice', { emissive: '#0a0706', roughness: 0.72 });
  floorLit(mesh.material);
  mesh.receiveShadow = true;
}

// A woven border like the runner. Shade the valleys on both faces of
// the cloth so the folds still read after the guard kills the beam.
function velvet() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), w = c.width = 512, h = c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#a42032'; g.fillRect(0, 0, w, h);
  for (const [d, width, ink] of [[0, 10, '#450f1e'], [10, 7, gold], [17, 33, '#531126'], [49, 4, brass], [59, 2, gold]]) {
    g.fillStyle = ink;
    g.fillRect(d, 0, width, h); g.fillRect(0, h - d - width, w, width);
  }
  const leaf = (x, y, a, b, ink) => {
    g.fillStyle = ink;
    g.beginPath(); g.moveTo(x - a, y); g.lineTo(x, y - b); g.lineTo(x + a, y); g.lineTo(x, y + b); g.fill();
  };
  for (let j = 0; j < 32; j++) {
    leaf(33, 31 + j * 31, 11, 14, gold); leaf(33, 31 + j * 31, 5, 7, '#842031');
    if (j < 15) leaf(65 + 31 * j, h - 33, 14, 9, brass);
  }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) {
    const x = 93 + 84 * i, y = 27 + 99 * j + (i % 2) * 49;
    const ink = '#851529';
    leaf(x, y, 5, 24, ink); leaf(x, y, 19, 7, ink); leaf(x, y, 4, 5, '#bd3745');
  }
  const rgb = g.getImageData(0, 0, w, h), rng = mulberry32(15);
  for (let x = 0; x < w; x++) {
    const shade = 0.69 + 0.29 * Math.cos(tau * 5 * x / w);
    for (let y = 0; y < h; y++) {
      const k = shade * (0.88 + 0.21 * rng()) * (y % 3 ? 1 : 0.9);
      const i = 4 * (y * w + x);
      for (let ch = 0; ch < 3; ch++) rgb.data[i + ch] *= k;
    }
  }
  g.putImageData(rgb, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// The same two panels in three poses. Pleats compress sideways under
// the pull. Once inside, the hem falls back but a wide gap stays at the
// eye line, so a glance down either side of the aisle is a real lean.
function folds(pose) {
  const cols = 50, rows = 24, xyz = [], uv = [], tris = [];
  for (const s of sides) for (let j = 0; j <= rows; j++) {
    const v = j / rows, y = 0.078 + v * 1.947;
    const peek = smooth(y, 0.77, 1.32) * (1 - smooth(y, 1.78, 2.075));
    const edge = pose === 'drawn' ? 0.753 : pose === 'inside' ? 0.018 + 0.71 * peek : -0.012;
    for (let i = 0; i <= cols; i++) {
      const u = i / cols, wave = Math.cos(5 * tau * u);
      const z = edge + (0.877 - edge) * u;
      const x = 1.061 - 0.27 * z * z + 0.04 * wave + 0.013 * s + 0.019 * Math.sin(5 * v + u * 4);
      const t = xyz.length / 3;
      xyz.push(x, y + (1 - v) * (0.014 + 0.012 * wave), z * s);
      uv.push(u, v);
      if (i < cols && j < rows) {
        const a = t + 1, b = t + cols + 1;
        if (s > 0) tris.push(t, b, a, b, b + 1, a);
        else tris.push(t, a, b, b, a, b + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(tris); g.computeVertexNormals();
  return g;
}

export function buildHollowTree(group, wood, h) {
  if (!doorway(wood, h)) return null;
  const root = new THREE.Group();
  root.name = 'Hollow tree'; root.position.set(h.x, 0, h.z);
  group.add(root);
  lining(root);
  const g = folds('closed'), poses = [folds('drawn'), folds('inside')];
  for (const k of ['position', 'normal']) g.morphAttributes[k] = poses.map(p => p.attributes[k]);
  const map = velvet();
  const cloth = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
    map, side: THREE.DoubleSide, roughness: 0.96, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.052,
  }));
  cloth.name = 'Hollow tree · split velvet';
  floorLit(cloth.material);
  cloth.receiveShadow = true;
  root.add(cloth);

  // The real hand supplies its fraction before the rules accept the
  // slide. E and trigger-only entry animate from rest. Never close the
  // gap on a head in transit, even if the hand has already let go.
  const weights = cloth.morphTargetInfluences;
  function set(open, peeking) {
    weights[0] = open; weights[1] = peeking;
  }
  let last = 'free', held = 0;
  function show(b, elapsed, caught) {
    const phase = b?.hidden === h.i ? b.phase : 'free';
    if (phase !== last) { held = weights[0]; last = phase; }
    if (phase === 'free') set(0, 0);
    else if (caught) set(1, 0);
    else if (phase === 'hidden') {
      const k = smooth(elapsed, 0, 0.32);
      set(1 - k, k);
    } else {
      const k = Math.max(held, smooth(elapsed, 0, 0.19));
      set(k, phase === 'exiting' ? 1 - k : 0);
    }
  }
  function slide(fraction, inside) {
    const k = inside ? Math.max(fraction, weights[0]) : fraction;
    set(k, inside ? 1 - k : 0);
  }
  return { i: h.i, show, slide, state: () => ({ opening: weights[0], peeking: weights[1] }) };
}
