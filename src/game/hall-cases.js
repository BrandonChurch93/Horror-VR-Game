// The four natural history cabinets share the hall trim's draw call.
// Keep the glass, wood carcase and its baked shadow. The cards, rests
// and specimens are separate islands in two different room batches.
import * as T from 'three';
import { clearIsland } from './pressed-metal.js';

const brass = 0xc08c4a, gold = 0xf5cc83, dark = 0x16212a, jade = 0x366363;
const ivory = 0xf9e6bd, ochre = 0xb17a43, bone = 0xd8bd91;
const sides = [-1,1], tau = Math.PI*2;

// West to east, as in the original hall. More than half a metre of
// glass above the wood: stand the specimens up rather than lighting
// the whole room to show a row of objects laid flat on the bottom.
const cabinets = {
  case_h0: [402,70, ['skull','bone','bone','horn','quartz','egg','shell']],
  case_h1: [410,50, ['shell','shell','quartz','quartz','egg','egg','horn']],
  case_h2: [414,60, ['egg','egg','egg','skull','horn','bone','quartz']],
  case_h3: [398,60, ['quartz','shell','skull','bone','horn','horn','egg']],
};

function clearTray(f, wood, plaster, n, m) {
  if (!wood?.index || !plaster?.index) return false;
  const tray = { x0:f.x0+.06, x1:f.x1-.06, y0:f.y0+.06, y1:f.y1-.06, h:.925 };
  const saved = plaster.index;
  if (!clearIsland(plaster,tray,.352,n)) return false;
  if (clearIsland(wood,tray,.352,m)) return true;
  // The rests did not match. Never leave an empty cabinet or undo a
  // previous change to the keeper door, the tree or a different tray.
  plaster.setIndex(saved);
  return false;
}

function cabinet({bar}, x, z, felt) {
  bar('specimen bed',felt,x,414,z,2920,28,720);
  for (const s of sides) {
    // All four sides sit in the 20 mm recess in the oak. Turn the
    // short faces toward the two approach arches as well as the aisle.
    for (const end of [false,true]) {
      const half = end ? 400 : 1500, face = end ? 1500 : 400;
      const panel = (name,c,u,y,d,w,h,t) => end ?
        bar(name,c,x+s*d,y,z+u,t,h,w) : bar(name,c,x+u,y,z+s*d,w,h,t);
      panel('case field',jade,0,210,face-16,2*half-108,286,8);
      for (const a of sides) {
        panel('case moulding',brass,0,210+a*121,face-9,2*half-112,21,10);
        panel('case bead',gold,0,210+a*101,face-6,2*half-124,8,7);
        panel('case upright',brass,a*(half-72),210,face-8,23,222,9);
        panel('glass edging',brass,a*(half-39),682,face-8,18,540,10);
        for (const y of [453,921])
          panel('corner shoe',gold,a*(half-59),y,face-6,58,42,9);
      }
      panel('glass sill',gold,0,413,face-7,2*half-64,25,11);
      panel('glass cornice',brass,0,957,face-8,2*half-64,26,12);
      panel('top bead',gold,0,992,face-41,2*half-66,10,19);
      panel('cabinet ribbon',dark,0,210,face-10,2*half-172,82,6);
      for (const u of end ? [0] : [-990,0,990]) {
        // A little lozenge from the mammoth dais, inlaid on the ends.
        for (const [d,r,c] of [[9,115,gold],[4,80,dark],[2,41,brass]]) {
          const cx = end ? x+s*(face-d) : x+u, cz = end ? z+u : z+s*(face-d);
          bar('case lozenge',c,end ? -cz : cx,210,end ? cx : cz,r,r,d*.9,end ? Math.PI/2 : 0,Math.PI/4);
        }
      }
    }
  }
}

function surface(points, index) {
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// Sweep a changing oval along a curve in the plane of the mount.
// An ammonite grows outwards, so both the whorl and the aperture
// widen together. Leave the grooves between its ribs in the dark.
// The fifth value, when present, shifts a ring sideways (tines, ears).
export function sweep(rows, n) {
  const pos = [], idx = [];
  for (const [i,[x,y,r,w,z=0]] of rows.entries()) {
    const a = rows[Math.max(0,i-1)], b = rows[Math.min(i+1,rows.length-1)];
    const t = Math.atan2(b[1]-a[1],b[0]-a[0]);
    for (let j=0; j<n; j++) {
      const u = tau*j/n, d = r*Math.cos(u);
      pos.push(x-d*Math.sin(t),y+d*Math.cos(t),z+w*Math.sin(u));
      const k = i*n+j, next = i*n+(j+1)%n;
      if (i) idx.push(k-n,next-n,k, k,next-n,next);
    }
  }
  const last = (rows.length-1)*n;
  for (let j=1;j<n-1;j++) idx.push(0,j+1,j,last,last+j,last+j+1);
  return surface(pos,idx);
}

function ammonite(put) {
  const whorl = [];
  for (let i=0;i<=72;i++) {
    const angle = i*tau/36, r = 9*Math.exp(.20*angle);
    const ridge = r*(i%2 ? .54 : .68);
    whorl.push([r*Math.cos(angle),r*Math.sin(angle),ridge,ridge*.85]);
  }
  put(sweep(whorl,8),bone);
  for (let i=40;i<=72;i+=2) {
    const [x,y,r,w] = whorl[i];
    put(new T.TorusGeometry(r,4,4,10).scale(1,.85,1).rotateX(Math.PI/2)
      .rotateZ(i*tau/36-.19).translate(x,y,0),i%6 ? ivory : ochre);
  }
}

function crystal(put, x, z, h, radius, tilt, shades) {
  // Split the faces so the prism still has a dark and a light side
  // when the flashlight is off and the only light is from the roof.
  const edge = j => [radius*Math.cos(tau*j/6),radius*Math.sin(tau*j/6)];
  for (let j=0;j<6;j++) {
    const [a,b] = edge(j), [c,d] = edge(j+1);
    const v = h-radius*1.25;
    const g = surface([a,0,b, a,v,b, c,v,d, c,0,d, 0,h,0],[0,1,2,0,2,3,1,4,2]);
    put(g.rotateZ(tilt).translate(x,-146,z),shades[j%3]);
  }
}

function specimen({add,bar,pin}, kind, i, x, z, south) {
  const lean = (i-3)*.28, scale = [.97,.79,.88,1,.77,.94,.89][i];
  // From the walking line the upper oak rail crossed the middle of
  // the specimens. Lift their centres into the view through the lid.
  const height = [786,758,774,756,749,771,766][i];
  const put = (g,c) => add(g.scale(scale,scale,scale).rotateX(-.22).rotateY(lean)
    .translate(x,height,z),c,'specimen '+kind);
  const oval = (c,x,y,z,w,h,d) => put(new T.SphereGeometry(1,10,6).scale(w,h,d).translate(x,y,z),c);
  pin('specimen foot',brass,[x,428,z],[x,445,z],121,10);
  pin('specimen rest',dark,[x,445,z],[x,466,z],111,10);
  const base = kind==='quartz' ? height-127*scale : height;
  pin('specimen stalk',brass,[x,466,z],[x,base,z],10,6);
  if (kind==='quartz') pin('mineral cup',ochre,[x,base-36,z],[x,base,z],111,10);
  // Tilt the catalogue plate toward a visitor looking down through
  // the lid. The dark lip is separate from the pale face of the card.
  for (const [w,h,d,y,c] of [[166,82,12,455,brass],[152,70,14,458,dark],[125,45,16,461,bone]])
    add(new T.BoxGeometry(w,h,d).rotateX(-.92).translate(x,y,z+261),c,'catalogue plate');
  if (kind==='shell') {
    ammonite(put);
  } else if (kind==='quartz') {
    const shades = south ? [0x8ec7c0,0xe0fcf3,0x5c8c9e] : [0xd89648,0xffe5a6,0xb86c3a];
    crystal(put,0,-14,341,70,.09,shades);
    crystal(put,-36,7,208,47,.51,shades);
    crystal(put,44,24,246,46,-.46,shades);
    crystal(put,0,66,172,48,.15,shades);
  } else if (kind==='skull') {
    oval(bone,0,40,-8,110,116,110);
    oval(ivory,0,-15,46,99,69,94);
    for (const s of sides) {
      oval(dark,s*48,14,112,35,38,29);
      oval(ochre,s*75,-42,81,29,24,45);
      put(sweep([[s*68,-60,19,22],[s*68,-97,15,17],[s*53,-147,2,2]],8).translate(0,0,92),ivory);
      for (const u of [13,36]) oval(ivory,s*u,-83,115,10,18,13);
    }
    oval(dark,0,-36,136,16,25,10);
  } else if (kind==='egg') {
    const points = [[0,-134],[62,-122],[95,-73],[98,-26],[89,31],[66,91],[34,134],[0,145]];
    put(new T.LatheGeometry(points.map(a=>new T.Vector2(...a)),12),south ? 0xb4d0bd : ivory);
    put(new T.TorusGeometry(75,9,5,12).rotateX(Math.PI/2).translate(0,-101,0),brass);
  } else if (kind==='horn') {
    put(sweep([[-33,-158,78,73],[-45,-110,72,69],[-52,-22,55,57],
      [-35,58,42,40],[11,124,28,27],[68,166,15,14],[143,198,2,2]],12),ivory);
    for (let j=0;j<3;j++)
      put(new T.TorusGeometry(78-5*j,8,5,12).rotateX(Math.PI/2).translate(-35-5*j,-145+22*j,0),ochre);
  } else {
    const joints = [[-118,-139,44,42],[-103,-105,55,47],[-52,-64,28,25],
      [7,-8,24,23],[62,74,30,28],[90,122,57,46],[116,144,44,41]];
    put(sweep(joints,9),bone);
    for (const s of sides) for (const d of sides)
      oval(ivory,s*108,s*130,d*32,43,38,30);
  }
}

export function hallCases(p, furniture, wood, plaster) {
  for (const f of furniture) {
    if (f.room!=='hall' || !Object.hasOwn(cabinets,f.id)) continue;
    const [n,m,row] = cabinets[f.id];
    if (!clearTray(f,wood,plaster,n,m)) continue;
    const x = Math.round((f.x0+f.x1-60)*500), z = Math.round((f.y0+f.y1-43)*500);
    cabinet(p,x,z,z>0 ? 0x561c2b : 0x142f38);
    row.forEach((kind,i) => specimen(p,kind,i,x+390*(i-3),z,z>0));
  }
}
