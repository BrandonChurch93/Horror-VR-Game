import * as T from 'three';
import { BODY_HZ } from '../core/time.js';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { animateKnock } from './knock.js';
import { finish, form } from './pressed-metal.js';

// Keep the baked perimeter, concrete and lightmap. Only the nine top
// faces inside the frame in plant.py are replaced by moving steel.
function freeBars(g, grate) {
  const p = g?.attributes?.position, index = g?.index;
  if (!index || !p || g.groups.length || !grate) return false;
  const { x0, x1, y0, y1, h } = grate;
  const inside = k => p.getX(k) > x0 + .05 && p.getX(k) < x1 - .05 &&
    Math.abs(p.getY(k) - h) < .001 && p.getZ(k) > y0 + .049 && p.getZ(k) < y1 - .049;
  const keep = [];
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
    if (!inside(a) || !inside(b) || !inside(c)) keep.push(a, b, c);
  }
  if (index.count - keep.length !== 9 * 6) return false;
  g.setIndex(keep);
  return true;
}

// A guard can trip the plate before a boot reaches the bars. Put the
// inside edge of the paint on the actual knock radius. Two stencils
// face the Service corridor and Staff room, not the player's camera.
function paint(root, radius) {
  if (!globalThis.document?.createElement) return;
  const canvas = document.createElement('canvas'), size = 1024, span = 2 * (radius + .45);
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d'), unit = size / span, r = radius * unit;
  g.translate(size / 2, size / 2);
  const ink = '#1b2020', ochre = '#ffb32f';
  g.beginPath();
  g.arc(0, 0, r + 24, 0, 2 * Math.PI);
  g.lineWidth = 48; g.strokeStyle = ink; g.stroke();
  g.strokeStyle = ochre; g.lineWidth = 4; g.stroke();
  g.fillStyle = ochre;
  for (let i = 0; i < 48; i++) {
    g.rotate(Math.PI / 24);
    g.beginPath();
    g.moveTo(-25, r + 3); g.lineTo(-1, r + 3);
    g.lineTo(24, r + 44); g.lineTo(-1, r + 44); g.fill();
  }
  g.rotate(-Math.PI / 4);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 2; i++) {
    g.fillStyle = ink;
    g.fillRect(-176, r + 22, 352, 109);
    g.strokeStyle = ochre; g.lineWidth = 3; g.strokeRect(-171, r + 27, 342, 99);
    g.fillStyle = ochre; g.font = '900 43px Arial, sans-serif';
    g.fillText('LOOSE GRATE', 0, r + 55, 306);
    g.fillStyle = '#ffebbc'; g.font = 'bold 37px Arial, sans-serif';
    g.fillText('SNEAK', 0, r + 102);
    for (const s of [-1, 1]) g.fillRect(s * 113 - 32, r + 98, 64, 5);
    g.rotate(Math.PI);
  }
  const wear = mulberry32(1107);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 2600; i++) {
    g.rotate(wear() * 6.28);
    g.fillRect(0, r + 65 * wear(), 2 + 11 * wear(), 1 + 2 * wear());
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const mat = new T.MeshStandardMaterial({ map, alphaTest: .45, roughness: .85,
    emissiveMap: map, emissive: 0xffffff, emissiveIntensity: .12 });
  floorLit(mat);
  const hazard = new T.Mesh(new T.PlaneGeometry(span, span), mat);
  hazard.name = 'N11 floor paint';
  hazard.rotation.x = -Math.PI / 2;
  hazard.position.y = .002;
  hazard.receiveShadow = true;
  root.add(hazard);
}

const black = 0x111719, rust = 0x874e2e, grey = 0x495658, silver = 0xa8b6b2;
function seat({bar, pin}) {
  bar('sump', 0x080f12, 0, 3, 0, 1100, 5, 900);
  for (const side of [-1, 1]) {
    bar('lip', rust, 536 * side, 12, 0, 24, 11, 892);
    bar('lip', grey, 0, 12, 433 * side, 1056, 10, 28);
    for (let i = -2; i <= 2; i++) {
      const x = 260 * i, z = 475 * side;
      pin('washer', black, [x,20,z], [x,23,z], 19, 12);
      // One missing bolt at the rattling edge.
      const loose = side === 1 && i === 2;
      pin('nut', loose ? rust : silver, [x,23,z], [x,28,z], 13, 6);
      if (loose) pin('hole', black, [x,28,z], [x,29,z], 8, 8);
    }
  }
  for (let i = -1; i <= 1; i++) bar('brace', grey, 0, 8, 260 * i, 1050, 4, 12);
}

function grateBars({bar, pin}) {
  for (const s of [-1, 1]) {
    bar('angle', grey, 0, 24, 427 * s, 1090, 12, 34);
    bar('edge', silver, 0, 31, 442 * s, 1090, 2, 4);
    for (const x of [-365, 365]) pin('rivet', rust, [x,30,426*s], [x,35,426*s], 10, 8);
  }
  for (let i = -4; i <= 4; i++) {
    const x = i * 116;
    bar('web', black, x, 18, 0, 36, 14, 820);
    bar('tread', i === 3 ? 0x685043 : 0x718180, x, 27, 0, 60, 6, 822);
    bar('worn edge', silver, x - 27, 30, 0, 5, 2, 822);
    for (let k = -3; k <= 3; k++) bar('groove', grey, x, 30, k * 114 + i * 2, 49, 1, 7);
  }
}

export function buildLooseGrate(group, g, maker, grate) {
  if (!freeBars(g, grate)) return null;
  const root = new T.Group();
  root.name = maker.name;
  root.position.set(maker.x, 0, maker.z);
  group.add(root);
  paint(root, maker.knock);
  const metal = finish(.49, .29);
  const bed = form('N11 grating seat', metal, [0,0,0], seat);
  const bars = form('N11 loose grating', metal, [0,24,-427], grateBars);
  bed.castShadow = bars.castShadow = false;
  root.add(bed, bars);
  // The south edge jumps, bounces and settles within the steel clang.
  // A second impact needs a fresh stamp from the night, not a redraw.
  const duration = Math.round(.64 * BODY_HZ);
  const anim = animateKnock({ duration, pose(frame) {
    const t = frame / duration;
    bars.rotation.x = t >= 1 ? 0 : -.095 * (1-t)**3 * Math.abs(Math.sin(4 * Math.PI * t * (1 + t)));
  } }, maker.i);
  return { ...anim, state: () => ({ radius: maker.knock, lift: -Math.sin(bars.rotation.x) * .854 }) };
}
