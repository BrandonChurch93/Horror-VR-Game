// Apply the pinned test piece again to the original GLB in node, separate
// from the browser capture. Compare every position and triangle, including
// the untouched room. The test never replaces the shipped GLB on disk.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {DoubleSide,FrontSide,Matrix4,MeshStandardMaterial,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {digest} from './locker-night.mjs';
import {box,partition,courtSHA} from './pa-wood.mjs';
import {drawFaces,atAngle} from './inset-arc.mjs';
import {turnAt,close} from './inset-record.mjs';
import {hatchCode} from './inset-page.mjs';

const eq=assert.deepEqual,I=new Matrix4().toArray();
export function packed(m){
  const {attributes,index}=m.geometry;
  return {vertices:Array.from(attributes.position.array),indices:index?Array.from(index.array):null};
}
function selected(part){
  const {geom:{vertices,indices},id}=part,n=indices?.length??vertices.length/3;
  assert(n>0&&n%3===0);
  const take=i=>new Vector3().fromArray(vertices,3*(indices?indices[i]:i));
  const triangles=[],inside=[],outside=[];
  for(let i=0;i<n;i+=3){
    const t=[take(i),take(i+1),take(i+2)],q=t.map(p=>p.toArray());
    if(box.some(([lo,hi],j)=>q.every(v=>v[j]<lo)||q.every(v=>v[j]>hi))){
      outside.push(q);continue;
    }
    triangles.push(t);inside.push(...q.flat());
  }
  // Match pa-page's serialization as well as the actual vertices. The
  // independent comparator hashes the stored field order byte for byte.
  return {outside,triangles,part:{id:'sculpture_'+id,geom:{vertices:inside,indices:null},source:n/3}};
}
const facesKey=t=>t.map(v=>v.toArray().join(',')).sort().join(';');
export async function rebuild(plan,path,pin){
  const {source,library}=await hatchCode(path,pin);
  const mod=await import(pathToFileURL(resolve(path)));
  const {b,hash}=plan.m.pkg.files.get('rooms/sculpture.glb');eq(hash,courtSHA);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const ids=['oak','brass','dark'],list=ids.map(id=>scene.getObjectByName('sculpture_'+id));
  const [oak,brass,dark]=list;
  scene.updateMatrixWorld(true);
  for(const m of list){
    eq(m.matrixWorld.toArray(),I);
    // rooms.js keeps the file's geometry but creates a new mesh with
    // materials.js's front-facing standard material. The GLB's placeholder
    // is two-sided. Assert both independently, never copy the observation
    // from the page back into the offline reference.
    eq(m.material.side,DoubleSide);
    m.material=new MeshStandardMaterial();
    eq(m.material.side,FrontSide);
    // Match the two V-axis inversions performed by src/world/rooms.
    for(const name of ['uv','uv1']){
      const uv=m.geometry.getAttribute(name);
      if(uv)for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
    }
    m.castShadow=m.receiveShadow=true;
  }
  const before=list.map((m,i)=>({id:ids[i],geom:packed(m)}));
  const model=mod.buildHatch({oak:oak.material,brass:brass.material,brassPull:false});
  const swapped=mod.openCase({oak,brass,dark},model);
  const moving=[];model.leaf.traverse(m=>{if(m.isMesh)moving.push(m);});eq(moving.length,1);
  const [panel]=moving;assert(panel.material===oak.material&&panel.receiveShadow&&panel.castShadow);
  const actual=[...list,panel].map((m,i)=>({id:ids[i]??'panel',geom:packed(m),side:m.material.side,
    cast:m.castShadow,receive:m.receiveShadow}));
  // Match by the geometry of the triangles, not by their offset in the
  // index buffer; interleaved unrelated room parts must survive the cut.
  const after=actual.slice(0,3).map(selected),original=before.map(selected);
  for(const [i,t] of after.entries())eq(digest(t.outside),digest(original[i].outside));
  const {leaf,fixed}=partition(plan.wood.triangles);
  eq(original[0].part,plan.wood.geometry[0]);
  eq(digest([original[0].part]),digest(plan.wood.geometry));
  const kept=new Set(after[0].triangles.map(facesKey));
  console.log('Original, recut and grafted triangles in scope',original.map(q=>q.triangles.length),
    after.map(q=>q.triangles.length),'fixed kept',fixed.filter(t=>kept.has(facesKey(t))).length,
    'old door left',leaf.filter(t=>kept.has(facesKey(t))).length);
  eq(fixed.filter(t=>kept.has(facesKey(t))).length,88);
  eq(leaf.filter(t=>kept.has(facesKey(t))).length,0);
  const wood={triangles:after[0].triangles,geometry:[after[0].part]};
  const stationary=after.map(t=>t.part).filter(p=>p.geom.vertices.length);
  const solids=stationary.flatMap(t=>drawFaces(t.geom,I,t.id));
  const oldCase=original.map(t=>t.part).flatMap(t=>drawFaces(t.geom,I,t.id));
  const matrices=[];
  for(let j=0;j<=16;j++){
    model.set(90*j/16);model.leaf.updateMatrixWorld(true);
    matrices.push(panel.matrixWorld.toArray());
  }
  const base=turnAt(0).invert().multiply(new Matrix4().fromArray(matrices[0])).toArray();
  for(const [i,m] of matrices.entries())close(m,turnAt(i/16).multiply(new Matrix4().fromArray(base)).toArray(),1e-8);
  const part={id:'panel',geom:actual.at(-1).geom,base};
  const movingAt=atAngle([part]);
  swapped.restore();
  for(const [i,m] of list.entries())eq(packed(m),before[i].geom);
  const summary={source,library,geometry:digest(actual),original:original.map(t=>t.triangles.length),
    fixed:after.map(t=>t.triangles.length),moving:movingAt(0).length,matrices:digest(matrices)};
  return {mod,model,summary,wood,stationary,solids,oldCase,part,movingAt,matrices,actual,base};
}

export function verifyOverlay(a,trial){
  const {actual,source,library,log,views}=a.hatch;
  eq([source,library,digest(actual)],[trial.summary.source,trial.summary.library,trial.summary.geometry]);
  eq(views.length,a.frames.length);assert(log.length);
  const xr=!!a.hand;
  let draws=0;
  function check(x,f){
    eq(x.old,xr?false:null);assert(Math.abs(x.deg-90*f)<1e-6);
    close(x.world,turnAt(f).multiply(new Matrix4().fromArray(trial.base)).toArray(),1e-7);
  }
  for(const [i,v] of views.entries()){
    const f=a.frames[i],s=f.state;
    eq([v.tag,v.held,v.seen,v.fixed],[f.tag,true,true,[I,I,I]]);
    check(v,xr?s.xr.travel[0]:Math.min(1,s.job.worked));
    assert(v.draws>draws,'panel not submitted: '+v.tag);draws=v.draws;
  }
  if(xr)for(const r of a.history.hand){
    const sample=log.filter(t=>t.k===r.k&&t.xr);assert(sample.length,'missing draw at '+r.k);
    for(const x of sample)check(x,r.travel[0]);
  }
  return {draws,frames:views.length,history:log.length,posed:views.map(t=>t.deg)};
}
