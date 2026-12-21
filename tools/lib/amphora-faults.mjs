// R509. Reject plausible false accounts of a good visit. Each change
// applies to one in-memory copy, not a controller or the saved evidence.
// node tools/lib/amphora-faults.mjs R507_EARLY WALK SNEAK
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,per} from './listener-walk.mjs';
import {packets} from './van-xr-read.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {pick} from './egress-read.mjs';
import {base} from './sarcophagus-route.mjs';
import {prior,match,screen} from './sarcophagus-check.mjs';
import {inspect,night,pottery,pull,cover,walk} from './amphora-check.mjs';
import {ears,crossing} from './amphora-pair.mjs';

const eq=assert.deepEqual;
export async function challenge(ref,run){
  const {p,dir}=run,v=structuredClone(run.v),initial=hash(v),denied=[];
  const wrong=(label,obj,key,x,test)=>{
    assert(Object.hasOwn(obj,key),label);assert(!denied.includes(label));
    const old=obj[key];assert.notDeepEqual(old,x,label);
    test();
    try{obj[key]=x;assert.throws(test,{code:'ERR_ASSERTION'},label);}
    finally{obj[key]=old;}
    denied.push(label);
  };
  const at=k=>pick(v,k),old=at(base),step=at(p.inside),slow=p.mode==='slow';
  const s=v.shots.find(s=>s.step===p.inside),d=v.displays[s.index];
  const t=v.beats[p.decision/per],h=v.beats[(p.hidden-1)/per];
  const eye=()=>screen(v),input=()=>packets(v,p),approach=()=>walk(v,p);
  const objects=()=>pottery(v,p),replay=()=>night(v,p),heard=()=>ears(v,p);
  const grip=()=>pull(v,p),into=()=>cover(v,p,eye()),common=()=>match(v,ref);
  wrong('earlier repair',old.faults[0],'fixedAt',121.75,common);
  wrong('changed before fork',v.beats[0].input,'pace','run',common);
  wrong('stick click',step.controls.left.buttons,3,1,input);
  wrong('hand swap',step,'light','left',input);
  wrong('late picture',s,'clock',s.clock+1,input);
  wrong('shifted display',d,'clock',d.clock+1,eye);
  wrong('unmatched redraw',d,'samePNG',false,eye);
  wrong('left eye twice',d.eyes,1,d.eyes[0],eye);
  wrong('right eye shifted',d.eyes[1],'x',319,eye);
  wrong('off line',step.game,'x',step.game.x+.001,approach);
  wrong('different speed',step.game,'pace',slow?'sneak':'walk',approach);
  wrong('wrong range',step.pottery[0],'knock',.44,objects);
  wrong('different pot',step.pottery[0],'code','N23',objects);
  wrong('shatter swapped',step.pottery[0],'drawn',slow?'standing':'broken',objects);
  wrong('break both',step.pottery[1],'drawn','broken',objects);
  wrong('mistake a bump for a throw',t.input,'throws',[{i:21,x:44.2,y:19.3}],objects);
  wrong('wrong bump',t.input,'bumps',[22],objects);
  wrong('stale cooldown',t.ceramics[0],4,1,objects);
  wrong('different step cue',t,'sounds',t.sounds.filter(c=>c.what!=='steps'),heard);
  wrong('false hearing range',t.witness.sound.find(e=>e.self),'r',0,heard);
  wrong('wrong listener distance',t.witness,'dist',t.witness.dist+.001,replay);
  wrong('stale memory',t.witness,'heard',t.witness.heard-.25,replay);
  wrong('wrong job state',t,'caseWork',[[2.75,-1]],replay);
  if(slow){
    wrong('shards still on stand',step.pottery[0].pieces.at,1,.9,objects);
    wrong('no impact cue',t,'sounds',t.sounds.filter(c=>c.what!=='knocked'),heard);
    wrong('no hunt warning',t,'sounds',t.sounds.filter(c=>c.what!=='hunt starts'),heard);
    wrong('erased hunt',t,'events',t.events.filter(e=>e.type!=='hunt'),replay);
    wrong('hears the other table',t.witness.sound.find(e=>!e.self),'node',5711,heard);
    const near=v.beats.find(b=>b.witness.t===203);
    wrong('fabricated contact',near,'caught','hidden',replay);
  }else{
    wrong('second pot in flight',step.pottery[1],'air',true,objects);
    wrong('phantom break cue',t,'sounds',[...t.sounds,{what:'knocked'}],heard);
  }
  const start=at(p.grasp),last=at(p.request),entry=at(p.startIn),end=at(p.hidden);
  wrong('squeeze on approach',at(p.grasp-1).controls.left.buttons,1,1,grip);
  wrong('not held',start.cur,'held',false,grip);
  wrong('wrong grip',start.cur,'given',false,grip);
  wrong('shifted hinge',last.cur.handle,0,last.cur.handle[0]+.001,grip);
  wrong('shorter stroke',last.hand,2,last.hand[2]+.01,grip);
  wrong('missing pulse',last,'pulses',2,grip);
  wrong('wrong hide',v.beats[(p.startIn-1)/per].input,'hide',17,grip);
  wrong('no entry sound',h.witness.sound[0],'r',0,heard);
  wrong('no cloth cue',h,'sounds',h.sounds.filter(c=>c.what!=='cloth'),heard);
  wrong('unmasked entry',entry.veil,'dark',0,into);
  wrong('extra rig step',at(p.hidden+1).rig,'z',end.rig.z+.1,into);
  wrong('delayed fade',end.veil,'cut',1,into);
  wrong('false exit',end.game,'phase','free',into);

  const get=f=>read(join(dir,f)),[a,b,c]=await unpack(s,get,v.eye);
  const measure=z=>score(a,b,z,v.eye,s.head,step.rays);
  measure(c);
  // Repeated RGB can alias the original. Change a new buffer only.
  const changed=Buffer.from(c);changed[0]^=1;
  assert.throws(()=>measure(changed),{code:'ERR_ASSERTION'});measure(c);
  denied.push('changed restoration channel');
  const fake=structuredClone(s);fake.frames[0].image.rgb='0'.repeat(64);
  await assert.rejects(()=>unpack(fake,get,v.eye),{code:'ERR_ASSERTION'});
  denied.push('wrong stereo digest');
  const bad=f=>{const bytes=Buffer.from(get(f));bytes[7]^=2;return bytes;};
  await assert.rejects(()=>unpack(s,bad,v.eye),{code:'ERR_ASSERTION'});
  denied.push('changed image file');
  eq((await unpack(s,get,v.eye))[0],a);
  eq(hash(v),initial);eq(v,run.v);
  return {mode:p.mode,unchanged:initial,rejected:denied.length,denied};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prev,...dirs]=process.argv.slice(2);assert([1,2].includes(dirs.length));
  const ref=prior(prev),kept=[],tests=[];
  for(const dir of dirs){
    const run=await inspect(dir,ref);kept.push(run);
    const audit=await challenge(ref,run);tests.push(audit);
    console.log('Checked',JSON.stringify(audit));
  }
  if(kept.length===2){
    const pair=crossing(...kept),copy={...kept[1],v:structuredClone(kept[1].v)};
    const late=pick(copy.v,copy.p.north+2);late.head.x+=.01;
    assert.throws(()=>crossing(kept[0],copy),{code:'ERR_ASSERTION'});
    const other={...kept[1],v:structuredClone(kept[1].v)};
    pick(other.v,other.p.north+1).head.x+=.01;
    assert.throws(()=>crossing(kept[0],other),{code:'ERR_ASSERTION'});
    eq(crossing(...kept),pair);
    console.log('Evidence',JSON.stringify({shiftedPose:'rejected',shiftedView:'rejected',pair:hash(pair),
      individual:tests.map(x=>x.rejected),seal:hash({pair,tests})}));
  }
}
