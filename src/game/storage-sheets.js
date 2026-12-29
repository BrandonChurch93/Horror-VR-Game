import * as T from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { hardware } from './repair-hardware.js';
import { trackedSlide } from './sliding-handles.js';

// In storage.py the fixed swag and its tail have two sides. The five
// figures extend past this height band; keep their original light maps.
function cutSwag(g, h) {
  const p = g?.attributes?.position, index = g?.index;
  if (!p || !index || g.groups.length) return false;
  const onCloth = i => Math.abs(p.getX(i) - h.x) < .7 && p.getZ(i) > h.z + .25 &&
    p.getZ(i) < h.z + .8 && p.getY(i) > .759 && p.getY(i) < 1.581;
  const keep = [];
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i+1), c = index.getX(i+2);
    if (!onCloth(a) || !onCloth(b) || !onCloth(c)) keep.push(a,b,c);
  }
  if (index.count - keep.length !== 72*3) return false;
  g.setIndex(keep);
  return true;
}

const half = .69;
function rack(root) {
  const p = hardware(root), brass = 0xba8b52, iron = 0x2d423f;
  p.box(iron, 0, 1.945, .704, 1.47, .07, .078);
  p.box(brass, 0, 1.949, .752, .637, .202, .026);
  p.box(0x1b2828, 0, 1.949, .773, .622, .188, .024);
  for (const x of [-half, half]) {
    p.barrel(iron, x, .972, .704, .021, 1.944, true);
    p.box(iron, x, .024, .55, .089, .045, .449);
    for (const y of [.153, .946, 1.154, 1.901]) p.barrel(brass, x, y, .704, .028, .042, true);
    for (const y of [.946, 1.154]) p.barrel(iron, x, y, .742, .019, .09);
    // A return to the edge of the figure carries the inside rail.
    for (const y of [1.216, 1.424]) {
      p.barrel(iron, x, y, .54, .012, .35);
      p.barrel(brass, x, y, .383, .024, .034);
    }
    p.barrel(brass, x, 1.945, .704, .034, .102);
  }
  const frame = p.finish('Storage · sheet rack', { metalness: .37, roughness: .54 });
  floorLit(frame.material);
  frame.receiveShadow = true;
}

// The ticking, stitches and hand smear travel with the folds. One atlas
// across both halves so the wear is not mirrored at the centre seam.
function linen() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), w = c.width = 768, h = c.height = 1024;
  const g = c.getContext('2d'), rand = mulberry32(404);
  const field = g.createLinearGradient(0, 0, 0, h);
  for (const [v, ink] of [[0,'#827866'],[.12,'#bbb29b'],[.57,'#aaa28e'],[.92,'#867963'],[1,'#524335']])
    field.addColorStop(v, ink);
  g.fillStyle = field; g.fillRect(0,0,w,h);
  for (let i = 0; i < 96; i++) {
    const x = rand()*w, y = Math.sqrt(rand())*h, r = 12 + rand()*78;
    const stain = g.createRadialGradient(x,y,0,x,y,r);
    stain.addColorStop(0,'#47241248'); stain.addColorStop(1,'#331e1200');
    g.fillStyle = stain; g.fillRect(x-r,y-r,2*r,2*r);
  }
  g.fillStyle = '#34454a';
  for (const x of [36, 344, 424, 732]) {
    for (const d of [-11, 8]) g.fillRect(x+d,0,3,h);
    g.fillRect(x-5,0,10,h);
  }
  for (const y of [30, 47, 960, 979]) g.fillRect(0,y,w,y === 30 || y === 960 ? 11 : 3);
  for (const x of [377,389]) for (let y = 0; y < h; y += 8) g.fillRect(x,y,2,5);
  g.save();
  g.translate(570,304); g.rotate(.24);
  for (let j = 0; j < 740; j++) {
    const k = j%5, length = [50, 84, 96, 85, 67][k];
    g.fillStyle = 'rgba(57,28,17,' + (.014 + rand()*.08) + ')';
    g.fillRect(15*(k-2) + rand()*9, -length + rand()*24, 1+rand()*2, 6+rand()**2*90);
    g.fillRect(rand()*59-27,rand()*32-20,1+rand()*3,13+rand()**6*158);
  }
  g.restore();
  const pixels = g.getImageData(0,0,w,h);
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const grain = (rand()-.5)*22 + (x%3 ? -2 : 5) + (y%4 ? -2 : 6);
    const k = 4*(y*w+x);
    for (let i=0; i<3; i++) pixels.data[k+i] += grain;
  }
  g.putImageData(pixels,0,0);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// The low hem falls back together first. At eye height leave a real
// opening towards the patrol, including the Listener's low head.
function folds(pose) {
  const pos = [], uv = [], tris = [], cols = 40, rows = 24;
  for (const s of [-1,1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= rows; j++) {
      const v = j/rows, peek = T.MathUtils.smoothstep(v, .14, .56);
      const gap = pose === 'pass' ? .504 : pose === 'peek' ? .016 + .377*peek : -.004;
      for (let i = 0; i <= cols; i++) {
        const u = i/cols, x = gap + (half-gap)*u;
        const wave = 10*Math.PI*u + (1-v)*(.64 + .56*Math.sin(9*u + 3*v*s));
        const crest = Math.cos(wave) + .23*Math.sin(2*wave);
        const fall = .012*(1+crest)*(1-v)**4 + .009*Math.sin(11*u+s)*v**6;
        const z = .688 + (.024 + .036*gap)*crest + .013*(1-v)*Math.cos(7*u+v);
        pos.push(s*x, .017 + 1.909*v + fall, z);
        uv.push(.5+s*u/2, v);
        if (!i || !j) continue;
        const b = base + j*(cols+1) + i, a = b-cols-1;
        if (s > 0) tris.push(a-1,a,b, a-1,b,b-1);
        else tris.push(a-1,b,a, a-1,b-1,b);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(tris);
  g.computeVertexNormals();
  return g;
}

export function buildStorageSheets(group, plaster, h) {
  if (group.getObjectByName(h.name) || !cutSwag(plaster,h)) return null;
  const root = new T.Group();
  root.name = h.name;
  root.position.set(h.x,0,h.z);
  group.add(root);
  rack(root);
  const g = folds('shut'), poses = [folds('pass'),folds('peek')];
  for (const key of ['position','normal']) g.morphAttributes[key] = poses.map(p => p.attributes[key]);
  const map = linen();
  const sheet = new T.Mesh(g, new T.MeshStandardMaterial({
    side: T.DoubleSide, map, roughness: .94, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .022,
  }));
  sheet.name = 'Storage · striped dust sheets';
  sheet.receiveShadow = sheet.castShadow = true;
  floorLit(sheet.material);
  root.add(sheet);
  // Keep the cloth up and the ordinary boards in place on closed nights.
  return trackedSlide(root, h, sheet, half, 1.949, { offset: 0 });
}
