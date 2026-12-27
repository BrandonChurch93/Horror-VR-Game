// R755. Test the whole roll, not just the poses in the contact sheet.
// node tools/lib/castor-clearance.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {sha,hash,map,rules,hz} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
import {museum,visit} from './strips-route.mjs';
import {options} from './strips-check.mjs';
import {trolley,pose,roll,duration,transfer} from './castor-object.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),half=Math.PI/2;
const mm=x=>Math.round(x*1e6)/1e3;
const box=b=>[b.min,b.max].map(a=>a.toArray().map(mm));
const near=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const tol=1e-7;
const bits=a=>sha(Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength));
const {leaf,clang}=JSON.parse(read('data/props.json'));
export const slot=clang.place.findIndex(p=>p.code==='N6');
export const door=leaf.place.flatMap((p,i)=>p.code==='D3'?[i]:[]);
const N6=map.noise.find(n=>n.code==='N6');
eq([slot,door,N6.name,N6.room,N6.kind,N6.x,N6.y,hz,rules.hand.body],
  [2,[4,5],'Tool trolley','workshop','clang',33.2,7.1,60,.04]);

export function fittings(pool){
  const leaves=[],pails=[];
  pool.props.copies.traverse(m=>{
    if(m.userData.prop==='leaf')leaves.push(m);
    if(m.userData.prop==='clang')pails.push(m);
  });
  eq(leaves.map(m=>[m.userData.part,m.count,m.geometry.index.count/3]),
    [['glass',leaf.place.length,4],['metal',leaf.place.length,144]]);
  eq(pails.map(m=>[m.userData.part,m.count,m.geometry.index.count/3]),[['metal',clang.place.length,624]]);
  const home=pool.api.copyAt('N6').home;
  eq([home.x,home.y,home.z,home.swing],[N6.x,0,N6.y,0]);
  near(home.rot,clang.place[slot].rot*Math.PI/180);
  const floor=pool.room.group.getObjectByName('workshop_floor');
  assert(floor.isMesh&&floor.visible);
  return {home,leaves,pail:pails[0],floor};
}

export function shape(mesh){
  const {index:i,attributes:{position:p,normal:n,color:c},boundingBox:b}=mesh.geometry;
  eq([p.count,n.count,c.count,i.count/3,mesh.userData.parts.length],[36342,36342,36342,14936,251]);
  eq(box(b),[[-164,0,-314],[164,754,249.909]]);
  const a=V(),u=V(),v=V(),buf=[p,n,c,i];
  for(const b of buf)assert(b.array.every(Number.isFinite));
  let start=0,first=0;
  for(const part of mesh.userData.parts){
    eq([part.start,part.first,part.count%3],[start,first,0]);
    const paint=new T.Color(part.tint).toArray().map(Math.fround);
    for(let j=start;j<part.end;j++){
      near(a.fromBufferAttribute(n,j).length(),1);
      assert(c.getX(j)===paint[0]&&c.getY(j)===paint[1]&&c.getZ(j)===paint[2]);
    }
    for(let j=first;j<first+part.count;j+=3){
      for(let k=j;k<j+3;k++)assert(i.getX(k)>=start&&i.getX(k)<part.end);
      a.fromBufferAttribute(p,i.getX(j));u.fromBufferAttribute(p,i.getX(j+1)).sub(a);
      v.fromBufferAttribute(p,i.getX(j+2)).sub(a);assert(u.cross(v).length()>1e-12);
    }
    first+=part.count;start=part.end;
  }
  eq([start,first],[p.count,i.count]);
  return {vertices:start,triangles:first/3,parts:hash(mesh.userData.parts),bounds:box(b),buffers:buf.map(bits)};
}

// For one pivot the height of a vertex is A sin(t) + B cos(t).
// On an arc shorter than pi the intermediate height is a positive
// combination of the two endpoint heights. Test the three endpoints
// for every vertex and both contact edges, not a sampled min alone.
// Its horizontal derivative along local X is minus its height. Hence
// X only decreases; Z is constant in this basis. The upright and flat
// poses bound X and Z throughout, including the change of pivot.
export function envelope(mesh,home){
  const {position:p}=mesh.geometry.attributes,bounds=new T.Box3(),v=V(),ends=[];
  const anchors=[[-.130,0],[-.164,.100]];
  const base=-.130-Math.hypot(.034,.100);
  near(roll(transfer).x,base+.164*Math.cos(transfer)+.100*Math.sin(transfer));
  near(roll(transfer).y,.164*Math.sin(transfer)-.100*Math.cos(transfer));
  let ceiling=0;
  for(const t of [0,transfer,half]){
    const {x,y}=roll(t),sn=Math.sin(t),cs=Math.cos(t);
    const pins=[new Set(),new Set()],support=new Set();
    let low=Infinity;
    for(const r of mesh.userData.parts)for(let j=r.start;j<r.end;j++){
      const a=p.getX(j),b=p.getY(j),d=p.getZ(j),h=y+a*sn+b*cs;
      assert(h>=-tol);low=Math.min(low,h);
      if(Math.abs(h)<tol){
        support.add(r.piece);
        for(const [i,[ax,ay]] of anchors.entries())
          if(Math.abs(a-ax)<tol&&Math.abs(b-ay)<tol)pins[i].add(Math.sign(d));
      }
      if(t===0)for(const [ax,ay] of anchors)ceiling=Math.max(ceiling,Math.hypot(a-ax,b-ay));
    }
    near(low,0);
    eq(pins.map(k=>k.size),t===0?[2,0]:t===transfer?[2,2]:[0,2]);
    eq([...support],t===0?['tyre']:t===transfer?['tyre','stop']:['stop']);
    ends.push({t,x,y,parts:[...support]});
  }
  for(const age of [0,duration]){
    pose(mesh,home,age);bounds.union(new T.Box3().setFromObject(mesh,true));
  }
  bounds.min.y=0;bounds.max.y=ceiling;bounds.expandByScalar(2*tol);
  const poses=[];
  for(let k=0;k<=4*duration;k++){
    const {angle,pivot}=pose(mesh,home,k/4),b=new T.Box3().setFromObject(mesh,true);
    near(b.min.y,0);assert(bounds.containsBox(b));
    const [x,y]=anchors[+(pivot==='stop')];
    v.set(x,y,0).applyMatrix4(mesh.matrixWorld);near(v.y,0);
    const axis=pivot==='tyre'?-.130:base;
    near(v.x,home.x+axis*Math.cos(home.rot));near(v.z,home.z-axis*Math.sin(home.rot));
    poses.push([k/4,angle,pivot,box(b)]);
  }
  eq(poses[0][1],0);near(poses.at(-1)[1],half);
  assert(poses.slice(1).every((row,i)=>row[1]>poses[i][1]));
  const sample=hash(poses);
  // Scrub backward into the middle and skip forward past the stop.
  for(const k of [27,0,23,24,5,23.25,300,0,15]){
    const {angle,pivot}=pose(mesh,home,k);
    eq([angle,pivot,box(new T.Box3().setFromObject(mesh,true))],poses[Math.min(27,k)*4].slice(1));
  }
  return {bounds,proof:{ends,extent:box(bounds),sample,poses:poses.length,
    standing:poses[0],switch:poses.find(r=>r[2]==='stop'),down:poses.at(-1)}};
}
const apart=(a,b)=>Math.max(0,a.min.x-b.max.x,b.min.x-a.max.x);
const away=(a,b)=>Math.max(0,a.min.z-b.max.z,b.min.z-a.max.z);
const distance=(a,b)=>Math.hypot(apart(a,b),away(a,b));
const space=(a,b)=>Math.hypot(distance(a,b),Math.max(0,a.min.y-b.max.y,b.min.y-a.max.y));
export function tiles(pool,fit,bounds){
  const tiles=[],fixed=[];
  pool.room.group.traverse(m=>{
    if(!m.isMesh||!m.name.startsWith('workshop_'))return;
    assert(m.visible);
    for(const f of triangles(m,m.matrixWorld,m.name)){
      if(m===fit.floor){
        eq([f.box.min.y,f.box.max.y],[0,0]);
        if(f.box.intersectsBox(bounds))tiles.push(f.t);
      }else fixed.push(f);
    }
  });
  // Confirm the two coplanar triangles really cover the rectangle:
  // all four corners, one common diagonal and the full area.
  eq(tiles.length,2);const panel=new T.Box3(),corners=new Map();
  for(const t of tiles){
    near(t.getNormal(V()).y,1);
    for(const p of [t.a,t.b,t.c]){
      panel.expandByPoint(p);const k=p.toArray().join();corners.set(k,(corners.get(k)??0)+1);
    }
  }
  eq(corners.size,4);
  const diag=[];
  for(const x of [panel.min.x,panel.max.x])for(const z of [panel.min.z,panel.max.z]){
    const n=corners.get([x,0,z].join());assert(n===1||n===2);
    if(n===2)diag.push(V(x,0,z));
  }
  eq(diag.length,2);near(diag[0].distanceTo(diag[1]),panel.getSize(V()).length());
  near(tiles[0].getArea()+tiles[1].getArea(),panel.getSize(V()).x*panel.getSize(V()).z);
  const edge=Math.min(bounds.min.x-panel.min.x,panel.max.x-bounds.max.x,bounds.min.z-panel.min.z,panel.max.z-bounds.max.z);
  assert(edge>0);
  // Unlike the walking lane, the solid room has a ceiling: include Y.
  const walls=fixed.map(f=>({name:f.name,gap:space(bounds,f.box)})).sort((a,b)=>a.gap-b.gap);
  eq(fixed.length,1884);assert(walls[0].gap>0);
  // Both surfaces of each leaf (glass and frame) sweep around the same
  // hinge. Even a whole turn lies inside this disc, not just today's
  // measured hinge angles at the instants in the tape.
  const arcs=door.map(i=>{
    const {x,z}=leaf.place[i],hinge=new T.Box3(V(x,0,z),V(x,0,z));
    let radius=0,faces=0;
    for(const m of fit.leaves){
      const p=m.geometry.attributes.position;
      for(let k=0;k<p.count;k++)radius=Math.max(radius,Math.hypot(p.getX(k),p.getZ(k)));
      faces+=m.geometry.index.count/3;
    }
    const gap=distance(hinge,bounds)-radius;
    assert(gap>0);return {i,x,z,radius:mm(radius),faces,gap:mm(gap)};
  });
  return {panel:box(panel),edge:mm(edge),fixed:fixed.length,nearest:walls[0].name,
    gap:mm(walls[0].gap),arcs};
}

// Conservative separation, not a measured distance to a real shin.
// Include the full 80 mm square used by makeBody.ok() and every
// intervening segment, even for inputs spanning multiple steps.
export function clearance(moves,bounds){
  const R=rules.hand.body,track=new T.Box3(),start=map.start;
  let x=start.x,z=start.y,tick=0,nearby=Infinity,step=null,enter=null;
  const across=[];
  for(const [k,u,v,,,phase,pace] of moves){
    eq(k,++tick);
    track.min.set(Math.min(x,u)-R,0,Math.min(z,v)-R);
    track.max.set(Math.max(x,u)+R,1,Math.max(z,v)+R);
    const gap=distance(track,bounds);
    assert(gap>0,'trolley intersects swept player at '+k);
    if(gap<nearby){nearby=gap;step=k;}
    const d=Math.hypot(u-N6.x,v-N6.y);
    if(d<=.45)across.push([k,u,v,phase,pace]);
    if(k<4291&&(!enter||d<enter[0]))enter=[d,k,u,v];
    x=u;z=v;
  }
  assert(across.length&&across.every(a=>a[3]==='free'));
  return {ticks:tick,approach:[mm(enter[0]),enter[1]],gap:mm(nearby),step,
    first:across[0][0],last:across.at(-1)[0],pace:[...new Set(across.map(a=>a[4]))],track:hash(across)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await museum(),fit=fittings(pool),mesh=trolley(),model=shape(mesh);
  const {bounds,proof}=envelope(mesh,fit.home);
  let room=null,hinges=0;
  const moves=[];
  const {r}=await visit(pool,options('after','left'),q=>{
    room??=tiles(pool,fit,bounds);
    for(const i of door){
      const cp=pool.api.copyAt('D3',door.indexOf(i)),h=leaf.place[i];
      eq([cp.at,cp.turn.slice(1)],[[h.x,0,h.z],[0,0]]);hinges++;
    }
  },({b})=>moves.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace]));
  eq(hinges,2*r.frames);
  const rec={model,proof,room,hinges,player:clearance(moves,bounds)};
  eq(shape(mesh),model);
  console.log('Geometry',hash(rec),JSON.stringify(rec));
}
