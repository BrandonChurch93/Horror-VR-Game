// R734. Where is the head during the Staff entry fade? Take every
// movement step around the pull, including the 75-step entry. Read
// geometry BEFORE the dark overlay. A depth sample is not a colour.
// node tools/lib/regrip-sight.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,per,hz} from './listener-walk.mjs';
import {collect} from './filament-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {modules,probe,trials} from './regrip-room.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),N=640,fade=XR.dark.cut*hz;
eq([fade,per,hz],[18,15,60]);
const parts=['body','lower neck','upper neck','head','jaw','maw','stalk','bulb','arm 0','arm 1','leg 0','leg 1'];
const colors=['background',...parts,'plate','cabinet','hand: left','hand: right','staff_floor',
  'staff_metal','staff_plaster','staff_wood','staff_glow','other'];
export const key=Object.fromEntries(colors.map((x,i)=>[x,i]));
const drawAges=[...Array.from({length:23},(_,i)=>i),82,84];
const id=(a,i)=>a.names[a.owner[i]];

function eye(cam,objects){
  const lens={view:cam.matrixWorld.toArray(),proj:cam.projectionMatrix.toArray().map(Math.fround)};
  const {figure,glass,room}=objects;
  const actor=distances(lens,[...figure,...glass]),world=distances(lens,room);
  const mask=Buffer.alloc(N*N),blocked=Buffer.alloc(N*N);
  let front=0,head=0,bulb=0,behind=0;
  const box=[N,N,-1,-1];
  for(let i=0;i<mask.length;i++){
    const a=actor.depth[i],b=world.depth[i];
    if(a>b){
      const name=id(actor,i);
      mask[i]=key[name];front++;
      if(name==='head'){
        head++;
        const u=i%N,v=Math.floor(i/N);
        box[0]=Math.min(box[0],u);box[1]=Math.min(box[1],v);
        box[2]=Math.max(box[2],u);box[3]=Math.max(box[3],v);
      }
      if(name==='bulb')bulb++;
    }else{
      if(a){behind++;blocked[i]=1;}
      if(b)mask[i]=key[id(world,i)]??key.other;
    }
  }
  return {mask,blocked,data:{front,head,bulb,behind,box:head?box:null,lens:hash(lens),mask:sha(mask)}};
}

// The last pulled millimetres are already part of the tape. Do not
// reposition the head or the actor to get them into the field of view.
function picture({scene,rig,cameras}){
  const bulb=rig.stalk.children.find(o=>o.isMesh&&o.material.isMeshBasicMaterial);
  assert(bulb&&bulb.geometry.parameters.radius===.06);
  const objects=collect({scene,rig,bulb});
  eq(cameras.map(c=>c.viewport.toArray()),[[0,0,N,N],[N,0,N,N]]);
  return cameras.map(c=>eye(c,objects));
}

export const late=[7,8,9,10,11,12];
export async function inspect(lib,i,choose=()=>false){
  assert(late.includes(i));
  const trial=trials[i],k=trial[1],marks=new Map(),rows=[],lifts=[],turns=[],series=[];
  let prev,free,clear;
  const visit=await probe(lib,trial,new Map(),ctx=>{
    const {age,state:s,row}=ctx,t=s.game.steps,b=s.body,d=s.veil;
    const {lift,hideEye,dark,eye:y,look}=b,cut=round(d.cut),veil=round(d.dark);
    const a={t,age,cut,veil,eye:y,lift,hideEye,look:round(look),phase:s.game.phase};
    // Once the final cut has been checked the tape can wait at black.
    // Do not turn a 59-step wait into one displayed simulation step.
    eq([s.counts.liftsSeen,s.counts.seatsSeen,dark,row.n],[0,0,0,age===145?59:age===179?34:1]);
    if(!prev)eq([t,age,d.dark,lift,hideEye,s.game.phase],[23910,null,0,0,null,'free']);
    else{
      if(age===null||age===0)eq(t,prev.t+1);
      else eq([age,t],[prev.age+row.n,prev.t]);
      if(lift!==prev.lift){lifts.push(a);eq([cut,veil],[1,1]);}
      if(a.look!==prev.look)turns.push(a);
    }
    if(hideEye===null)free=t;
    else eq([y,hideEye,lift],[1.62,1.62,1.62-Math.fround(1.62)]);
    prev=a;series.push([t,age,a.phase,a.look,lift,cut,veil]);
    if(age===null)return;
    if(veil===0&&clear===undefined)clear=age;
    if(age<=84)eq(veil,cut);
    else eq(veil,1);
    if(!drawAges.includes(age))return;
    const pair=picture(ctx);
    rows.push({age,veil,eyes:pair.map(p=>p.data)});
    if(choose(k,age))marks.set(age,pair.map(({mask,blocked})=>({mask,blocked})));
  },true);
  eq(rows.map(x=>x.age),drawAges);
  eq([lifts.length,lifts[0].t,free+1],[1,Math.ceil(k/per)*per+1,lifts[0].t]);
  eq(turns.map(t=>[t.t,t.phase,t.look]),visit.outcome==='inside'?[[free+76,'hidden',-540]]:[]);
  const offsets=[0,2,17,18,18,18];
  eq(clear,offsets[late.indexOf(i)]);
  for(const {age,veil} of rows)eq(veil,round(Math.max(0,(clear-age)/fade)));
  const head=[0,1].map(e=>rows.find(r=>r.eyes[e].head)?.age);
  const report={k,contact:visit.last,outcome:visit.outcome,lifts,turns,clear,head,rows,
    tape:visit.commands,body:visit.body,rules:visit.rules,session:hash(visit),series:hash(series)};
  return {report,marks};
}
export async function compare(picks=late,choose){
  const lib=await modules(),reports=[],maps=new Map();
  for(const i of picks){
    const {report:r,marks}=await inspect(lib,i,choose);
    reports.push(r);maps.set(r.k,marks);
    console.log('Sight',r.k,r.session,r.clear,r.head,r.rows.filter(x=>[0,6,12,18,22,82].includes(x.age))
      .map(x=>[x.age,x.veil,...x.eyes.map(q=>q.head)]));
  }
  return {reports,maps};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const picks=process.argv.slice(2).map(Number);
  const {reports}=await compare(picks.length?picks:late);
  console.log('Late pulls',hash(reports),JSON.stringify(reports));
}
