// The equestrian display, looking east. The unbroken pedestal still
// stops sight at the height of the original block. The open sculpture
// above it is scenery, not a new obstacle or an extra hiding place.
import * as T from 'three';
import { clearIsland, form } from './pressed-metal.js';
import { trimMaterial } from './small-room.js';
import { pinstripes } from './service-turn.js';
import { buildStandingGuard } from './armour-guard.js';
import { HALL_AISLE, KEYPAD_AISLE, SENTRY_AISLE } from '../core/keypad-aisle.js';

const sides = [-1,1], tau = 2*Math.PI;
const black = 0x14191e, slate = 0x324349, jade = 0x36605c, bronze = 0x825032;
const gold = 0xe2ab5c, gilt = 0xffde98, ochre = 0xb47738, oxblood = 0x731f25, red = 0xcd3534;
const steel = 0x91a8b8, blue = 0x506879, silver = 0xd4e2e6, hide = 0x775342, mane = 0x443234;

function surface(pos, index) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos,3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// Sweep oval sections along a profile in the horse's sagittal plane.
// Each station gives x, height, lateral offset and two radii, in mm.
// Sharing vertices only within a plate leaves a crisp rolled edge
// where the steel meets the next plate.
function sculpture({add, pin}) {
  function sweep(id, tint, stations, n=10) {
    const pos = [], index = [];
    for (const [i,[x,y,z,r,w]] of stations.entries()) {
      const a = stations[Math.max(0,i-1)], b = stations[Math.min(i+1,stations.length-1)];
      const t = Math.atan2(b[1]-a[1], b[0]-a[0]);
      for (let j=0; j<n; j++) {
        const v = tau*j/n, u = r*Math.cos(v);
        pos.push(x-u*Math.sin(t),y+u*Math.cos(t),z+w*Math.sin(v));
        const k = i*n+j, next = i*n+(j+1)%n;
        if (i) index.push(k-n,next-n,k, k,next-n,next);
      }
    }
    const last = (stations.length-1)*n;
    for (let j=1; j<n-1; j++) index.push(0,j+1,j, last,last+j,last+j+1);
    add(surface(pos,index),tint,id);
  }
  function oval(id,tint,x,y,z,rx,ry,rz,angle=0) {
    add(new T.SphereGeometry(1,10,6).scale(rx,ry,rz).rotateZ(angle).translate(x,y,z),tint,id);
  }
  // Foreshorten the far legs; the near foreleg is raised with the
  // pastern bent under it. The other three shoes sit on the cap.
  function leg(z, points, lifted=false) {
    sweep('leg',hide,points.map(([x,y,r]) => [x,y,z,r,r*.84]),8);
    const [x,y] = points.at(-1), [a,b,r] = points.at(-3);
    oval('joint',bronze,a,b,z,r+7,r+14,r);
    const ax = lifted ? -.85 : 0;
    oval('hoof',black,x+14,y-27,z,90,63,69,ax);
    oval('shoe',ochre,x+(lifted?-14:14),y-(lifted?52:67),z,84,17,64,ax);
  }
  leg(155,[[-530,1240,220],[-457,855,144],[-570,574,77],[-506,176,44],[-443,84,58]]);
  leg(-175,[[-624,1240,220],[-700,864,148],[-960,549,80],[-1062,193,46],[-1035,84,60]]);
  leg(164,[[409,1280,185],[352,865,106],[421,550,64],[469,184,46],[529,84,60]]);
  leg(-180,[[424,1260,178],[540,938,112],[878,805,82],[723,490,47],[737,412,56]],true);
  sweep('barrel',hide,[[-948,1202,0,90,110],[-825,1224,0,267,262],[-610,1210,0,335,330],
    [-295,1180,0,320,317],[20,1175,0,347,342],[332,1230,0,382,339],[564,1262,0,290,278],[685,1288,0,93,125]],16);
  for (const s of sides) {
    oval('crupper',blue,-626,1264,s*143,351,322,226,.03);
    oval('breast plate',steel,433,1271,s*138,265,321,219,-.28);
    oval('shoulder boss',gold,484,1244,s*344,96,96,33);
    oval('rose',bronze,484,1244,s*371,59,59,18);
    for (let j=0;j<3;j++) {
      const x = -791+j*123;
      sweep('flank lames',j===1?steel:blue,[[x,1462,s*237,90,41],[x-48,1295,s*341,89,45],
        [x-42,1111,s*313,82,31],[x,1017,s*285,39,18]],8);
      pin('flank rivet',gold,[x-39,1153,s*312],[x-39,1153,s*363],16,8);
    }
  }
  for (const s of [-1,0,1]) {
    sweep('swept tail',s ? mane : hide,[[-800,1362,s*22,77,42],[-1034,1303,s*50,108,67],
      [-1160,1080,s*82,110,61],[-1194+s*44,841,s*87,97,54],[-1314+s*45,650,s*89,58,51],
      [-1440,589+s*66,s*85,6,7]],8);
  }
  // Arch the crest back from the brow; leave daylight between jaw
  // and throat. A contrasting curb and noseband carry the two reins.
  sweep('neck',blue,[[372,1338,0,276,258],[534,1595,0,250,207],[649,1810,0,206,179],
    [763,1989,0,144,141],[924,2001,0,102,107]],14);
  for (let j=0;j<5;j++) {
    const x = 452+j*76, y = 1472+j*118, r = 277-j*29;
    sweep('neck plates',j%2?steel:silver,[[x-27,y-51,0,r-17,r*.85],[x+15,y+27,0,r,r*.84],
      [x+28,y+49,0,r+4,r*.86]],12);
    sweep('rolled edge',ochre,[[x+20,y+36,0,r+6,r*.87],[x+30,y+52,0,r+7,r*.88]],12);
    sweep('mane',mane,[[x-106,y+64,0,73,95],[x-222,y+62,0,65,68],[x-328,y-61,0,6,9]],8);
  }
  sweep('head',hide,[[785,1992,0,98,102],[922,1943,0,200,152],[1036,1823,0,142,119],
    [1156,1676,0,100,95],[1219,1596,0,112,108],[1294,1568,0,53,82]],14);
  sweep('chamfron',steel,[[860,2082,0,70,131],[1018,2010,0,98,161],[1142,1840,0,58,117],
    [1252,1714,0,37,97],[1278,1669,0,12,61]],12);
  pin('face ridge',gilt,[1017,2100,0],[1297,1686,0],16,8);
  for (const s of sides) {
    sweep('ear',steel,[[833,2045,s*81,68,51],[820,2159,s*111,53,38],[847,2281,s*134,4,4]],8);
    oval('eye socket',black,1025,1933,s*147,57,40,20,-.27);
    oval('eye',gold,1030,1931,s*164,24,19,9);
    oval('nostril',black,1244,1627,s*98,30,17,11,-.55);
    pin('cheek strap',gold,[834,2069,s*142],[1158,1579,s*135],13,8);
    pin('noseband',gold,[1149,1586,s*126],[1288,1697,s*71],16,8);
    oval('bit',gilt,1159,1580,s*134,38,38,20);
    pin('rein',ochre,[1159,1580,s*136],[617,1610,s*277],11,6);
    pin('rein',gold,[617,1610,s*277],[75,1940,s*314],11,6);
  }

  // The saddlecloth hangs below the steel. The rider leans forward
  // from the waist, with different silhouettes on the two sides.
  oval('saddle',oxblood,-146,1411,0,425,166,374);
  for (const s of sides) {
    const z = 341*s;
    sweep('saddlecloth',oxblood,[[-183,1459,z*.83,325,76],[-193,1272,z,314,49],
      [-225,922,z*.94,284,32],[-263,753,z*.83,51,16]],10);
    pin('hem',gold,[-505,912,z],[-259,751,z*.86],13,8);
    pin('hem',gold,[46,913,z],[-259,751,z*.86],13,8);
    sweep('riding leg',steel,[[-193,1572,z*.62,123,109],[72,1312,z*1.19,94,86],
      [39,1221,z*1.21,75,73],[-13,983,z*1.16,49,50]]);
    oval('poleyn',silver,78,1310,z*1.23,104,111,90);
    oval('sabatons',blue,43,956,z*1.17,135,63,66,.13);
    pin('stirrup',gold,[-45,902,z*1.23],[109,902,z*1.23],14,8);
    pin('stirrup strap',bronze,[11,917,z*1.38],[-71,1460,z*1.28],13,6);
  }
  sweep('mantle',oxblood,[[-165,2168,0,75,193],[-329,1887,0,77,236],[-569,1662,0,57,236],
    [-896,1588,0,46,172],[-1031,1465,0,7,128]]);
  sweep('cuirass',steel,[[-160,1484,0,105,158],[-147,1632,0,172,224],[-135,1782,0,127,177],
    [-104,1977,0,192,240],[-55,2145,0,177,250],[-44,2214,0,89,146]],14);
  for (let j=0;j<3;j++) {
    const y = 1640+j*65;
    sweep('fauld',j===2?gold:blue,[[-147,y,0,186-13*j,242-16*j],[-141,y+58,0,160-12*j,212-15*j]]);
  }
  for (const s of sides) {
    const z = s*285;
    sweep('arm',blue,[[-81,2138,z*.8,94,81],[-167,1913,z*1.1,74,70],
      [-93,1875,z*1.17,80,75],[63,1934,z*1.26,54,60]]);
    oval('gauntlet',silver,73,1942,z*1.26,78,78,65,.27);
    for (let j=0;j<3;j++)
      oval('pauldron',[blue,gold,silver][j],-86+j*9,2058+j*62,z*.92,154-j*7,94,119-j*5,.11);
  }
  sweep('gorget',gold,[[-33,2195,0,141,172],[-25,2267,0,93,109]]);
  sweep('helm',silver,[[-19,2248,0,88,98],[-15,2340,0,146,137],[-27,2470,0,139,128],
    [-51,2542,0,94,92],[-63,2562,0,39,47]],14);
  oval('visor slit',black,51,2403,0,134,43,149,.04);
  sweep('bevor',blue,[[23,2256,0,80,103],[82,2324,0,124,135],[78,2375,0,119,152]]);
  pin('visor ridge',gilt,[5,2461,-138],[191,2435,-69],13,8);
  pin('visor ridge',gilt,[5,2461,138],[191,2435,69],13,8);
  oval('crest socket',gold,-63,2569,0,57,60,47);
  for (const s of [-1,0,1])
    sweep('falling plume',s ? red : oxblood,[[-59,2572,0,24,25],[-80,2702+s*37,s*33,59,46],
      [-221,2760+s*49,s*64,79,51],[-419,2709+s*63,s*92,78,36],
      [-550,2565+s*65,s*109,61,34],[-706,2511+s*57,s*129,5,5]],8);
  shield(add,72,1941,-425,Math.PI,.94);
  const shaft = x => [x,1942+(x-73)*.63,357];
  pin('lance',gold,shaft(-1310),shaft(1210),23,10);
  pin('grip',bronze,shaft(-63),shaft(136),34,10);
  pin('lance socket',gilt,shaft(1091),shaft(1182),41,10);
  sweep('lance head',silver,[[1166,2631,357,44,38],[1241,2678,357,73,39],[1455,2813,357,3,3]],6);
}

// Low relief built from convex or star-shaped outlines. The same
// eight-pointed sun is visible from Service and on the knight's arm.
function shield(add,x,y,z,yaw,scale,flat=false) {
  const rim = [[0,346],[-263,281],[-249,37],[-218,-91],[-153,-192],[0,-336],[153,-192],[218,-91],[249,37],[263,281]];
  function plate(points,size,depth,rise,tint) {
    const pos = [0,0,depth+rise], idx = [];
    for (const [i,[a,b]] of points.entries()) {
      pos.push(a*size,b*size,depth);
      idx.push(0,i+1,(i+1)%points.length+1);
    }
    if (!flat && points===rim && size===1) {
      const back = pos.length/3;
      pos.push(0,0,-19);
      for (const [a,b] of rim) pos.push(a,b,-12);
      for (let i=1;i<=rim.length;i++) {
        const j = i%rim.length+1;
        idx.push(back,back+j,back+i, i,back+i,j, j,back+i,back+j);
      }
    }
    add(surface(pos,idx).scale(scale,scale,flat ? .12 : scale).rotateY(yaw).translate(x,y,z),tint,'sun shield');
  }
  plate(rim,1,0,36,gold);
  plate(rim,.88,6,38,oxblood);
  const sun = Array.from({length:16},(_,j) => {
    const t = j*tau/16, r = j%2 ? 65 : j%4 ? 143 : 204;
    return [r*Math.cos(t),r*Math.sin(t)];
  });
  plate(sun,1,35,29,gilt);
}

function pedestal({bar,add}) {
  // All four faces of the old 3 m by 2.2 m block remain closed.
  bar('socle',slate,0,875,0,3000,1750,2200);
  for (const [y,h,tint,lip] of [[70,140,black,9],[155,30,ochre,13],[222,85,bronze,6],
    [290,29,gold,12],[1488,22,ochre,8],[1550,84,bronze,12],[1608,24,gilt,15],[1703,94,black,15]])
    bar('moulding',tint,0,y,0,3000+2*lip,h,2200+2*lip);
  for (let i=0;i<4;i++) {
    const yaw = i*tau/4, w = i%2?1100:1500, d = i%2?1500:1100;
    bar('field',black,0,903,d+2,2*w-224,1064,8,yaw);
    bar('enamel',jade,0,903,d+6,2*w-314,991,6,yaw);
    for (const s of sides) {
      const post = s*(w-135);
      bar('pilaster',bronze,post,893,d+6,182,1157,20,yaw);
      for (const a of [-54,0,54])
        bar('fluting',ochre,post+a,894,d+16,20,955,9,yaw);
      for (const y of [366,1420])
        bar('capital',gold,post,y,d+17,214,69,10,yaw);
      for (const y of [451,1356])
        bar('fillet',ochre,s*(w-230)/2,y,d+11,w-230,12,8,yaw);
      for (let j=0;j<3;j++) {
        const reach = w-550-104*j;
        bar('wing',j?ochre:gold,s*(314+reach/2),971-j*114,d+14,reach,40-j*5,10,yaw,s*.15);
      }
    }
    shield(add,Math.sin(yaw)*(d+16),924,Math.cos(yaw)*(d+16),yaw,1.26,true);
  }
}

// Both low cabinets have two pairs of swords. Tilt the blade toward
// the long side of the glass: a horizontal edge vanishes on approach.
// Work along the blade from the guard; all dimensions here are in mm.
function sword({add,pin,bar}, x, y, z, direction, long) {
  const length = long ? 860 : 620, span = long ? 41 : 34;
  const rise = long ? .24 : .18, roll = long ? .73 : .61;
  const pose = new T.Matrix4().makeRotationFromEuler(new T.Euler(
    direction*roll, direction < 0 ? Math.PI : 0, rise, 'YZX'
  )).setPosition(x,y,z);
  const point = (u,v=0,w=0) => new T.Vector3(u,v,w).applyMatrix4(pose).toArray();

  // Separate bevels and a narrow central groove. Keep the ridge hard
  // and taper every face to one point, including the underside.
  const rows = [[0,span,10],[length*.16,span-3,10],[length*.79,span*.64,6]];
  const profile = [[-1,0],[-.72,.77],[-.12,1],[.12,1],[.72,.77],[1,0]];
  for (const side of sides) {
    const tones = [silver,blue,slate,steel,0xf4fafc];
    for (const [i,tint] of tones.entries()) {
      const pos = [], indices = [];
      for (const [u,r,t] of rows) {
        for (const [v,w] of [profile[i],profile[i+1]]) pos.push(u,v*r,side*t*w);
      }
      pos.push(length,0,0);
      for (const [a,b,c] of [[0,2,1],[1,2,3],[2,4,3],[3,4,5],[4,6,5]])
        indices.push(a,side>0 ? b : c,side>0 ? c : b);
      add(surface(pos,indices).applyMatrix4(pose),tint,'sword facet');
    }
    const wing = long ? 133 : 104;
    pin('quillon',gold,point(-7),point(19,side*wing),14,7);
    pin('quillon end',gilt,point(19,side*wing,-17),point(19,side*wing,17),20,8);
  }
  const grip = long ? 184 : 144;
  pin('leather grip',long ? oxblood : jade,point(-grip),point(-10),21,8);
  for (const u of [-grip+12,-grip*.68,-grip*.39,-26])
    pin('grip wire',ochre,point(u-4),point(u+4),23,8);
  for (const [u,r] of [[-grip,40],[0,34]]) {
    pin('hilt',gold,point(u,0,-23),point(u,0,23),r,10);
    pin('hilt inlay',long ? red : blue,point(u,0,-25),point(u,0,25),r*.58,8);
    pin('hilt stud',gilt,point(u,0,-27),point(u,0,27),r*.25,6);
  }
  // The saddles follow the sloping spine. No backing board across
  // the glass: keep sight through the upper part of the case.
  for (const u of [74,length*.69]) {
    const [a,h] = point(u);
    bar('rest foot',bronze,a,459,z,91,20,135);
    bar('rest post',slate,a,(464+h)/2,z,18,h-464,23);
    bar('rest saddle',ochre,a,h-19,z,22,14,86);
  }
}

function swordCase(p, x, z) {
  for (const bay of sides) {
    const centre = x+bay*696;
    p.bar('velvet bed',0x551925,centre,425,z,1320,48,808);
    for (const s of sides) {
      p.bar('bed border',ochre,centre,450,z+s*373,1274,4,9);
      p.bar('bed end',ochre,centre+s*634,450,z,9,4,740);
    }
    sword(p,centre-bay*333,641,z-186,bay,true);
    sword(p,centre+bay*210,606,z+186,-bay,false);
  }
}

// Meet the sentry branch edge-on. Cross the Service stripe at right
// angles, breaking the inlay at both brass edges so it can't flicker.
function toGreatHall(p) {
  const { swords, near, far, arch } = HALL_AISLE;
  const { knight, crossing } = KEYPAD_AISLE;
  const join = r => [(knight-.64)*1000+r*Math.SQRT1_2,(crossing-.64)*1000+r*Math.SQRT1_2,-Math.SQRT1_2,Math.SQRT1_2];
  const start = [[SENTRY_AISLE.x*1000+128,near*1000,0,1]];
  const finish = [join(640+128)];
  const tangent = Math.SQRT2-1;
  for (let i=0; i<=8; i++) {
    const a = i*Math.PI/32, c = Math.cos(a), s = Math.sin(a);
    start.push([swords*1000+640*(s-tangent),near*1000+640*(1-c),-s,c]);
    const b = Math.PI/4-a;
    finish.push([far*1000+1250*(tangent-Math.sin(b)),arch*1000-1250*(1-Math.cos(b)),-Math.sin(b),Math.cos(b)]);
  }
  // Leave room for both outer edges on the inside of the curve.
  start.push(join(640-128-20));
  finish.push([16670,arch*1000,0,1]);
  pinstripes(p,start);
  pinstripes(p,finish);
}

function aisle(p,furniture,metal) {
  const {bar,pin,add} = p;
  // Round the three compass bends with tangent quarter circles. Leave
  // a straight run between the cannon muzzle and the knight's pedestal.
  const { knight, crossing, gap, panel } = KEYPAD_AISLE;
  const path = [[knight*1000,13330,-1,0]];
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
    path.push([knight*1000-640*(1-c),crossing*1000-640*(1-s),-c,-s]);
  }
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
    path.push([gap*1000+640*(1-s),crossing*1000+640*(1-c),-s,-c]);
  }
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
    path.push([gap*1000-950*(1-c),panel*1000-950*(1-s),-c,-s]);
  }
  path.push([896,panel*1000,0,-1]);
  pinstripes(p,path);
  // T into the north brass edge without laying coplanar strips on top
  // of one another. Curl left only after passing the last standing suit.
  const {x, bend, radius, end:door} = SENTRY_AISLE;
  const branch = [[x*1000,panel*1000-128,1,0]];
  for (let i=0; i<=12; i++) {
    const a = i*Math.PI/24, s = Math.sin(a), c = Math.cos(a);
    branch.push([(x-radius*(1-c))*1000,(bend+radius*(1-s))*1000,c,-s]);
  }
  branch.push([door*1000,bend*1000,0,-1]);
  pinstripes(p,branch);
  toGreatHall(p);
  // The first niche faces east. Dress its solid north return, visible
  // through the sentry slit, with the same sun as the mounted knight.
  const end = furniture.find(f => f.id === 'wsuit0');
  if (end) {
    const x = (end.x0+end.x1)*500, z = end.y0*1000;
    for (const s of sides) {
      bar('niche stile',bronze,x+s*327,1010,z-5,22,1810,12);
      bar('niche thread',gold,x+s*327,1010,z-13,6,1808,5);
      for (const y of [1470,1750])
        bar('sign clasp',ochre,x+s*308,y,z-13,43,23,12);
      for (let k=0;k<3;k++) {
        const w = 119-k*27;
        bar('sun ray',k ? ochre : gold,x+s*(157+w/2),1194-k*54,z-7,w,15,9,0,s*.15);
      }
    }
    for (const y of [1469,1751]) bar('sign rail',gold,x,y,z-8,594,9,12);
    shield(add,x,1157,z-9,Math.PI,.54,true);
  }
  for (const f of furniture.filter(o => o.room==='armour' && o.id.startsWith('case_a'))) {
    const x = (f.x0+f.x1)*500, z = (f.y0+f.y1)*500, w = (f.x1-f.x0)*1000, d = (f.y1-f.y0)*1000;
    // Only remove intact blade islands; the rails, glass and separate
    // helmet collection stay in the original room batches.
    if ((f.id==='case_a1' || f.id==='case_a2') && clearIsland(metal,f,.43,152))
      swordCase(p,x,z);
    for (const s of sides) {
      bar('end apron',bronze,x+s*w/2,240,z,9,252,d-78);
      bar('end field',hide,x+s*(w/2+5),240,z,4,207,d-122);
      for (const y of [142,338]) bar('end fillet',ochre,x+s*(w/2+8),y,z,4,9,d-118);
      for (const y of [93,397,988]) {
        const tint = y===397?gold:ochre;
        bar('case rail',tint,x,y,z+s*d/2,w+6,18,8);
        bar('case return',tint,x+s*w/2,y,z,8,18,d);
      }
      for (const u of sides) {
        bar('apron',bronze,x+s*w/4,240,z+u*d/2,w/2-60,252,9);
        bar('apron field',hide,x+s*w/4,240,z+u*(d/2+5),w/2-106,207,4);
        bar('apron plate',ochre,x+s*w/4,240,z+u*(d/2+9),104,104,7,0,Math.PI/4);
        bar('apron centre',oxblood,x+s*w/4,240,z+u*(d/2+13),72,72,4,0,Math.PI/4);
        bar('case corner',bronze,x+s*(w/2-17),689,z+u*d/2,24,562,7);
        bar('corner cap',gold,x+s*(w/2-17),943,z+u*d/2,34,59,12);
      }
    }
  }
  // Match the eight spokes and the turned barrel in rooms/armour.py.
  const z = 21050, ax = 3950;
  for (const s of sides) {
    const wheel = z+s*405, face = wheel+s*36;
    add(new T.TorusGeometry(428,13,6,32).translate(ax,460,face),ochre,'tyre');
    for (let i=0;i<8;i++) {
      const a = tau*(i+.5)/8;
      const at = r => [ax+r*Math.cos(a),460+r*Math.sin(a),wheel+s*16];
      pin('spoke',bronze,at(75),at(405),12,6);
      pin('rim bolt',gold,at(428),[...at(428).slice(0,2),face+s*16],13,6);
    }
    pin('axle collar',ochre,[ax,460,face],[ax,460,face+s*16],85);
    pin('hub',steel,[ax,460,face+s*16],[ax,460,face+s*30],49,8);
  }
  const point = d => [4050+d,740+.07*d,z];
  for (const [offset,r] of [[-741,156],[-680,155],[-360,137],[52,129],[591,116],[723,136],[801,136]])
    pin('barrel hoop',gold,point(offset-11),point(offset+11),r,16);
  pin('bore',black,point(857),point(863),78,16);
}

export function buildArmourAisle(group, metal, room, furniture) {
  const f = furniture.find(o => o.id==='horse');
  const material = trimMaterial(room);
  const trim = form('Armour hall inlay and fittings',material,[5000,0,20000],p => aisle(p,furniture,metal));
  trim.userData.room = room.id;
  group.add(trim);
  buildStandingGuard(group, metal, material, room, furniture);
  // Only replace the 328 triangles in the original closed block,
  // horse, rider and lance. Keep the rest of the baked metal batch.
  if (f && clearIsland(metal,f,0,328)) {
    const knight = form(f.name,material,[0,0,0],sculpture);
    // Cool reflected light on upward-facing steel, patina below.
    // Modulate the casting, not the exposure or any of the play lights.
    const { normal, color } = knight.geometry.attributes;
    for (let i=0;i<normal.count;i++) {
      const u = normal.getY(i), k = .67 + .28*u - .13*normal.getX(i);
      color.setXYZ(i,color.getX(i)*k,color.getY(i)*k,color.getZ(i)*(k+.055*u));
    }
    knight.position.set((f.x0+f.x1)/2,1.75,(f.y0+f.y1)/2);
    const base = form('Sun pedestal',material,[0,0,0],pedestal);
    base.position.set(knight.position.x,0,knight.position.z);
    for (const mesh of [knight,base]) {
      mesh.userData.room = room.id;
      group.add(mesh);
    }
  }
  return trim;
}
