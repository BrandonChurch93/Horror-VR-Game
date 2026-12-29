import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { hardware } from './repair-hardware.js';
import { slidingCover } from './sliding-cover.js';

// The baked booth has an outside only. Take out the ten fixed slats,
// including their little returns, but leave both posts, hood, exhaust
// and every light-map coordinate alone. Fail closed on a different bake.
function cutStrips(g) {
  const p = g?.attributes?.position, idx = g?.index;
  if (!p || !idx || g.groups.length || idx.count !== 2094) return false;
  const keep = [];
  for (let i = 0; i < idx.count; i += 3) {
    let front = true;
    for (let j = i; j < i + 3; j++) {
      const k = idx.getX(j), x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      front &&= x >= 30.299 && x <= 32.301 && y >= -0.001 && y <= 2.041 && z >= 7.899 && z <= 7.915;
    }
    if (!front) keep.push(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
  }
  if (idx.count - keep.length !== 72 * 3) return false;
  g.setIndex(keep);
  return true;
}

const iron = '#233035', enamel = '#42595b', rim = '#85958d', brass = '#b47638', yellow = '#efac55';
const sides = [-1, 1];
function finish(parts, name) {
  const mesh = parts.finish('Spray booth · ' + name, { emissive: '#090c10', roughness: 0.57 });
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

// Local -Z faces the aisle. The rear filter is visible on the way in;
// all four inside faces are solid when the player turns around.
function lining(root) {
  const p = hardware(root);
  p.box(iron, 0, 2.073, -0.015, 2.18, 0.054, 1.96);
  p.box(enamel, 0, 1.04, 0.912, 2.16, 2.08, 0.046);
  p.box(iron, 0, 1.14, 0.878, 1.5, 1.33, 0.041);
  for (let i = 0; i < 15; i++) {
    p.add(new THREE.BoxGeometry(1.43, 0.06, 0.039).rotateX(0.48), enamel, 0, 0.576 + i * 0.08, 0.842);
  }
  for (const x of [-0.73, 0, 0.73]) p.box(rim, x, 1.14, 0.811, 0.028, 1.27, 0.036);
  for (const side of sides) {
    p.box(enamel, side * 1.055, 1.033, -0.04, 0.06, 2.066, 1.902);
    for (const z of [-0.94, -0.385, 0.243, 0.861]) p.box(iron, side * 1.01, 1.028, z, 0.057, 2.056, 0.061);
    for (const y of [0.16, 1.94]) p.box(rim, side * 1.007, y, -0.037, 0.05, 0.031, 1.88);
    for (const y of [1.05, 1.32]) {
      const z = y < 1.2 ? -1.018 : -0.385;
      p.box(iron, side * 1.014, y, z, 0.102, 0.313, 0.076);
      for (const dy of [-0.104, 0.104]) p.box(brass, side * 0.975, y + dy, z, 0.061, 0.046, 0.041);
    }
  }
  p.box(iron, 0, 2.05, -0.986, 2.12, 0.123, 0.15);
  p.box(enamel, 0, 2.05, -1.055, 0.609, 0.19, 0.022);
  for (const side of sides) for (let i = 0; i < 7; i++) {
    p.add(new THREE.BoxGeometry(0.049, 0.101, 0.009).rotateZ(-0.4), yellow, side * (0.36 + 0.103 * i), 2.05, -1.063);
  }
  finish(p, 'hood and filter');
  const roll = hardware(root);
  for (let i = 0; i < 20; i++) {
    roll.box(enamel, 0, 0.05 + i * 0.1, -0.993, 2.005, 0.1, 0.028);
    roll.box(iron, 0, 0.015 + i * 0.1, -1.009, 2.005, 0.025, 0.009);
    roll.box(rim, 0, 0.029 + i * 0.1, -1.012, 2.005, 0.004, 0.004);
  }
  return finish(roll, 'roller shutter');
}

// A single atlas: cold blue vinyl with pressed edges, handling grime,
// old overspray and a pair of worn safety stripes at waist level.
function vinyl() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), w = c.width = 1024, height = c.height = 1024;
  const g = c.getContext('2d'), random = mulberry32(507);
  for (let j = 0; j < 8; j++) {
    const x = j * 128;
    const grad = g.createLinearGradient(x, 0, x + 128, 0);
    for (const [at, color] of [[0, '#152b34'], [0.05, '#799795'], [0.08, '#314f56'],
      [0.34, '#436770'], [0.74, '#65878a'], [0.93, '#385962'], [0.96, '#a2b6ac'], [1, '#1a3741']]) {
      grad.addColorStop(at, color);
    }
    g.fillStyle = grad; g.fillRect(x, 0, 128, height);
    g.fillStyle = '#213038'; g.fillRect(x, 0, 128, 40);
    for (const u of [22, 106]) {
      g.fillStyle = '#c4ada0'; g.beginPath(); g.arc(x + u, 32, 4, 0, 2 * Math.PI); g.fill();
    }
    g.fillStyle = '#efb75fb5';
    for (const [y, h] of [[582, 26], [615, 6]]) g.fillRect(x + 9, y, 112, h);
    for (let i = 0; i < 94; i++) {
      g.fillStyle = i % 3 ? '#10232e25' : '#ddede321';
      g.fillRect(x + 6 + random() * 115, random() * height, 0.4 + random() * 2, 4 + random() * 148);
    }
    for (let i = 0; i < 800; i++) {
      const y = random();
      g.fillStyle = ['#dfdac280', '#9d463791', '#253d42a6'][i % 3];
      g.fillRect(x + 3 + random() * 120, 1024 - 972 * y * y, 0.6 + random() * 3, 0.4 + random() * 2);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Individual strips overlap in depth as the carriers slide. Keep their
// width instead of scaling a solid panel. Once the guard has passed, the
// bottoms swing back together and a gap remains at the eyes, not the feet.
function strips(pose) {
  const xyz = [], uv = [], tris = [], rows = 28, cols = 6;
  const smooth = THREE.MathUtils.smoothstep;
  for (const s of sides) for (let n = 0; n < 5; n++) {
    const tile = (s === 1 ? 7 : 4) - n;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows, y = 0.027 + 2.002 * v;
      const peek = smooth(y, 0.68, 1.39) * (1 - smooth(y, 1.82, 2.06));
      const draw = pose === 'open' ? 1 : pose === 'peek' ? 0.94 * peek : 0;
      const start = 0.2 * n + (4 - n) * 0.166 * draw;
      for (let i = 0; i <= cols; i++) {
        const u = i / cols, a = xyz.length / 3, b = a + cols + 1;
        const curl = Math.sin(Math.PI * u);
        const x = start - 0.005 + u * 0.209;
        const z = -0.984 + 0.013 * (1 - u) + 0.006 * s + draw * (4 - n) * 0.028
          + 0.008 * curl + 0.005 * Math.sin(5 * v + n + s);
        xyz.push(s * x, y + (1 - v) * (0.004 * n + 0.009 * curl), z);
        uv.push((tile + 0.008 + u * 0.984) / 8, v);
        if (i < cols && j < rows) {
          if (s > 0) tris.push(a, b, a + 1, b, b + 1, a + 1);
          else tris.push(a, a + 1, b, b, a + 1, b + 1);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(tris);
  g.computeVertexNormals();
  return g;
}

// The two stays telescope to the post on the slide side. They stop at
// the handle so the player can look straight out between the two banks.
function runner(root, inside) {
  const frame = new THREE.Group(), car = hardware(frame), rods = hardware(frame), grip = hardware(frame);
  root.add(frame);
  const label = inside ? 'inside' : 'outside';
  for (const dy of [-0.104, 0.104]) {
    rods.add(new THREE.CylinderGeometry(0.009, 0.009, 1, 10).rotateZ(Math.PI / 2), rim, 0.5, dy, 0.033);
    car.barrel(brass, 0, dy, 0.016, 0.017, 0.043);
    car.box(yellow, 0.023, dy, 0.033, 0.071, 0.032, 0.032);
  }
  car.box(iron, 0.035, 0, 0.033, 0.032, 0.206, 0.033);
  grip.barrel(iron, 0, 0, 0, 0.018, 0.208, true);
  finish(car, label + ' slide');
  const rail = finish(rods, label + ' rails'), bar = finish(grip, label + ' grip');
  function place(x, sign, hand) {
    frame.visible = true;
    frame.position.set(x, inside ? 1.32 : 1.05, inside ? -0.35 : -1.05);
    frame.scale.set(sign, 1, inside ? -1 : 1);
    rail.scale.x = 0.975 - sign * x;
    bar.visible = !hand;
  }
  return { frame, place };
}

export function buildSprayBooth(group, g, h) {
  if (h?.code !== 'H5' || !cutStrips(g)) return null;
  const root = new THREE.Group();
  root.name = h.name; root.position.set(h.x, 0, h.z); group.add(root);
  const shutter = lining(root);
  const geo = strips('closed'), poses = [strips('open'), strips('peek')];
  for (const k of ['position', 'normal']) geo.morphAttributes[k] = poses.map(p => p.attributes[k]);
  const map = vinyl();
  const curtain = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    side: THREE.DoubleSide, roughness: 0.42, map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.055,
  }));
  curtain.name = 'Spray booth · vinyl strips';
  floorLit(curtain.material);
  curtain.receiveShadow = true;
  root.add(curtain);
  const slide = slidingCover(h, curtain.morphTargetInfluences);
  const inside = runner(root, true), outside = runner(root, false);
  function block(shut) {
    shutter.visible = shut;
    curtain.visible = !shut;
  }
  function show(b, elapsed, caught) {
    slide.show(b, elapsed, caught);
    const here = b?.hidden === h.i && b.phase !== 'free';
    inside.frame.visible = outside.frame.visible = false;
    if (!here) outside.place(-0.18, 1, false);
    else if (!caught && b.phase === 'hidden') inside.place(-0.15, -1, false);
  }
  function follow(c, p, panel) {
    const exit = c.mode === 'out', sign = c.way[0];
    if (c.open && !shutter.visible) slide.slide(c.d / c.need, exit);
    (exit ? inside : outside).place(p[0] - h.x, sign, true);
    if (exit) return;
    panel.position.set(p[0] + sign * 0.135, p[1], p[2] + 0.03);
    // The plate marks a slide along its local +X, away from the grip.
    panel.rotation.set(0, sign > 0 ? 0 : Math.PI, 0);
    panel.scale.set(0.17, 0.236, 0.012);
    panel.visible = true;
  }
  block(false);
  show(null);
  return { i: h.i, code: h.code, crown: 2.05, show, follow, block,
    state: () => ({ ...slide.state(), shutter: shutter.visible }) };
}
