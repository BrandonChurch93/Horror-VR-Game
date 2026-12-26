// R725. Keep the sprint and the beam escape intact, including the
// display at 39121. Only split a stationary row AFTER the other catch.
// AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571 \
//   node tools/lib/taper-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {compileTrial} from './quay-build.mjs';
import {source} from './taper-source.mjs';
import {order,schedule as original,ends} from './clasp-live.mjs';
import {pair as bronze,folder as prior} from './bronze-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/taper572';
export const current={
  game:'856034ec4579f9cd9f31c101ff161e378db49e87',
  tree:'24dfd52160aa56c332976fd95e1fcef1d8de9978',
  asset:'assets/index-CZctU7rd.js',
  js:'af798889b89adb026ce7237abf5d0d68468cb561b3c2c506b6b6f77369dff1c7',
  html:'730e52024f912bd6c80c16383b749f0dde0e8e8a548a9164602f614b0238cdac',
  files:135,
  manifest:'998a9da33841604508b887cd5c2a62f93bc1c48f44b4c4bde5be392147e7b080',
  trial:'7746c146e655a859a8de8afaa06b91fb6cce07945afc62373ab68d6cf6b713cf'
};
export const added=[46,47,48,49,50];
export function schedule(mode){
  const p=original(mode);
  if(mode!=='sneak')return p;
  const i=p.ages.indexOf(72),row=p.extra[i],extra=p.extra.slice(),marks=p.marks.slice(),ages=p.ages.slice();
  eq([ages[i-1],row.n,p.last],[42,30,ends.sneak.last]);
  for(const hand of [row.left,row.right]){
    eq(hand.axes,[null,null,0,0]);eq(hand.buttons,[0,0,0,0,0,0,0]);
  }
  ages.splice(i,0,...added);
  marks.splice(marks.length-p.ages.length+i,0,...added.map(()=>p.last));
  extra.splice(i,1,...[...added,72].map((age,j)=>({...structuredClone(row),n:age-ages[i+j-1]})));
  const perStep=rows=>rows.flatMap(({n,...rest})=>Array(Math.max(1,n)).fill([n===0,rest]));
  eq(perStep(extra),perStep(p.extra));
  const a='"after":'+JSON.stringify(p.extra);
  eq(p.code.split(a).length,2);
  const code=p.code.replace(a,()=>'"after":'+JSON.stringify(extra));
  new Function('return '+code);
  return {...p,ages,marks,extra,code,commands:hash([...p.rows,...extra]),program:sha(code)};
}
export async function candidate(root='.'){
  const code=source(root);eq(sha(code),current.trial);
  const b=await compileTrial(root,code,'Taper');eq(b.summary,current);return b;
}
const xz=(args,input)=>execFileSync('xz',args,{input,maxBuffer:240*1024**2});
const metadata={file:'room.json.xz',pack:b=>xz(['-c','-4','-T1','--lzma2=dict=32MiB'],b),
  unpack:b=>xz(['-dc'],b)};
export async function reference(){
  const {stock,trial:prev}=await bronze(process.env.BRONZE??prior);
  eq(hash(prev.store),'5bfee870c5da68d93b4a746995ec442a27ec829ce28bc535ab562069e5c789b2');
  const dictionary=new Map();
  for(const mode of order)for(const {s,b} of prev.result[mode].observations){
    for(const f of s.frames){
      const buf=b[f.mode];eq(sha(buf),f.rgb);
      if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(buf));
      else dictionary.set(f.rgb,buf);
    }
  }
  eq(dictionary.size,prev.store.unique);
  return {stock,prev,dictionary};
}
export async function pair(dir=folder,ref=null){
  const {stock,prev,dictionary}=ref??await reference();
  const trial=await restoreBatch(dir,{order,current,schedule,dictionary,metadata});
  eq(Object.keys(trial.result),order);
  for(const mode of order){
    const a=prev.result[mode],b=trial.result[mode];
    eq([a.v.card,a.v.version],[b.v.card,b.v.version]);
    const n=mode==='sneak'?added.length:0;
    eq([b.observations.length,b.v.log.length],[a.observations.length+n,a.v.log.length+n]);
    if(!n)eq([b.v.program,b.v.commands],[a.v.program,a.v.commands]);
    for(const {s,r,b:out} of b.observations){
      if(r.night===1&&(r.phase==='night'||(r.phase==='caught'&&!r.caught.black))){
        assert(out.live.equals(out.held)&&out.live.equals(out.again),mode+' changed on stopped redraw');
      }else eq(Object.keys(out),['live']);
      eq(r.i,s.index);
    }
  }
  return {stock,prev,trial};
}
export async function capture(dir=folder){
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
    console.log('Taper',hash(store),JSON.stringify(store));
  }
}
