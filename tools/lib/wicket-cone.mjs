// R745. Which VISIBLE parts fall within the unchanged flashlight cone?
// This is an angular upper bound. Not brightness: no cookie, shadows,
// spill, normals, materials, fog, tone mapping or display response.
// node tools/lib/wicket-cone.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,sha,rules,hz} from './listener-walk.mjs';
import {id} from './riser-depth.mjs';
import {M,V,round,parts} from './scuttle-scene.mjs';
import {resolution as N} from './scuttle-eyes.mjs';
import {prepare,pair} from './wicket-replay.mjs';
const eq=assert.deepStrictEqual;
const light=JSON.parse(readFileSync('config/showcase.json')).look.torch;
const {angle,penumbra,reach}=light,core=angle*(1-penumbra);
eq([angle,penumbra,reach,N,hz],[.52,.25,40,640,60]);
const inner=Math.cos(core),outer=Math.cos(angle);
export const beam={angle,core,reach};
export const replaySeal='bc0a98b5c7bb519deec2d7710f91f57a7b16bcd6764931424238c0f4941909c5';
export const coneSeal='b9870bde31b5305036952cdcfc8f4adeee713c12420eba4383889f16caf60a2e';
const degrees=x=>round(x*180/Math.PI);
const depthHash=a=>sha(new Uint8Array(a.buffer,a.byteOffset,a.byteLength));
const row=()=>[0,0,0]; // inside the full angle's core, penumbra, outside
const total=a=>a[0]+a[1]+a[2];
export const pct=a=>total(a)?round(100*(a[0]+a[1])/total(a)):null;

function classify(lens,data,from,dir){
  // A symmetric 90-degree eye. The z buffer here holds -1/view.z,
  // NOT post-projection z. Work at the original pixel centres.
  const {depth,mask,out}=data,{proj:p}=lens;
  eq([p[0],p[5],p[8],p[9],p[11]],[1,1,0,0,-1]);
  const m=M().fromArray(lens.view),inv=m.clone().invert();
  const a=from.clone().applyMatrix4(inv),d=dir.clone().transformDirection(inv);
  const count=parts.map(row),all=row(),zones=Buffer.alloc(mask.length);
  const seen=new Set();
  eq(mask.length,N*N);
  for(let i=0;i<mask.length;i++){
    const key=mask[i];if(key<id.body||key>id.rear1)continue;
    const z=1/depth[i],x=((2*(i%N)+1)/N-1)*z,y=(1-(2*Math.floor(i/N)+1)/N)*z;
    const dx=x-a.x,dy=y-a.y,dz=-z-a.z;
    const dist=Math.sqrt(dx*dx+dy*dy+dz*dz);
    assert(dist>0&&dist<reach);
    const cosine=(dx*d.x+dy*d.y+dz*d.z)/dist;
    const k=cosine>=inner?0:cosine>outer?1:2;
    count[key-id.body][k]++;all[k]++;zones[i]=k+1;
    const sample=3*key+k;
    if(!seen.has(sample)){
      seen.add(sample);
      const world=V(x,y,-z).applyMatrix4(m).sub(from),theta=dir.angleTo(world);
      eq(k,theta<=core?0:theta<angle?1:2);
      assert(Math.abs(world.length()-dist)<1e-9&&Math.abs(Math.cos(theta)-cosine)<1e-9);
    }
  }
  eq(total(all),out.through);
  for(const [j,label] of parts.entries())eq(total(count[j]),out.count[label]??0);
  const [body,head,jaw,ear0,ear1]=count;
  return {zones,result:{body,head,jaw,ear0,ear1,all,cone:sha(zones),depth:depthHash(depth),samples:seen.size,
    map:hash(out),mask:out.mask,rays:out.rays.length}};
}
function inspect({t,q,ctx,readEye,active}){
  const {torch,game,state,scene}=ctx;
  assert(game.phase==='caught'&&game.caught().beam&&torch.on&&!state.hide.on);
  const from=V(...torch.pos),dir=V(...torch.aim).sub(from).normalize();
  // main.js applies the correction only at night. The catch position
  // is already at the player's head and not inside the held torch.
  const test=from.clone();eq(game.flashlightOut(test),false);assert(test.equals(from));
  const spill=scene.getObjectByName('flashlight spill at a catch'),s=rules.stage.catch.spill;
  eq([spill.intensity,spill.distance,spill.decay],[s.candela,s.reach,s.fall]);
  const mid=V().setFromMatrixPosition(q.actor[1].world),delta=mid.clone().sub(from);
  const theta=degrees(dir.angleTo(delta));
  if(!active)assert(theta<.00001);
  const eyes=q.lenses.map((lens,i)=>{
    const data=readEye(q,i,N);return {...data,...classify(lens,data,from,dir)};
  });
  const row={t,fade:round(state.veil.dark),light:hash(torch),view:hash(q.lenses),theta,
    offset:round(mid.distanceTo(V(...torch.aim))),eyes:eyes.map(e=>e.result)};
  return {row,eyes};
}
const pairs=r=>r.eyes.map(e=>[total(e.head),e.head[0]+e.head[1]]);
function report(rows){
  const visible=rows.filter(r=>!r.fade);
  eq([visible[0].t,visible.at(-1).t,visible.length],[17,84,68]);
  const all=key=>visible.flatMap(r=>r.eyes.map((eye,i)=>[r.t,i,pct(eye[key])]));
  const series=all('head').filter(a=>a[2]!==null),sum=key=>visible.reduce((s,r)=>
    r.eyes.reduce((n,e)=>n.map((v,j)=>v+e[key][j]),s),row());
  const short=pred=>visible.filter(r=>pred(r)).map(r=>r.t);
  return {rows:hash(rows),first:short(r=>r.eyes.every(e=>total(e.head)>0))[0],seen:series.length,
    misses:short(r=>r.eyes.every(e=>pct(e.head)===0)),partial:short(r=>r.eyes.some(e=>pct(e.head)<100&&pct(e.head)>0)),
    missing:short(r=>r.eyes.some(e=>!total(e.head))),
    outside:short(r=>r.theta>degrees(angle)),offCore:short(r=>r.theta>degrees(core)),
    worst:series.sort((a,b)=>a[2]-b[2])[0],maxAngle:Math.max(...visible.map(r=>r.theta)),
    totals:Object.fromEntries(['all','head','jaw','ear0','ear1'].map(k=>[k,sum(k)]))};
}
export async function measure(emit=()=>{},select=null){
  const p=await prepare(),log={original:[],trial:[],cut:[]};
  const trace=await pair(p,'clean',sample=>{
    const {kind,t,active}=sample;
    if(select&&!select.has(t))return;
    eq(active,kind==='trial'||kind==='cut'&&t<=17);
    const {row,eyes}=inspect(sample);
    const idx=log[kind].length;
    if(kind!=='original'){
      const old=log.original[idx];eq([row.t,row.fade,row.light,row.view],[old.t,old.fade,old.light,old.view]);
      if(kind==='cut')eq(row,t<=17?log.trial[idx]:old);
    }
    log[kind].push(row);
    emit(kind,row,eyes);
  });
  eq(hash(trace),replaySeal);
  const steps=select?[...select]:Array.from({length:85},(_,i)=>i);
  for(const a of Object.values(log))eq(a.map(o=>o.t),steps);
  if(select)return {trace,log};
  const {original:a,trial:b,cut:c}=log;
  eq(c,[...b.slice(0,18),...a.slice(18)]);
  eq(pairs(a[17]),[[0,0],[0,0]]);
  eq(pairs(b[17]).map(v=>v[0]),[21080,20335]);
  eq(pairs(a[19]).map(v=>v[0]),[52912,52946]);
  eq(a[84].eyes.map(e=>total(e.all)),[330522,334979]);
  eq(b[84].eyes.map(e=>total(e.all)),[118302,118185]);
  const eyes=Object.values(log).flat(1).flatMap(s=>s.eyes);
  const summary={replay:replaySeal,beam,outer:degrees(angle),inner:degrees(core),maps:eyes.length,
    rays:eyes.reduce((s,e)=>s+e.rays,0),samples:eyes.reduce((s,e)=>s+e.samples,0),
    original:report(a),trial:report(b),cut:report(c)};
  const {trial,original,cut}=summary;
  eq([summary.maps,summary.rays,summary.samples],[510,2193,3540]);
  eq([original.first,original.seen,original.missing,original.worst],[18,134,[17],[64,0,16.269711]]);
  eq([trial.first,trial.seen,trial.missing,trial.partial,trial.offCore],[17,136,[],[],[]]);
  eq([trial.maxAngle,trial.totals.head],[18.425421,[4931019,365292,0]]);
  eq([cut.first,cut.seen,cut.partial,cut.worst],[17,136,original.partial,original.worst]);
  for(const r of b.slice(17)){
    for(const e of r.eyes){
      assert(e.head[0]>0&&e.head[2]===0);
      for(const key of ['jaw','ear0','ear1'])assert(total(e[key])>0);
    }
  }
  eq(hash(summary),coneSeal);
  return {summary,trace,log};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {log,summary}=await measure();
  for(const t of [14,16,17,18,19,20,21,22,23,24,25,26,30,42,60,84]){
    const r=log.trial[t];
    console.log('Aim',t,r.theta,r.offset,JSON.stringify([pairs(log.original[t]),pairs(r),pairs(log.cut[t])]));
  }
  console.log('Cone',hash(summary),JSON.stringify(summary));
}
