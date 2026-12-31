// West diorama. The gallery already owns the shadow, wood surround,
// plate glass and collision. The three mounts and the painted valley
// are one static, independently culled mesh behind that glass.
import * as T from 'three';
import { clearIsland, form } from './pressed-metal.js';
import { sweep } from './hall-cases.js';

const pair = [-1,1], ivory = 0xf2d8a6, umber = 0x503124, black = 0x191414;
const herd = [
  // Pose, X/Z in mm, bearing, scale, coat, head hinge, pitch and turn.
  ['level stag',21900,14000,15,.95,0xb37342,780,1135,-.30,.33],
  ['high stag',24900,13950,160,.92,0xa96132,625,1320,-.08,-.50],
  ['grazing hind',26700,14100,195,.84,0xc8915e,810,380,-1.21,-.16],
];

function paint(g, colourAt) {
  const p = g.attributes.position, paint = new T.Float32BufferAttribute(new Float32Array(p.count*3),3);
  for (let i=0;i<p.count;i++) {
    const c = colourAt(i,p.getX(i),p.getY(i),p.getZ(i));
    paint.setXYZ(i,c.r,c.g,c.b);
  }
  return g.setAttribute('color',paint);
}

function oval(x,y,z,a,b,c,tilt=0) {
  return new T.SphereGeometry(1,8,5).scale(a,b,c).rotateZ(tilt).translate(x,y,z);
}

// A flattened crown with a brow tine, two forward points and the
// fork at the back. Splay it in depth so the beams separate on a turn.
function antler(head, side, high) {
  const racks = [
    [[-10,72,56,29],[-15,146,83,26],[-60,213,159,22],[-143,257,229,20],
      [-235,298,289,17],[-310,366,306,13],[-350,444,298,3]],
    [[-16,144,85,17],[30,181,109,15],[112,210,131,10],[155,278,138,2]],
    [[-81,224,177,16],[-33,293,213,13],[-9,385,223,3]],
    [[-186,277,258,15],[-140,342,277,11],[-118,421,255,2]],
    [[-245,308,291,13],[-261,386,335,10],[-255,472,352,2]],
    [[-303,361,304,10],[-368,385,349,7],[-423,434,360,2]],
  ];
  for (const [i,chain] of racks.entries()) {
    if (!high && i===4) continue;
    const rings = chain.map(([x,y,z,r]) => [x,y,r,r*.92,z*side]);
    const horn = paint(sweep(rings,6),(_,x,y) =>
      new T.Color(0x775138).lerp(new T.Color(0xffebbd),Math.min(1,(y-55)/320)));
    if (!high) horn.scale(.89,.91,.91);
    head(horn,0xffffff,i ? 'tine' : 'antler');
  }
}

// The dark bridge runs into the nose. Grade the jaw and the hollows
// around the eyes on the hide itself; a pale rim on the glass eyes
// caught the entire flashlight beam even from the opposite aisle.
function face(head, coat) {
  const skull = sweep([[-96,1,39,42],[-58,0,96,86],[12,2,109,96],[48,0,103,91],
    [78,-7,90,81],[109,-20,73,69],[151,-30,62,57],[207,-44,54,52],
    [248,-50,51,53],[282,-51,43,48],[302,-47,25,36]],16);
  const base = new T.Color(coat), ridge = new T.Color(umber), jaw = new T.Color(0xd6b181);
  head(paint(skull,(_,x,y,z) => {
    const height = y + .22*x;
    const bridge = Math.max(0, Math.min(1,(height-8)/59));
    const socket = Math.hypot((x-66)/74,(y-12)/54,(Math.abs(z)-85)/42);
    const cheek = Math.max(0, Math.min(1,(-height-23)/38));
    return base.clone().lerp(ridge,bridge*.72).lerp(jaw,cheek*(x>116 ? .75 : .32))
      .multiplyScalar(1-.81*Math.max(0,1-socket));
  }),0xffffff,'head');
  head(sweep([[117,-74,10,30],[196,-85,20,44],[252,-89,19,46],
    [278,-84,16,39],[297,-73,8,26]],10),0xd6b181,'chin');
  head(sweep([[257,-42,15,34],[281,-39,28,49],[305,-41,26,44],
    [319,-43,13,29]],10),0x2b2121,'nose');
  for (const s of pair) {
    head(sweep([[18,34,3,6,79*s],[43,40,12,14,81*s],[65,37,11,14,75*s],
      [101,17,2,6,64*s]],6),coat,'brow');
    head(sweep([[33,17,2,5,90*s],[53,14,13,10,87*s],[70,11,15,13,82*s],
      [84,7,10,11,78*s],[105,-5,2,5,69*s]],8),0x38221c,'socket');
    head(oval(64,12,90*s,20,11,9,-.21),0x110f10,'eye');
    head(oval(68,15,98*s,2.8,2.1,1.7),0xd1bea1,'catchlight');
    head(oval(301,-36,42*s,12,6,6,.37),0x100e0d,'nostril');
    head(sweep([[187,-68,1,2,43*s],[231,-77,3,4,46*s],
      [274,-76,3,4,42*s],[303,-65,2,3,29*s]],5),0x39261d,'mouth');
  }
}

function mount(add, [name,x,z,angle,size,coat,hx,hy,pitch,turn]) {
  const low = name==='grazing hind', high = name==='high stag';
  const put = (g,c,part) => add(g.scale(size,size,size).rotateY(-angle*Math.PI/180)
    .translate(x,919,z),c,name+' '+part);
  const head = (g,c,part) => put(g.rotateZ(pitch).rotateY(-turn).translate(hx,hy,0),c,part);

  // The chest hangs lower than the belly. Tint the underside, saddle
  // and rump on the rings themselves rather than layering a second skin.
  const barrel = sweep([[-570,856,46,58],[-540,865,123,120],[-446,874,198,181],
    [-340,886,219,196],[-192,877,197,175],[-55,851,211,195],[113,847,235,211],
    [264,864,237,204],[361,884,211,181],[438,894,145,129],[464,904,62,80]],16);
  put(paint(barrel,(_,u,v) => {
    const c = new T.Color(coat);
    if (v>955) c.lerp(new T.Color(umber),(v-955)/195);
    if (v<749) c.lerp(new T.Color(ivory),(749-v)/157);
    if (u < -445) c.lerp(new T.Color(0xe8c698),.78);
    return c;
  }),0xffffff,'body');
  put(sweep([[-486,1001,38,43],[-569,961,54,49],[-603,891,35,37],[-604,831,5,8]],8),umber,'tail');
  put(oval(-576,885,0,36,78,42,-.13),ivory,'tail flag');

  const neck = high ? [[246,916,176,159],[383,1009,194,169],[474,1150,144,130],
    [533,1257,109,92],[621,1320,88,83]] :
    low ? [[282,909,157,142],[442,817,156,124],[576,673,114,103],[684,505,93,85],[811,377,78,77]] :
    [[257,891,173,155],[411,976,181,151],[555,1030,149,135],[681,1107,102,96],[780,1135,87,85]];
  put(paint(sweep(neck,12),(i,x,y) => {
    const light = .5+.5*Math.cos(2*Math.PI*i/12);
    const shoulder = Math.max(0,Math.min(1,(525-x)/240));
    const throat = Math.max(0,Math.min(1,1-Math.hypot(x-hx,y-hy)/176));
    return new T.Color(low ? 0xdeb382 : 0x573025).lerp(new T.Color(coat),
      Math.max(shoulder, light*.76, throat*.83));
  }),0xffffff,'neck');

  // The nearer and farther limbs bear weight at different angles.
  // Bring the rear knee forward and set the hock well behind it.
  for (const s of pair) for (const front of [true,false]) {
    const step = s*(high ? -1 : 1)*(front ? 96 : 82);
    const foot = (front ? 329 : -408)+step, side = s*(front ? 115 : 120);
    const leg = front ?
      [[287,994,98,76],[296,869,135,90],[281,706,102,70],[245,584,60,44],
        [271+step*.33,440,34,28],[298+step*.58,321,38,31]] :
      [[-388,984,112,88],[-378,823,168,102],[-333,684,146,89],[-267,562,98,63],
        [-352+step*.26,440,63,44],[-442+step*.57,336,42,32]];
    const knee = leg.at(-1);
    leg.push([knee[0]+8,284,28,24],[foot-26,123,21,20],[foot-29,89,30,27],[foot,40,25,24]);
    const limb = sweep(leg.map(([u,v,a,b]) => [u,v,a,b,side]),9);
    const near = s===(angle>90 ? -1 : 1);
    put(paint(limb,(_,u,v) => new T.Color(0x664333).lerp(new T.Color(coat),
      Math.min(1,v/600)).multiplyScalar(near ? 1 : .68)),0xffffff,'leg');
    for (const t of pair) put(sweep([[foot-4,59,24,14],[foot+7,33,40,18],[foot+17,9,49,19],[foot+17,-10,51,17]]
      .map(([u,v,a,b]) => [u,v,a,b,side+18*t]),6),black,'hoof');
  }

  // Nose and eyes move with the skull, not the shoulder. The raised
  // animal looks out into the aisle; the hind noses the bracken.
  face(head,coat);
  for (const s of pair) {
    head(sweep([[-35,48,24,20,55*s],[-82,91,47,33,105*s],
      [-146,134,40,31,161*s],[-203,164,4,6,199*s]],8),umber,'ear');
    head(sweep([[-36,59,8,11,78*s],[-72,104,29,24,120*s],
      [-125,136,25,20,172*s],[-184,161,3,4,195*s]],7),0xddb284,'inner ear');
    if (!low) antler(head,s,high);
  }
}

// A hand-painted cyclorama in shallow relief. Behind the two antler
// silhouettes leave a stretch of open sky, not a thicket of branches.
function valley(add) {
  const sky = new T.PlaneGeometry(7912,1858,12,5).translate(23400,1835,13196);
  add(paint(sky,(_,x,y) => new T.Color(0xd0bc8c).lerp(new T.Color(0x22425b),
    Math.min(1,Math.abs(y-1770)/932))),0xffffff,'evening sky');
  add(new T.CircleGeometry(184,32).translate(20875,2225,13201),0xffde9d,'moon');
  const pos=[],rgb=[],idx=[];
  function mark(c,...pts) {
    const start=pos.length/3, colour=new T.Color(c);
    for (const point of pts) { pos.push(...point); rgb.push(colour.r,colour.g,colour.b); }
    for (let j=2;j<pts.length;j++) idx.push(start,start+j-1,start+j);
  }
  for (const [layer,c] of [0x738686,0x446466,0x244246].entries()) {
    const z = 13208+layer*32, n=64;
    const ridge = i => [19444+7912*i/n, 1650-213*layer+138*Math.sin(i*.26+layer*3)
      +83*Math.cos(i*.47-layer)+35*Math.sin(1.73*i),z];
    for (let i=0;i<n;i++) {
      const a=ridge(i), b=ridge(i+1);
      mark(c,[a[0],908,z],[b[0],908,z],b,a);
    }
    for (let i=1;i<79;i++) {
      const x=19445+100*i+27*Math.sin(i*72+layer);
      const height = (85+135*(1+Math.cos(i*7.97+layer)))*(layer===1 ? 1.42 : 1);
      const foot = ridge(i*n/79)[1]-50, shade = layer===0 ? 0x677b7b : layer===1 ? 0x39585b : 0x1d3538;
      for (let j=0;j<3;j++) {
        const w = height*(.17-.041*j), y=foot+height*.245*j, d=z+3+j;
        mark(shade,[x-w,y,d],[x+w,y,d],[x,y+height*.53,d]);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setIndex(idx);g.computeVertexNormals();add(g,0xffffff,'pine ridges');
}

function undergrowth(add) {
  const ground = new T.PlaneGeometry(7912,1550,48,10).rotateX(-Math.PI/2).translate(23400,911,13975);
  add(paint(ground,(i,x,y,z) => {
    const shade = herd.some(([,u,v]) => Math.hypot((x-u)/760,(z-v)/330)<1);
    return new T.Color(0x69613f).multiplyScalar(shade ? .38 : .87+.23*Math.cos(i*37));
  }),0xffffff,'moss');
  for (const [x,z,w,h,d,c] of [[19950,13620,368,228,290,0x56593a],[23450,13520,310,159,204,0x535536],
    [20600,14450,220,139,156,0x746e61],[27000,13480,184,161,138,0x918571],[25600,14550,151,87,110,0x73624f],
    [21180,14300,157,93,118,0x777265],[25310,13550,260,153,213,0x414936],[23780,14450,110,76,98,0x847963]]) {
    const g = new T.SphereGeometry(1,7,4,0,2*Math.PI,0,Math.PI*.51);
    add(g.scale(w,h,d).rotateY(x*.012).translate(x,909,z),c,'outcrop');
  }
  add(sweep([[22300,951,40,48,14620],[22840,972,43,44,14574],
    [23150,961,36,39,14596],[23550,938,26,32,14560]],8),0x63472c,'fallen bough');
  add(sweep([[22970,956,26,24,14582],[23116,1037,15,14,14570],
    [23194,1156,5,6,14512]],6),0x867255,'broken fork');
  for (let i=0;i<35;i++) {
    const x = 19640+219*i+39*Math.sin(i*29), z = i%3 ? 13537+168*Math.sin(i*3) : 14553;
    for (let j=0;j<5;j++) {
      const h = 87+71*(1+Math.sin(i*2+j*7)), a=j*2.4+i;
      const leaf = sweep([[0,0,4,4],[20,h*.51,12,22],[70,h*.87,9,16],[117,h,1,2]],4);
      add(leaf.rotateY(a).translate(x,910,z),[0x51613c,0x969349,0x98713e][(j+i)%3],'sedge');
    }
  }
}

function lining({bar,pin}) {
  const brass=0xd3a259, enamel=0x193738;
  for (const s of pair) {
    const x=23400+3930*s, y=1760+834*s;
    bar('reveal',enamel,x,1760,14726,48,1712,42);
    bar('reveal',enamel,23400,y,14726,7812,44,42);
    bar('bead',brass,x-17*s,1760,14751,9,1696,8);
    bar('bead',brass,23400,y-16*s,14751,7824,9,8);
    for (const t of pair) {
      const corner=1760+818*t;
      pin('corner brace',brass,[x-17*s,corner-168*t,14751],[x-185*s,corner,14751],6,6);
      bar('corner stud',brass,x-68*s,corner-51*t,14751,28,28,8,0,Math.PI/4);
    }
  }
}

export function deerCase(furniture, plaster, material) {
  const f = furniture.find(q => q.room==='hall' && q.id==='diorama_w');
  if (!f) return null;
  const inside = {x0:f.x0+.04,x1:f.x1-.04,y0:f.y0+.04,y1:f.y1-.04,h:f.h-.03};
  // The old plaster rocks extend just below the wood. Leave the entire
  // original group in place if a later export changes that island.
  if (!clearIsland(plaster,inside,.836,880)) return null;
  return form('Great Hall · deer diorama',material,[0,0,0],parts => {
    const {add} = parts;
    lining(parts);
    valley(add);
    undergrowth(add);
    for (const pose of herd) mount(add,pose);
  });
}
