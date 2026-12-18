// R402, lead 912. Read-only check of the source of the Storage wheel or the
// isolated Play fold. No game code, index or checkout is written. This does
// not prove a rendered grip, a successful repair or headset behaviour. Exit
// 1 is a broken check; 2 preserves any centre-line misses on the full rim.
// node tools/lib/valve-index-check.mjs --owner | <full isolated Play commit>
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {Ray, Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {ownThings} from '../../src/game/own.js';

const base='cfec24e739933d16b02cc4e9117a8841d2eeeaac';
const owner='84fee09e56d5bfe16700d814998d4605fe869ae4';
const [tip,...extra]=process.argv.slice(2), original=tip==='--owner';
assert(!extra.length && (original || /^[a-f0-9]{40}$/.test(tip)));
const raw=(...args)=>execFileSync('git',args,{maxBuffer:5e6});
const git=(...args)=>raw(...args).toString().trimEnd();
const bytes=(ref,file)=>raw('show',ref+':'+file);
const json=(ref,file)=>JSON.parse(bytes(ref,file));
const sha=b=>createHash('sha256').update(b).digest('hex');
const eq=assert.deepEqual, stem='data/rooms/storage.json', index='data/rooms.json', list='data/props.json';
const files=[stem,list,'pipeline/blender/rooms/storage.py','public/rooms/storage.glb',
  'public/rooms/storage_air.exr','public/rooms/storage_light.exr','public/props/valve_wheel.glb'].sort();
const changes=(a,b)=>git('diff','--no-renames','--name-only',a,b).split('\n').sort();
const tree=(commit,paths)=>git('ls-tree','-r',commit,'--',...paths);
eq(git('rev-parse',base+'^{tree}'),'24bedf1e4985207777d4bc529162c0d3a17b79ae');
eq(changes(owner+'^',owner),files);
eq(tree(owner+'^',files),tree(base,files));
eq(readFileSync('src/game/own.js'),bytes(base,'src/game/own.js'));

const source=original ? owner : tip;
if(!original){
  // Require the two named parents in the right order, followed by just the
  // index. A clean-looking final diff cannot excuse extra branch history.
  const merge=git('show','-s','--format=%P',tip);
  assert(/^[a-f0-9]{40}$/.test(merge));
  eq(git('show','-s','--format=%P',merge),base+' '+owner);
  eq(changes(base,merge),files);
  eq(changes(merge,tip),[index]);
  eq(changes(base,tip),[...files,index].sort());
  eq(tree(tip,files),tree(owner,files));
  assert(git('ls-tree',tip,index).startsWith('100644 blob '));
  const trailer='Co-authored-by: Perplexity <noreply@perplexity.ai>';
  for(const c of git('rev-list',base+'..'+tip).split('\n')){
    const msg=git('show','-s','--format=%B',c);
    eq(msg.split(trailer).length,2);eq(msg.split('\n').at(-1),trailer);
  }
}
const map=json(base,'data/map.json'), rules=json(base,'config/rules.json');
const jobs=map.jobs.filter(j=>j.code==='J4');eq(jobs.length,1);
const [job]=jobs;
eq([job.room,job.loud],['storage',true]);
const before=json(base,index), storage=json(source,stem);
eq(before.storage,json(base,stem));
eq(before.storage.lamps.length,5);eq(storage.lamps,before.storage.lamps);
const {valve_wheel:wheel,...others}=json(source,list);
eq(others,json(base,list));eq(wheel.stand_ins,[]);
eq(wheel.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
function checked(asset){
  const data=bytes(source,'public/'+(asset.file??asset.one));
  eq(data.length,asset.bytes);eq(sha(data),asset.sha256);
  if(asset.one)eq(asset.room_sha256,storage.sha256);
  return data;
}
for(const asset of [storage,storage.light,storage.air])checked(asset);
const data=checked(wheel);

function checkIndex(records){
  const {storage:now,...other}=records,{storage:old,...prior}=before;
  eq(other,prior);eq(now,storage);assert(!old.own_things);
  const ids=Object.keys(records), call=loaded=>ownThings(records,loaded,map,rules.stage.switchAt);
  const on=call(ids), off=call(ids.filter(k=>k!=='storage'));
  eq(on.refused,[]);eq(off.refused,[]);eq(on.waiting,[]);
  eq(off.waiting,[{room:'storage',code:'J4'}]);
  const held=on.by.get('J4');assert(held && !off.by.has('J4'));
  on.by.delete('J4');eq(on.by,off.by);
  const oldGame=ownThings(before,Object.keys(before),map,rules.stage.switchAt);
  eq(oldGame.by,off.by);eq(oldGame.fittings,on.fittings);
  return held;
}
// The owner record on its own is *not* a Play index. Give it only to the
// loader in memory as a fixture. In fold mode read the real committed index.
const records=original ? {...before,storage} : json(tip,index);
if(!original){
  // Byte check as well as a loader check. Compare even the whitespace
  // outside Storage; require exactly one Storage entry in either file.
  const cut=ref=>{
    const text=bytes(ref,index).toString(), tag='\n "storage": {', start=text.indexOf(tag);
    const end=text.indexOf('\n }',start);
    assert(start>0 && start===text.lastIndexOf(tag) && end>start);
    return [text.slice(0,start),text.slice(end)];
  };
  eq(cut(base),cut(tip));
}
const j4=checkIndex(records);
eq(j4.move.length,1);eq(j4.face,[0,1]);
const [part]=j4.move;
eq([part.name,part.kind,part.axis,part.back,part.lo,part.hi],['valve_wheel@J4','turn',[0,0,1],false,0,1]);
eq(wheel.place.length,1);
const [place]=wheel.place;
eq([place.code,place.room,place.x,place.rot],['J4','storage',job.wx,0]);
assert(job.wy<place.z && place.z<job.y);
const [gx,gy,gz]=part.grip, radius=Math.hypot(gx,gy);
assert(radius>0 && gz===0 && part.from>part.to);
const corrupt=[r=>delete r.storage.own_things,r=>r.storage.own_things.push(r.storage.own_things[0]),
  r=>r.storage.own_things[0].move[0].grip[0]=0,r=>r.storage.lamps.pop(),r=>delete r.lobby,
  r=>r.sculpture.own_things=[{code:'J9'}]];
for(const edit of corrupt){
  const r=structuredClone(records);edit(r);
  assert.throws(()=>checkIndex(r),{code:'ERR_ASSERTION'});
}

// The wheel turns around its own Z. Test the declared circle in the part's
// local XY space, casting through its full depth at each angle. A ray in a
// gap between the hub, spokes and rim must miss. This is geometric support,
// not occlusion, collision or glove contact in a rendered frame.
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
scene.updateMatrixWorld(true);
const triangles=[];
scene.traverse(node=>{
  if(!node.isMesh)return;
  const g=node.geometry, p=g.getAttribute('position');
  const pts=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(node.matrixWorld));
  const ids=g.index?.array;assert(ids && ids.length%3===0);
  for(let k=0;k<ids.length;k+=3)triangles.push([pts[ids[k]],pts[ids[k+1]],pts[ids[k+2]]]);
});
assert(triangles.length);
const ray=new Ray(new Vector3(),new Vector3(0,0,-1)), hit=new Vector3();
function crosses(x,y){
  ray.origin.set(x,y,wheel.box[1][2]+1);
  let low=Infinity, high=-Infinity;
  for(const [a,b,c] of triangles){
    if(!ray.intersectTriangle(a,b,c,false,hit))continue;
    low=Math.min(low,hit.z);high=Math.max(high,hit.z);
  }
  return low<=gz && high>=gz;
}
// pose() in src/game/things.js turns the model by v and the grip by
// v-from. In the GLB the grip is therefore Rz(-from)*grip, NOT grip.
// Sample the declared arc independently of time; these are not VR poses.
const axis=new Vector3(...part.axis),rad=Math.PI/180;
const local=new Vector3(gx,gy,gz).applyAxisAngle(axis,-part.from*rad);
assert(crosses(local.x,local.y));assert(!crosses(radius/2,radius/2));
assert(!crosses(wheel.box[1][0]+radius,0));
const sweep=part.from-part.to, arcSteps=Math.ceil(2*sweep);
let maxDrift=0;
for(let i=0;i<=arcSteps;i++){
  const v=part.from-sweep*i/arcSteps;
  const p=new Vector3(gx,gy,gz).applyAxisAngle(axis,(v-part.from)*rad).applyAxisAngle(axis,-v*rad);
  maxDrift=Math.max(maxDrift,p.distanceTo(local));
  assert(crosses(p.x,p.y));
}
// A hand may be allowed to close anywhere around the rim. Do not use
// agreement at the declared grip to certify the whole circle. Keep exact
// misses even if the ray one micrometre nearer the hub has support.
const samples=720, misses=[], insideMisses=[], betweenMisses=[];
const at=(i,r)=>{
  const angle=i*(2*Math.PI/samples);
  return crosses(r*Math.cos(angle),r*Math.sin(angle));
};
for(let i=0;i<samples;i++){
  if(!at(i,radius))misses.push(i);
  if(!at(i,radius-1e-6))insideMisses.push(i);
  if(!at(i+.5,radius))betweenMisses.push(i+.5);
}
const result={kind:original?'owner fixture only':'isolated Play index',source,sha:wheel.sha256,
  parts:j4.move.length,lamps:storage.lamps.length,seconds:job.secs,quarters:job.secs/rules.dt,
  turn:sweep,radius,triangles:triangles.length,corrupt:corrupt.length,gripInMesh:local.toArray(),
  arcChecks:arcSteps+1,maxDrift,unturnedRay:crosses(gx,gy),
  sampled:samples,intersections:samples-misses.length,misses,insideMisses,betweenMisses};
console.log('R402 Storage wheel',JSON.stringify(result));
if(misses.length||insideMisses.length||betweenMisses.length)process.exitCode=2;
