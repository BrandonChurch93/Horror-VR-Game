import * as T from 'three';
import { mulberry32 } from '../core/random.js';
import { floorLit } from '../core/play.js';
import { form, finish } from './pressed-metal.js';
import { slidingCover } from './sliding-cover.js';

// H9. A porter's cart built on two rear uprights: there is room to
// crawl in from the aisle (+Z) and to see down the hall to the west.
const jade = 0x24514b, edge = 0x678376, shadow = 0x122c2d, tyre = 0x151d23;
const brass = 0xc49558, steel = 0x889a98, red = 0x853928, oak = 0x78502d;
const sides = [-1, 1], smooth = T.MathUtils.smoothstep;
function chassis() {
  const mat = finish(.63, .29);
  mat.emissive.setHex(0x050607);
  return form('H9 · brass and enamel porter frame', mat, [0, 0, 0], ({ bar, pin }) => {
    bar('deck', oak, 0, 1351, 0, 1290, 44, 575);
    for (let j = -3; j <= 3; j++) {
      bar('board', j % 2 ? 0x67482f : 0x503523, j * 178, 1326, 0, 176, 8, 555);
    }
    bar('back panel', shadow, 0, 772, -312, 1312, 1150, 28);
    for (const y of [231, 691, 1288]) {
      bar('rear brace', jade, 0, y, -278, 1220, 45, 47);
      bar('bead', edge, 0, y + 16, -253, 1207, 5, 4);
      for (const x of [-529, -212, 212, 529]) pin('bolt', brass, [x, y, -256], [x, y, -250], 9, 8);
    }
    for (const s of sides) {
      const x = s * 577;
      bar('runner', jade, x, 198, 0, 80, 55, 592);
      bar('kick strip', brass, x, 201, 298, 77, 24, 5);
      pin('pillar', jade, [x, 210, -245], [x, 1334, -245], 37);
      pin('stay', edge, [x, 991, -246], [x, 1323, 145], 16);
      for (const y of [251, 672, 1219, 1272]) pin('collar', brass, [x, y, -245], [x, y + 27, -245], 42);
      for (const z of [-217, 217]) {
        const hub = (name, c, r, w) => pin(name, c, [x, 72, z-w], [x, 72, z+w], r, 20);
        hub('rubber', tyre, 72, 23);
        hub('rim', steel, 51, 24);
        hub('hub', jade, 39, 26);
        hub('axle', brass, 13, 41);
        for (const d of [-32, 32]) bar('fork', steel, x + 8, 110, z + d, 39, 102, 9, 0, -.2);
        pin('swivel', shadow, [x+15, 149, z], [x+15, 179, z], 39);
      }
      bar('socket', shadow, s * 225, 1316, 370, 34, 42, 203);
      bar('brass cap', brass, s * 225, 1317, 416, 36, 44, 18);
      bar('under rail', jade, 0, 1307, s * 248, 1201, 31, 32);
    }
    bar('plate rim', brass, 0, 1300, 481, 598, 182, 19);
    bar('plate bed', shadow, 0, 1300, 492, 587, 171, 6);

    // The two handedness settings grip opposite halves of the same
    // bar. Its angle follows the player's look along the corridor.
    const rail = (u, y) => [-347.56 + .11792 * u, y, 41.27 + .99302 * u];
    pin('inside handle', brass, rail(-282, 700), rail(282, 700), 11);
    for (const s of sides) {
      const end = rail(s * 280, 700);
      pin('offset', steel, end, [-578, 700, end[2]], 11);
      pin('foot', jade, [-578, 216, end[2]], [-578, 700, end[2]], 14);
      pin('knuckle', brass, rail(s * 270, 700), rail(s * 286, 700), 18);
    }
  });
}

// Old cotton duck, with faded inventory stripes, drag marks and a
// stitched lower seam. One texture for the whole continuous sheet.
function linen() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), w = c.width = 1536, h = c.height = 768;
  const g = c.getContext('2d'), rand = mulberry32(905);
  const field = g.createLinearGradient(0, 0, 0, h);
  for (const [y, color] of [[0, '#918369'], [.08, '#c6b996'], [.44, '#ac9d7c'], [.89, '#968568'], [1, '#5f5039']]) {
    field.addColorStop(y, color);
  }
  g.fillStyle = field; g.fillRect(0, 0, w, h);
  for (const x of [121, 443, 1093, 1415]) {
    g.fillStyle = '#6b291f';
    for (const d of [-18, 15]) g.fillRect(x + d, 0, 3, h);
    g.fillRect(x - 9, 0, 18, h);
  }
  for (const y of [h - 67, h - 43, h - 38]) {
    g.fillStyle = '#572f26'; g.fillRect(0, y, w, y === h - 67 ? 18 : 3);
  }
  g.fillStyle = '#423827';
  for (let x = 0; x < w; x += 7) g.fillRect(x, h - 12, 4, 2);
  g.fillStyle = '#563f2e';
  for (const x of [230, 1216]) {
    g.font = 'bold 82px serif'; g.fillText('09', x, 435);
    g.fillRect(x, 369, 83, 4); g.fillRect(x, 448, 83, 4);
  }
  for (let i = 0; i < 78; i++) {
    const x = rand() * w, y = Math.pow(rand(), .52) * h, r = 7 + rand() * 86;
    const stain = g.createRadialGradient(x, y, 1, x, y, r);
    stain.addColorStop(0, '#4b290b48'); stain.addColorStop(.73, '#3b1c0c1c'); stain.addColorStop(1, '#36270e00');
    g.fillStyle = stain; g.fillRect(x - r, y - r, 2*r, 2*r);
  }
  // One smeared, downwards handprint. No decal floating over a fold.
  g.save(); g.translate(965, 416); g.rotate(.23);
  for (let i = 0; i < 800; i++) {
    g.fillStyle = 'rgba(56,28,19,' + (.02 + rand() * .08) + ')';
    const k = i % 5;
    g.fillRect((k - 2) * 17 + rand() * 11, -[51, 92, 102, 88, 62][k] + rand() * 49, 1 + rand()*3, rand()*115);
    g.fillRect(-33 + rand() * 62, -18 + rand()*42, 2, 15 + rand() ** 5 * 152);
  }
  g.restore();
  const pixels = g.getImageData(0, 0, w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = (x + y*w) * 4;
    const weave = (.91 + .18 * rand()) * (x % 3 ? 1 : .9) * (y % 4 ? 1 : .93);
    for (let i = 0; i < 3; i++) pixels.data[k+i] *= weave;
  }
  g.putImageData(pixels, 0, 0);
  const texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace; texture.anisotropy = 4;
  return texture;
}

// Travel from the wall round both ends of the trolley. Two morphs
// draw up the skirt, then let it sag at the edges of the opening.
function skirt(mode) {
  const pos = [], uv = [], color = [], index = [];
  const cols = 160, rows = 18;
  for (let i = 0; i <= cols; i++) {
    const u = i / cols, s = u < .5 ? -1 : 1, d = Math.abs(2*u-1);
    const x = s * Math.min(.658, 1.316 * d);
    const z = .322 - Math.max(0, d - .5) * 1.288;
    const edge = smooth(d, .474, .526);
    const peak = .018 * Math.cos(u * Math.PI * 20);
    const closed = .181 + peak + .035 * Math.sin(42*u) + .047 * Math.cos(17*u);
    const peek = smooth(u, .006, .078) * (1 - smooth(u, .697, .905));
    const hem = mode === 'closed' ? closed : mode === 'open' ? 1.275 + peak
      : closed + (1.216 + peak + .029 * Math.sin(36*u) - closed) * peek;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows, bottom = 1 - v;
      const a = 46 * Math.PI * u + bottom * (.82 * Math.sin(37*u) + .45 * Math.cos(17*u));
      const ripple = .8 * Math.sin(a) - .26 * Math.cos(2*a) + .16 * Math.sin(11*v + 29*u);
      const gather = mode === 'closed' ? 0 : (mode === 'open' ? 1 : peek) * .017 * Math.sin(27*v + 21*u);
      const bulge = .026 * ripple * Math.sqrt(bottom) + .007 * bottom + gather - .017 * v ** 10;
      const y = hem + v * (1.389 - hem);
      const n = pos.length / 3;
      pos.push(x + edge * s * bulge, y, z + (1 - edge) * bulge);
      uv.push(u, v);
      const occlusion = .79 + .21 * ripple - .12 * Math.pow(v, 12);
      color.push(occlusion, occlusion, occlusion);
      if (i < cols && j < rows) {
        const m = n + rows + 1;
        index.push(n, m, n+1, n+1, m, m+1);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(color, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index); g.computeVertexNormals();
  return g;
}

export function buildSheetedTrolley(group, h) {
  if (!h?.piece) return null;
  const root = new T.Group();
  root.name = 'H9 sheeted trolley';
  root.position.set(h.x, 0, h.z);
  const metal = chassis();
  const map = linen(), mat = new T.MeshStandardMaterial({
    map, side: T.DoubleSide, roughness: .96, vertexColors: true,
    emissiveMap: map, emissive: 0xffffff, emissiveIntensity: .047,
  });
  floorLit(mat);
  const g = skirt('closed'), poses = [skirt('open'), skirt('peek')];
  for (const k of ['position', 'normal']) g.morphAttributes[k] = poses.map(p => p.attributes[k]);
  const cloth = new T.Mesh(g, mat);
  cloth.name = 'H9 · gathered dust sheet';
  const cap = new T.Mesh(new T.BoxGeometry(1.32, .029, .645, 8, 1, 4), mat);
  cap.position.y = 1.384;
  const rgb = [];
  for (let i = 0; i < cap.geometry.attributes.position.count; i++) rgb.push(.82, .82, .82);
  cap.geometry.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
  const st = cap.geometry.attributes.uv;
  for (let i = 0; i < st.count; i++) st.setXY(i, .25 + .5 * st.getX(i), .82 + .17 * st.getY(i));
  const loop = form('H9 · canvas lift', metal.material, [0, 0, 0], ({ bar, pin }) => {
    pin('grip', brass, [-145, 0, 400], [145, 0, 400], 12);
    for (const s of sides) {
      const x = s * 137;
      bar('webbing', red, x, 0, 354, 41, 99, 10);
      pin('strap', brass, [x, 0, 295], [x, 0, 400], 12);
      pin('boss', brass, [x, 0, 356], [x, 0, 364], 24);
      for (const y of [-38, 38]) pin('rivet', steel, [x, y, 354], [x, y, 362], 5, 8);
    }
  });
  for (const m of [metal, cloth, cap, loop]) {
    m.userData.room = 'corridor'; m.receiveShadow = true;
    root.add(m);
  }
  group.add(root);
  const cover = slidingCover(h, cloth.morphTargetInfluences);
  function show(b, elapsed, caught) {
    cover.show(b, elapsed, caught);
    const [open, peek] = cloth.morphTargetInfluences;
    loop.position.y = .8 + open * .51 + peek * .466;
  }
  show(null);
  return { i: h.i, show, state: cover.state };
}
