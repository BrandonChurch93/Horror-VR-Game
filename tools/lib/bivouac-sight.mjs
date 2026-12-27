// R761. Hold the natural camera or turn with the right stick. The
// same render cadence is kept all the way from the title. Only sample
// normal play: no post-contact camera in the approach measurements.
// node tools/lib/bivouac-sight.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {trace,load,warning} from './bivouac-route.mjs';
import {stereo,counts,bars,trial} from './bivouac-depth.mjs';
import {success,refusal} from './bivouac-room.mjs';

const eq=assert.deepStrictEqual;
const spans={
  tent:[35340,35415],face:[35340,35415],turn:[35865,35985],
  halt:[38490,38610],read:[38490,38610],
  back:[33953,33974],signal:[33953,33974]
};
const approach=[35340,35370,35400,35410,35415];
const pass=[38490,38520,38550,38551,38565,38595,38610];
const turns=[33953,33954,33972,33973,33974,34143,34368,34556,34605,34623,34624,34771];
export const frames={
  tent:approach,face:[33843,33862,...approach],
  turn:[33718,33719,35865,35925,35955,35970,35985],
  read:[33811,33829,33830,33976,...pass,40426],
  halt:[33830,33976,...pass,40426],back:turns,signal:turns
};
export const onTape=key=>key==='signal'?'back':key;
export const clean=r=>({...r,grips:r.grips.map(([k,id,held,spent,d,ink,g])=>
  [k,id,held,spent,d,id==='H12'&&spent?success:ink,g])});
const round=a=>a.map(v=>+v.toFixed(6));
function runs(rows,take){
  const out=[];
  for(const [k,c,b] of rows)if(c.every((a,i)=>take(a,b[i]))){
    if(out.at(-1)?.[1]===k-1)out.at(-1)[1]=k;
    else out.push([k,k]);
  }
  return out;
}
function match(a,b,fields){
  for(const f of fields)eq(a[f],b[f],a.step+' '+f);
}
// In a paired image every changed sample must have been won by
// the outside bar, even when one of the hands covers most of it.
export function signalCheck(a,b){
  const {hex,...v}=a.notes,{hex:next,...alt}=b.notes;
  eq(v,alt);
  const denial=!!(v.grip&&v.grip[0]==='H12'&&v.grip[4]);
  if(denial){
    eq([hex,next,v.prompt],[success,refusal,warning]);
    eq(v.grip,['H12','in',false,true,true,0]);
  }else eq(hex,next);
  const diff=[0,0],x=a.pixels,y=b.pixels;eq(x.length,y.length);
  for(let j=0;j<x.length;j+=3)if(x[j]!==y[j]||x[j+1]!==y[j+1]||x[j+2]!==y[j+2])
    diff[+(j/3%1280>=640)]++;
  eq(diff,bars(v).map(r=>denial?r[0]:0));
  return diff;
}
function paired(out,samples){
  const {tent,face,read,halt,back,signal}=samples;
  match(out.tent,out.face,['path','patrol','poses']);
  match(out.read,out.halt,['path']);assert.notEqual(out.read.patrol,out.halt.patrol);
  match(out.back,out.signal,['path','patrol','poses','grid','route']);
  for(const k of approach){
    const a=tent[k].notes,b=face[k].notes;
    match(a,b,['time','at','mode','pose']);eq(round(a.guard),round(b.guard));
    assert.notEqual(hash(a.lenses),hash(b.lenses));
  }
  for(const k of pass){
    const a=read[k].notes,b=halt[k].notes;
    match(a,b,['time','guard','head','lenses','hand','pad','pane','grip','phase']);
    eq([a.actor,a.phase,a.mode],['lamp','hidden','patrol']);
    assert.notDeepEqual(a.at,b.at);
  }
  const diff=turns.map(k=>[k,...signalCheck(back[k],signal[k])]);
  for(const a of [read[33830],halt[33830],back[34624],signal[34624]]){
    eq(a.notes.grip,['H11','in',true,true,true,.2]);eq(a.notes.hex,success);
  }
  return diff;
}
export async function inspect(hand){
  const pool=await load(),alt=await trial(pool),frame=await stereo(),samples={},out={};
  for(const [key,fine] of Object.entries(frames)){
    const rows=[],picked=samples[key]={},pose=[],log=[],[from,to]=spans[key];
    const r=await trace(key==='signal'?alt:pool,hand,onTape(key),(q,p)=>{
      const k=q.b.steps;
      if(k>=from&&k<=to){
        const a=frame(q,p,160).notes;
        rows.push([k,counts(a),bars(a),a.marks.map(m=>m.mask)]);
        pose.push([k,round(a.guard),a.time,a.mode,a.at,a.pose]);
      }
      if(!fine.includes(k))return;
      const shot=picked[k]=frame(q,p),a=shot.notes;
      eq(a.phase,p.hide&&k>p.hide?'hidden':'free');
      log.push([k,counts(a),bars(a),a.grip,a.hex,hash(a),sha(shot.pixels),
        a.marks.map(m=>[m.projected,m.overHead]),a.barBounds]);
    });
    eq(log.map(a=>a[0]),fine);
    eq(rows.map(a=>a[0]),Array.from({length:to-from+1},(_,j)=>from+j));
    const item=out[key]={hand,key,route:hash(clean(r)),original:hash(r),path:r.path,patrol:r.patrol,
      poses:hash(pose),span:[from,to],grid:hash(rows),coarse:rows.length,any:runs(rows,c=>c[0]),
      head:runs(rows,c=>c[1]),bothHandsOrBulb:runs(rows,c=>c[1]&&c[3]&&(!r.cover?c[2]:true)),
      handle:runs(rows,(c,b)=>b[0]),fine:log};
    console.log('Eyes',hand,key,hash(item),JSON.stringify(item));
  }
  const diff=paired(out,samples);
  console.log('Changed',hand,hash(diff),JSON.stringify(diff));
  console.log('Sight',hand,hash(out),'assets',hash(pool.assets));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...rest]=process.argv.slice(2);eq(rest,[]);await inspect(hand);
}
