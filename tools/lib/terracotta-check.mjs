// R713. Rebuild the cut mask from coincident triangles, not the authored
// vertex numbers. Inspect the material of the real single moving copy.
// node --import ./tools/lib/terracotta-hook.mjs tools/lib/terracotta-check.mjs ROOT
import ok from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Color,Mesh,Vector3} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {setup} from './splinter-hook.mjs';
import {bindFracture} from './splinter-motion.mjs';
import {bands,core} from './terracotta-motion.mjs';
const eq=ok.deepStrictEqual, mm=x=>+(1000*x).toFixed(3);
const xyz=(a,i)=>new Vector3().fromBufferAttribute(a,i);

// Parts are in the order used by both the GLB loader and the game. Index
// a face three ways: by position only, by piece, and by merged vertex.
export function mask(s){
  const faces=new Map(),indices=new Map(),paint=new Set(),exposed=new Set();
  let offset=0;
  for(const {piece,surface,geo:g} of s.parts){
    if(surface!=='crock')continue;
    const a=g.attributes.position;
    indices.set(piece,[]);
    for(let i=0;i<g.index.count;i+=3){
      const tri=[0,1,2].map(j=>g.index.getX(i+j)),points=tri.map(n=>xyz(a,n));
      const key=points.map(p=>p.toArray().map(v=>Math.round(v*1e7)).join(',')).sort().join('|');
      const [p,q,r]=points,normal=q.sub(p).cross(r.sub(p)).normalize();
      if(!faces.has(key))faces.set(key,[]);
      faces.get(key).push({piece,tri,offset,normal});
    }
    offset+=a.count;
  }
  let pairs=0;
  for(const list of faces.values()){
    const cut=list.length>1;
    if(cut){
      eq(list.length,2);const [a,b]=list;ok(a.piece!==b.piece);
      ok(a.normal.dot(b.normal)<-.999999);pairs++;
    }
    for(const {piece,tri,offset} of list){
      if(cut)indices.get(piece).push(...tri);
      for(const j of tri)(cut?exposed:paint).add(j+offset);
    }
  }
  const ranges=[];
  for(let k=0;k<offset;k++){
    ok(exposed.has(k)!==paint.has(k),'unused or shared clay vertex '+k);
    if(!exposed.has(k))continue;
    if(k===ranges.at(-1)?.[1])ranges.at(-1)[1]++;
    else ranges.push([k,k+1]);
  }
  eq([pairs,offset,paint.size,exposed.size,ranges.length],[288,3797,2661,1136,18]);
  eq(ranges,bands);
  return {indices,exposed,summary:{pairs,vertices:offset,glaze:paint.size,clay:exposed.size,ranges:ranges.length}};
}

// R711 consumes the very same model. Never clone a posed or coloured
// batch as an input: the buffers owned by the older rig are independent.
export function original(s){
  const kind={mid:s.kind.mid.clone(),meshes:s.kind.meshes.map(m=>{
    const part=m.userData.part;
    const g=mergeGeometries(s.parts.filter(p=>p.surface===part).map(p=>p.geo));
    const mesh=new Mesh(g);mesh.userData.part=part;return mesh;
  })};
  return bindFracture(kind,s.parts,s.index.amphora_broken);
}
export async function check(root){
  await setup(root);
  const {rig,digest}=await import('./splinter-check.mjs'),{fixture}=await import('./vessel-load.mjs');
  const {at}=await import('./splinter-sweep.mjs'),{hash,hz,rules,map}=await import('./listener-walk.mjs');
  const s=await rig(root),{exposed,summary}=mask(s),old=original(s);
  const {instrument}=await fixture(root,true),all=instrument(()=>{}).props.copies.children;
  const active=m=>m.userData.prop==='amphora_broken'&&m.userData.part==='crock';
  const [m]=all.filter(active);eq(all.filter(active).length,1);
  const g=m.geometry,a=g.attributes,mat=m.material;
  const crock=s.batches.find(b=>b.mesh.userData.part==='crock');
  eq([m.count,m.castShadow,m.receiveShadow,mat.vertexColors,mat.color.getHexString(),mat.emissive.getHexString()],
     [1,true,true,true,'b3a78d','000000']);
  eq(a.position.array,crock.raw);eq(g.index.array,crock.mesh.geometry.index.array);
  eq(a.color.array,crock.mesh.geometry.attributes.color.array);
  for(const other of all)if(!active(other)){
    ok(!other.material.vertexColors&&!other.geometry.attributes.color);
    ok(other.material!==mat);
  }
  const base=new Color('#b3a78d'),cut=new Color('#ffe6ba');
  eq(core,'#ffe6ba');eq([a.color.count,a.color.itemSize],[a.position.count,3]);
  for(let k=0;k<a.position.count;k++){
    const value=new Color().fromBufferAttribute(a.color,k).multiply(mat.color);
    const target=exposed.has(k)?cut:base;
    ok(value.toArray().every((v,j)=>Math.abs(v-target.toArray()[j])<1e-7),'colour '+k);
  }
  const material={...summary,otherBatches:all.length-1,shader:mat.type,base:base.getHexString(),
    core:cut.getHexString(),emission:mat.emissive.getHexString(),colour:digest(a.color.array)};
  const [cx,cz]=at(0,'slow'),loc=s.index.amphora_broken.place[0];
  eq([loc.code,loc.rot,loc.x,loc.z],['N22/broken',314,44.2,19.3]);
  const normal=new Vector3(loc.x-cx,0,loc.z-cz).transformDirection(s.mat.clone().invert());
  ok(normal.z>.99);eq(old.pieces.map(p=>p.name),s.pieces.map(p=>p.name));
  const height=map.noise.find(n=>n.code==='N22').on;
  // Displacements are for equally weighted piece bounding-box centres,
  // not a claim about momentum or about the motion from a different hit.
  function measure(rig,step){
    rig.pose(step/hz,height,rules.hand.gravity);
    const v=rig.pieces.map(p=>p.centre.clone().applyMatrix4(p.matrix));
    const d=v.map((q,i)=>q.clone().sub(rig.pieces[i].centre).dot(normal));
    const radius=v.map(p=>Math.hypot(p.x,p.z));
    const mean=a=>a.reduce((n,x)=>n+x,0)/a.length,r=mean(radius);
    return {meanAway:mm(mean(d)),radialSD:mm(Math.sqrt(mean(radius.map(x=>(x-r)**2)))),
      range:[mm(Math.min(...radius)),mm(Math.max(...radius))],positive:d.filter(x=>x>0).length};
  }
  const trajectory=[0,3,7,11,27,36,45,hz].map(step=>{
    const before=measure(old,step),after=measure(s,step);
    if(!step){
      eq(before,after);
      for(const [j,b] of old.batches.entries()){
        eq(b.xyz.array,s.batches[j].xyz.array);eq(b.ns.array,s.batches[j].ns.array);
      }
    }else ok(after.meanAway>before.meanAway);
    return {step,before,after};
  });
  const {before,after}=trajectory.at(-1);
  ok(after.radialSD>before.radialSD&&after.meanAway>0);
  const report={material,contact:[cx,cz],normal:normal.toArray(),trajectory};
  console.log('Clay',JSON.stringify(material));
  console.log('Displacements mm',JSON.stringify(trajectory));
  console.log('Material and motion',hash(report));
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);await check(process.argv[2]);
}
