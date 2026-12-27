// R768. Hold the room, tilt and body inputs fixed. Compare mesh
// triangles with the navigation square, not a made-up human shoulder.
// node tools/lib/foldout-clearance.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {map,rules,sha,hash} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
import {prepare} from './tins-route.mjs';
import {stand} from './pamphlet-object.mjs';
import {room,envelope,mm} from './pamphlet-clearance.mjs';
import {foldout,deform,details,width,depth,pleat,back,pivot} from './foldout-object.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),B=()=>new T.Box3();
const metres=([x,y,z])=>V(.001*x,.001*y,.001*z);
const round=b=>[b.min,b.max].map(p=>p.toArray().map(mm));
const bits=a=>sha(Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength));
const gap=(a,b)=>Math.hypot(...['x','y','z'].map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
const checksum=g=>[g.attributes.position,g.attributes.normal,g.attributes.color,g.index].map(bits);
function check(v,base){
  const {geometry:g,parts}=v,{position:p,normal:n,color:c}=g.attributes,ix=g.index;
  const minimum=V(),a=V(),b=V(),c0=V(),keys=new Set(),extra=B(),front=B();
  let t=0,j=0,small=Infinity;
  eq([p.count,n.count,c.count],[p.count,p.count,p.count]);
  for(const att of [p,n,c,ix])assert(att.array.every(Number.isFinite));
  for(const o of parts){
    eq([o.first,o.start,o.count%3],[t,j,0]);
    const color=new T.Color(o.tint).toArray().map(Math.fround);keys.add(o.piece);
    for(;j<o.end;j++){
      const u=minimum.fromBufferAttribute(p,j);
      assert(Math.abs(a.fromBufferAttribute(n,j).length()-1)<1e-6);
      assert(color[0]===c.getX(j)&&color[1]===c.getY(j)&&color[2]===c.getZ(j));
      if(j>=base.vertices)extra.expandByPoint(u);
      if(o.piece==='hem')front.expandByPoint(u);
    }
    for(;t<o.first+o.count;t+=3){
      for(let h=t;h<t+3;h++)assert(ix.getX(h)>=o.start&&ix.getX(h)<o.end);
      a.fromBufferAttribute(p,ix.getX(t));b.fromBufferAttribute(p,ix.getX(t+1)).sub(a);
      c0.fromBufferAttribute(p,ix.getX(t+2)).sub(a);small=Math.min(small,.5*b.cross(c0).length());
    }
  }
  eq([j,t],[p.count,ix.count]);assert(small>1e-12);
  eq([p,n,c,ix].map((a,i)=>bits({array:a.array.subarray(0,i===3?3*base.triangles:3*base.vertices)})),base.buffers);
  eq(hash(parts.slice(0,404)),base.parts);
  eq([...keys].filter(k=>k.startsWith('room ')).sort(),map.rooms.map(r=>'room '+r.id).sort());
  eq(parts.filter(o=>o.piece==='map door').length,map.doors.length);
  eq(parts.filter(o=>o.piece==='pleats').length,8);
  assert(Math.abs(v.length-pleat)<1e-10);
  assert(extra.min.y>0&&extra.max.x<pivot&&extra.min.z===front.min.z);
  eq(mm(front.getSize(V()).x),width);
  return {vertices:j,triangles:t/3,parts:parts.length,groups:hash(parts),buffers:checksum(g),small,
    bounds:round(g.boundingBox),added:round(extra),hem:round(front),rise:+v.rise.toFixed(6)};
}
export function fit(pool,mesh){
  const rack=stand(),prior=room(pool,rack),{home}=prior,info=details(mesh);
  const model=check(deform(mesh,0),info.old);
  eq(model.bounds,[[-222,0,-depth],[222,1143,145]]);
  const {bounds,arc}=envelope(mesh,home);
  const multi=[];
  for(const d of [6.666667,12,0]){
    const variant=deform(mesh,d),v=check(variant,info.old);
    const m=envelope(mesh,home);
    assert(m.bounds.min.z>=bounds.min.z&&m.bounds.max.z<=bounds.max.z);
    for(const key of ['vertices','triangles','parts','groups'])eq(v[key],model[key]);
    if(d===0)eq(v,model);
    else assert(variant.geometry!==info.free.geometry);
    multi.push([d,v.rise,v.hem,hash(v),m.arc.path]);
  }
  // All intermediate folds stay inside the relaxed sweep. Their X
  // is unchanged, and even a vertical pleat fits within this box.
  const flexible=new T.Box3(metres([-81,579,-depth]),metres([81,601,-back+1]));
  const vec=V();
  for(let d=0;d<=12;d+=.5){
    const {geometry:g}=deform(mesh,d),p=g.attributes.position;
    for(let j=info.fixed.geometry.attributes.position.count;j<p.count;j++){
      vec.fromBufferAttribute(p,j);
      assert(flexible.distanceToPoint(vec)<1e-7,'pleat outside envelope');
    }
    // Only keep the geometry required for the actual replay.
    if(d!==0)info.variants.delete(d);
  }
  deform(mesh,0);
  const floor=prior.proof.panel.map(metres),edge=Math.min(bounds.min.x-floor[0].x,floor[1].x-bounds.max.x,
    bounds.min.z-floor[0].z,floor[1].z-bounds.max.z);
  assert(edge>0&&bounds.min.y>=-1e-6);
  const solid={};
  pool.room.group.traverse(m=>{
    if(!m.isMesh||!m.name.startsWith('lobby_')||m===pool.floor)return;
    for(const f of triangles(m,m.matrixWorld,m.name)){
      const o=solid[m.name]??={count:0,min:Infinity};o.count++;o.min=Math.min(o.min,gap(bounds,f.box));
    }
  });
  eq(Object.values(solid).reduce((s,v)=>s+v.count,0),5894);
  for(const v of Object.values(solid)){assert(v.min>0);v.min=mm(v.min);}
  const wood=map.furn.find(r=>r.id==='bench_l'),seat=new T.Box3(V(wood.x0,0,wood.y0),V(wood.x1,wood.h,wood.y1));
  const bench=mm(gap(bounds,seat));assert(bench>0);
  const proof={model,multi,arc,solid,edge:mm(edge),bench,old:hash(prior.proof),assets:prior.proof.assets};
  const extra=new T.Box3(...model.added.map(metres)).expandByScalar(.000001);
  return {home,bounds,proof,boxes:[rack.geometry.boundingBox,extra],wood:prior.bounds};
}

// Check exactly the indexed faces, including triangles crossing the
// square with all three vertices outside. Use a vertical prism because
// ok(x,z) checks four planar points, not a rendered torso. A one micron
// band allows float32 storage at contact; use a second inset test to
// distinguish a touch from any penetration beyond that band.
const images=new WeakMap();
function tips(g,parts){
  if(images.has(g))return images.get(g);
  const p=g.attributes.position,ix=g.index;
  const out=[];
  for(const o of parts.slice(404)){
    const point=i=>V().fromBufferAttribute(p,ix.getX(i));
    for(let j=o.first;j<o.first+o.count;j+=3){
      const t=new T.Triangle(point(j),point(j+1),point(j+2));
      const z=Math.min(t.a.z,t.b.z,t.c.z);
      if(z<-.36)out.push({k:o.piece,j,t,z});
    }
  }
  assert(out.some(t=>t.k==='hem'));images.set(g,out);return out;
}
const world=new T.Triangle();
export function faces(mesh,square,free=false){
  const {geometry:g,parts}=free?details(mesh).free:{geometry:mesh.geometry,parts:mesh.userData.parts};
  const m=mesh.matrixWorld,z=m.elements[14],hits=[];
  assert(m.elements[2]===0&&m.elements[6]===0&&m.elements[10]===1);
  assert(square.max.z<z-.36);
  for(const f of tips(g,parts)){
    if(f.z+z>square.max.z)continue;
    world.copy(f.t);for(const p of [world.a,world.b,world.c])p.applyMatrix4(m);
    if(square.intersectsTriangle(world))hits.push([f.k,f.j]);
  }
  return hits;
}
export function prism(b){
  const r=rules.hand.body;
  return new T.Box3(V(b.x-r,-1,b.z-r),V(b.x+r,3,b.z+r));
}
export function probe(mesh,q,c){
  const home=q.pool.api.copyAt('N28').home;
  const box=prism(q.b),outer=box.clone().expandByScalar(1e-6);
  const inner=box.clone().expandByScalar(-1e-6);
  const raw=faces(mesh,outer,true),now=faces(mesh,outer),cut=faces(mesh,inner);
  const parts=a=>[...new Set(a.map(r=>r[0]))];
  const gapZ=mesh.geometry.boundingBox.min.z+home.z-box.max.z;
  if(c.pressing)assert(raw.length>0);
  return {raw:parts(raw),now:parts(now),cut:parts(cut),touches:now.length,
    gap:mm(gapZ),trace:hash([raw,now,cut])};
}

// A large box enclosing the empty zone above the map would falsely
// report a glove collision. Transform the old rack and holder separately.
export function gloves(pool,boxes){
  const samples=[],min={},box=B(),v=V(),world=new T.Matrix4();
  function observe(q){
    const k=q.b.steps,pair=boxes.map(b=>b.clone().applyMatrix4(q.mesh.matrixWorld)),row=[k];
    for(const o of [pool.hands.left.mesh,pool.hands.right.mesh,q.scene.getObjectByName('copies: torch metal')]){
      assert(o.visible&&o.material.visible);box.makeEmpty();
      if(o.isSkinnedMesh){o.skeleton.update();world.copy(o.matrixWorld);}
      else{eq(o.count,1);o.getMatrixAt(0,world);world.premultiply(o.matrixWorld);}
      assert(world.determinant()!==0);
      const p=o.geometry.attributes.position;
      for(let i=0;i<p.count;i++){
        if(o.isSkinnedMesh)o.getVertexPosition(i,v);else v.fromBufferAttribute(p,i);
        box.expandByPoint(v.applyMatrix4(world));
      }
      const distances=pair.map(item=>gap(item,box)),d=Math.min(...distances);
      assert(d>0,o.name+' at '+k);
      const r=min[o.name]??=[[Infinity],[Infinity]];
      for(const [i,val] of distances.entries())if(val<r[i][0])r[i]=[val,k];
      row.push(...distances);
    }
    samples.push(row);
  }
  function report(){
    assert(samples.length&&samples.every(([k],j)=>k===samples[0][0]+j));
    return {count:samples.length,path:hash(samples),
      min:Object.entries(min).map(([name,pair])=>[name,...pair.map(([d,k])=>[mm(d),k])])};
  }
  return {observe,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof}=fit(await prepare('N29',true),foldout());console.log('Fit',hash(proof),JSON.stringify(proof));
}
