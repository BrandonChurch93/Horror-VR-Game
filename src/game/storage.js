import * as T from 'three';
import { FRAMES } from '../core/display-contact.js';
import { finish, form } from './pressed-metal.js';
import { animateKnock } from './knock.js';

const gilt = 0xf6ca79, brass = 0xb17837, umber = 0x502b20, ebony = 0x301e18;
const bone = 0xf5ecd3, blue = 0x1e427f, ink = 0x182d51, iron = 0x454745;
const sides = [-1,1], quarter = Math.PI/2, zero = [0,0,0];
const unit = n => T.MathUtils.clamp(n,0,1);
const bounce = n => 4*unit(n)*(1-unit(n));

// The glass and backing have already been removed for packing. The
// shortest frame falls first. The two behind it land on top, not in it.
function frames(root, maker) {
  const rack = new T.Group(), lacquer = finish(.44,.36);
  rack.position.set(maker.x+FRAMES.x, 0, maker.z+FRAMES.z);
  rack.rotation.y = FRAMES.yaw;
  root.add(rack);
  const stack = [[FRAMES.half*2000,1470,brass],[640,1140,0x8b3526],[484,811,0x31514e]]
    .map(([w,h,tint],i) => {
      const frame = form('N5 · Gilt surround '+(i+1),lacquer,zero,({bar,pin}) => {
        for (const s of sides) {
          for (const [offset,rail,depth,thick,c] of [[30,60,0,34,umber],[28,49,16,12,tint],
            [5,10,22,16,brass],[14,5,22,9,gilt],[41,7,22,6,ebony],[54,11,22,12,gilt]]) {
            bar('stile',c,s*(w/2-offset),h/2,depth,rail,h-2*offset+rail,thick);
            bar('rail',c,0,h/2+s*(h/2-offset),depth,w-2*offset-rail,rail,thick);
          }
          for (const t of sides) {
            const x = s*(w/2-31), y = h/2+t*(h/2-31);
            bar('corner leaf',brass,x,y,26,40,40,10,0,Math.PI/4);
            pin('boss',gilt,[x,y,29],[x,y,36],13,8);
            for (let j=1; j<=3; j++) {
              const r = 17-j*2;
              bar('vine',gilt,x,y-j*t*31,24,r,r,7,0,Math.PI/4);
              bar('vine',gilt,x-j*s*31,y,24,r,r,7,0,Math.PI/4);
            }
          }
        }
        bar('plate',ebony,0,31,23,127,28,5);
        bar('plate',gilt,0,31,27,111,18,4);
        for (let j=0; j<6; j++) bar('punch',umber,9*j-24,31,30,j%2?5:2,9,2);
      });
      rack.add(frame);
      return frame;
    });
  const motion = animateKnock({
    duration: 55,
    pose(f) {
      stack.forEach((frame,i) => {
        const t = f-4*(2-i), k = unit(t/35), drop = k*(.19+.81*k);
        const angle = T.MathUtils.lerp(-.24,quarter,drop) - .11*bounce((t-35)/8) - .025*bounce((t-43)/4);
        frame.rotation.set(angle, (i-1)*.11*drop, 0,'YXZ');
        const lift = angle<0 ? -.017*Math.sin(angle) : .036*Math.sin(angle);
        frame.position.set([0,-.034,.065][i]+.024*i*drop, lift+.056*(2-i)*drop, .073*i+.08*drop);
      });
    },
  },maker.i);
  return { ...motion, mesh:rack, tall:new T.Box3().setFromObject(rack,true).max.y,
    state: () => ({ angles:stack.map(m=>m.rotation.x) }) };
}

// One glazed mesh for the whole service. Group the turned profiles into
// rigid pieces before merging, so each shard keeps its own painted rim.
function porcelain(root) {
  let n = 0;
  const glaze = finish(.27,.07);
  glaze.side = T.DoubleSide;
  const mesh = form('N4 · Cobalt tea service',glaze,zero,({add}) => {
    function vessel(x,z,count,profile) {
      for (let j=0; j<count; j++, n++) {
        const start = 2*Math.PI*j/count, arc = 2*Math.PI/count;
        for (let i=1; i<profile.length; i++) {
          const [r,y] = profile[i-1], [R,Y,tint] = profile[i];
          const band = new T.LatheGeometry([new T.Vector2(r,y), new T.Vector2(R,Y)],5,start,arc);
          add(band.translate(x,414,z),tint,n);
        }
      }
    }
    // A lidded pot, arched handle and a rising, curved spout.
    vessel(-104,0,8,[[0,0],[68,0,ink],[70,11,blue],[66,20,gilt],[105,48,bone],[119,76,blue],
      [121,87,bone],[120,99,blue],[107,142,bone],[77,161,bone],[76,174,blue],[75,180,gilt],[0,180,ink]]);
    vessel(-104,0,3,[[0,180],[85,180,blue],[85,186,bone],[68,194,blue],[28,208,bone],
      [12,211,gilt],[19,225,blue],[11,233,blue],[0,234,gilt]]);
    for (const [path,r,c] of [
      [[[-198,56],[-248,58],[-267,128],[-230,161],[-186,145]],11,blue],
      [[[1,65],[35,83],[52,142],[87,163]],18,bone],
    ]) {
      const pts = path.map(([x,y])=>new T.Vector3(x,y+414,0));
      add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,r,9),c,n++);
    }
    for (const z of [-97,97]) for (const x of [54,201]) {
      vessel(x,z,4,[[0,0],[53,3,bone],[69,16,blue],[70,22,gilt],[64,22,bone],[48,12,bone],
        [31,12,blue],[32,23,ink],[45,44,bone],[51,75,bone],[52,83,blue],[53,88,gilt],
        [48,88,bone],[45,63,bone],[32,26,bone],[0,25,bone]]);
      add(new T.TorusGeometry(19,5,6,14).translate(x+53,470,z),blue,n++);
    }
  });
  root.add(mesh);
  const g = mesh.geometry, { position, normal } = g.attributes;
  const rest = position.clone(), normals = normal.clone();
  const v = new T.Vector3(), q = new T.Quaternion(), identity = new T.Quaternion();
  const pieces = [];
  for (const {piece,start,end} of mesh.userData.parts) {
    const part = pieces[piece] ??= {start};
    part.end = end;
  }
  pieces.forEach((p,i) => {
    const box = new T.Box3();
    for (let j=p.start; j<p.end; j++) box.expandByPoint(v.fromBufferAttribute(rest,j));
    p.from = box.getCenter(new T.Vector3());
    // Keep the scatter inside the aisle, clear of the shelf and crates.
    const a = i*2.39996, r = .21+.075*(i%9);
    const x = r*Math.sin(a), z = r*Math.cos(a);
    p.to = new T.Vector3(Math.min(z<-.14 ? .39 : .83,Math.max(z>.23 ? -.59 : -.83,x)),0,z);
    p.turn = new T.Quaternion().setFromEuler(new T.Euler(.47+i%4*.78,a,.43*i));
    let min = Infinity;
    for (let j=p.start; j<p.end; j++)
      min = Math.min(min, v.fromBufferAttribute(rest,j).sub(p.from).applyQuaternion(p.turn).y);
    const onTray = Math.abs(x)<.305 && Math.abs(z)<.213;
    const onPlank = (Math.abs(x)<.31 && Math.abs(z)<.62) || (Math.abs(x)<.71 && Math.abs(z)<.20);
    p.to.y = (onTray ? .065 : onPlank ? .046 : .002)-min;
  });
  g.boundingSphere = new T.Sphere(new T.Vector3(0,.3,0),1.15);
  return { count:n, scatter(f) {
    pieces.forEach((p,i) => {
      const u = unit((f-(i%4))/(27+i%7)), lateral = 1-(1-u)**2;
      const x = T.MathUtils.lerp(p.from.x,p.to.x,lateral), z = T.MathUtils.lerp(p.from.z,p.to.z,lateral);
      const y = T.MathUtils.lerp(p.from.y,p.to.y,u*u) + (.13+.017*(i%5))*bounce(u);
      q.slerpQuaternions(identity,p.turn,T.MathUtils.smoothstep(u,0,.95));
      for (let j=p.start; j<p.end; j++) {
        v.fromBufferAttribute(rest,j).sub(p.from).applyQuaternion(q);
        position.setXYZ(j,x+v.x,y+v.y,z+v.z);
        v.fromBufferAttribute(normals,j).applyQuaternion(q);
        normal.setXYZ(j,v.x,v.y,v.z);
      }
    });
    position.needsUpdate = normal.needsUpdate = true;
  } };
}

function chest(group,maker) {
  const root = new T.Group(), pine = finish(.62,.18);
  root.position.set(maker.x,0,maker.z);
  group.add(root);
  const walls = [];
  for (let i=0; i<4; i++) {
    const wide = i%2===0, width = wide ? 615 : 393, yaw = i*quarter;
    const wall = form('N4 · Tea chest panel',pine,zero,({bar,pin}) => {
      for (let j=0; j<5; j++) bar('board',[0x935731,0xb37343,0x9c5b30][j%3],0,39+78*j,0,width,76,21);
      for (const s of sides) {
        const x = s*(width/2-49);
        bar('band',iron,x,195,13,33,392,7);
        bar('batten',umber,0,195+s*174,-14,width,39,12);
        for (let j=0; j<5; j++) pin('rivet',brass,[x,39+78*j,16],[x,39+78*j,21],7,7);
      }
      // Pictogram of a broken stem glass, legible from either aisle.
      bar('stencil',bone,0,207,12,166,166,4,0,Math.PI/4);
      bar('stem',ink,0,180,16,10,61,4);
      bar('base',ink,0,151,16,66,9,4);
      for (const s of sides) bar('bowl',ink,22*s,232,16,33,65,4,0,-s*.32);
      bar('crack',bone,-6,241,19,8,43,4,0,-.43);
      bar('crack',bone,-1,214,19,8,25,4,0,.65);
    });
    const d = wide ? .207 : .298;
    wall.position.set(Math.sin(yaw)*d,.022,Math.cos(yaw)*d);
    wall.rotation.order = 'YXZ';
    wall.rotation.y = yaw;
    root.add(wall);
    walls.push(wall);
  }
  const tray = form('Packing tray',pine,zero,({bar}) => {
    bar('base',umber,0,-16,0,573,31,371);
    for (let k=0; k<20; k++)
      bar('straw',k%3 ? 0xbf8b4f : 0xe2c388,0,-2,k*18-171,557,5,15,(k%5-2)*.025);
  });
  root.add(tray);
  const cups = porcelain(root);
  const motion = animateKnock({
    duration:37,
    pose(f) {
      walls.forEach((wall,i) => {
        const t = f-i;
        wall.rotation.x = quarter*unit(t/19)**1.55 - .11*bounce((t-19)/7);
      });
      tray.position.y = .414-.35*unit(f/21)**2+.038*bounce((f-21)/8);
      cups.scatter(f);
    },
  },maker.i);
  return { ...motion, mesh:root, count:cups.count, tall:.648,
    state: () => ({ tray:tray.position.y, angles:walls.map(w=>w.rotation.x),
      pieces:tray.position.y<.414 ? cups.count : 0 }) };
}

export function buildStorage(group, makers) {
  const byCode = {};
  for (const m of makers) {
    if (m.code === 'N4') byCode.N4 = chest(group,m);
    if (m.code === 'N5') byCode.N5 = frames(group,m);
  }
  const props = Object.values(byCode);
  return {
    byCode,
    step: stamps => { for (const p of props) p.step(stamps); },
    reset: () => { for (const p of props) p.reset(); },
    show: alpha => { for (const p of props) p.show(alpha); },
    state: () => Object.fromEntries(Object.entries(byCode).map(([id,p]) => [id,p.state()])),
  };
}
