// Restrooms, opposite the basins. Millimetres in H23's frame, +Z into
// the aisle. Only the centre opens; the two locked bays, end panels and
// pilasters are one fixed mesh over the retained rest_wood shell.
import * as T from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { form } from './pressed-metal.js';

const ink = 0x102328, enamel = 0x254844, jade = 0x426965, lip = 0x81978a;
const bronze = 0x60452c, brass = 0xae834b, gilt = 0xd6ba80, iron = 0x464d4b;
const sides = [-1, 1], pitch = 3800 / 3;

// The same finish on the swinging panels and the fixed surrounds.
// Project the streaks onto each piece in its own space so they follow
// the swing. Let the worn ridges keep some colour with the beam off.
function glaze() {
  const random = mulberry32(0x57a11), data = new Uint8Array(256 * 256);
  for (let i = 0; i < data.length; i++) data[i] = random() * 256;
  const grain = new T.DataTexture(data, 256, 256, T.RedFormat);
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.magFilter = T.LinearFilter;
  grain.minFilter = T.LinearMipmapLinearFilter;
  grain.generateMipmaps = grain.needsUpdate = true;
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .49, metalness: .19 });
  mat.customProgramCacheKey = () => 'rest-stall-glaze';
  mat.onBeforeCompile = shader => {
    shader.uniforms.uStain = { value: grain };
    shader.vertexShader = 'varying vec3 vPanel;\n' + shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvPanel = vec3(position.x + position.z, position.y, normal.y);');
    shader.fragmentShader = 'varying vec3 vPanel; uniform sampler2D uStain;\n' + shader.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float stain = texture2D(uStain, vPanel.xy * vec2(.058, .036)).r;
        float drips = texture2D(uStain, vPanel.xy * vec2(.37, .017)).r;
        float fleck = texture2D(uStain, vPanel.xy * 1.45).r;
        float worn = .60 + .35 * stain + .23 * drips + .22 * fleck;
        diffuseColor.rgb *= worn * (.72 + .28 * smoothstep(.13, .56, vPanel.y + .14 * drips));`)
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        totalEmissiveRadiance = diffuseColor.rgb * (.077 + .034 * vPanel.z);`);
  };
  mat.addEventListener('dispose', () => grain.dispose());
  floorLit(mat);
  return mat;
}

function lockedDoor({ bar, pin, add }, x) {
  // A continuous hasp crosses the shadow line and lands on the jamb.
  // No vertical bar, light or second grip target on either of these.
  bar('shadow line', ink, x, 1050, 700, 720, 1800, 8);
  bar('fixed door', jade, x, 1050, 705, 690, 1770, 7);
  for (const [y, h] of [[575, 676], [1470, 776]]) {
    bar('recess', ink, x, y, 709, 564, h, 5);
    bar('field', enamel, x, y, 712, 516, h-42, 6);
    for (const s of sides) {
      bar('bead', lip, x+s*272, y, 713, 7, h-14, 6);
      bar('bead', lip, x, y+s*(h/2-10), 713, 536, 7, 6);
    }
  }
  // Raked louvres, blind above the waist unlike the centre opening.
  for (let i = 0; i < 6; i++) {
    const y = 433 + 53*i;
    bar('vent', ink, x, y, 716, 371, 31, 4);
    add(new T.BoxGeometry(390, 33, 11).rotateX(-.47).translate(x, y+12, 723), jade, 'louvre');
  }
  for (let i = -2; i <= 2; i++)
    bar('pressed rib', i === 0 ? lip : jade, x+36*i, 1490, 717, 12, 395-83*Math.abs(i), 6);
  for (const y of [202, 1898])
    bar('heel', iron, x, y, 710, 678, 38, 9);
  for (const y of [334, 1680]) {
    bar('strap', iron, x+326, y, 720, 164, 49, 14);
    pin('hinge', lip, [x+360, y-55, 725], [x+360, y+55, 725], 15, 10);
    for (const dx of [266, 388])
      pin('bolt', brass, [x+dx, y, 726], [x+dx, y, 733], 9, 8);
  }
  bar('lock plate', ink, x-205, 1015, 715, 115, 182, 15);
  bar('staple plate', iron, x-413, 1015, 724, 82, 145, 23);
  bar('hasp', lip, x-316, 1015, 738, 247, 52, 10);
  bar('slot', ink, x-394, 1015, 744, 66, 23, 4);
  pin('hinge pin', iron, [x-205, 971, 741], [x-205, 1059, 741], 15, 10);
  for (const dx of [-205, -413]) for (const dy of [-59, 59])
    pin('rivet', brass, [x+dx, 1015+dy, 721], [x+dx, 1015+dy, 740], 8, 8);
  const lock = x-394;
  bar('staple', bronze, lock, 1015, 752, 25, 19, 34);
  add(new T.TorusGeometry(33, 9, 6, 14, Math.PI).translate(lock, 1027, 769), lip, 'shackle');
  for (const s of sides) pin('shackle', lip, [lock+33*s, 968, 769], [lock+33*s, 1027, 769], 9, 8);
  bar('padlock', bronze, lock, 930, 769, 114, 97, 43);
  bar('lock face', brass, lock, 931, 791, 102, 82, 7);
  bar('lock rim', gilt, lock, 962, 796, 102, 5, 4);
  pin('keyhole', ink, [lock, 937, 794], [lock, 937, 797], 11);
  bar('keyhole', ink, lock, 923, 795, 10, 19, 4);
}

function surrounds({ bar, pin }, s) {
  // Leave the raised HIDE plate and the full 720 mm centre cut bare.
  bar('transom', enamel, s*1100, 2025, 705, 1580, 148, 13);
  bar('cornice', jade, s*1100, 2075, 717, 1580, 48, 18);
  bar('inlay', brass, s*1100, 2054, 728, 1580, 10, 6);
  bar('apron', jade, s*1100, 1968, 716, 1580, 24, 14);
  // At full swing the outside grip projects 456 mm from the centre.
  // Leave a dark return between the opening and the first raised edge.
  for (const [x, w] of [[pitch/2+50, 436], [1765, 261]]) {
    const u = s*x;
    bar('divider', enamel, u, 1050, 704, w, 1800, 10);
    bar('reveal', ink, u, 1050, 710, w-96, 1700, 5);
    bar('inset', jade, u, 1050, 714, w-128, 1670, 7);
    for (const k of [-1, 0, 1])
      bar('flute', k === 0 ? lip : enamel, u+k*27, 1050, 719, 11, 1490-140*Math.abs(k), 6);
    const foot = s*(x > pitch ? 1860 : x);
    bar('shoe', iron, foot, 78, 708, 80, 154, 22);
    bar('collar', brass, foot, 133, 720, 91, 18, 10);
  }
  // A stepped brass surround draws the eye to the only open bay.
  bar('pilaster', jade, s*508, 1050, 721, 86, 1800, 26);
  bar('fillet', bronze, s*498, 1050, 735, 48, 1790, 9);
  bar('brass edge', gilt, s*495, 1050, 741, 13, 1774, 5);
  bar('pinstripe', brass, s*523, 1050, 736, 7, 1670, 5);
  for (const y of [220, 1880]) {
    bar('boss plate', bronze, s*520, y, 746, 73, 73, 9, 0, Math.PI/4);
    pin('boss', brass, [s*520, y, 749], [s*520, y, 759], 29, 8);
    pin('cap', gilt, [s*520, y, 758], [s*520, y, 762], 13, 8);
  }
  // The end panel is visible down the length of the aisle on entry.
  bar('end', enamel, s*1902, 1125, -25, 8, 1946, 1444);
  for (const z of [-369, 319]) {
    bar('end reveal', ink, s*1907, 1050, z, 5, 1690, 621);
    bar('end field', jade, s*1911, 1050, z, 6, 1648, 580);
  }
  bar('end cornice', brass, s*1909, 2054, -25, 10, 10, 1444);
}

export function buildStallFront(root) {
  const paint = glaze();
  root.add(form('Middle stall · fixed surround', paint, [0, 0, 0], parts => {
    for (const s of sides) {
      surrounds(parts, s);
      lockedDoor(parts, s*pitch);
    }
  }));
  return paint;
}
