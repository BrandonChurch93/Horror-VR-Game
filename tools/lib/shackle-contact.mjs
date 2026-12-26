// R742. The exit belongs to buildGreybox, not the Lobby GLB. Measure its
// actual merged, depth-writing triangles. No changes to the scene or game.
// node tools/lib/shackle-contact.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {links,lock,transform} from './redial-metal.mjs';

const eq=assert.deepStrictEqual,json=p=>JSON.parse(readFileSync(p+'.json'));
export const V=(...x)=>new T.Vector3(...x),M=()=>new T.Matrix4(),mm=x=>+(x*1000).toFixed(4);
export const span=hz*rules.stage.dawn.doors,begin=span*.3,stop=span*.7;
eq([hz,span,begin,stop],[60,210,63,147]);
export const phase=(k,win)=>win?Math.min(1,Math.max(0,(k-begin)/(stop-begin)))**2:0;
export const epsilon=2e-6;
const axes=['x','y','z'];
const [exit]=map.wallmarks.filter(m=>m.kind==='exit');
export const cx=(exit.x0+exit.x1)/2,cz=exit.y0-map.wall-.06;
eq([exit.x0,exit.x1,exit.y0,exit.y1,cx,mm(cz)],[28.5,31.5,40,40,30,39790]);
const unit=[0,1,2,3,4,5,6,7].map(i=>V(...axes.map((_,k)=>i&(1<<k)?.5:-.5)));
const corners=w=>unit.map(v=>v.clone().applyMatrix4(w));
const ext=pts=>new T.Box3().setFromPoints(pts);

// Use all face normals and all nine edge cross-products. This also
// handles the few ulps of skew from float32 instance matrices. The
// result is an axis gap, NOT Euclidean distance when boxes are apart.
export function box(w){
  const edge=[0,1,2].map(i=>V().setFromMatrixColumn(w,i).multiplyScalar(.5));
  const normal=edge.map((e,i)=>V().crossVectors(e,edge[(i+1)%3]));
  assert(w.determinant()>0);
  return {edge,normal,c:V().setFromMatrixPosition(w),points:corners(w)};
}
export function gap(a,b){
  const d=V().subVectors(a.c,b.c),u=V();let best=-Infinity;
  function axis(v){
    const len=v.length();if(len<1e-12)return;
    let val=Math.abs(d.dot(v));
    for(let k=0;k<3;k++)val-=Math.abs(a.edge[k].dot(v))+Math.abs(b.edge[k].dot(v));
    best=Math.max(best,val/len);
  }
  for(const v of a.normal)axis(v);
  for(const v of b.normal)axis(v);
  for(const i of a.edge)for(const j of b.edge)axis(u.crossVectors(i,j));
  assert(Number.isFinite(best));return best;
}
export const cuboid=b=>box(M().makeScale(...b.getSize(V()).toArray()).setPosition(b.getCenter(V())));
function triangles(o){
  assert(o?.isMesh&&o.visible&&o.material.visible&&o.material.depthWrite&&o.material.depthTest);
  eq([o.material.side,o.material.opacity,o.material.transparent],[T.FrontSide,1,false]);
  const {index:ix,attributes:{position:p}}=o.geometry;
  const pts=Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld));
  return Array.from({length:(ix?.count??pts.length)/3},(_,i)=>[0,1,2].map(k=>pts[ix?ix.getX(3*i+k):3*i+k]));
}
// A whole closed cuboid, not merely a bounding box inferred from two
// points. Require eight distinct corners and twelve correctly wound faces.
function block(o,name,area){
  const faces=triangles(o).filter(t=>t.every(v=>area.containsPoint(v))),p=faces.flat();
  const aabb=ext(p),obb=cuboid(aabb),counts={},size=aabb.getSize(V());
  eq(faces.length,12,name);eq(new Set(p.map(v=>v.toArray().join(','))).size,8);
  for(const v of p)assert(obb.points.some(a=>a.distanceTo(v)<1e-8));
  for(const t of faces){
    const tri=new T.Triangle(...t),n=tri.getNormal(V());
    const i=axes.find(k=>Math.abs(n[k])>.999999);assert(i);
    const side=n[i]>0?'max':'min';
    assert(t.every(v=>v[i]===aabb[side][i]));
    const expected=axes.filter(k=>k!==i).reduce((s,k)=>s*size[k],.5);
    assert(Math.abs(tri.getArea()-expected)<1e-9);
    (counts[i+side]??=[]).push(t);
  }
  eq(Object.values(counts).map(t=>t.length),[2,2,2,2,2,2]);
  for(const [s,[a,b]] of Object.entries(counts)){
    const shared=a.filter(v=>b.some(w=>v.equals(w)));
    eq(shared.length,2);
    for(const k of axes)if(k!==s[0])assert(shared[0][k]!==shared[1][k]);
  }
  const bounds=[...aabb.min.toArray(),...aabb.max.toArray()].map(x=>+x.toFixed(5));
  return {name,faces,aabb,obb,bounds};
}
// Call after stage() has registered the repo's normal JSON loader.
export async function doorway(tier='quest'){
  const {buildGreybox}=await import('../../src/world/greybox.js');
  const {roomsOf}=await import('../../src/world/rooms.js');
  const rooms=roomsOf(json('data/rooms'),json('config/showcase').tiers[tier].draw);
  const scans=Object.values(json('data/statues')).filter(s=>s.place.every(a=>rooms[a.room]));
  const {group}=buildGreybox(map,{finished:Object.keys(rooms),
    built:Object.values(rooms).flatMap(r=>r.built??[]),scanned:scans.flatMap(s=>s.place.map(a=>a.code))});
  group.updateMatrixWorld(true);
  const one=k=>{const a=group.children.filter(o=>o.name===k&&!o.userData.room);eq(a.length,1);return a[0];};
  const wood=one('things'),sky=one('sky');
  const region=(x0,x1)=>new T.Box3(V(x0,-.01,39.75),V(x1,3.31,39.87));
  const doors=[block(wood,'slab',region(exit.x0-.01,exit.x1+.01)),
    block(sky,'west pane',region(exit.x0,cx)),block(sky,'east pane',region(cx,exit.x1))];
  const bounds=doors.map(d=>d.bounds);
  eq(bounds,[[28.5,0,39.79,31.5,3.3,39.85],[28.7,.9,39.77,29.9,2.9,39.8],[30.1,.9,39.77,31.3,2.9,39.8]]);
  return {group,doors,bounds,wood,sky,seal:hash(doors.map(d=>d.faces))};
}
// Prove the entire footprint is one plane: three abutting rectangles,
// each split on a shared diagonal. A point probe alone could miss a gap.
export function contactPlane(scene){
  const floor=scene.getObjectByName('lobby_floor');
  const region=new T.Box3(V(29,-.01,39),V(31,.01,40));
  const faces=triangles(floor).filter(t=>ext(t).intersectsBox(region));
  eq(faces.length,6);
  const sets=new Map();
  for(const t of faces){
    const tri=new T.Triangle(...t);assert(tri.getNormal(V()).y>.999999);
    const b=ext(t);eq([b.min.y,b.max.y],[0,0]);
    const size=b.getSize(V());assert(Math.abs(tri.getArea()-.5*size.x*size.z)<1e-8);
    assert(t.every(v=>[b.min.x,b.max.x].includes(v.x)&&[b.min.z,b.max.z].includes(v.z)));
    const key=b.min.x+':'+b.max.x;
    if(!sets.has(key))sets.set(key,[]);
    sets.get(key).push(t);
  }
  const strips=[...sets.values()].map(pair=>{
    eq(pair.length,2);
    const b=ext(pair.flat()),shared=pair[0].filter(v=>pair[1].some(u=>u.equals(v)));
    eq(shared.length,2);assert(shared[0].x!==shared[1].x&&shared[0].z!==shared[1].z);
    eq(new Set(pair.flat().map(v=>v.toArray().join(','))).size,4);
    return b;
  }).sort((a,b)=>a.min.x-b.min.x);
  eq(strips.length,3);
  for(let i=1;i<strips.length;i++){
    eq(strips[i].min.x,strips[i-1].max.x);
    eq([strips[i].min.z,strips[i].max.z],[strips[0].min.z,strips[0].max.z]);
  }
  const b=ext(faces.flat()),ray=new T.Raycaster(V(),V(0,-1,0),0,3);
  eq([...b.min.toArray(),...b.max.toArray()].map(x=>+x.toFixed(5)),[28.7,0,38.2,31.3,0,39.85]);
  function clearance(v,check=false){
    assert(v.x>=b.min.x&&v.x<=b.max.x&&v.z>=b.min.z&&v.z<=b.max.z,'outside measured floor');
    if(check){
      ray.ray.origin.set(v.x,2,v.z);const hit=ray.intersectObject(floor,false)[0];
      assert(hit&&hit.object===floor&&Math.abs(hit.point.y)<1e-7);
    }
    return v.y-b.max.y;
  }
  return {b,faces,clearance,seal:hash(faces)};
}
export function installedBoxes(scene,e){
  const o=scene.getObjectByName('night things: boxes');
  eq([o.isInstancedMesh,o.material.depthWrite,o.visible,o.material.visible],[true,true,true,true]);
  const p=o.geometry.attributes.position;
  const unitSet=new Set(Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i).toArray().join(',')));
  eq(unitSet,new Set(unit.map(a=>a.toArray().join(','))));
  return links.map(i=>{
    assert(i<o.count);const m=M(),c=new T.Color();o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);
    o.getColorAt(i,c);eq(c.getHexString(),i===lock?'b08d3c':'9a9aa0');
    const want=transform(i,e);assert(m.elements.every((x,j)=>Math.abs(x-want.elements[j])<epsilon),'unexpected matrix '+i);
    return m;
  });
}
export function summary(values){
  const rows=values.map(a=>a.g);
  assert(rows.every(Number.isFinite));
  const min=Math.min(...rows),at=values[rows.indexOf(min)].k;
  const hit=values.filter(r=>r.g< -epsilon).map(r=>r.k);
  return {min:mm(min),at,hit};
}
export function boxTest(matrices,env,check=false){
  eq(matrices.length,10);
  const parts=matrices.map(box),doors=[],pairs=[],ground=[];
  for(const [i,a] of parts.entries()){
    const k=links[i],y=a.points.map(v=>env.floor.clearance(v,check));
    ground.push({k,g:Math.min(...y),under:y.filter(v=>v< -epsilon).length,on:y.filter(v=>Math.abs(v)<=epsilon).length});
    for(const d of env.doors)doors.push({k:k+':'+d.name,g:gap(a,d.obb)});
    for(let j=0;j<i;j++)pairs.push({k:links[j]+':'+k,g:gap(a,parts[j])});
  }
  eq([ground.length,doors.length,pairs.length],[10,30,45]);
  return {floor:summary(ground),doors:summary(doors),pairs:summary(pairs),touch:ground.filter(g=>g.on).map(g=>g.k),
    lock:ground.at(-1),worstLink:mm(Math.min(...ground.slice(0,-1).map(g=>g.g))),digest:hash([ground,doors,pairs])};
}
export function checkSAT(){
  const a=box(M()),b=box(M().makeRotationZ(Math.PI/4).setPosition(1.1,1.1,0));
  assert(ext(a.points).intersectsBox(ext(b.points))&&gap(a,b)>0,'broad phase false positive');
  const f=box(M().makeScale(3,.1,.1)),g=box(M().makeScale(.1,3,.1));
  assert(f.points.every(v=>!ext(g.points).containsPoint(v))&&g.points.every(v=>!ext(f.points).containsPoint(v)));
  assert(Math.abs(gap(f,g)+.1)<1e-10,'crossing without a corner inside');
  eq(gap(a,box(M().setPosition(1,0,0))),0);
  assert(gap(a,box(M().setPosition(.999,0,0)))< -epsilon);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {stage}=await import('./redial-room.mjs');await stage();checkSAT();
  const [q,d]=[await doorway(),await doorway('desktop')];eq(q.seal,d.seal);
  console.log('Exit. Quest and desktop',q.seal,q.bounds);
  for(const flat of [false,true])for(const k of [0,90,120,141,147]){
    const e=phase(k,true),r=boxTest(links.map(i=>transform(i,e,flat)),{doors:q.doors,floor:{clearance:v=>v.y}});
    console.log(flat?'R741':'Installed',k,JSON.stringify([r.floor,r.doors,r.pairs]));
  }
}
