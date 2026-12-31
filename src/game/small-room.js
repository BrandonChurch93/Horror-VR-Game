// Security and Restrooms face one another across the Lobby. Their end
// walls, door openings and ceiling light have the same dimensions (mm).
import * as T from 'three';
import { floorLit, ownStandIns } from '../core/play.js';

const ink = 0x132328, green = 0x254844, jade = 0x456861, lip = 0x859a8d;
const brass = 0xa88350, gilt = 0xd6ba80, bronze = 0x60452c;
const sides = [-1, 1];

export function inlaidDoor(bar, yaw, lobby) {
  // Both ways back to the Lobby have the same fan and gold reveal.
  // The doorway to Paintings has a green frame and pale ribs.
  const edge = lobby ? gilt : lip, body = lobby ? bronze : green;
  const jamb = (part, c, x, y, inset, w, h, d, lean) =>
    bar(part, c, x, y, -2850 + inset, w, h, d, yaw, lean);
  for (const s of sides) {
    jamb('shoe', ink, 802*s, 190, 84, 200, 380, 14);
    jamb('shoe face', body, 802*s, 201, 93, 156, 290, 10);
    jamb('shoe cap', edge, 802*s, 366, 99, 200, 18, 10);
    jamb('arch post', ink, 800*s, 1244, 68, 194, 1728, 20);
    jamb('raised field', body, 800*s, 1244, 80, 153, 1728, 9);
    jamb('fluting', green, 800*s, 1244, 86, 82, 1698, 6);
    for (const i of [-1, 0, 1]) {
      jamb('rib', i ? jade : edge, 800*s + 24*i, 1244, 90, 10, 1520-130*Math.abs(i), 7);
    }
    jamb('reveal', edge, 722*s, 1244, 87, lobby ? 24 : 13, 1728, 20);
    jamb('outer bead', lobby ? brass : jade, 881*s, 1244, 84, 16, 1728, 16);
    jamb('capital', body, 800*s, 2192, 82, 192, 168, 22);
    jamb('lozenge', edge, 800*s, 2192, 98, 95, 95, 12, Math.PI/4);
    jamb('lozenge centre', ink, 800*s, 2192, 106, 60, 60, 8, Math.PI/4);
    jamb('lozenge pin', brass, 800*s, 2192, 112, 28, 28, 6, Math.PI/4);
    // Leave the 1600 x 300 destination plate and the light switch free.
    jamb('sign cheek', green, 852*s, 2410, 78, 87, 266, 22);
    jamb('sign bead', edge, 852*s, 2410, 95, 14, 262, 14);
  }
  jamb('lintel', green, 0, 2192, 69, 1408, 168, 19);
  jamb('head bead', edge, 0, 2120, 87, 1408, 24, 20);
  jamb('frieze', body, 0, 2210, 83, 1408, 54, 12);
  jamb('fillet', edge, 0, 2211, 92, 1372, 10, 8);
  jamb('hood', body, 0, 2610, 74, 1900, 38, 104);
  jamb('hood lip', edge, 0, 2612, 130, 1900, 14, 10);
  if (lobby) {
    for (let i = -3; i <= 3; i++) {
      const h = 170 - Math.abs(i)*34;
      jamb('fan', brass, i*54, 2629+h/2, 42, 36, h, 84);
      jamb('fan edge', gilt, i*54, 2629+h/2, 86, 10, h, 6);
    }
  }
}

export function panelCeiling(bar, dark = green, raised = jade, bead = lip) {
  // One inset border, with the transverse ribs stopping at its edge.
  // Bottom of the cove clears the night lamp's mounting plate at 2900.
  for (const s of sides) {
    for (const [y, w, h, c] of [[2927, 36, 28, raised], [2952, 74, 22, dark], [2980, 124, 36, raised]]) {
      bar('cornice', c, 0, y, s*(2350-w/2), 5700, h, w);
      bar('cornice', c, s*(2850-w/2), y, 0, w, h, 4700-2*w);
    }
    bar('tray rail', dark, 0, 2982, s*1990, 5024, 36, 58);
    bar('tray rail', dark, s*2483, 2982, 0, 58, 36, 3922);
    bar('tray inlay', bead, 0, 2962, s*1990, 4966, 5, 10);
    bar('tray inlay', bead, s*2483, 2962, 0, 10, 5, 3970);
    bar('rib', raised, 0, 2987, s*995, 4908, 26, 32);
    bar('rib', raised, s*1210, 2984, 0, 40, 32, 3922);
    // The live 900 x 250 fitting switches with the room. Its diffuser
    // is still visible from below, even when directly underneath it.
    bar('lamp return', dark, 0, 2958, s*146, 984, 80, 38);
    bar('lamp end', bronze, s*471, 2958, 0, 38, 80, 254);
    bar('lamp bead', brass, 0, 2915, s*146, 980, 8, 24);
    for (const k of sides) bar('lamp clip', bead, k*375, 2950, s*166, 38, 88, 8);
  }
}

export function trimMaterial(room) {
  const material = new T.MeshStandardMaterial({ vertexColors:true, roughness:.57, metalness:.22 });
  material.customProgramCacheKey = () => 'small-room-trim';
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * .056;');
  };
  floorLit(material);
  ownStandIns(material, room.rects);
  return material;
}
