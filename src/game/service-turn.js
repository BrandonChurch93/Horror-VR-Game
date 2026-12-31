// The change from public galleries to the service wing. Millimetres
// from the wall opposite D11. One draw for the whole turn, no colliders.
import * as T from 'three';
import { form } from './pressed-metal.js';
import { trimMaterial } from './small-room.js';

const ink = 0x111d23, iron = 0x26383d, enamel = 0x27514e, jade = 0x50786f;
const steel = 0x839691, copper = 0x925435, brass = 0xbf8b48, cream = 0xe5cb90;
const sides = [-1,1];

// Painted pinstripes turn twice, clear of the trolley and the fire
// leaves. No arrowheads here: coming back the other way is just as valid.
function paint({ add }) {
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

function skirting({ bar }) {
  // Leave the wall behind the dust sheet bare and break the rail
  // before the light switch on the Great Hall side.
  for (const [a,b,side] of [[-1360,1510,1],[3100,4510,1],[1280,7510,-1]]) {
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

// Keep all the projecting parts of the two lintels above the 2.1 m
// opening. The folded fire leaves already use the wall beside each jamb.
function lintels({ bar }) {
  for (const [x,side] of [[0,-1],[6000,1]]) {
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
    lintels(p);
  });
  trim.userData.room = room.id;
  trim.position.set(30,0,10.15);
  parent.add(trim);
}
