// The change from public galleries to the service wing. Millimetres
// from the wall opposite D11. One draw for the whole turn, no colliders.
import * as T from 'three';
import { CASE_SIGN } from '../core/service-sign.js';
import { COURT_AISLE } from '../core/court-aisle.js';
import { form } from './pressed-metal.js';
import { trimMaterial } from './small-room.js';

const ink = 0x111d23, iron = 0x26383d, enamel = 0x27514e, jade = 0x50786f;
const steel = 0x839691, copper = 0x925435, brass = 0xbf8b48, cream = 0xe5cb90;
const sides = [-1,1];
const origin = [30,0,10.15];

// Painted pinstripes turn twice, clear of the trolley and the fire
// leaves. No arrowheads here: coming back the other way is just as valid.
function paint(p) {
  const sections = [[0,2670,1,0]];
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, x = Math.cos(a), z = Math.sin(a);
    sections.push([610-610*x,2220-610*z,x,z]);
  }
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, x = Math.sin(a), z = Math.cos(a);
    sections.push([5380+620*x,990+620*z,x,z]);
  }
  sections.push([6000,876,1,0]);
  pinstripes(p, sections);

  // From Storage turn west, keeping the stripe in the lane beyond
  // the cleaning cart. Bend south again only after the cupboard.
  // Both lines stop short of the full sweep of the moving doors.
  const west = [[-9000,876,-1,0]];
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, c = Math.cos(a), s = Math.sin(a);
    west.push([-9590+590*c,970+590*s,-c,-s]);
  }
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, c = Math.cos(a), s = Math.sin(a);
    west.push([-20810-690*s,2250-690*c,-s,-c]);
  }
  west.push([-21500,2670,-1,0]);
  pinstripes(p, west);
}

// Each section is the centre of a strip and the unit normal across it
// in the floor plane. Share the same five strokes between rooms.
export function pinstripes({ add }, sections) {
  for (const [lo,hi,tint] of [[-128,-105,brass],[-83,-31,enamel],[-31,31,cream],[31,83,enamel],[105,128,brass]]) {
    const pos = [], idx = [];
    for (const [i,[x,z,nx,nz]] of sections.entries()) {
      for (const d of [lo,hi]) pos.push(x+nx*d,4,z+nz*d);
      const k = 2*i;
      if (k) idx.push(k-2,k-1,k,k-1,k+1,k);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);
    g.computeVertexNormals();
    add(g,tint,'floor paint');
  }
}

// Continue the Lobby inlay from D18. Two opposite quarter circles keep
// both brass edges clear of the casts. Drift to the PA only after the
// last pedestal, finishing at a cross band under the cupboard handle.
export function buildCourtAisle(parent, room, pa) {
  const { arch, entry, angel, aisle, lastCast } = COURT_AISLE;
  const x = angel*1000, z = aisle*1000, end = pa.x*1000, wall = pa.z*1000;
  const inlay = form('Sculpture court · PA inlay', trimMaterial(room), [10000,0,35000], p => {
    const path = [[arch*1000,entry*1000,0,-1]];
    for (let i=0; i<=12; i++) {
      const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
      path.push([x+820*(1-s),entry*1000+820*(1-c),-s,-c]);
    }
    for (let i=0; i<=12; i++) {
      const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
      path.push([x-660*(1-c),z-660*(1-s),-c,-s]);
    }
    const from = lastCast*1000, length = end+128-from;
    for (let i=0; i<=16; i++) {
      const u = i/16, slope = (wall-z)*6*u*(1-u)/length;
      const scale = 1/Math.hypot(1,slope);
      path.push([from+length*u,z+(wall-z)*u*u*(3-2*u),slope*scale,-scale]);
    }
    pinstripes(p, path);
    pinstripes(p, [[end,wall+300,1,0],[end,wall-300,1,0]]);
  });
  inlay.userData.room = room.id;
  inlay.castShadow = false;
  parent.add(inlay);
}

// Coming out of D7, take the aisle between the second and third rack
// from the left, not the dead end against the crates. Run along the back
// wall before bending into D2. Keep the paint inside both thresholds.
function storageLine(p) {
  const sections = [[29820,5000,0,-1]];
  const arc = (x,z,r,west) => {
    for (let i=0; i<=12; i++) {
      const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
      sections.push(west ? [x-r*s,z-r*c,-s,-c] : [x+r*c,z+r*s,-c,-s]);
    }
  };
  arc(26800,7400,2400,true);
  arc(23400,8200,1000,false);
  arc(21550,9750,550,true);
  sections.push([21000,9820,-1,0]);
  pinstripes(p, sections);
}

// Folded steel end guards with a double brass witness mark, repeated
// around the blind corner. The archive cases sit on the actual 600 mm
// shelf pitch and stop short of the tall solid divider in each bay.
function stacks({ bar }, rack) {
  const x = (rack.x0+rack.x1)*500, z = rack.y0*1000;
  for (const s of sides) {
    const end = s < 0 ? z : rack.y1*1000;
    bar('end panel',enamel,x,1200,end+s*3,754,2320,6);
    for (const t of sides) {
      bar('corner iron',iron,x+t*358,1200,end+s*11,54,2348,12);
      bar('corner wear',steel,x+t*378,1200,end+s*18,8,2330,4);
      bar('kick',jade,x,315+t*118,end+s*11,660,23,12);
      bar('marker',brass,x,1550+t*36,end+s*10,660,26,10);
    }
    bar('face',iron,x,945,end+s*9,598,870,6);
    bar('recess',enamel,x,945,end+s*13,546,816,4);
    for (let i=0; i<4; i++) bar('vent',jade,x,1975+i*51,end+s*14,452,17,20);
  }
  // Mix sealed boxes and empty bays. Don't fill the open end sightline
  // with another tall object or change what can be crossed in a chase.
  const bay = Number(rack.id.at(-1));
  for (const s of sides) for (let row=0; row<4; row++) {
    const marks = (bay*3 + row*5 + s + 1) % 7;
    if (marks === 0 || marks === 4) continue;
    const bottom = row ? 600*row : 100, h = 238 + 38*(marks%4);
    const mid = z + 425 + (marks%3)*610, w = 492 + 41*marks;
    const tint = [copper,0x805633,0x69604e,0x405956][marks%4];
    bar('archive case',tint,x+s*194,bottom+h/2,mid,323,h,w);
    bar('rim',iron,x+s*194,bottom+h,mid,341,30,w+16);
    for (const t of sides)
      bar('binding',marks%2 ? iron : jade,x+s*358,bottom+h/2,mid+t*(w/2-65),11,h,28);
    bar('card holder',brass,x+s*360,bottom+h*.63,mid,14,84,143);
    bar('card',cream,x+s*369,bottom+h*.63,mid,5,62,115);
    bar('recessed pull',ink,x+s*360,bottom+h*.27,mid,14,39,156);
  }
}

export function buildStorageAisle(parent, room, furniture) {
  const trim = form('Storage aisle', trimMaterial(room), [24000,0,5000], p => {
    storageLine(p);
    for (const rack of furniture)
      if (['rack_s2', 'rack_s3', 'rack_s4'].includes(rack.id)) stacks(p, rack);
  });
  trim.userData.room = room.id;
  parent.add(trim);
}

// A shallow stamped casing around the enamel arrow. The lower intake
// and paired supply lines lead into the Workshop, not into the gallery.
function intake({ bar, pin }) {
  bar('pressed back',iron,0,1690,19,1810,398,38);
  bar('inner flange',enamel,0,1690,42,1760,362,22);
  for (const s of sides) {
    bar('fold',brass,0,1690+s*178,56,1770,13,16);
    bar('end cap',jade,881*s,1690,48,42,366,24);
    for (const t of sides) pin('bolt',cream,[881*s,1690+132*t,57],[881*s,1690+132*t,68],10,6);
    for (let i=-1; i<=1; i++) {
      const w = i ? 157 : 256;
      bar('flange wing',i ? jade : brass,s*(905+w/2),1690+58*i,23,w,23,28);
    }
  }
  bar('vent casing',iron,0,555,31,1200,602,62);
  bar('vent throat',ink,0,555,66,1100,492,10);
  for (let i=-3; i<=3; i++) {
    bar('louvre',jade,0,555+69*i,76,1096,39,19);
    bar('louvre edge',steel,0,568+69*i,87,1096,7,8);
  }
  for (const s of sides) {
    bar('vent stile',enamel,575*s,555,67,49,520,15);
    bar('vent sill',steel,0,555+s*271,65,1196,14,24);
    bar('grille',iron,320*s,555,95,27,499,11);
    for (const t of sides) pin('screw',brass,[575*s,555+225*t,74],[575*s,555+225*t,84],14,6);
  }
  for (const y of [2160,2250]) {
    pin('supply',copper,[-1260,y,54],[5000,y,54],27);
    for (const x of [-1230,-460,1390,2700,4040,4970]) {
      pin('sleeve',brass,[x-27,y,54],[x+27,y,54],34);
      bar('pipe shoe',iron,x,y,12,79,72,24);
    }
    for (const x of [-1260,5000]) pin('return',copper,[x,y,0],[x,y,54],27);
  }
}

// The red return opposite Storage is a folded leaf, not an exit. Give
// it steel straps, a kick plate and a shallow frame for the enamel map
// arrow. All of it lies within the footprint of the held-open door.
function foldedLeaf({ bar, pin }) {
  const x = -9300, red = 0x833e32, oxblood = 0x552727;
  bar('painted steel',red,x,1050,2636,1380,2080,8);
  bar('kick plate',iron,x,174,2622,1322,270,20);
  bar('sill',steel,x,308,2608,1322,14,9);
  bar('sign back',iron,x,1680,2610,1354,316,44);
  bar('sign seat',oxblood,x,1680,2582,1312,276,12);
  for (const s of sides) {
    bar('brass fold',brass,x,1680+s*139,2577,1316,12,12);
    bar('rolled edge',oxblood,x+s*668,899,2620,33,1160,24);
    bar('panel',oxblood,x+s*302,655,2627,555,518,10);
    bar('pressing',red,x+s*302,655,2619,506,466,6);
    for (const t of sides) {
      const u = x+s*658, y = 1680+t*106;
      pin('sign nut',brass,[u,y,2589],[u,y,2575],11,6);
    }
  }
  for (const y of [1035,1960]) {
    bar('strap',iron,x,y,2614,1356,78,36);
    bar('strap edge',steel,x,y+32,2593,1350,9,6);
    pin('hinge',steel,[x-674,y-86,2596],[x-674,y+86,2596],21,10);
    for (const u of [-570,-510,510,570])
      pin('rivet',brass,[x+u,y,2596],[x+u,y,2586],12,6);
  }
}

// A flush frame opposite the Loading dock and a suspended, double-sided
// indicator over the Antiquities turn. The letters live in door-signs.
function antiquities({ bar, pin }) {
  const dock = -24000, door = (CASE_SIGN.x-origin[0])*1000;
  const mid = (CASE_SIGN.z-origin[2])*1000, y = CASE_SIGN.y*1000, w = CASE_SIGN.halfWidth*1000;
  bar('dock back',iron,dock,1680,2675,1700,364,50);
  for (const s of sides) {
    bar('dock bead',brass,dock,1680+s*157,2641,1620,14,24);
    bar('dock cheek',enamel,dock+s*825,1680,2643,46,352,20);
    for (const t of sides)
      pin('dock bolt',steel,[dock+s*825,1680+t*119,2634],[dock+s*825,1680+t*119,2625],11,6);

    const z = mid+s*604;
    bar('ceiling foot',iron,door,2988,z,150,24,140);
    pin('hanger',steel,[door,y+170,z],[door,2976,z],13,8);
    bar('hanger shoe',brass,door,y+193,z,74,46,88);
    bar('indicator edge',enamel,door,y,mid+s*(w+11),92,330,22);
    bar('indicator rim',iron,door,y+s*174,mid,102,18,2*w+50);
    bar('indicator bead',brass,door,y+s*181,mid,106,7,2*w+56);
  }
}

function skirting({ bar }) {
  // Break the rails at the cupboard, carts, fixed leaves, moving
  // door swings and light switches. No trim behind a hiding place.
  for (const [a,b,side] of [
    [-1360,1510,1],[3100,4510,1],[1280,7510,-1],
    [-22560,-20200,1],[-19000,-15100,1],[-13700,-11480,1],
    [-20040,-10080,-1],[-8520,-6480,-1],
  ]) {
    const z = d => (side > 0 ? 0 : 2700)+side*d, x = (a+b)/2, w = b-a;
    bar('wainscot',enamel,x,568,z(8),w,880,16);
    bar('kick',iron,x,184,z(26),w,190,18);
    bar('kick edge',steel,x,277,z(36),w,18,8);
    bar('rub rail',iron,x,970,z(28),w,109,36);
    bar('lining',jade,x,955,z(48),w,40,8);
    bar('rub strip',brass,x,1000,z(50),w,16,10);
    const n = Math.ceil(w/970);
    for (let i=0; i<=n; i++) {
      const u = a+19+(w-38)*i/n;
      if (side>0 && Math.abs(u)<620) continue;
      bar('joint',iron,u,598,z(20),32,615,10);
      bar('joint lip',jade,u,598,z(26),9,580,4);
    }
  }
}

// Keep all the projecting parts of the lintels above the 2.1 m
// opening. The folded fire leaves already use the wall beside each jamb.
function lintels({ bar }) {
  for (const [x,side] of [[0,-1],[6000,1],[-9000,1],[-21500,-1],[21500,-1]]) {
    const z = d => (side > 0 ? 0 : 2700)+side*d;
    bar('head',iron,x,2202,z(90),1860,194,30);
    bar('rebate',enamel,x,2202,z(109),1710,126,14);
    bar('lintel bead',brass,x,2126,z(117),1816,20,28);
    bar('top rail',iron,x,2628,z(69),1960,51,138);
    bar('top lip',steel,x,2625,z(140),1960,13,12);
    for (const s of sides) {
      bar('tab',jade,x+s*875,2440,z(90),132,300,74);
      bar('tab centre',iron,x+s*875,2440,z(130),90,264,12);
      for (let i=-1; i<=1; i++)
        bar('hazard',brass,x+s*875,2440+i*81,z(139),85,31,10,0,s*.52);
    }
  }
}

export function buildServiceTurn(parent, room) {
  const trim = form('Service turn', trimMaterial(room), [0,0,0], p => {
    paint(p);
    skirting(p);
    intake(p);
    foldedLeaf(p);
    antiquities(p);
    lintels(p);
  });
  trim.userData.room = room.id;
  trim.position.set(...origin);
  parent.add(trim);
}
