// The guard starts facing west. The court is the limestone doorway;
// the Lobby behind the guard repeats the brass fan in the Restrooms.
// Millimetres from the centre of the office, not from a door hinge.
import * as T from 'three';
import { form } from './pressed-metal.js';
import { inlaidDoor, panelCeiling, trimMaterial } from './small-room.js';

const sides = [-1, 1], west = Math.PI / 2;
const shadow = 0x241d1b, oak = 0x563124, walnut = 0x794831, rail = 0x996343;
const bronze = 0x71452a, brass = 0xc39454, gold = 0xeac888, ink = 0x101b20;
const stone = 0xb8aa90, cream = 0xe1d3b8, cut = 0x756957, recess = 0x453f39;

function courtDoor({ bar, pin, add }) {
  const block = (id, c, x, y, depth, w, h, d) =>
    bar(id, c, x, y, depth-2850, w, h, d, west);
  for (const s of sides) {
    const x = s*805;
    // Return behind each post, raised sole, plinth and stepped capital.
    // Stay outside the full 1400 mm opening, including at the floor.
    block('court return', recess, x, 1143, 70, 207, 2286, 28);
    block('stone foot', cut, x, 170, 92, 200, 340, 35);
    block('plinth face', stone, x, 195, 110, 168, 260, 12);
    block('sole', recess, x, 33, 115, 198, 62, 16);
    for (const y of [344, 2040]) {
      block('stone step', stone, x, y, 104, 204, 34, 40);
      block('fillet', cream, x, y, 126, 204, 10, 8);
    }
    block('pilaster', stone, x, 1192, 92, 178, 1664, 28);
    // Four hollow flutes rather than stripes: a curved cross-section
    // catches the moving beam on opposite sides of each hollow.
    for (const i of [-3,-1,1,3]) {
      const g = new T.PlaneGeometry(30, 1664, 6);
      const p = g.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const t = p.getX(j) / 15;
        p.setZ(j, 10*t*t);
      }
      g.computeVertexNormals();
      add(g.translate(x+i*19, 1192, -2743).rotateY(west), cut, 'stone flute');
    }
    for (let j = -2; j <= 2; j++) block('arris', cream, x+38*j, 1192, 111, 8, 1664, 12);
    block('neck', cut, x, 2074, 103, 176, 34, 30);
    block('abacus', cream, x, 2105, 105, 206, 29, 42);
    block('corner block', stone, x, 2203, 91, 196, 166, 32);
    for (const [radius,depth,c] of [[73,110,cut],[63,116,cream],[46,122,recess],[28,130,brass]]) {
      pin('patera', c, [-2745,2203,-x], [-2850+depth,2203,-x], radius, 24);
    }
    block('plate stop', cut, s*855, 2439, 78, 94, 306, 40);
    block('plate return', cream, s*855, 2439, 106, 29, 306, 16);
  }
  block('architrave', stone, 0, 2196, 83, 1412, 180, 44);
  block('shadow line', recess, 0, 2130, 111, 1410, 16, 18);
  block('lower lip', cream, 0, 2114, 115, 1412, 14, 24);
  block('crown', cut, 0, 2263, 108, 1410, 40, 24);
  for (let i = -8; i <= 8; i++) block('dentil', cream, i*80, 2219, 117, 48, 54, 26);
  block('stone hood', stone, 0, 2615, 71, 1840, 46, 108);
  block('hood bead', cream, 0, 2639, 83, 1910, 14, 124);
}

function joinery({ bar, pin }) {
  // The blind rolls up above the existing observation window. No bars
  // across the view of the Lobby from the desk or the locker vents.
  for (const s of sides) {
    bar('window stile', oak, s*1550, 1620, -2320, 100, 1200, 60);
    bar('sash bead', brass, s*1515, 1620, -2286, 14, 1200, 12);
    bar('panel edge', walnut, s*1584, 1620, -2283, 42, 1200, 24);
    bar('blind bracket', bronze, s*1542, 2300, -2296, 48, 166, 108);
  }
  bar('pelmet', oak, 0, 2405, -2286, 3270, 53, 128);
  bar('pelmet inlay', brass, 0, 2404, -2218, 3250, 9, 12);
  pin('rolled blind', 0x716147, [-1520,2308,-2286], [1520,2308,-2286], 61, 20);
  bar('blind edge', shadow, 0, 2240, -2228, 3010, 28, 22);
  for (const s of sides) {
    // The shelf, recorder and locker backs are all at the outside edge
    // of the room. Only the projecting rails and stile faces show.
    for (const [y,h,d,c] of [[968,70,45,oak],[1005,16,53,rail],[944,8,49,brass],[372,66,51,walnut]]) {
      for (const k of sides) bar('dado return', c, s*(2850-d/2), y, k*(1628-d/2), d, h, 1444-d);
      if (s === 1) bar('back rail', c, 0, y, 2350-d/2, 5700, h, d);
    }
    for (const k of sides) {
      bar('end panel', oak, s*2837, 670, k*1604, 26, 536, 1396);
      for (const z of [930,1380,1830,2280]) bar('stile', walnut, s*2820, 670, k*z, 18, 530, 46);
      bar('picture rail', walnut, s*2829, 2668, k*1627, 42, 40, 1446);
    }
    bar('picture rail', walnut, 0, 2668, s*2328, 5616, 40, 44);
  }
}

// The clock hangs to the left of the west door, short of the locker
// bank. All its fixed parts share the room trim's draw call.
const dialX = -2850, dialY = 1740, dialZ = 1270;
function dial({ bar, pin }) {
  function boss(id, c, r, from, to) {
    pin(id, c, [dialX+from,dialY,dialZ], [dialX+to,dialY,dialZ], r, 56);
  }
  boss('clock case', shadow, 296, 0, 64);
  boss('brass bezel', brass, 286, 62, 78);
  boss('black ring', ink, 268, 76, 83);
  boss('inside bevel', gold, 251, 81, 86);
  boss('porcelain face', 0xf5e5c5, 242, 84, 88);
  for (let i = 0; i < 60; i++) {
    const a = i*Math.PI/30, major = i%5 === 0, quarter = i%15 === 0;
    const length = quarter ? 66 : major ? 46 : 14, r = 230-length/2;
    bar('clock index', major ? ink : cut, -dialZ+r*Math.sin(a), dialY+r*Math.cos(a),
      dialX+90, quarter ? 24 : major ? 16 : 6, length, 4, west, -a);
  }
  boss('pivot', bronze, 19, 88, 117);
  boss('pivot cap', 0xaa3823, 12, 116, 122);
}

export function buildOfficeShell(parent, room) {
  const material = trimMaterial(room);
  const trim = form('Security trim', material, [0,0,0], p => {
    courtDoor(p);
    inlaidDoor(p.bar, -west, true);
    panelCeiling(p.bar, oak, walnut, brass);
    joinery(p);
    dial(p);
  });
  trim.userData.room = room.id;
  trim.position.set(23, 0, 37.5);
  parent.add(trim);
  function hand(name, depth, width, length) {
    const m = form(name, material, [0,0,0], ({ bar }) => {
      bar('hand', ink, 0, length/2-16, 0, width, length+32, 6);
      bar('spine', bronze, 0, length/2, 4, width/4, length-24, 2);
    });
    m.position.set((dialX+depth)/1000, dialY/1000, dialZ/1000);
    m.rotation.order = 'YXZ';
    m.rotation.y = west;
    m.castShadow = false;
    trim.add(m);
    return m;
  }
  const hour = hand('Security hour', 97, 34, 128), minute = hand('Security minute', 108, 16, 195);
  let last = 0;
  return minutes => {
    if (minutes === last) return;
    last = minutes;
    hour.rotation.z = -minutes*Math.PI/360;
    minute.rotation.z = -(minutes%60)*Math.PI/30;
  };
}
