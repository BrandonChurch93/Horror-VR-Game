// Visitor side of the north wall, in mm from the centre of D16.
// The returns frame the existing opening; nothing spans it below 3.5 m.
import * as T from 'three';
import { form } from './pressed-metal.js';
import { trimMaterial } from './small-room.js';
import { pinstripes } from './service-turn.js';

const ink = 0x102027, enamel = 0x1a393b, jade = 0x34605c, green = 0x5c7a70;
const bronze = 0x744931, brass = 0xb28247, gold = 0xe3c186, ivory = 0xf8e7bb;
const oak = 0x533022, walnut = 0x844c30, red = 0xa34334;
const sides = [-1, 1];

function portal({ bar, pin, add }) {
  for (const s of sides) {
    const x = 1680*s;
    bar('pier', ink, x, 1770, 216, 350, 3540, 58);
    bar('plinth', bronze, x, 270, 245, 348, 540, 74);
    bar('foot', ink, x, 44, 278, 350, 86, 51);
    bar('plinth field', enamel, x, 303, 287, 270, 370, 16);
    bar('plinth panel', jade, x, 307, 296, 196, 302, 8);
    bar('shaft', enamel, x, 1855, 254, 312, 2630, 34);
    bar('reveal', gold, s*1531, 1855, 273, 36, 2630, 34);
    bar('reed', brass, s*1821, 1855, 273, 26, 2630, 28);
    for (let i = -2; i <= 2; i++) {
      const h = 2420 - 155*Math.abs(i);
      bar('flute', i ? jade : brass, x+43*i, 1855, 277, 28, h, 16);
      bar('flute lip', i ? green : gold, x+43*i, 1855, 287, 10, h, 8);
    }
    for (const y of [541, 3170, 3500]) {
      bar('collar', bronze, x, y, 270, 354, 66, 54);
      bar('collar edge', gold, x, y+11, 304, 354, 18, 17);
    }
    bar('capital', jade, x, 3335, 247, 336, 264, 61);
    for (const [r, d, c] of [[117,287,bronze], [101,295,gold], [86,304,ink], [31,319,brass]]) {
      pin('boss', c, [x,3335,270], [x,3335,d], r, 24);
    }
    for (let i = 0; i < 8; i++) {
      const a = i*Math.PI/4;
      bar('petal', gold, x-Math.sin(a)*54, 3335+Math.cos(a)*54, 308, 20, 41, 8, 0, a);
    }
    // Cheeks flank, but never cross, the working 2460 mm route plate.
    bar('tablet end', enamel, s*1542, 3960, 274, 620, 478, 90);
    for (let i = -2; i <= 2; i++)
      bar('tablet fan', i ? brass : gold, s*(1542+i*75), 3960, 326, 34, 342-96*Math.abs(i), 22);
  }
  bar('lintel', bronze, 0, 3616, 244, 3710, 224, 100);
  bar('head bead', gold, 0, 3527, 298, 3690, 31, 28);
  bar('frieze', ink, 0, 3625, 297, 3690, 118, 22);
  for (let i = -14; i <= 14; i++)
    bar('dentil', i%3 ? brass : gold, i*125, 3625, 314, 68, 79, 18);
  bar('sill', brass, 0, 3705, 294, 3760, 44, 72);
  bar('hood', bronze, 0, 4236, 247, 3870, 82, 214);
  bar('hood edge', gold, 0, 4213, 358, 3890, 23, 16);

  // A fluted half sun above the rectangular opening, recalling the fan
  // on the office door. Raked mouldings catch the beam from below.
  const sill = 4277;
  function arc(inner, outer, back, front, colour, name) {
    const segments = 48;
    const g = new T.RingGeometry(inner, outer, segments, 1, 0, Math.PI);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, i <= segments ? back : front);
    g.scale(1, .57, 1).translate(0, sill, 0);
    g.computeVertexNormals();
    add(g, colour, name);
  }
  arc(1, 1770, 165, 168, enamel, 'fan field');
  arc(1770, 1825, 168, 256, brass, 'outer sweep');
  arc(1825, 1880, 256, 150, bronze, 'outer return');
  arc(1590, 1630, 175, 210, gold, 'gilt sweep');
  arc(1630, 1670, 210, 168, bronze, 'inner return');
  for (let i = 1; i < 16; i++) {
    const a = i*Math.PI/16, u = Math.cos(a), v = .57*Math.sin(a);
    const length = Math.hypot(u,v);
    bar('sun ray', i%2 ? brass : green, 969*u, sill+969*v, 183,
      i%2 ? 39 : 22, 1230*length, 32, 0, Math.atan2(-u,v));
  }
  arc(1, 343, 214, 228, gold, 'sun');
  arc(343, 401, 228, 169, bronze, 'sun rim');
}

// Raised ivory type on a fixed ticket-office plaque, not a destination:
// it never switches to the amber used for the next stop.
const type = {
  T: [[0,16,10,16], [5,16,5,0]],
  I: [[1,16,9,16], [5,16,5,0], [1,0,9,0]],
  C: [[10,13,7,16,3,16,0,13,0,3,3,0,7,0,10,3]],
  K: [[0,16,0,0], [10,16,0,7], [4,10,10,0]],
  E: [[10,16,0,16,0,0,10,0], [0,8,8,8]],
  S: [[10,14,8,16,3,16,0,13,0,10,3,8,7,8,10,6,10,3,7,0,2,0,0,2]],
};

function counter({ bar, add, pin }) {
  const x = -5500, y = 2320;
  bar('plaque', bronze, x, y, 187, 2480, 502, 74);
  bar('enamel', ink, x, y, 231, 2420, 452, 22);
  for (const s of sides) {
    bar('ruling', brass, x, y+s*197, 245, 2356, 13, 9);
    bar('plaque pin', gold, x+s*1040, y, 249, 91, 91, 14, 0, Math.PI/4);
    bar('end cap', brass, x+s*1270, y, 198, 60, 322, 96);
  }
  for (const [i, letter] of [...'TICKETS'].entries()) for (const line of type[letter]) {
    for (let k = 2; k < line.length; k += 2) {
      const [a,b,c,d] = line.slice(k-2,k+2);
      bar('letter '+letter, ivory, x+(i-3)*250+(a+c-10)*8, y+(b+d-16)*8, 249,
        38, Math.hypot(c-a,d-b)*16+21, 13, 0, Math.atan2(a-c,d-b));
    }
  }

  // Match the five raised panels already in lobby.glb. All the rails
  // stay under the overhanging oak top, inside its collision footprint.
  bar('rail', walnut, x, 991, 1764, 3720, 96, 47);
  bar('rail bead', brass, x, 1019, 1790, 3690, 14, 11);
  bar('kick plate', bronze, x, 161, 1785, 3680, 84, 12);
  for (let i = -2; i <= 2; i++) {
    const at = x+724*i;
    bar('panel', oak, at, 620, 1774, 588, 611, 10);
    for (const s of sides) {
      bar('inlay', brass, at+s*262, 620, 1782, 12, 542, 9);
      bar('inlay', brass, at, 620+s*265, 1782, 512, 12, 9);
    }
    bar('diamond', walnut, at, 620, 1783, 294, 294, 12, 0, Math.PI/4);
    bar('diamond pin', brass, at, 620, 1791, 88, 88, 9, 0, Math.PI/4);
  }
  // Raised ring around, not under, N27. A strip of unclaimed tickets
  // trails out of the spindle on the clerk's end of the desk.
  for (const [r,R,c] of [[84,98,brass], [98,158,enamel], [158,163,gold]]) {
    const g = new T.RingGeometry(r,R,32).rotateX(-Math.PI/2).translate(x,1102,1400);
    add(g, c, 'bell surround');
  }
  const roll = x-1160;
  bar('dispenser', ink, roll, 1116, 1300, 301, 32, 262);
  for (const s of sides) {
    bar('bracket', bronze, roll+s*118, 1190, 1342, 24, 146, 118);
    pin('spindle', brass, [roll+s*124,1240,1342], [roll+s*146,1240,1342], 28);
  }
  pin('ticket roll', ivory, [roll-94,1240,1342], [roll+94,1240,1342], 104, 24);
  for (const s of sides) pin('paper core', red, [roll+s*94,1240,1342], [roll+s*101,1240,1342], 37);
  const feed = new T.BoxGeometry(188, 6, 125).rotateX(.93).translate(roll,1153,1436);
  add(feed, ivory, 'ticket feed');
  bar('ticket tail', ivory, roll, 1104, 1632, 188, 6, 326);
  for (const s of sides) {
    bar('ink rule', red, roll+s*77, 1108, 1632, 9, 2, 322);
    for (let i = -4; i <= 4; i++) bar('perforation', bronze, roll+i*17, 1108, 1632+s*57, 9, 2, 5);
  }
  for (const z of [1530,1632,1740]) bar('stamp', red, roll, 1109, z, 47, 2, 47, 0);
}

// The gallery stripe divides around the urn, then rejoins before the
// ticket desk. The cross bands terminate the strokes without overlapping
// faces at the forks. No arrows: the same aisle leads back to Paintings.
function courtInlay(p) {
  const east = 34300, west = 27000, z = 32500;
  pinstripes(p, [[39820,z,0,-1], [east+128,z,0,-1]]);
  pinstripes(p, [[west-128,z,0,-1], [20180,z,0,-1]]);
  for (const x of [east, west])
    pinstripes(p, [[x,z+332,1,0], [x,z-332,1,0]]);
  for (const side of sides) {
    const lane = [], fork = z + side*166, aisle = 32600 + side*1760;
    // Horizontal tangents at both ends keep the brass edges continuous.
    function sweep(from, to, a, b) {
      for (let i=0; i<=20; i++) {
        const u = i/20, slope = (b-a)*6*u*(1-u)/(to-from);
        const scale = 1/Math.hypot(1,slope);
        lane.push([from+(to-from)*u, a+(b-a)*u*u*(3-2*u), slope*scale, -scale]);
      }
    }
    sweep(east-128, 30800, fork, aisle);
    sweep(29200, west+128, aisle, fork);
    pinstripes(p, lane);
  }
}

export function buildLobbyShell(parent, room) {
  const trim = form('Lobby trim', trimMaterial(room), [0,0,0], p => {
    portal(p);
    counter(p);
  });
  trim.userData.room = room.id;
  trim.position.set(30, 0, 30);
  const inlay = form('Lobby · court inlay', trim.material, [30000,0,32500], courtInlay);
  inlay.userData.room = room.id;
  inlay.castShadow = false;
  parent.add(trim, inlay);
}
