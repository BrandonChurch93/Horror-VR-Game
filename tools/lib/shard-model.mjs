// R598. The original mug and jar acceptance tests point at older checkouts.
// Keep those intact. Inspect the delivered index, then the actual transformed
// debris against the triangles in the very same office that the game loads.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Box3,Euler,Matrix4,Vector3,Ray,Triangle} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {parent,shape,indexPin} from './shard-live.mjs';

const eq=assert.deepEqual;
const old=f=>execFileSync('git',['show',parent+':'+f]);
const round=x=>Math.round(x*1e6)/1e6;
const um=x=>Math.round(x*1e6)+0;
const point=()=>new Vector3();
const load=async b=>{
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
  scene.updateMatrixWorld(true);
  return scene;
};
function tuples(m){
  const a=m.geometry.attributes.position;
  return Array.from({length:a.count},(_,i)=>point().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld));
}
function triangles(m,pts){
  const ix=m.geometry.index.array;
  assert(ix.every(i=>i<pts.length)&&ix.length%3===0);
  return Array.from({length:ix.length/3},(_,i)=>new Triangle(...[0,1,2].map(j=>pts[ix[3*i+j]])));
}
// Weld the UV splits in the GLB, not just points at the same height.
// Tubes making one handle overlap at the joints. Do not call the tubes
// separate flying pieces, or claim a triangle count proves solid volume.
function parts(tris){
  const key=v=>v.toArray().map(um).join(','),adj=new Map(),seen=new Set();
  for(const {a,b,c} of tris){
    const keys=[a,b,c].map(key);
    for(const k of keys){
      if(!adj.has(k))adj.set(k,new Set());
      for(const l of keys)adj.get(k).add(l);
    }
  }
  const spans=[];
  for(const k of adj.keys()){
    if(seen.has(k))continue;
    const queue=[k],ys=[];
    while(queue.length){
      const p=queue.pop();if(seen.has(p))continue;
      seen.add(p);ys.push(+p.split(',')[1]);
      for(const l of adj.get(p))queue.push(l);
    }
    spans.push([Math.min(...ys),Math.max(...ys)]);
  }
  eq(spans.length,15);
  eq(spans.filter(([y])=>y===0),[[0,40000]]);
  eq(spans.filter(([y])=>y===500).length,8);
  eq(spans.filter(([y])=>y===1500).length,6);
  return spans;
}
const rejectedShape='4a603fc273cef1b46cf6a52d44560591cc453dd1a0f6bea09446c60df455f64c';
const rejectedIndex='75eff8ca2f5666af71592c8ffe62a5759dd29d2d7fec75feb77939df4f542c99';
export async function inspect(incoming,rejected=false){
  const source=incoming?incoming+'/props.json':'data/props.json',index=read(source);
  eq(sha(index),rejected?rejectedIndex:indexPin);
  const all=JSON.parse(index),prior=JSON.parse(old('data/props.json'));
  const {mugs_broken:f,...rest}=all;
  const lost=prior.shatter_broken.place.pop();
  eq(rest,prior);eq(lost,{...all.mugs.place[0],code:'N31/broken'});
  eq([f.place,f.parts,f.pieces,f.recipe,f.stand_ins,f.quads,f.copies,f.night],
     [[lost],['mug_shards__crock'],['mug_shards'],all.mugs.recipe,[],252,true,true]);
  const rows=Object.entries(all),pos=rows.flatMap(([k,m])=>m.place.map(p=>[p.code,k,p]));
  eq([rows.length,pos.length],[37,82]);
  const kind=code=>pos.filter(r=>r[0]===code).map(r=>r[1]);
  eq(kind('N31'),['mugs']);eq(kind('N31/broken'),['mugs_broken']);
  const jars=['N3','N4','N10','N20','N21','N22','N23','N26'];
  eq(all.shatter.place.map(p=>p.code),jars);
  eq(all.shatter_broken.place,all.shatter.place.map(p=>({...p,code:p.code+'/broken'})));
  for(const jar of jars){eq(kind(jar),['shatter']);eq(kind(jar+'/broken'),['shatter_broken']);}
  const map=JSON.parse(read('data/map.json'));
  eq(map.noise.filter(q=>q.code==='N31'),
    [{code:'N31',room:'office',x:25.1,y:39.5,name:'Mugs on the shelf',kind:'shatter',reach:'room',throw:'mugs'}]);
  for(const [key,p] of rows){
    eq(p.file,'props/'+key+'.glb');
    const b=read(incoming&&p===f?incoming+'/mugs_broken.glb':'public/'+p.file);
    eq([b.length,sha(b)],[p.bytes,p.sha256],key);
  }
  const glb=read(incoming?incoming+'/mugs_broken.glb':'public/'+f.file);
  eq([sha(glb),glb.length],rejected?[rejectedShape,36552]:[shape,36548]);
  const {children}=await load(glb);
  eq(children.map(c=>c.name),['mugs_broken__mug_shards__crock']);
  const m=children[0],pts=tuples(m),ix=Array.from(m.geometry.index.array);
  eq(m.matrixWorld.elements,new Matrix4().elements);
  const faces=triangles(m,pts);
  eq([pts.length,faces.length],[1008,504]);
  const bounds=new Box3().setFromPoints(pts),hull=[bounds.min,bounds.max].map(v=>v.toArray());
  eq(hull.map(row=>row.map(v=>+v.toFixed(4))),f.box);
  const radius=Math.max(...pts.map(v=>Math.hypot(v.x,v.z)));
  if(rejected)eq(um(radius),231295);else assert(radius<=.21);
  const spans=parts(faces);
  const room=JSON.parse(read('data/rooms.json')).office,bytes=read('public/'+room.file);
  eq([room.sha256,sha(bytes),room.bytes],['5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b',room.sha256,bytes.length]);
  const office=await load(bytes),floor=office.getObjectByName('office_floor'),ground=tuples(floor);
  assert(ground.every(v=>v.y===0));
  const sheet=triangles(floor,ground);
  const solid=office.children.filter(q=>q!==floor).flatMap(q=>triangles(q,tuples(q))
    .map(t=>({t,name:q.name,box:new Box3().setFromPoints([t.a,t.b,t.c])})));
  const mesh={vertices:pts.flatMap(p=>p.toArray()),indices:ix};
  const summary={models:rows.length,placements:pos.length,placementHash:hash(pos),jars,jar:all.shatter_broken.sha256,
    whole:all.mugs.sha256,debris:sha(glb),physicalMesh:hash(mesh),vertices:pts.length,triangles:faces.length,
    radiusMM:round(radius*1000),spansUM:spans,floor:sha(bytes),floorTriangles:sheet.length};
  // Derive the front face from the room, not the logical hiding volume.
  const lip=solid.filter(({name,t})=>name==='office_metal'&&[t.a,t.b,t.c].every(p=>
    p.x>=20.9399&&p.x<=22.0601&&p.y>=0&&p.y<=.10001&&Math.abs(p.z-39.175)<.00001));
  const lipBounds=new Box3().setFromPoints(lip.flatMap(({t})=>[t.a,t.b,t.c]));
  eq([lipBounds.min,lipBounds.max].map(v=>v.toArray().map(x=>+x.toFixed(3))),
    [[20.94,0,39.175],[22.06,.1,39.175]]);
  return {all,summary,mesh,pts,sheet,solid,lipBounds};
}

// An overlapping axis-aligned box is not evidence that the triangles cut
// through one another. Count distinct triangle pairs with an edge through a
// face, in either direction. This test does not cover coplanar contact.
function through(p,q){
  return [[p.a,p.b],[p.b,p.c],[p.c,p.a]].some(([a,b])=>{
    const d=b.clone().sub(a),r=new Ray(a,d.clone().normalize());
    const h=r.intersectTriangle(q.a,q.b,q.c,false,point());
    return h&&h.distanceTo(a)>1e-8&&h.distanceTo(a)<d.length()-1e-8;
  });
}

// Check support in the exported room, not a hypothetical infinite plane.
// Every submitted vertex gets its own vertical ray at its actual x,z. An
// overlap with another room triangle's bounds is flagged for inspection.
export function landing(model,matrix){
  const pose=new Matrix4().fromArray(matrix),down=new Vector3(0,-1,0);
  const world=model.pts.map(v=>v.clone().applyMatrix4(pose)),hit=point();
  const gaps=world.map(p=>{
    const ray=new Ray(new Vector3(p.x,1,p.z),down);
    assert(model.sheet.some(t=>ray.intersectTriangle(t.a,t.b,t.c,false,hit)),'off the office floor');
    assert(Math.abs(hit.y)<1e-7&&p.y>=-1e-7,'below the surface');
    return um(p.y-hit.y);
  });
  const box=new Box3().setFromPoints(world);
  const overlaps=model.solid.filter(q=>box.intersectsBox(q.box)&&box.intersectsTriangle(q.t));
  const ix=model.mesh.indices;
  let pairs=0;
  for(const {t} of overlaps){
    for(let j=0;j<ix.length;j+=3){
      const face=new Triangle(world[ix[j]],world[ix[j+1]],world[ix[j+2]]);
      if(through(face,t)||through(t,face))pairs++;
    }
  }
  const zExtentMM=round(1000*(box.max.z-matrix[14]));
  const atLocker=box.min.x>=model.lipBounds.min.x&&box.max.x<=model.lipBounds.max.x&&
    box.max.y<=model.lipBounds.max.y&&matrix[14]>39;
  return {at:pose.elements.slice(12,15),rays:gaps.length,minUM:Math.min(...gaps),maxUM:Math.max(...gaps),
    pairs,zExtentMM,frontGapMM:atLocker?round(1000*(model.lipBounds.min.z-box.max.z)):null,
    zero:gaps.filter(v=>v===0).length,nearby:[...new Set(overlaps.map(q=>q.name))],candidates:overlaps.length,
    span:[box.min,box.max].map(v=>v.toArray().map(round))};
}
// The two eyes in the recorded IWER device are symmetric. Bound the
// old AND new silhouettes from the raw meshes and the measured midpoint
// of the eyes. This is independent of the observed change rectangle.
export async function stereoBounds(model,at){
  const {optics}=await import('./xr-edge-read.mjs');
  const {tan,ipd}=optics(),deg=Math.PI/180;
  const jar=await load(read('public/'+model.all.shatter_broken.file));
  const pts=jar.children.flatMap(m=>tuples(m));assert(pts.length>0);
  const pose=new Matrix4().fromArray(at);
  const vertices=[...pts,...model.pts].map(p=>p.clone().applyMatrix4(pose));
  return head=>{
    assert(Math.abs(head.eyesApart-ipd)<.00001);
    const p=new Vector3(head.x,head.y,head.z);
    const rotation=new Euler(head.pitch*deg,head.yaw*deg,head.roll*deg,'YXZ');
    const view=new Matrix4().makeRotationFromEuler(rotation).invert();
    const q=vertices.map(t=>t.clone().sub(p).applyMatrix4(view));
    assert(q.every(t=>t.z<0));
    return [-1,1].map((sign,i)=>{
      const x=q.map(t=>i*640+320*(1-(t.x-sign*head.eyesApart/2)/(t.z*tan)));
      const y=q.map(t=>320*(1+t.y/(t.z*tan)));
      return [Math.floor(Math.min(...x)),Math.floor(Math.min(...y)),
        Math.ceil(Math.max(...x)),Math.ceil(Math.max(...y))];
    });
  };
}
export function compareModels(a,b){
  eq(a.summary.debris,rejectedShape);eq(b.summary.debris,shape);assert.notEqual(shape,rejectedShape);
  eq(a.mesh.indices,b.mesh.indices);eq(a.pts.slice(0,240),b.pts.slice(0,240));
  eq(a.pts.map(p=>p.y),b.pts.map(p=>p.y));
  const {mugs_broken:u,...left}=a.all,{mugs_broken:v,...right}=b.all;
  eq(left,right);eq({...u,box:v.box,sha256:v.sha256,bytes:v.bytes},v);
  const moved=a.pts.filter((p,i)=>!p.equals(b.pts[i])).length;
  assert(moved>0);
  return {moved,foot:hash(a.mesh.vertices.slice(0,720)),fixedHeight:hash(a.pts.map(p=>p.y))};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const model=await inspect(process.argv[2]);
  console.log('Model verified',hash(model.summary),JSON.stringify(model.summary));
  process.exit(0);
}
