import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

export const wardrobe = {
  name: 'Wardrobe', depth: .48, hinge: .724, offset: .18, pull: .60,
  shadow: '#38201c', metal: '#ba874b', rim: '#ffe3a6', patina: '#715233',
};

const dark = '#38201c', oak = '#905035', inset = '#633422', gold = '#deac5d';
const brass = '#a87035', black = '#271a18', sides = [-1,1];

// Only the sunk door panels and the groove in storage_wood. The sides,
// top and moulded cornice are part of the original lit room.
export function cutWardrobe(g, h) {
  const p = g?.attributes?.position, index = g?.index;
  if (!p || index?.count !== 936 || g.groups.length) return false;
  const front = i => Math.abs(p.getX(i)-h.x-.494) < .007 &&
    Math.abs(p.getZ(i)-h.z) < .801 && p.getY(i) > -.001 && p.getY(i) < 2.041;
  const keep = [];
  for (let i=0; i<index.count; i+=3) {
    const a = index.getX(i), b = index.getX(i+1), c = index.getX(i+2);
    if (!front(a) || !front(b) || !front(c)) keep.push(a,b,c);
  }
  if (index.count-keep.length !== 64*3) return false;
  g.setIndex(keep);
  return true;
}

function finish(parts, name, grain) {
  const mesh = parts.finish('Wardrobe · '+name, {
    map: grain ?? null, roughness: grain ? .8 : .48, metalness: grain ? 0 : .31,
    emissive: grain ? '#0c0807' : '#130d08',
  });
  if (grain) {
    const { uv, position: v } = mesh.geometry.attributes;
    for (let i=0; i<v.count; i++) uv.setXY(i,v.getX(i)+v.getZ(i),v.getY(i));
  }
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

function leaf(root, sign, grain) {
  const pivot = new THREE.Group(), { hinge, depth } = wardrobe;
  pivot.position.set(sign*hinge,0,depth);
  root.add(pivot);
  const p = hardware(pivot), t = hardware(pivot), x = u => sign*(u-hinge);
  // The centre crack sees straight down the aisle. The approach from
  // the valve is oblique: pierce the panel under each sunburst, including
  // the veneer on BOTH faces. Keep the handles on solid wood.
  const [left,right,sill,top] = [.212,.635,1.005,1.59];
  function panel(col,a,b,lo,hi,z,d,open) {
    const strip = (l,r,y,f) => p.box(col,x((l+r)/2),(y+f)/2,z,r-l,f-y,d);
    if (!open) return strip(a,b,lo,hi);
    strip(a,b,lo,sill); strip(a,b,top,hi);
    strip(a,left,sill,top); strip(right,b,sill,top);
  }
  panel(inset,.004,.724,.084,.715,0,.038,false);
  panel(inset,.115,.724,.715,1.874,0,.038,true);
  panel(inset,.004,.724,1.874,1.996,0,.038,false);
  for (const face of sides) {
    const z = face*.023;
    for (const [a,b,lo,hi,open] of [[.027,.697,.135,.663,false],[.127,.697,.743,1.865,true]]) {
      const w=b-a, h=hi-lo, u=x((a+b)/2), v=(lo+hi)/2;
      panel(dark,a,b,lo,hi,z,.012,open);
      panel(oak,a+.0575,b-.0575,lo+.0595,hi-.0595,z*1.24,.014,open);
      for (const s of sides) {
        const edge = u+s*(w/2-.018), end = v+s*(h/2-.018);
        p.box(oak,edge,v,z*1.26,.035,h,.023);
        p.box(oak,u,end,z*1.26,w-.07,.036,.023);
        t.box(brass,edge-s*.025,v,z*1.47,.008,h-.08,.014);
        t.box(brass,u,end-s*.025,z*1.47,w-.08,.008,.014);
      }
    }
    // Gilt edge, slender turned uprights and small corner braces. The
    // centre of the opening is empty, not a transparent depth mask.
    for (const y of [sill,top])
      t.box(brass,x((left+right)/2),y,face*.038,right-left,.012,.012);
    for (const j of sides) {
      const edge = j<0 ? left : right;
      t.box(brass,x(edge),(sill+top)/2,face*.038,.012,top-sill,.012);
      for (const k of sides) {
        const y = k<0 ? sill : top;
        t.add(new THREE.BoxGeometry(.104,.012,.012).rotateZ(-j*k*sign*Math.PI/4),
          brass,x(edge-j*.034),y-k*.034,face*.038);
      }
    }
    for (let j=-3; j<=3; j++) {
      const a=j*.32;
      t.add(new THREE.BoxGeometry(.012,.13,.009).rotateZ(-a),gold,
        x(.414)+.097*Math.sin(a),1.665+.097*Math.cos(a),face*.039);
    }
    t.add(new THREE.TorusGeometry(.064,.009,5,24),brass,x(.414),1.665,face*.043);
    t.barrel(gold,x(.414),1.665,face*.039,.043,.016);
    for (let j=-2; j<=2; j++)
      p.box(inset,x(.414+j*.052),.905,z*1.60,.023,.156-.026*Math.abs(j),.012);
    for (const r of [.24,.167])
      t.add(new THREE.BoxGeometry(r,r,.009).rotateZ(Math.PI/4),
        r>.2 ? brass : dark,x(.36),.397,face*(r>.2 ? .038 : .046));
    t.barrel(gold,x(.36),.397,face*.05,.036,.018);
    for (const y of [.111,.698,1.929]) {
      const mid = .364;
      p.box(dark,x(mid),y,face*.021,.714,.042,.018);
      t.box(brass,x(mid),y,face*.031,.71,.008,.007);
    }
    for (const [u,y] of [[.18,1.05],[.15,1.32]]) {
      t.box(brass,x(u),y,face*.036,.071,.217,.009);
      t.box(dark,x(u),y,face*.042,.055,.19,.006);
    }
  }
  for (const u of [left+.029,right-.029]) {
    const mid=(top+sill)/2;
    t.barrel(brass,x(u),mid,0,.005,top-sill,true);
    for (const sign of sides) {
      t.barrel(gold,x(u),mid+sign*.19,0,.011,.044,true);
      t.barrel(brass,x(u),mid+sign*.22,0,.008,.02,true);
    }
  }
  for (const y of [.255,.705,1.804]) {
    t.barrel(brass,0,y,.039,.019,.129,true);
    for (const k of sides) t.barrel(gold,0,y+k*.063,.039,.021,.012,true);
    t.box(brass,x(.64),y,.043,.17,.04,.011);
    for (const u of [.568,.667]) t.barrel(gold,x(u),y,.052,.009,.01);
  }
  finish(p,'panel',grain);
  finish(t,'sunburst and strap hinges');
  return pivot;
}

export function buildWardrobe(root, grain) {
  const p = hardware(root), t = hardware(root);
  p.box(dark,0,1.04,-.478,1.589,2.08,.037);
  p.box(dark,0,2.024,0,1.599,.044,1);
  p.box(inset,0,.04,0,1.599,.08,1);
  for (const s of sides) {
    p.box(inset,s*.771,1.038,0,.031,2.075,.977);
    p.box(dark,s*.761,1.02,.466,.078,2.04,.07);
    for (let i=0; i<5; i++) {
      p.box(oak,s*(.078+i*.152),1.022,-.457,.142,1.955,.02);
      p.box(dark,s*.755,1.024,-.42+i*.2,.016,1.949,.014);
    }
    for (const y of [.137,.685,1.875])
      p.box(inset,s*.748,y,-.02,.045,.056,.9);
    t.box(brass,s*.762,1.02,.504,.018,1.989,.012);
  }
  p.box(oak,0,2.095,.54,.639,.179,.134);
  finish(p,'cedar lining',grain);
  finish(t,'corner beads');
  const lock = hardware(root);
  // The iron passes behind either red grip, not through its ribs.
  // Only the central staple stands proud to carry the shackle.
  lock.box(black,0,1.05,.552,.605,.068,.035);
  for (const y of [1.022,1.078]) lock.box(brass,0,y,.57,.54,.006,.005);
  for (const s of sides) {
    lock.box(brass,s*.275,1.05,.553,.064,.116,.108);
    lock.barrel(gold,s*.275,1.05,.61,.014,.012);
  }
  lock.barrel(gold,0,1.05,.592,.021,.081);
  lock.barrel(brass,0,1.05,.635,.028,.012);
  lock.add(new THREE.TorusGeometry(.05,.012,6,24),brass,0,1.036,.612);
  lock.box(gold,0,.965,.616,.139,.106,.069);
  for (const s of sides) lock.box(brass,0,.965+s*.042,.651,.137,.007,.005);
  lock.barrel(black,0,.975,.653,.015,.01);
  lock.box(black,0,.955,.654,.015,.031,.009);
  const bolt = finish(lock,'padlock');
  bolt.visible = false;
  return { leaves: sides.map(s=>leaf(root,s,grain)), bolt };
}
