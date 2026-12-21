// R508. Verify that a wrong input, rule, display or hand result is not
// accepted in place of the real one. No writes; no second browser.
// node tools/lib/sarcophagus-faults.mjs R507_EARLY DASH HUSH
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,per} from './listener-walk.mjs';
import {packets,events} from './van-xr-read.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {pick} from './egress-read.mjs';
import {modes,base,count} from './sarcophagus-route.mjs';
import {prior,inspect,screen,match,travel,night,loss,shelter} from './sarcophagus-check.mjs';
import {hearing} from './sarcophagus-replay.mjs';
import {aim,grip,duo,meter} from './sarcophagus-sight.mjs';

const eq=assert.deepEqual;
export async function challenge(ref,run){
  const {p,dir}=run,v=structuredClone(run.v),q={...run,v},initial=hash(v),denied=[];
  const wrong=(label,obj,key,x,test)=>{
    assert(Object.hasOwn(obj,key),label);assert(!denied.includes(label));
    const old=obj[key];assert.notDeepEqual(old,x,label);
    test();
    try{obj[key]=x;assert.throws(test,{code:'ERR_ASSERTION'},label);}
    finally{obj[key]=old;}
    denied.push(label);
  };
  const r=v.log[count],old=pick(v,base),tick=v.beats[Math.ceil(base/per)];
  const s=v.shots.find(s=>s.label==='step-7500'),d=v.displays[s.index];
  const replay=()=>night(v,p),eye=()=>screen(v),input=()=>packets(v,p);
  const approach=()=>travel(v,p),ears=()=>hearing(v.beats,p.pace);
  const common=()=>match(v,ref);
  wrong('different job work',old.faults[0],'fixedAt',121.75,common);
  wrong('earlier footstep',v.beats[0].input,'pace','run',common);
  wrong('wrong hand',r,'light','left',input);
  wrong('stick click',r.controls.left.buttons,3,1-r.controls.left.buttons[3],input);
  wrong('late picture',s,'clock',s.clock+1,input);
  wrong('missed interval',r,'asked',r.asked-1,input);
  wrong('wrong speed',r.game,'pace','walk',approach);
  wrong('jump',r.game,'x',r.game.x+.01,approach);
  wrong('head without turn',r.head,'yaw',r.head.yaw-15,()=>aim(q));
  wrong('slipped clock',d,'clock',d.clock+1,eye);
  wrong('old paired read',d,'samePNG',false,eye);
  wrong('left eye twice',d.eyes,1,d.eyes[0],eye);
  wrong('shifted display',d.eyes[1],'x',319,eye);
  wrong('missing step cue',tick,'sounds',tick.sounds.filter(s=>s.what!=='steps'),ears);
  wrong('wrong distance',tick.witness,'dist',tick.witness.dist+.001,replay);
  wrong('remembered stale step',tick.witness,'heard',tick.witness.heard-.25,replay);
  wrong('other hiding place',tick.witness,'hidden',17,replay);
  wrong('case opened again',tick,'caseWork',[[2.75,-1]],replay);
  wrong('different hearing radius',tick.witness.sound[0],'r',3,ears);
  const frame=s.frames[0],get=f=>read(join(dir,f)),shown=await unpack(s,get,v.eye);
  const [real,absent,repeat]=shown;
  const examine=()=>score(real,absent,repeat,v.eye,s.head,v.log[s.index].rays);
  examine();
  const original=repeat[0];
  // A byte-identical repeat may share its decoded storage with 'real'.
  // Always break that alias, never mutate either decoded input.
  const changed=Buffer.from(repeat);changed[0]=original^1;
  assert.throws(()=>score(real,absent,changed,v.eye,s.head,v.log[s.index].rays),{code:'ERR_ASSERTION'});
  denied.push('changed restoration channel');examine();
  const fake=structuredClone(s);fake.frames[0].image.rgb='0'.repeat(64);
  assert.notEqual(fake.frames[0].image.rgb,frame.image.rgb);
  await assert.rejects(()=>unpack(fake,get,v.eye),{code:'ERR_ASSERTION'});
  denied.push('wrong stereo digest');
  const bad=f=>{const bytes=Buffer.from(get(f));bytes[7]^=2;return bytes;};
  await assert.rejects(()=>unpack(s,bad,v.eye),{code:'ERR_ASSERTION'});
  denied.push('changed image file');
  eq((await unpack(s,get,v.eye))[0],real);
  if(p.mode==='dash'){
    const caught=()=>loss(v,eye()),h=v.interruption;
    wrong('lost hunt warning',tick,'sounds',tick.sounds.filter(s=>s.what!=='sting'),ears);
    wrong('missing onset',tick,'events',[],replay);
    wrong('advanced contact',h,'step',h.step-1,input);
    wrong('wrong assailant',h.result,'caughtBy','lamp',caught);
    wrong('title early',v.log.at(-1),'clock',v.log.at(-1).clock-1,caught);
    wrong('late cut',v.log.find(z=>z.catch?.steps===85).caught,'black',false,input);
  }else{
    const into=()=>shelter(v,p,eye()),pull=pick(v,p.request),enter=pick(v,p.begin),end=pick(v,p.hidden);
    const waiting=pick(v,p.grasp),stay=()=>grip(q);
    wrong('clenched on reach',pick(v,p.grasp-1).controls.left.buttons,1,1,into);
    wrong('grip without hold',waiting.cur,'held',false,into);
    wrong('stand-in grip',waiting.cur,'given',false,stay);
    wrong('shifted door anchor',pull.cur.handle,0,pull.cur.handle[0]+.001,stay);
    wrong('short pull',pull.hand,2,pull.hand[2]+.01,into);
    wrong('missing request',pull,'pulses',2,into);
    wrong('wrong hide',v.beats[(p.begin-1)/per].input,'hide',17,into);
    wrong('open view during entry',enter.veil,'dark',0,into);
    wrong('rig jump',v.log[end.i+1].rig,'z',end.rig.z+.1,into);
    wrong('late fade',end.veil,'cut',1,into);
    wrong('false exit',end.game,'phase','free',into);
    const noise=v.beats.find(t=>t.witness.t===139).witness.sound;
    wrong('silent entry',noise[0],'r',0,ears);
    const prompt=v.log.find(t=>t.game.steps>base&&t.prompt);
    wrong('lost instruction',prompt,'prompt',null,()=>events(v));
  }
  eq(hash(v),initial);eq(v,run.v);
  return {mode:p.mode,unchanged:initial,rejected:denied.length,denied};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prev,...dirs]=process.argv.slice(2);eq(dirs.length,2);
  const ref=prior(prev),kept=[],tests=[];
  for(const [i,mode] of modes.entries()){
    const run=await inspect(mode,dirs[i],ref);
    kept.push(run);
    const {summary}=await meter(run);
    const audit=await challenge(ref,run);
    tests.push({summary,audit});
    console.log('Checked',JSON.stringify(audit));
  }
  const pair=duo(...kept);
  console.log('Evidence',JSON.stringify({pair,tests:tests.map(x=>x.audit.rejected),
    meters:tests.map(x=>hash(x.summary)),seal:hash({pair,tests})}));
}
