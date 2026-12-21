// R497. Check the sight line at each one-step outside view, including
// those for which no comparison picture was taken. Geometry can exclude
// a sighting, not establish visibility: use the actual eyes for that.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {get} from './van-entry-read.mjs';
import {trace,walls} from './cupboard-sight.mjs';
import {pieces} from './van-xr-motion.mjs';
import {hash,map,nav,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {follow} from './dock-handoff.mjs';
import {compare,residuals} from './cupboard-read.mjs';
import {plan,interval} from './doorway-route.mjs';
import {packets} from './van-xr-read.mjs';
import {transport,displays,step,darkAt} from './doorway-observe.mjs';

const eq=assert.deepEqual,rad=T.MathUtils.degToRad;
const cupboard=map.furn.find(f=>f.id===map.hides[7].obj);
eq(cupboard.id,'cupboard_w');
const wood=new T.Box3(new T.Vector3(cupboard.x0,0,cupboard.y0),
  new T.Vector3(cupboard.x1,cupboard.h,cupboard.y1)).expandByScalar(1e-5);

function rayGrid(c,head){
  // Match the independent 64 x 64 head test in every recorded packet.
  const eyeToMesh=head.matrixWorld.clone().invert().multiply(c.matrixWorld);
  const o=new T.Vector3().setFromMatrixPosition(eyeToMesh);
  const lens=eyeToMesh.multiply(c.projectionMatrixInverse);
  const d=new T.Vector3(),k=o.lengthSq()-1;
  let count=0;
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){
    d.set((x+.5)/32-1,1-(y+.5)/32,.5).applyMatrix4(lens).sub(o);
    const b=o.dot(d);
    if(b<0&&b*b>=k*d.lengthSq())count++;
  }
  return count;
}
function measure(r,rig,faces){
  const parts=pieces(rig),box=new T.Box3().setFromObject(rig.root,true);
  eq([r.figures[2].shown,r.figures[2].at],[true,rig.root.position.toArray().map(x=>+x.toFixed(2))]);
  const {pitch,yaw,roll,eyesApart}=r.head;
  assert(Math.abs(eyesApart-.063)<1e-6);
  return [0,1].map(j=>{
    const cam=new T.PerspectiveCamera(90,1,.05,140);
    cam.position.copy(r.head);
    cam.rotation.set(rad(pitch),rad(yaw),rad(roll),'YXZ');
    cam.translateX((j-.5)*eyesApart);
    cam.updateMatrixWorld(true);
    const egg=rayGrid(cam,rig.head);
    eq(egg,r.rays[j],'head pose at '+r.game.steps+', eye '+j);
    const crop=new T.Frustum().setFromProjectionMatrix(
      new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    if(!crop.intersectsBox(box)){
      eq(egg,0);return {egg,outside:true,hits:0,clear:0,blockers:{}};
    }
    const f=trace(cam,parts,box,faces);
    if(f.hits>0&&f.blockers.corridor_wood===f.hits)
      for(const p of f.extent)assert(wood.containsPoint(new T.Vector3(...p)));
    return {egg,...f};
  });
}

// Stop the detailed optical scan after the first definite two-eye line
// on the alternative, with the immediately preceding observations intact.
// After that use image differences, not rays, to check the encounter.
export function inspect(lab,actors,faces,dir,mode,p){
  const {record,data:v}=get(dir,'visit');
  eq([v.mode,v.eye],[mode,320]);transport(v);packets(v,p);displays(v,p);
  const marks=new Map(),observed=[];
  const open=mode==='clear',from=open?p.start:p.arrived;
  for(const k of interval(from,p.begin-1)){
    const r=step(v,k);
    eq([r.game.phase,r.phase,r.actors[2].awake,darkAt(v,r.i)],['free','night',true,false]);
    marks.set(k,r);
  }
  const build=lab.api.makeHands;
  let session,actorStep=0,done=false;
  function update(){
    const s=session?.session,k=session?.body.state.steps;
    if(!s||k===actorStep||done)return;
    eq(k,++actorStep);
    const poses=alpha=>[0,1,2].map(i=>s.creature(i,alpha));
    const at=poses(1),t=at[2].heard;
    actors.step(at,t<0?null:[nav.x[t],nav.y[t]]);
    const r=marks.get(k);if(!r)return;
    eq([s.over,s.night.t,session.body.state.phase],[false,r.t,r.game.phase]);
    actors.place(poses(0));actors.group.updateMatrixWorld(true);
    const eyes=measure(r,actors.rigs[2],faces);
    observed.push({k,eyes});
    done=open?eyes.every(e=>e.clear>0):k===p.begin-1;
  }
  function makeHands(o){
    assert(!session);session=o.game;const hands=build(o);
    return {...hands,rest(...args){const x=hands.rest(...args);update();return x;}};
  }
  actors.reset();
  const r=follow({...lab,api:{...lab.api,makeHands}},p.payload.rows);
  if(['early','late'].includes(mode))compare(r.beats,v.beats,mode);
  else residuals(r.beats,v.beats);
  eq(observed.map(b=>b.k),interval(from,open?observed.at(-1).k:p.begin-1));
  const count={bothOutside:0,noHits:0,obstructed:0,oneEye:0,bothEyes:0};
  const first=[null,null],total=[0,0],blocks={};
  for(const {k,eyes} of observed){
    const n=eyes.filter(e=>e.clear>0).length;
    if(n)count[n===1?'oneEye':'bothEyes']++;
    else if(eyes.every(e=>e.outside))count.bothOutside++;
    else if(eyes.every(e=>!e.hits))count.noHits++;
    else count.obstructed++;
    for(const [j,e] of eyes.entries()){
      total[j]+=e.hits;
      if(e.clear)first[j]??=k;
      for(const [key,num] of Object.entries(e.blockers))blocks[key]=(blocks[key]??0)+num;
    }
  }
  const summary={mode,record,observations:observed.length,start:from,through:observed.at(-1).k,
    count,first,total,blocks,last:observed.at(-1),digest:hash(observed)};
  console.log('Scan',JSON.stringify(summary));
  eq(Object.values(count).reduce((s,e)=>s+e,0),observed.length);
  if(!open){
    eq(first,[null,null]);
    eq(total[0]+total[1],Object.values(blocks).reduce((s,e)=>s+e,0));
  }else assert(first.every(k=>k!==null),'no clear sight line before entry');
  return summary;
}
export async function scan(entries){
  const lab=await engine(),{buildCreatures}=await import('../../src/creatures/standins.js');
  const {files,faces}=await walls();console.log('Walls',JSON.stringify(files));
  return entries.map(([mode,p,dir])=>inspect(lab,buildCreatures(map,rules),faces,dir,mode,p));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);
  eq(dirs.length,3);
  await scan(['early','late','control'].map((mode,i)=>[mode,plan(mode),dirs[i]]));
}
