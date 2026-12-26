// R725. The only permitted change relative to R724 at common times is
// numbering after the five extra samples, including the length of the
// remaining idle input row. No tolerance on the RGB or return to play.
// AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571 \
//   node tools/lib/taper-check.mjs [out/work/taper572] (before install)
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import sharp from 'sharp';
import {hash,hz} from './listener-walk.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {prefix} from './clasp-check.mjs';
import {before,first,order,schedule as original,ends} from './clasp-live.mjs';
import {advance} from './crypt-depth.mjs';
import {local,times as oldTimes,verify as prior} from './bronze-check.mjs';
import {current as bronze} from './bronze-run.mjs';
import {added,candidate,current,pair,schedule} from './taper-run.mjs';

const eq=assert.deepStrictEqual;
export const times=[...oldTimes,...added].sort((a,b)=>a-b);
const displayContext={seed:7,count:first,tape:before};

function newSample({r,s,b},hold){
  const age=r.catch.steps,{k,beam}=advance(age/hz);
  eq([s.age,s.step,r.game.phase,r.game.hidden,r.caught.who,r.caught.k,r.caught.beam,r.torch.on],
    [age,ends.sneak.last,'entering',16,'statue',+k.toFixed(3),beam,beam]);
  eq([r.catch.who,r.catch.shown,r.catch.aim.head],[0,true,r.catch.head]);
  const point=new Vector3(...r.catch.head),pos=new Vector3(...r.torch.pos);
  eq(pos.addScaledVector(point.sub(pos).normalize(),10).toArray(),r.torch.aim);
  const fixed=q=>[q.s.draw,q.r.actors,q.r.player,q.r.game,q.r.head,q.r.rig,q.r.veil,q.r.torch.pos,
    q.r.catch.aim.yaw,q.r.catch.aim.pitch,q.r.caught.from,q.r.reports,q.r.result,
    q.r.figures.slice(1),q.r.controls.left,q.r.controls.right,q.r.controls.head];
  eq(fixed({r,s}),fixed(hold));
  eq(s.frames.map(f=>f.mode),['live','held','pursuer','again']);
  assert(b.live.equals(b.held)&&b.live.equals(b.again)&&!b.live.equals(b.pursuer));
  eq(r.clock-hold.r.clock,age-hold.r.catch.steps);
  return {age,beam,frame:r.count,rgb:s.frames[0].rgb,eyes:hash(s.draw.eyes),calls:s.frames.map(f=>[f.draws.canvas,f.draws.other])};
}

export function compare(mode,a,b){
  const x=a.v,y=b.v,p=schedule(mode),sneak=mode==='sneak';
  const old=displays(x,original(mode),bronze,displayContext),now=displays(y,p,current,displayContext);
  const n=sneak?added.length:0;
  eq(now,{...old,packets:old.packets+n,shots:old.shots+n,frames:old.frames+4*n});
  const ctx={seed:7,hide:p.caught?null:'H17'};
  const end=ending(y,p,ctx),then=ending(x,original(mode),ctx);
  eq({...end,panels:end.panels.filter(([age])=>!sneak||!added.includes(age))},then);
  eq(Object.keys(x),Object.keys(y));
  const change=['summary','script','requests','log','shots',...sneak?['program','commands']:[]];
  for(const key of Object.keys(y).filter(k=>!change.includes(k)))eq(hash(y[key]),hash(x[key]),mode+' '+key);
  eq(prefix(y),prefix(x));
  const extra=b.observations.filter(q=>local(mode,q.r)&&added.includes(q.s.age));
  const firstSplit=sneak?x.shots.find(s=>s.age===72).index:Infinity;
  eq(extra.map(q=>q.s.index),Array.from({length:n},(_,i)=>i+firstSplit));
  const hold=a.observations.find(q=>q.s.age===42);
  const taps=extra.map(q=>newSample(q,hold));
  let reads=0,outside=0,matched=0;
  const cuts=[],common=[];
  for(const r of x.log){
    const offset=r.i<firstSplit?0:n;
    const row={...r,i:r.i+offset,count:r.count+4*offset};
    if(r.i===firstSplit){
      eq([r.catch.steps,r.controls.n],[72,30]);
      row.controls={...r.controls,n:72-added.at(-1)};
    }
    eq(hash(y.log[row.i]),hash(row),mode+' changed state at '+row.i);
  }
  const shots=new Map(b.observations.map(q=>[q.s.index,q]));
  for(const {s,r,b:rgb} of a.observations){
    const offset=s.index<firstSplit?0:n;
    const expected={...s,index:s.index+offset,frames:s.frames.map(f=>({...f,frame:f.frame+4*offset}))};
    const q=shots.get(expected.index);assert(q);
    eq(hash(q.s),hash(expected),mode+' changed either view at '+expected.index);
    eq(Object.keys(q.b),Object.keys(rgb));
    for(const f of s.frames){
      assert(rgb[f.mode].equals(q.b[f.mode]),mode+' '+expected.index+' '+f.mode);
      reads++;if(!local(mode,r))outside++;
    }
    if(local(mode,r))common.push(r.catch.steps);
    if(r.caught?.black){
      eq([q.s.head,q.r.veil.dark,q.b.live.some(x=>x!==0)],[null,1,false]);
      cuts.push(q.s.age);
    }
    matched++;
  }
  eq([matched,reads,common,cuts],[old.shots,old.frames,sneak?oldTimes:[],p.caught?[85,145,179]:[]]);
  if(mode==='beam'){
    const steps=y.shots.map(s=>s.step);
    assert(steps.includes(39121)&&!steps.includes(39106));
    const r=y.log[y.shots.find(s=>s.step===39121).index];
    eq([r.game.phase,r.player.hidden,r.game.torch],['hidden','H17',false]);
  }
  return {mode,...now,beats:hash(y.beats),log:hash(y.log),matched,reads,outside,common,cuts,taps,
    commands:p.commands,program:p.program,endT:end.endT,line:end.line,next:end.next};
}

export async function verify({stock,prev,trial}){
  const checked=await prior({stock,trial:prev}),control=hash(checked);
  eq(control,'2a5a0d5cf59c86a24c095abff63ca6db0dda6a56eff5d3e55625a25491c9dcd4');
  const build=await candidate(),cases=[];
  try{
    for(const [i,m] of order.entries()){
      const a=prev.result[m],b=trial.result[m],out=checked.cases[i];
      const proof=compare(m,a,b),received=network(b.v,build);
      eq([m,received,proof.beats,proof.line,proof.next],[out.mode,out.received,out.beats,out.line,out.next]);
      cases.push({...proof,received,body:out.body,rules:out.rules,callbacks:out.callbacks});
    }
    return {control,trial:hash(trial.store),cases};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const out=await verify(await pair(process.argv[2]));
  for(const r of out.cases)console.log('Visit',JSON.stringify(r));
  console.log('Verified Taper',hash(out));
}
