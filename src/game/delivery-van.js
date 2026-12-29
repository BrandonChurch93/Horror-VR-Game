import * as T from 'three';
import { mulberry32 } from '../core/random.js';
import { form, finish } from './pressed-metal.js';
import { lettering, border } from './repair-labels.js';

// The dock already has a baked van with a half-metre gap under it.
// Fit the metalwork to that shell; don't draw a second body across the
// opening. Millimetres relative to the middle of the south sill.
const sides = [-1, 1], origin = [0, 0, 0];
const rubber = 0x191c22, iron = 0x343c43, pewter = 0x819195, worn = 0xa79b7e;
const paint = 0x394852, rust = 0x774031, cream = 0xdcc599, red = 0x922c27;
const crown = 1.40;

function chassis() {
  const metal = finish(.51, .34);
  metal.emissive.setHex(0x060709);
  return form('H2 · transit van fittings', metal, origin, ({ bar, pin }) => {
    // Seams, drip rail and the sliding cargo door above the opening.
    bar('drip rail', pewter, -900, 2267, 5, 3392, 35, 31);
    bar('channel', iron, -902, 2207, 5, 3380, 72, 11);
    for (const x of [-2540, -938, 730]) {
      bar('seam', rubber, x, 1411, 3, 25, 1706, 9);
      bar('fold', pewter, x + 18, 1411, 6, 12, 1706, 13);
      for (const y of [616, 1052, 1550, 2072]) pin('rivet', worn, [x + 18,y,10], [x + 18,y,18], 8, 8);
    }
    for (const [x,w] of [[-1735,1510],[-92,1596],[1688,1780]]) {
      bar('coach line', rust, x, 1085, 3, w, 86, 9);
      for (const y of [1024,1145]) bar('pinstripe', cream, x, y, 4, w, 8, 10);
    }
    for (const x of [-2190,-1870,-1550,-1230]) {
      bar('pressed rib', paint, x, 1631, 3, 152, 819, 10);
      bar('glint', pewter, x - 78, 1631, 4, 7, 813, 13);
    }
    for (const y of [720,1350,1930]) {
      bar('hinge plate', iron, -2524, y, 13, 121, 71, 24);
      pin('hinge', pewter, [-2540,y-57,27],[-2540,y+57,27],16);
    }
    bar('tail lamp seat', iron, -2407, 846, 7, 136, 258, 23);
    for (const [y, colour] of [[773,red],[846,red],[919,0xdb7b36]]) {
      bar('tail lens', colour, -2407, y, 22, 107, 67, 17);
    }
    bar('cab roof', pewter, 1701, 1965, 7, 1793, 28, 20);
    bar('window seal', rubber, 1750, 1550, -11, 992, 634, 28);
    bar('cab glass', 0x182935, 1750, 1550, -3, 947, 587, 14);
    bar('quarter light', pewter, 2048, 1550, 3, 24, 599, 16);
    bar('window ledge', pewter, 1750, 1232, 3, 1016, 22, 20);
    bar('handle cup', iron, 1136, 1151, 8, 177, 74, 22);
    pin('cab handle', pewter, [1066,1157,29], [1206,1157,29], 16);
    for (const x of [996,2365]) bar('door rebate', rubber, x, 1254, 3, 14, 1344, 11);
    // The nose is the first thing a guard running from the bench sees.
    bar('bumper', iron, 2611, 569, -1050, 41, 132, 2090);
    bar('bumper trim', pewter, 2634, 616, -1050, 9, 17, 2080);
    bar('radiator', rubber, 2605, 923, -1050, 16, 493, 1120);
    for (let i = 0; i < 8; i++) bar('grille', pewter, 2618, 711+i*59, -1050, 24, 13, 1087);
    bar('windshield', 0x1a2d39, 2581, 1550, -1050, 15, 587, 1483);
    bar('window bar', iron, 2591, 1550, -1050, 21, 615, 37);
    for (const s of sides) {
      const z = -1050 + s*791;
      for (const [x,r,c] of [[2611,159,iron],[2622,131,pewter],[2628,117,cream]]) {
        pin('headlamp', c, [x-16,931,z], [x,931,z], r, 24);
      }
      for (let i = -3; i <= 3; i++) bar('lens', worn, 2629, 931, z+i*29, 4, 211-i*i*9, 5);
      bar('rubber stop', rubber, 2621, 575, z, 59, 161, 114);
    }
    for (const x of [-1700,1750]) {
      bar('arch', iron, x, 917, 5, 1020, 35, 24);
      for (const s of sides) bar('arch', iron, x+s*495, 706, 6, 32, 415, 23);
      const disc = (part,c,r,z) => pin(part,c,[x,420,-63],[x,420,z],r,32);
      disc('sidewall', rubber, 399, -12);
      disc('bead', iron, 293, -9);
      disc('rim', pewter, 269, -6);
      disc('well', paint, 239, -3);
      disc('boss', worn, 147, 3);
      disc('hub', iron, 83, 22);
      for (let j = 0; j < 10; j++) {
        const a = j*Math.PI/5, ox = Math.cos(a), oy = Math.sin(a);
        for (const [r,c,radius,z] of [[191,rubber,27,1],[114,iron,13,14]]) {
          const u = x + ox*r, v = 420 + oy*r;
          pin('vent or lug', c, [u,v,-4], [u,v,z], radius, 8);
        }
      }
    }
    // Keep the well clear above the eyes. Frame the two side openings
    // with seams and the underside of the deck, not a view-space mask.
    for (const x of [-1140,-711,707,1148]) {
      bar('crossmember', iron, x, 488, -1050, 61, 32, 2060);
      bar('flange', paint, x, 471, -1050, 87, 8, 2060);
      for (const z of [-1937,-1599,-502,-164]) pin('head', worn, [x,473,z], [x,462,z], 14, 6);
    }
    for (const z of [-1818,-286]) {
      pin('brake line', pewter, [-2240,455,z],[2180,455,z],9);
      for (const x of [-1112,-725,713,1128]) bar('clip', rust, x, 466, z, 16, 47, 31);
    }
    bar('sign rim', worn, 0, crown*1000, 8, 900, 278, 19);
    bar('sign surround', iron, 0, crown*1000, 17, 881, 261, 6);
    for (const s of sides) {
      bar('sill', iron, s*718, 557, 3, 1038, 103, 17);
      bar('polished lip', pewter, s*718, 516, 14, 1038, 12, 11);
      for (let j=0; j<4; j++) bar('reflector', j%2 ? red : cream, s*(915+j*77), 567, 13, 72, 41, 9);
    }
    // A short mechanic's creeper. Its return bar is across the
    // player's body at the same height as either inside squeeze.
    bar('creeper', iron, -143, 59, -1050, 1054, 36, 600);
    for (const s of sides) {
      const z = -1050+s*295;
      bar('side channel', rust, -139, 81, z, 1079, 31, 29);
      for (const x of [-562,306]) pin('castor', rubber, [x,31,z-15],[x,31,z+15],31);
      pin('return mount', pewter,[350,87,z],[350,150,z],14);
      pin('socket', worn,[350,150,z-21],[350,150,z+21],21);
    }
    pin('inside grip', worn,[350,150,-1343],[350,150,-757],13);
  });
}

// Draw the faded museum transfer once. It is paint, not a second
// illuminated instruction competing with the HIDE / CLOSED plate.
function transfer(root) {
  const { g, mesh, mat } = lettering(root).plate(1180, 358, 1.902, .012);
  mesh.position.x = -.085;
  mesh.name = 'H2 · collections transfer';
  const random = mulberry32(218);
  g.fillStyle = '#e2cab0';
  g.font = 'bold 197px Georgia, serif';
  g.letterSpacing = '22px';
  g.fillText('MUSEUM', 604, 121, 1144);
  g.font = 'bold 68px Arial, sans-serif';
  g.letterSpacing = '13px';
  g.fillText('COLLECTIONS TRANSIT', 598, 281, 1134);
  for (const y of [212,339]) g.fillRect(16, y, 1148, 5);
  for (let i=0; i<3750; i++) g.clearRect(random()*1180,random()*358,random()*4,1+random()**6*29);
  mesh.material = finish(.75,.08);
  mesh.material.vertexColors = false;
  mesh.material.map = mat.map;
  mesh.material.alphaTest = .38;
  mat.dispose();
}

function barricade(grain) {
  const wood = finish(.87, .02);
  wood.emissive.setHex(0x0c0806);
  const fence = form('H2 · nailed packing boards', wood, origin, ({ bar, pin }) => {
    for (const x of [-1155,-205,1205]) {
      bar('upright', 0x876142, x, 305, -55, 102, 610, 71);
      bar('clamp', iron, x, 516, 14, 115, 156, 26);
    }
    for (const [y,c] of [[87,0xbf9061],[250,0xa97046],[413,0xd3a370]]) {
      bar('plank', c, 25,y,2, 2490,155,44);
      for (const x of [-1155,-205,1205]) for (const s of sides)
        pin('nail', iron,[x+s*22,y+s*43,21],[x+s*22,y+s*43,32],10,8);
    }
    for (const x of [-591,616]) for (const s of sides) {
      const z = s*14+44;
      bar('cross brace', 0x80301e,x,253,z, 1042,76,26, 0,s*.397);
      bar('red paint', 0xde4930,x,253,z+14, 976,45,4, 0,s*.397);
      for (const e of sides) {
        const u = x+e*441, v = 253+e*s*185;
        pin('bolt', iron,[u,v,z+14],[u,v,z+23],12,6);
      }
    }
  });
  if (grain) {
    const p = fence.geometry.attributes.position, uv = [];
    for (let i=0;i<p.count;i++) uv.push(p.getX(i)+p.getZ(i),p.getY(i));
    fence.geometry.setAttribute('uv', new T.Float32BufferAttribute(uv,2));
    wood.map = grain;
  }
  return fence;
}

function route(open) {
  const face = new T.Group();
  face.name = open ? 'H2 · gap between the wheels' : 'H2 · loose crate detour';
  if (open) {
    face.add(form('H2 · low grip', finish(.47,.37), origin, ({bar,pin}) => {
      for (const s of sides) {
        bar('anchor', iron, s*156, 546, 9, 61, 123, 26);
        pin('bolt', worn, [s*156,573,18],[s*156,573,29],11,6);
        pin('lug', worn, [s*126,500,0],[s*189,500,0],24);
      }
      pin('outside grip', cream, [-142,500,0],[142,500,0],13);
    }));
  }
  if (!globalThis.document?.createElement) return face;
  const { g, mesh, mat } = lettering(face).plate(850, 256, .861, .023);
  mesh.name = face.name + ' · marker';
  mat.color.setScalar(.43);
  if (open) {
    // The arrows are two flaked stripes on the cargo door, readable
    // from the end of the lane when the hand itself is out of range.
    mat.alphaTest = .4;
    g.strokeStyle = '#8cdeac'; g.lineWidth = 41;
    for (const y of [28,135]) {
      g.beginPath(); g.moveTo(231,y); g.lineTo(425,y+83); g.lineTo(619,y); g.stroke();
    }
    const random = mulberry32(227);
    for (let i=0; i<680; i++) g.clearRect(224+random()*411,random()*256,2+random()*5,1+random()*3);
  } else {
    border(g,850,256,'#192e2b','#cfa66c');
    g.fillStyle = '#f3dfbc'; g.font = 'bold 108px Arial, sans-serif';
    g.fillText('LOOSE',321,78,552); g.fillText('CRATE',321,184,552);
    g.strokeStyle = '#8cdeac'; g.lineWidth = 34;
    g.beginPath(); g.moveTo(577,128); g.lineTo(783,128);
    g.moveTo(690,45); g.lineTo(782,128); g.lineTo(690,211); g.stroke();
  }
  return face;
}

export function buildDeliveryVan(group, spot, grain) {
  const root = new T.Group(), open = route(true), closed = route(false);
  root.position.set(spot.x, 0, spot.piece.y1);
  root.name = 'H2 · delivery van';
  closed.add(barricade(grain));
  closed.visible = false;
  root.add(chassis(), open, closed);
  if (globalThis.document?.createElement) transfer(root);
  group.add(root);
  return {
    i: spot.i, crown, signWidth: .85,
    block(shut) { closed.visible = shut; open.visible = !shut; },
    state: () => ({ boarded: closed.visible, detour: closed.visible ? 'H1' : null }),
  };
}
