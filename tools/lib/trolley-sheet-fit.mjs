// R616: replay the real skinned H9 glove against a new corridor and the
// saved flat one. Measure surfaces, not AABBs or controller distances.
// node tools/lib/trolley-sheet-fit.mjs GLB ROOM INDEX LEFT_E RIGHT_E LEFT_L RIGHT_L
// INDEX = '-' checks the prospective bytes in memory. For acceptance
// use the actual folded data/rooms.json. See FLOWS.md for the recordings.
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { execFileSync as run } from 'node:child_process';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { skin } from './rim-poses.mjs';
import { faces, contact, controls } from './repair-grasp-geometry.mjs';


const [glb,room,index,...dirs]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(dirs.length,4);
const base='061e4027fb6b58d355dcbe23e3dbb503758225c4';
const saved=f=>run('git',['show',base+':'+f],{maxBuffer:2e6});
const sha=x=>createHash('sha256').update(x).digest('hex');
const meta=p=>JSON.parse(read(p)),V=(a=[0,0,0])=>new T.Vector3(...a),unit=x=>Number(x.toFixed(6));
const nominal=[32.3,.8,10.95],target='corridor_trolley__plaster';

const old=JSON.parse(saved('data/rooms/corridor.json')),next=meta(room);
eq(old.sha256,'dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5');
assert(next.sha256!==old.sha256);
eq(next,{...old,bytes:read(glb).length,sha256:next.sha256,
  air:{...old.air,room_sha256:next.sha256},light:{...old.light,room_sha256:next.sha256}});
for(const k of ['air','light'])eq(sha(read('public/'+next[k].one)),next[k].sha256);
const set=saved('data/rooms.json').toString();
eq(JSON.parse(set).corridor,old);
const joined=set.replaceAll(old.sha256,next.sha256).replace('"bytes": '+old.bytes,'"bytes": '+next.bytes);
eq(JSON.parse(joined),{...JSON.parse(set),corridor:next});
if(index!=='-')eq(read(index,'utf8'),joined);
console.log('Room index',sha(joined),index==='-'?'in memory':'on disk');
const hide=meta('data/map.json').hides.find(q=>q.code==='H9');
eq([hide.room,hide.obj,hide.kind,hide.x,hide.y],['corridor','trolley','under',32.3,10.55]);
function vertices(mesh){
 const p=V();
 const points=Array.from({length:mesh.geometry.attributes.position.count},(_,i)=>
   mesh.getVertexPosition(i,p).applyMatrix4(mesh.matrixWorld).toArray());
 return {name:mesh.name,points,index:Array.from(mesh.geometry.index.array)};
}
async function model(b,receipt){
 eq([b.length,sha(b)],[receipt.bytes,receipt.sha256]);
 const info=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
 scene.updateMatrixWorld(true);
 const result={},meshes=[];
 scene.traverse(q=>{if(q.isMesh)meshes.push(q);});
 eq([meshes.length,new Set(meshes.map(m=>m.name)).size],[8,8]);
 for(const item of meshes){
   const geo=item.geometry;
   const attrs=Object.entries(geo.attributes).sort().map(([k,a])=>[k,a.count,a.itemSize,sha(a.array)]);
   const v=vertices(item);
   result[item.name]={material:item.material.name,attributes:attrs,indices:sha(geo.index.array),world:sha(JSON.stringify(v)),triangles:v.index.length/3};
 }
 const get=name=>vertices(meshes.find(n=>n.name===name));
 const sheet=get(target),range=new T.Box3().setFromPoints(sheet.points.map(a=>V(a)));
 const tris=faces(sheet);
 let least=Infinity,which=-1,at=[];
 for(const t of tris){
   const q=t.t.closestPointToPoint(V(nominal),V()),r=q.distanceTo(V(nominal));
   if(r<least){least=r;which=t.n;at=q.toArray();}
 }
 assert(tris.every(f=>f.normal.lengthSq()>.99),'degenerate triangle');
 const floor=faces(get('corridor_floor'));
 const low=sheet.points.filter(p=>Math.abs(p[1]-range.min.y)<1e-6);
 const under=[];
 for(const a of low){
   const ray=new T.Ray(V(a).add(V([0,.01,0])),V([0,-1,0]));
   const z=floor.map(t=>ray.intersectTriangle(...t.p,false,V())?.y).filter(Number.isFinite);
   assert(z.length>0);
   under.push(a[1]-Math.max(...z));
 }
 const corners=new Set(low.map(([x,,z])=>Number(x>nominal[0])*2+Number(z>10.55)));
 eq(corners.size,4);
 const report={hash:receipt.sha256,tris:Object.values(result).reduce((n,m)=>n+m.triangles,0),part:tris.length,
   vertices:sheet.points.length,lo:range.min.toArray(),hi:range.max.toArray(),nearestToGripMm:least*1000,which,at,
   floorClearanceMm:[Math.min(...under)*1000,Math.max(...under)*1000],lowVertices:under.length,quadrants:corners.size};
 console.log('Room surface',JSON.stringify(report));
 return {result,info,report,tris,sheet};
}

const block=await model(saved('public/'+old.file),old),wheels=await model(read(glb),next);
for(const k of ['materials','nodes','scenes','scene','asset'])eq(block.info[k],wheels.info[k],k);
for(const m of Object.keys(block.result)){
 if(m!==target)eq(block.result[m],wheels.result[m],m);
 else eq(block.result[m].material,wheels.result[m].material);
}

eq([block.report.tris,block.report.part],[3902,10]);
eq(wheels.report.tris-wheels.report.part,block.report.tris-block.report.part);
const others=sha(JSON.stringify({...wheels.result,[target]:undefined}));
eq(others,'3d6613b5afd07316055e1b18034c6d86e0ee0378762c25e24dbc6de4c5b6c642');
console.log('Unchanged 7/7',others);
for(const k of [0,1,2]){
 assert(wheels.report.lo[k]>=block.report.lo[k]-1e-6);
 assert(wheels.report.hi[k]<=block.report.hi[k]+1e-6);
}
assert(Math.abs(block.report.nearestToGripMm-50)<.001);
const paths=['src/world/hands.js','src/xr/hands.js','src/xr/input.js','public/hands/left.glb','data/hands.json'];
eq(run('git',['diff','--name-only','5f2dfc410eb895698785cab0af681222b18d7a36','--',...paths],{encoding:'utf8'}),'');
controls();
const h=await skin('left'),group=new T.Group();group.add(h.group);
const fact=meta('data/hands.json').left;
eq(sha(read('public/'+fact.file)),fact.sha256);
// For each strict triangle crossing, report the finger only when all three
// vertices get over 90 percent of their weight from the same finger.
function regions(mesh){
 const {skinIndex:ind,skinWeight:weights}=mesh.geometry.attributes;
 const names=mesh.skeleton.bones.map(b=>b.name.replace(/\d+$/,''));
 assert(names.includes('index'));
 const labels=Array.from({length:ind.count},(_,i)=>{
   const sum=new Map();
   for(let j=0;j<4;j++){
     const name=names[ind.getComponent(i,j)],w=weights.getComponent(i,j);
     sum.set(name,(sum.get(name)??0)+w);
   }
   return [...sum].find(([,w])=>w>.9)?.[0]??'mixed';
 });
 const order=mesh.geometry.index.array;
 return Array.from({length:order.length/3},(_,i)=>{
   const [a,b,c]=[0,1,2].map(offset=>labels[order[i*3+offset]]);
   return a===b&&b===c?a:'mixed';
 });
}
const influence=regions(h.mesh);
const tip=mesh=>{
 const g=mesh.geometry,bones=mesh.skeleton.bones,i=bones.findIndex(b=>b.name==='index3');assert(i>=0);
 const end=V().setFromMatrixPosition(bones[i].matrixWorld),axis=end.clone().sub(V().setFromMatrixPosition(bones[i].parent.matrixWorld)).normalize();
 const {skinIndex:ind,skinWeight:weights}=g.attributes;
 const last=[];
 for(let v=0;v<ind.count;v++){
   let fraction=0;for(let j=0;j<4;j++)if(ind.getComponent(v,j)===i)fraction+=weights.getComponent(v,j);
   if(fraction>.9)last.push(mesh.getVertexPosition(v,V()).applyMatrix4(mesh.matrixWorld));
 }
 const distance=last.map(p=>p.clone().sub(end).dot(axis)),edge=Math.max(...distance)-.004;
 const far=last.filter((q,j)=>distance[j]>edge);
 return far.reduce((a,p)=>a.add(p),V()).divideScalar(far.length);
};

const log=[],cache=new Map();
const pathsToGrip=[4761,4766,4771,4776,4781,4786,4791,4792,4793,4794,4798];
for(const [which,[side,wait]] of [['left',0],['right',0],['left',120],['right',120]].entries()){
 const raw=read(join(dirs[which],'visit.json.gz')),a=JSON.parse(gunzipSync(raw));
 eq([a.first.seed,a.first.player.room,a.errors,a.stop],[20,'office',[],null]);
 console.log('Visit',side,wait,sha(raw));
 const chosen=a.log.filter(r=>r.game.steps>=pathsToGrip[0]+wait&&r.game.steps<=pathsToGrip.at(-1)+wait);
 eq(chosen.map(r=>r.game.steps-wait),pathsToGrip);
 for(const r of chosen){
   const step=r.game.steps-wait,pad=r.controls[side],mirror=r.light==='left';
   eq([mirror,r.gloves,pad.rot,pad.buttons[0],r.game.phase],[side==='right','gloves',[0,0,0,1],0,'free']);
   eq([r.rig.yaw,r.hide.on,r.game.torch],[359.5218298581434,false,false]);
   eq(pad.buttons[1],+(step===4792||step===4793||(mirror&&(step===4781||step===4786))));
   assert(V(r.cur.handle).distanceTo(V(nominal))<1e-8);
   group.scale.x=mirror?-1:1;
   group.position.fromArray(r.hand);group.rotation.set(0,r.rig.yaw*Math.PI/180,0);
   h.curl(pad.buttons[0],pad.buttons[1]);group.updateMatrixWorld(true);
   const error=tip(h.mesh).distanceTo(V(r.drawn.end));assert(error<.000005,'drawn index fingertip error: '+error);
   const hand=vertices(h.mesh),key=sha(JSON.stringify(hand));
   eq(hand.index.length/3,fact.triangles);
   if(!cache.has(key)){
     const handMesh=faces({...hand,influence});
     const geometry=room=>{
       const {pairs,witness,gapMm,byHand}=contact(handMesh,room.tris);

       // A strict intersection has an explicit witness on both triangles.
       // The +Z ray is an additional local check, never a depth estimate.
       const vertex=V(r.drawn.end);
       const hit=room.tris.flatMap(t=>{
         const pt=new T.Ray(vertex,V([0,0,1])).intersectTriangle(...t.p,false,V());
         return pt?[[(pt.z-vertex.z)*1000,t.n]]:[];
       }).sort((a,b)=>a[0]-b[0]);

       return {pairs,byHand,gapMm:unit(gapMm),crossing:witness?.point,face:witness?.face,
          towardPlayerFromTipMm:hit.map(([d,f])=>[unit(d),f])};
     };
     cache.set(key,{block:geometry(block),trial:geometry(wheels)});
   }
   const row={side,step:step+wait,grip:pad.buttons[1],targetMm:unit(V(r.hand).distanceTo(V(nominal))*1000),
     indexErrorM:error,anchor:r.hand,index:r.drawn.end,key,...cache.get(key)};
   if(wait)eq(row.key,log.find(x=>x.side===side&&x.step===step).key);
   console.log('Contact',JSON.stringify(row));log.push(row);
 }
}

eq(log.length,44);
const closing=log.filter(r=>[4792,4912].includes(r.step));
eq(closing.length,4);
for(const row of closing)for(const k of ['middle','ring','little'])assert(row.block.byHand[k]>0);
const crossings=log.filter(r=>r.trial.pairs||!r.trial.gapMm);
const near=closing.map(r=>r.trial.gapMm),low=Math.min(...log.map(r=>r.trial.gapMm));
const lift=Math.max(...wheels.report.floorClearanceMm.map(Math.abs));
console.log('Fit summary',JSON.stringify({sampled:log.length,unique:cache.size,minimumMm:low,
  squeezeMm:near,contacts:crossings.map(q=>[q.side,q.step,q.trial.pairs]),lift,signature:sha(JSON.stringify(log))}));
assert(lift<.001,'wheel clearance above floor or penetration');
assert(!crossings.length,'hand and trolley surfaces meet or intersect');
console.log('Clear at sampled poses',sha(JSON.stringify(log)));
