// R701. DIORAMA=out/work/diorama532 node tools/lib/unveil-eyes.mjs [near|passed|clear ...]
// Counts are channel values and pixels, not exposure stops, a quality
// score or a claim about how the image looks on a physical headset.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hz,hash,sha} from './listener-walk.mjs';
import {order} from './parting-route.mjs';
import {program} from './parting-run.mjs';
import {measure,match} from './parting-eyes.mjs';
import {pair} from './unveil-run.mjs';
import {affected,compare} from './unveil-check.mjs';

const eq=assert.deepStrictEqual;
export const at=(g,k,a=0)=>g.shots.find(q=>q.k===k&&q.a===a);
const stats=e=>[e.mean,e.seen.changed,e.seen.strong,e.seen.headStrong];
export function audit(mode,data){
  const check=compare(mode,data),p=program(mode);
  const before=measure(mode,data.before),after=measure(mode,data.after,false,true);
  const changes=[];
  for(const [i,q] of after.shots.entries()){
    const old=before.shots[i],id=mode+' '+q.k+'+'+q.a;
    const {b,s}=data.after.observations[i],last=data.before.observations[i];
    eq([q.live,sha(b.live),q.live===old.live],[s.frames[0].rgb,s.frames[0].rgb,b.live.equals(last.b.live)]);
    if(q.phase==='night'&&q.cover==='exiting'){
      eq([q.black,q.cut,q.dark,q.eyes.map(e=>e.mean)],[false,1,1,[0,0]],id);
    }
    if(mode!=='near'||q.k!==p.last||!affected.includes(q.a)){
      eq(q,old,id+' changed outside the initial catch');continue;
    }
    const pose=({live,cut,dark,eyes,...rest})=>rest;
    eq(pose(q),pose(old),id+' pose');
    eq([q.phase,q.cover,q.dark,q.cut,q.bodyDark,q.black,q.beam],
      ['caught','free',0,0,0,false,q.a!==12]);
    eq(old.dark,+(1-(1+q.a)/18).toFixed(6));
    const eyes=q.eyes.map((eye,i)=>{
      const prev=old.eyes[i],t=prev.test;
      eq(eye.test,null);
      eq([eye.z,eye.grid,...stats(eye)],[prev.z,t.grid,t.mean,t.changed,t.strong,t.headStrong]);
      assert(eye.z>0&&eye.mean>prev.mean&&eye.seen.strong>prev.seen.strong&&eye.seen.headStrong>prev.seen.headStrong,id);
      assert(t.different>0);
      return {from:stats(prev),to:stats(eye),different:t.different};
    });
    changes.push({k:q.k,a:q.a,t:q.t,old:old.dark,now:q.dark,beam:q.beam,eyes});
  }
  eq(changes.map(x=>x.a),check.edits);
  const out=at(after,p.opts.free),end=at(after,p.last);
  eq([out.cover,out.dark],['free',mode==='near'?0:+(17/18).toFixed(6)]);
  if(p.caught){
    eq([end.phase,end.t,end.black],['caught',(p.last-1)/hz,false]);
    const final=at(after,p.last,85);
    eq([at(after,p.last,84).black,final.black,final.cut,final.dark],[false,true,0,1]);
    for(const e of final.eyes)eq(stats(e),[0,0,0,0]);
  }
  if(mode==='passed'){
    assert(end.eyes.every(e=>e.z<0&&e.seen.changed===0));
    for(const age of [6,12,42])assert(at(after,p.last,age).eyes.every(e=>e.z>0&&e.seen.changed>0));
  }else if(mode==='clear'){
    eq([end.phase,p.last-p.opts.free,end.t,data.after.v.final.result],['night',150,643.75,null]);
  }
  return {before,after,check,changes};
}

export function combine(sets){
  const group=side=>Object.fromEntries(order.map(mode=>[mode,sets[mode][side]]));
  const old=group('before'),now=group('after'),pairs=match(now);
  eq(hash(old),'c476337a6e6b5e2741fa1c6ba379cb708e4cb75a81227b47c9257daafbcebc20');
  eq(pairs,match(old));
  const sum=key=>order.reduce((n,m)=>n+now[m].summary[key],0);
  const counts={pairs:sum('count'),layers:sum('layers'),
    changed:order.reduce((n,m)=>n+sets[m].changes.length,0),
    identical:order.reduce((n,m)=>n+sets[m].check.unchanged,0)};
  eq(counts.changed+counts.identical,counts.pairs);
  return {counts,pairs,old:hash(old),now:hash(now),proof:hash(sets)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const modes=process.argv.slice(2),sets={};
  for(const mode of modes.length?modes:order){
    const row=sets[mode]=audit(mode,await pair(mode));
    console.log('Stereo',JSON.stringify(row.check));
    for(const q of row.changes)console.log('Exposed',JSON.stringify(q));
    console.log('Eyes',JSON.stringify(row.after.summary));
    for(const q of row.after.shots)console.log('Focus',mode,JSON.stringify(q));
  }
  if(order.every(m=>sets[m]))console.log('Paired',JSON.stringify(combine(sets)));
}
