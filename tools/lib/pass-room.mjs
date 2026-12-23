// R643. Rebuild each animated part from the actual recorded body inputs.
// Check it against all measured world boxes and all retained part matrices.
// Overlapping boxes are candidates, not contacts: test the triangles too.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Box3,Triangle} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {rules,map,sha,hash,nav,sim,world,blank} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {matrix} from './rack-sweep.mjs';
import {rack} from './rack-build.mjs';
import {model as steel} from './gauntlet-build.mjs';
import {local} from './pass-pair.mjs';
import {points} from './pass-live.mjs';
const eq=assert.deepStrictEqual,vec=(...v)=>new Vector3(...v);
const near=(a,b,e=1e-8)=>assert(Math.abs(a-b)<e,a+' vs '+b);
const raw=b=>[b.min.toArray(),b.max.toArray()];
const bounds=x=>new Box3(...x.map(a=>vec(...a)));
const room='9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c';
export function triangles(m,world,name){
  const {attributes:{position:p},index}=m.geometry;
  const positions=Array.from({length:p.count},(_,i)=>vec().fromBufferAttribute(p,i).applyMatrix4(world));
  const size=index?index.count:p.count,f=i=>positions[index?index.getX(i):i],out=[];
  eq(size%3,0);
  for(let i=0;i<size;i+=3){
    const t=new Triangle(f(i),f(i+1),f(i+2)),box=new Box3().setFromPoints([t.a,t.b,t.c]);
    out.push({t,box,name});
  }
  return out;
}
async function load(root,path,pin,mat=new Matrix4()){
  const data=read(join(root,'public',path));eq(sha(data),pin);
  const glb=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'');
  const faces=[];glb.scene.updateMatrixWorld(true);
  glb.scene.traverse(m=>{
    if(m.isMesh)faces.push(...triangles(m,mat.clone().multiply(m.matrixWorld),m.name));
  });
  assert(faces.length);return faces;
}
export async function scene(root){
  const props=JSON.parse(read(join(root,'data/props.json')));
  eq(props.gauntlet.place,[{code:'N16',room:'armour',rot:32,x:10.9,y:0,z:28.7}]);
  eq(props.rack.place,[{code:'N15',room:'armour',rot:273,x:10.7,y:0,z:24.3}]);
  const pose=new Matrix4().makeRotationY(32*Math.PI/180).setPosition(10.9,0,28.7);
  pose.fromArray(pose.toArray().map(Math.fround));
  const hall=await load(root,'rooms/armour.glb',room);
  const gauntlet=await load(root,props.gauntlet.file,steel,pose);
  const fallen=await load(root,props.rack.file,rack,matrix(true));
  const floor=hall.filter(q=>q.name==='armour_floor');
  eq(floor.length,40);assert(floor.every(q=>q.box.min.y===0&&q.box.max.y===0));
  const models=[];buildCreatures(map,rules).rigs[2].root.traverse(m=>{if(m.isMesh)models.push(m);});
  eq(models.length,9);
  const walls=hall.filter(q=>q.name!=='armour_floor');
  console.log('Geometry',JSON.stringify({walls:walls.length,floor:floor.length,fallen:fallen.length,gauntlet:gauntlet.length}));
  return {models,room:[...walls,...fallen],gauntlet};
}
const edges=t=>[t.a.clone().sub(t.b),t.b.clone().sub(t.c),t.c.clone().sub(t.a)];
// SAT, including the in-plane axes when faces happen to be coplanar.
export function contact(a,b){
  const sep=v=>{
    const n=v.length();if(n<1e-13)return false;
    const amin=Math.min(a.a.dot(v),a.b.dot(v),a.c.dot(v)),amax=Math.max(a.a.dot(v),a.b.dot(v),a.c.dot(v));
    const bmin=Math.min(b.a.dot(v),b.b.dot(v),b.c.dot(v)),bmax=Math.max(b.a.dot(v),b.b.dot(v),b.c.dot(v));
    return amin>bmax+n*1e-10||bmin>amax+n*1e-10;
  };
  const s=a.getNormal(vec()),t=b.getNormal(vec());
  if(sep(s)||sep(t))return false;
  const u=edges(a),v=edges(b);
  for(const e of u){
    if(sep(vec().crossVectors(s,e)))return false;
    for(const f of v)if(sep(vec().crossVectors(e,f)))return false;
  }
  return !v.some(f=>sep(vec().crossVectors(t,f)));
}
// Only for the failed grip/standing route. This route does not use a
// tablet, operate a switch or carry an object. Reject a different night,
// a different body or any drift in the step that steers the Listener.
export function poses(v,observe=null){
  const free=new Uint8Array(read('data/free.u8'));
  const body=makeBody({nav,sight:world.sight,rules,map,free}),b=body.state;
  const source={read({steps}){
    const [move,turn,pace,use,grab,flashlight,crouch,tablet,beam,hand]=v.ticks[steps].intent;
    return {...blank,move,turn,pace,use,grab,flashlight,crouch,tablet,beam,hand};
  }};
  const session=openSession({sim,nav,map,rules,seed:27,body,source});
  const rig=buildCreatures(map,rules);rig.reset();
  const root=rig.rigs[2].root,meshes=[];
  root.traverse(m=>{if(m.isMesh)meshes.push(m);});eq(meshes.length,9);
  const seen=new Map(v.log.filter(r=>r.now?.figure?.space).map(r=>[r.k,r.now.figure]));
  const result=new Map(),to=Math.max(...seen.keys());
  const inspect=observe?.({body,session,rig,root,meshes});
  for(let k=1;k<=to;k++){
    session.step();
    const t=v.ticks[k-1],n=session.night,c=n.C[2];
    eq([k,b.phase,b.hidden,b.pace,b.holding,b.tablet,b.torch],
       [t.k,t.phase,t.hide,t.pace,t.holding,t.tablet,t.torch],'body at '+k);
    near(b.x,t.at[0]);near(b.z,t.at[1]);near(b.eye,t.eye);
    eq([c.mode,c.node,c.last,c.heardAt,c.loud],t.listener,'Listener at '+k);
    eq([n.step,n.t,n.P.hidden,n.P.entering,n.nmDone[14]],t.night);
    const at=[0,1,2].map(i=>session.creature(i,1)),h=at[2].heard;
    rig.step(at,h>=0?[nav.x[h],nav.y[h]]:null,b.phase==='free'?[b.x,b.eye,b.z]:null);
    inspect?.(k,at,seen.get(k));
    if(!seen.has(k))continue;
    const r=seen.get(k);
    rig.place(at);root.updateMatrixWorld(true);
    // The fixed-rate renderer interpolates the root's translation. Its
    // actual matrix is recorded even when the frame wasn't read as RGB.
    // Orientation and articulation are entirely from the replay.
    root.matrixWorld.toArray().forEach((n,i)=>{if(i!==12&&i!==14)near(n,r.root[i]);});
    root.position.set(r.root[12],r.root[13],r.root[14]);root.updateMatrixWorld(true);
    const shape=meshes.map(m=>m.matrixWorld.toArray());
    if(r.space.shape)shape.flat().forEach((n,i)=>near(n,r.space.shape.flat()[i]));
    result.set(k,shape);
  }
  eq(result.size,seen.size);
  return result;
}
export function test({v},{room,models,gauntlet}){
  const all=v.log.filter(r=>r.now?.figure?.space),critical=all.filter(r=>r.now.figure.space.shape);
  eq(critical.map(r=>r.k),points);
  const region=new Box3(),posed=poses(v);
  for(const row of all)region.union(bounds(row.now.figure.space.box));
  const here=room.filter(q=>region.intersectsBox(q.box));
  const touches=[],close=[],detail=[],n16=[],floor=[];
  for(const {k,now} of all){
    const state=now.figure.space,box=bounds(state.box);
    const candidates=arr=>arr.filter(q=>box.intersectsBox(q.box)&&box.intersectsTriangle(q.t));
    const fixed=candidates(here),prop=candidates(gauntlet);
    if(box.min.y<0)floor.push([k,box.min.y]);
    if(fixed.length)touches.push([k,...new Set(fixed.map(q=>q.name))]);
    if(prop.length)close.push(k);
    const shape=posed.get(k);eq(shape.length,models.length);
    const faces=models.flatMap((m,i)=>triangles(m,new Matrix4().fromArray(shape[i]),i));
    eq(faces.length,448);
    const actual=new Box3();for(const f of faces)actual.union(f.box);
    raw(actual).flat().forEach((n,i)=>near(n,state.box.flat()[i]));
    const hits=set=>{
      const pairs=[];
      for(const a of faces)for(const b of set){
        if(!a.box.intersectsBox(b.box)||!a.box.intersectsTriangle(b.t))continue;
        if(contact(a.t,b.t))pairs.push([a.name,b.name]);
      }
      return pairs;
    };
    const place=hits(fixed),glove=hits(prop);
    if(place.length)detail.push([k,place.length,...new Set(place.map(pair=>pair[1]))]);
    if(glove.length)n16.push([k,glove.length,...new Set(glove.map(pair=>pair[0]))]);
  }
  return {samples:all.length,measured:critical.length,reconstructed:posed.size,region:raw(region),touches,detail,close,n16,
    below:floor.length,lowest:Math.min(0,...floor.map(q=>q[1])),floor:hash(floor)};
}
export function checkRoom(a,b,level=false){
  console.log('Room base',JSON.stringify(a));console.log('Room trial',JSON.stringify(b));
  eq([a.samples,a.floor],[b.samples,b.floor]);
  if(level)eq(b.samples,731);
  assert(a.detail.length>0,'missing positive room control');
  for(const x of [a,b])eq([x.reconstructed,x.measured],[x.samples,points.length]);
  eq(b.detail,[],'posed room or rack contact');
  const newContacts=b.n16.filter(([k])=>!a.n16.some(([j])=>j===k));
  eq(newContacts,[],'new posed gauntlet contact');
  return hash([a,b]);
}
export function measureRoom(env,visits,level=false){
  const results=visits.map(r=>test(r,env));
  console.log('Room seal',checkRoom(...results,level));
  return results;
}
// Independent negative control, not an acceptance path. The gate above
// MUST still throw. The invariant wood hit precedes the detour; the new
// gauntlet penetrations are why it must stay out of the playable tree.
export function rejectedA(env,visits,level=false){
  const [a,b]=visits.map(r=>test(r,env));
  const rows=level?731:271;
  for(const x of [a,b])eq([x.samples,x.measured,x.reconstructed],[rows,points.length,rows]);
  eq(a.floor,b.floor);eq(a.n16,[]);
  eq(b.detail,[[2711,12,'armour_wood']]);eq(a.detail[0],b.detail[0]);assert(a.detail.length>1);
  const expected=[3039,3040,3041,3042,3043,3055,3383,3384,3408,3409,3410,3411,3412,3413,3414,3415];
  eq(b.n16.map(q=>q[0]),level?expected:[3039,3040,3041,3042,3043,3055,3410,3415]);
  if(level)eq(b.n16.reduce((n,q)=>n+q[1],0),1850);
  assert.throws(()=>checkRoom(a,b,level),{code:'ERR_ASSERTION',message:/posed room or rack contact/});
  console.log('REJECT A',hash([a,b]),b.n16.length,'new gauntlet contacts in',rows,'poses');
  return [a,b];
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [folder,...extra]=process.argv.slice(2);assert(!extra.length||extra.length===1&&extra[0]==='diagnose-A');
  const flat=(x=0,z=0)=>new Triangle(vec(x,0,z),vec(x+1,0,z),vec(x,1,z));
  eq([contact(flat(),flat(.2)),contact(flat(),flat(1.2)),contact(flat(),flat(0,.1)),
    contact(flat(),new Triangle(vec(.2,.1,-1),vec(.3,.1,1),vec(.3,.4,1)))],[true,false,false,true]);
  const env=await scene(join(folder,'trial490'));
  (extra.length?rejectedA:measureRoom)(env,local(folder));
}
