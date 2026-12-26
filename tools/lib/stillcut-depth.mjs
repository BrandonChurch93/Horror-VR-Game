// R735. Do earlier clear steps actually expose the Lamplighter's head?
// Depth at the centre of each sample, NOT brightness, WebGL or a headset.
// node tools/lib/stillcut-depth.mjs [pull finish ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Ray,Vector3,Matrix4} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {modules} from './regrip-room.mjs';
import {key} from './regrip-sight.mjs';
import {collect} from './filament-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {candidate} from './stillcut-source.mjs';
import {early,instant,latest,lines} from './stillcut-route.mjs';
import {pair} from './stillcut-play.mjs';

const eq=assert.deepStrictEqual,N=640;
const plane=()=>Buffer.alloc(N*N),at=(s,i)=>s.names[s.owner[i]];
export const cases=[early,24015,24030,24045,instant,instant+1,latest];
eq(cases,[...lines.timing.map(t=>t[0]),instant].sort((a,b)=>a-b));
const steps=[...Array.from({length:23},(_,i)=>i),82,84];

// Second method: send a ray back through one reproducible sample per
// type of head obstruction, in world coordinates. Reject back faces
// and hits on the near side of the clip plane. No screen-space depth
// buffer, projected triangles, owner tags or clipping from distances().
function witness(lens,scene,index,expected){
  const mx=new Matrix4().fromArray(lens.view),p=lens.proj;
  const x=index%N,y=Math.floor(index/N);
  const start=new Vector3().setFromMatrixPosition(mx);
  const dir=new Vector3((2*x+1)/N-1,1-(2*y+1)/N,-1);
  const near=dir.length()*p[14]/(p[10]-1);
  const ray=new Ray(start,dir.transformDirection(mx)),point=new Vector3();
  let front=Infinity,head=Infinity,name;
  for(const f of scene){
    if(!ray.intersectTriangle(...f.tri,true,point))continue;
    const d=point.distanceTo(start);
    if(d<near)continue;
    if(d<front){front=d;name=f.name;}
    if(f.name==='head'&&d<head)head=d;
  }
  assert(Number.isFinite(head)&&front<=head);
  eq(name,expected,'at '+[x,y]);
  return {x,y,name,front,head};
}
function eye(cam,{figure,glass,room,all}){
  const lens={view:cam.matrixWorld.toArray(),proj:cam.projectionMatrix.toArray().map(Math.fround)};
  const actor=distances(lens,[...figure,...glass]),world=distances(lens,room);
  const isolated=distances(lens,figure.filter(t=>t.name==='head'));
  const mask=plane(),blocked=plane(),lost=plane(),owners={},first=new Map();
  let head=0,bulb=0,behind=0,front=0,projected=0;
  const box=[N,N,-1,-1];
  for(let i=0;i<mask.length;i++){
    const a=actor.depth[i],b=world.depth[i];
    const who=a>b?at(actor,i):at(world,i);
    if(a>b){
      assert(key[who]>0);front++;
      if(who==='head'){
        head++;assert(isolated.depth[i]>0);
        const x=i%N,y=Math.floor(i/N);
        box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
        box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
      }
      if(who==='bulb')bulb++;
    }else if(a){behind++;blocked[i]=1;}
    if(who)mask[i]=key[who]??key.other;
    if(!isolated.depth[i])continue;
    assert(who);projected++;
    if(who!=='head')lost[i]=1;
    owners[who]=(owners[who]??0)+1;
    if(!first.has(who))first.set(who,i);
  }
  eq(owners.head??0,head);
  eq(projected,head+lost.reduce((a,v)=>a+v,0));
  const rays=[...first].map(([name,i])=>witness(lens,all,i,name));
  const data={front,head,bulb,behind,box:head?box:null,lens:hash(lens),mask:sha(mask),
    projected,owners,rays,lost:sha(lost),blocked:sha(blocked)};
  return {mask,blocked,lost,data};
}
export function frame({scene,rig,cameras}){
  const bulb=rig.stalk.children.find(m=>m.isMesh&&m.material.isMeshBasicMaterial);
  eq(bulb.geometry.parameters.radius,.06);
  const parts=collect({rig,scene,bulb});
  eq(cameras.map(c=>c.viewport.toArray()),[[0,0,N,N],[N,0,N,N]]);
  return cameras.map(c=>eye(c,parts));
}
// First *sampled* step, not necessarily first contact with the eyes.
// stillcut-hold also checks the intervening steps on the ambiguous runs.
export function reportAt(k,r,rows){
  const first=[0,1].map(i=>rows.find(q=>q.eyes[i].head)?.age??null);
  const both=rows.filter(q=>q.eyes.every(e=>e.head>0));
  const clear=['old','trial'].map(name=>both.find(q=>q[name]===0)?.age??null);
  const gains=both.filter(q=>!q.trial&&q.old>0).map(q=>q.age);
  return {k,first,clear,gains,comparison:hash(r),old:r.stock,trial:r.trial,rows};
}
export async function examine(which=cases,keep=()=>false){
  const lib=await modules(),trial=await candidate(lib),maps=new Map(),reports=[];
  for(const k of which){
    assert(cases.includes(k)&&!maps.has(k));
    const marks=new Map(),rows=[];
    const r=await pair(lib,trial.lib,[k,'level'],new Map(),(ctx,old)=>{
      const {age,state:s}=ctx;
      if(!steps.includes(age))return;
      eq([old.age,old.target,old.dark,s.veil.dark],[age,true,old.cut,s.veil.cut]);
      const images=frame(ctx);
      rows.push({age,old:old.dark,trial:s.veil.dark,eyes:images.map(p=>p.data)});
      if(keep(k,age))marks.set(age,images);
    });
    eq(rows.map(q=>q.age),steps);
    const report=reportAt(k,r,rows),{first,clear,gains}=report;
    reports.push(report);maps.set(k,marks);
    console.log('Head',k,'first',first,'unfaded',clear,'extra',JSON.stringify(gains),hash(report));
  }
  return {reports,maps,trial:trial.sha};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const chosen=process.argv.slice(2).map(Number);
  const {reports}=await examine(chosen.length?chosen:cases);
  console.log('Depth',hash(reports),JSON.stringify(reports));
}
