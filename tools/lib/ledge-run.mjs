// R727. Capture all twenty offers on the beam route; preserve the
// other two programs, the input tape and the terminal visible frames.
// node tools/lib/ledge-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {candidate,current} from './ledge-build.mjs';
import {order as original} from './clasp-live.mjs';
import {schedule,added,layers} from './ledge-live.mjs';
import {pair as taper,folder as prior,schedule as stock} from './taper-run.mjs';
import {control} from './hem-sight.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/ledge574';
export const order=['beam',...original.filter(m=>m!=='beam')];
const xz=(args,input)=>execFileSync('xz',args,{input,maxBuffer:240*1024**2});
const metadata={file:'room.json.xz',pack:b=>xz(['-c','-4','-T1','--lzma2=dict=32MiB'],b),
  unpack:b=>xz(['-dc'],b)};
export async function reference(){
  const {trial:prev}=await taper(process.env.TAPER??prior);
  eq(hash(prev.store),control);
  const dictionary=new Map();
  for(const mode of order)for(const {s,b} of prev.result[mode].observations){
    for(const f of s.frames){
      const buf=b[f.mode];eq(sha(buf),f.rgb);
      if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(buf));
      else dictionary.set(f.rgb,buf);
    }
  }
  eq(dictionary.size,prev.store.unique);
  return {prev,dictionary};
}
export async function pair(dir=folder,ref=null){
  const {prev,dictionary}=ref??await reference();
  const trial=await restoreBatch(dir,{order,current,schedule,dictionary,metadata});
  eq(Object.keys(trial.result),order);
  for(const mode of order){
    const a=prev.result[mode],b=trial.result[mode];
    eq([a.v.card,a.v.version],[b.v.card,b.v.version]);
    const p=schedule(mode);
    const extra=mode==='beam'?added.length:0;
    eq([b.observations.length,b.v.log.length],[a.observations.length+extra,a.v.log.length]);
    eq([b.v.program,b.v.commands],[p.program,a.v.commands]);
    if(!extra)eq(b.v.program,a.v.program);
    const q=stock(mode);
    eq([p.rows,p.timeline,p.extra],[q.rows,q.timeline,q.extra]);
    for(const {s,r,b:out} of b.observations){
      if(r.night===1&&(r.phase==='night'||(r.phase==='caught'&&!r.caught.black))){
        assert(out.live.equals(out.held)&&out.live.equals(out.again),mode+' changed on stopped redraw');
      }else eq(Object.keys(out),['live']);
      eq(r.i,s.index);
      if(mode==='beam'&&layers(s.step).length){
        eq(Object.keys(out),['live','held','bare','pursuer',...layers(s.step),'again']);
        assert(!out.live.equals(out.stock),'unchanged height at '+s.step);
      }
    }
  }
  return {prev,trial};
}
export async function capture(dir=folder){
  assert(current&&current.trial);
  const visits=[];
  await compare(process.cwd(),dir,order,candidate,schedule,async v=>{
    const p=schedule(v.mode);
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,p.commands,p.program,p.rows.length+p.extra.length,p.marks]);
    assert(v.card.includes('SwiftShader'));visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const ref=await reference();
  await save(dir,visits,ref.dictionary,metadata);
  const data=await pair(dir,ref);
  for(const v of visits)eq(hash(data.trial.result[v.mode].v),hash(v));
  return data;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['run','read','programs','reference'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  if(op==='programs'){
    for(const mode of order){
      const p=schedule(mode);console.log(mode,p.commands,p.program,p.rows.length,p.marks.length,p.ages);
    }
  }else if(op==='reference'){
    const ref=await reference();console.log('Control',hash(ref.prev.store),ref.dictionary.size);
  }else{
    const {trial:{store}}=op==='run'?await capture(dir):await pair(dir);
    console.log('Ledge',hash(store),JSON.stringify(store));
  }
}
