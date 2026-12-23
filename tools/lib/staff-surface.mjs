// R618/619. Test the *drawn* instance against the actual Staff room, not
// the item's centre against the navigation cells. The map box is a second
// check: a fragment entirely inside a solid need not cut a single face.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Box3,Matrix4,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const point=()=>new Vector3();
const edges=[[0,1],[1,2],[2,0]];
// An edge must pass through the plane, then through the interior. Ignore
// touching, adjacent faces and contact with the top of a horizontal floor.
function through(a,b){
  const d=point(),q=point(),n=point().crossVectors(d.subVectors(b[1],b[0]),q.subVectors(b[2],b[0]));
  if(n.length()<1e-14)return false;
  n.normalize();
  const h=a.map(p=>d.subVectors(p,b[0]).dot(n));
  for(const [i,j] of edges){
    if(h[i]*h[j]>=0||Math.min(Math.abs(h[i]),Math.abs(h[j]))<=1e-7)continue;
    const x=point().lerpVectors(a[i],a[j],h[i]/(h[i]-h[j]));
    if(edges.every(([s,t])=>d.subVectors(b[t],b[s]).cross(q.subVectors(x,b[s])).dot(n)>=1e-9))
      return true;
  }
  return false;
}
async function parse(b){
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const models=[];
  scene.updateMatrixWorld(true);
  scene.traverse(node=>{
    if(!node.isMesh)return;
    const attr=node.geometry.getAttribute('position'),indices=node.geometry.index.array;
    const pts=Array.from({length:attr.count},(_,j)=>point().fromBufferAttribute(attr,j).applyMatrix4(node.matrixWorld));
    assert(indices.every(i=>i<pts.length)&&indices.length%3===0);
    models.push({name:node.name,pts,indices});
  });
  assert(models.length);return models;
}
function triangles({name,pts,indices}){
  return Array.from({length:indices.length/3},(_,i)=>{
    const v=[0,1,2].map(k=>pts[indices[3*i+k]]);
    return {name,v,box:new Box3().setFromPoints(v)};
  });
}
export async function surfaces(files){
  // The compiler verifies every file against the replay's network receipt.
  const asset=name=>{
    const f=files.get(name);assert(f);eq(f.hash,sha(f.b));
    assert(f.b.equals(read('public/'+name)));return f.b;
  };
  const map=JSON.parse(read('data/map.json')),list=JSON.parse(read('data/props.json'));
  const v=map.furn.find(f=>f.id==='vending');
  eq([v.room,v.x0,v.x1,v.y0,v.y1,v.h],['staff',42.2,43,7.2,8.6,1.9]);
  const room=asset('rooms/staff.glb'),objects=(await parse(room)).flatMap(triangles);
  // R619 moves the floor pieces away from the face. Do not limit this
  // to the old 40 cm margin: intersect against every triangle in the room.
  const staff=map.rooms.find(r=>r.id==='staff');
  eq(staff.rects,[[42,0,50,10]]);
  const bounds=new Box3(point().set(42,0,0),point().set(50,staff.ceil,10));
  assert(objects.some(t=>t.name==='staff_metal')&&objects.some(t=>t.name==='staff_floor'));
  const models=new Map();
  for(const k of ['mugs','mugs_broken','shatter','shatter_broken']){
    const b=asset(list[k].file);eq(sha(b),list[k].sha256);
    const all=await parse(b);eq(all.length,1);models.set(k,all[0]);
  }
  // The cabinet is recessed into its map footprint. Confirm the rendered
  // metal and lit panel really are inside it, allowing 5 micrometres for
  // the GLB floats. The floor and plaster skirting continue behind the
  // cabinet. They are not its metal or panel. Still test ALL room faces
  // for penetration in check(), including that floor and skirting.
  const enclosure=new Box3(point().set(v.x0,0,v.y0),point().set(v.x1,v.h,v.y1)).expandByScalar(.000005);
  const cabinet=objects.filter(t=>['staff_metal','staff_glow'].includes(t.name)&&enclosure.intersectsBox(t.box));
  eq([objects.length,cabinet.length,cabinet.filter(t=>t.name==='staff_glow').length],[1414,158,2]);
  assert(cabinet.every(t=>enclosure.containsBox(t.box)),
    'Check the vending footprint against the current room mesh');
  // A separating plane parallel to the cabinet's nearest supporting
  // plane bounds the air between both meshes. Minima of a linear function
  // on a triangle occur at a vertex. This is a lower bound, NOT an estimate
  // of exact closest distance. Round down and report zero for no proof.
  function gapMM(m,pts){
    const axis=point().setFromMatrixPosition(m);axis.y=0;
    const corner=enclosure.clampPoint(axis,point()),normal=axis.sub(corner).normalize();
    let d=Infinity;
    for(const p of pts)d=Math.min(d,(p.x-corner.x)*normal.x+(p.z-corner.z)*normal.z);
    return Math.max(0,Math.floor(d*1e6)/1e3);
  }
  console.log('Staff surfaces',sha(room),objects.length,'cabinet',cabinet.length);
  function check(instance){
    assert(instance.visible&&instance.shown);
    const model=models.get(instance.kind),m=new Matrix4().fromArray(instance.matrix);
    const pts=model.pts.map(p=>p.clone().applyMatrix4(m)),box=new Box3().setFromPoints(pts);
    const inside=[];
    for(const p of pts){
      if(p.y<0||p.y>=v.h)continue;
      const gap=Math.min(v.x1-p.x,p.x-v.x0,v.y1-p.z,p.z-v.y0);
      if(gap>0)inside.push(gap);
    }
    assert(bounds.containsBox(box),'outside Staff room');
    const hits={},parts=objects.filter(t=>box.intersectsBox(t.box));
    if(parts.length){
      for(const a of triangles({...model,pts}))for(const b of parts){
        if(!a.box.intersectsBox(b.box))continue;
        if(through(a.v,b.v)||through(b.v,a.v))hits[b.name]=(hits[b.name]??0)+1;
      }
    }
    return {at:instance.matrix.slice(12,15),hits,inside:inside.length,gapMM:gapMM(m,pts),
      depthMM:+(Math.max(0,...inside)*1000).toFixed(4),minY:box.min.y};
  }
  return function trace(rows){
    const at=f=>f.pad.visual;
    const airborne=rows.filter(r=>r.air).map(r=>({step:r.step,...check(at(r).whole)}));
    const floor=rows.find(q=>q.label==='floor'),pieces=check(at(floor).broken);
    eq(airborne.length,38);assert(airborne.every(q=>q.minY>0));
    eq(pieces.minY,0);eq(at(floor).broken,at(rows.at(-1)).broken);
    const overlap=q=>q.inside>0||Object.keys(q.hits).length>0;
    const faults=airborne.filter(overlap);
    const minAirGapMM=Math.min(...airborne.map(a=>a.gapMM));
    const closest=airborne.filter(a=>a.gapMM===minAirGapMM).map(a=>a.step);
    return {first:faults[0]??null,steps:faults.map(q=>q.step),pieces,minAirGapMM,
      gapSteps:[closest[0],closest.at(-1),closest.length],
      clear:!faults.length&&!overlap(pieces),signature:hash({airborne,pieces})};
  };
}
