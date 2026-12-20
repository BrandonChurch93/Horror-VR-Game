// R484. Keep the capture immutable. Independently perturb the readings
// in memory; fail if a TypeError or a file hash hides a missing check.
// node tools/lib/second-xr-test.mjs GAME CONTROL VISIT REPORT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {load} from './lever-prompt-check.mjs';
import {sample,opening,runPads,photos,loadSecond,stereo,matchLog} from './second-xr-replay.mjs';
import {inspect,alarm,exit,water,repair,route,stall,approach} from './second-xr-check.mjs';

const [game,control,dir,report,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,refused=[];
eq(extra,[]);
const audit=await inspect(game,control,dir);
receipt('read',report,audit,'Second VR repair');
const original=load(game,control,'right'),{v}=loadSecond(game,dir);
const base=digest(original.v),start=digest(v);
const at=k=>sample(v,k),shot=k=>v.shots.find(q=>q.label===k);
const pads=()=>runPads(v),out=()=>exit(v),tap=()=>repair(v),inside=()=>stall(v);
const travel=()=>route(v,audit.night),wet=()=>water(v),pics=()=>photos(v,dir);
async function fails(name,test){
  assert(!refused.includes(name),name);
  await assert.rejects(async()=>test(),{code:'ERR_ASSERTION'},name);
  refused.push(name);
}
async function change(name,test,obj,k,value){
  assert(Object.hasOwn(obj,k),name);
  const keep=obj[k];
  assert.notDeepEqual(value,keep,name);
  try{obj[k]=value;await fails(name,test);}
  finally{obj[k]=keep;}
}
async function recheck(){
  eq(digest(original.v),base);eq(digest(v),start);
  eq(opening(v,original),audit.first);eq(pads(),audit.night);
  eq(alarm(v),audit.second);eq(out(),audit.leave);eq(travel(),audit.path);
  eq(tap(),audit.fix);eq(wet(),audit.sound);eq(inside(),audit.cover);
  eq(await pics(),audit.trace.pairs);
}
await recheck();
await change('altered first leg',()=>opening(v,original),at('warning').game,'x',2);
await change('untracked hand',pads,at('west').wish,'hands',1);
await change('no sneak input',pads,at('first-step').left.axes,3,0);
await change('wrong stick direction',pads,at('south').right.axes,2,1);
await change('teleport while sneaking',pads,at('rest-door').game,'x',37.9);
await change('unearned rule progress',pads,v.beats.find(b=>b.jobs[1]?.prog===.25).jobs[1],'prog',1);
await change('wrong creature mode',pads,v.beats.find(b=>b.t===audit.second.start).awake[0],'mode','hunt');
await change('missing awake Listener',pads,at('west').figures[2],'shown',false);
await change('misplaced figure',pads,at('west').figures[0].at,0,-3);
await change('lamp lit while waiting',()=>alarm(v),at('watch-30').torch,'on',true);
await change('earlier alert',()=>alarm(v),v.beats.find(b=>b.jobs[1]).jobs[1],'brokeAt',27);
await change('wrong job on tablet',()=>alarm(v),at('second-alert').tabletWords.lines,1,'Broken: Breaker (Plant room)');
await change('tablet outside right eye',()=>alarm(v),at('second-alert').tabletEyes[1],'worst',1.01);
for(const [tag,test] of [['exit',out]]){
  const short=at(tag+'-short'),sent=at(tag+'-request'),accepted=at(tag+'-accepted');
  await change(tag+' without squeeze',test,at(tag+'-grip').left.buttons,1,0);
  await change(tag+' early pulse',test,short,'pulses',sent.pulses);
  await change(tag+' false distance',test,short.grip,0,short.grip[0]+.01);
  await change(tag+' wrong eye instruction',test,short,'lines',['Use trigger']);
  await change(tag+' invisible bar',test,short,'drawn',null);
  await change(tag+' two requests',test,sent,'pulses',sent.pulses+1);
  await change(tag+' early credit',test,accepted.game,'steps',sent.game.steps);
  await change(tag+' missing receipt',test,accepted,'last',null);
}
await change('skipped position',out,at('exiting-15').game,'z',at('exiting-30').game.z);
await change('view one frame ahead',out,at('exiting-30').rig,'z',at('exiting-30').game.z);
await change('body jumps at release',out,at('first-free').game,'z',3.55);
await change('black after fade',out,at('outside-clear').veil,'cut',1);
await change('automatic relight',out,at('outside-clear').torch,'on',true);
await change('impossible first speed',out,at('first-step').game,'speed',4);
await change('wrong turn',travel,at('west').body,'look',0);
await change('phantom trigger press',travel,at('east').right.buttons,0,1);
await change('wrong beam direction',travel,at('tap-light').torch.aim,0,0);
await change('false catch',travel,at('lobby-cross'),'catch',{who:'lamp'});
await change('water survives shutoff',wet,v.beats.find(b=>b.t===audit.fix.fixed),'water',[12,10]);
await change('missing splash',wet,v.beats.flatMap(b=>b.sounds).find(s=>s.what==='steps'&&s.wet),'wet',false);
await change('tap replaced by stand-in',tap,at('tap-dark').tap,'real',false);
await change('wrong grip centre',tap,at('tap-contact').grip,2,35.7);
await change('fictitious head lowering',tap,at('tap-grip').body,'eye',1.05);
await change('sideways approach to basin',()=>approach(at('tap-grip')),at('tap-grip').game,'yaw',90);
await change('shortened grip reach',tap,at('wrist').raw,2,-.2);
await change('stationary wrist',tap,at('wrist').left,'rot',[0,0,0,1]);
await change('knob with no turn',tap,at('wrist').tap.part,'turned',0);
await change('static handle',tap,at('wrist').tap.part,'at',at('tap-dark').tap.part.at);
await change('short repair',tap,v.beats.find(b=>b.input.fix===1).input,'fix',-1);
await change('tap never released',tap,at('tap-release').tap.part,'held',true);
await change('stale list',tap,at('list-empty').tabletWords,'jobs',at('second-alert').tabletWords.jobs);
await change('premature clear',tap,at('list-empty'),'t',audit.fix.fixed-1);
await change('wrong stall',inside,at('toward-door').edge,'code','H7');
await change('stall already shut',inside,at('toward-door').edge,'open',false);
await change('invented grip',inside,at('toward-door-settled').left.buttons,1,1);
await change('invented entry',inside,at('near-stall').player,'hidden','H23');
await change('count animation as walking',inside,at('near-stall').game,'steps',22959);
await change('wrong hunter',inside,v.final.result,'caughtBy','lamp');
await change('erase the catch',inside,v.final,'over',false);
await change('invented victory',inside,v.final.result,'win',true);
await change('wrong loss time',inside,v.stop,'t',382);
await change('missing head on turn',inside,at('toward-stalls').rays,0,[0,0]);
await change('mistaken flashlight freeze',inside,at('toward-door').actors[0],'lit',true);
await change('blackout already started',inside,v.final.caught,'black',true);
await change('invented catch light',inside,at('near-stall').torch,'on',true);
await change('stale interpolated catch head',pics,shot('near-stall').head,'z',at('near-stall').game.shownZ);
if(audit.original){
  const log=read('out/work/checks376-live.out','utf8');
  await fails('different logged tap release',()=>matchLog(v,log.replace('tap-release 22562','tap-release 22561')));
}
await change('shot on a later step',pics,shot('second-alert'),'step',shot('second-alert').step+1);
await change('frozen wrist picture',pics,shot('wrist'),'tap',shot('tap-dark').tap);
const wrist=shot('wrist'),tapShot=shot('tap-light');
await fails('wrong stereo bytes',()=>stereo(read(join(dir,'tap-light.webp')),v.eye,wrist));
await change('different frame probe',()=>stereo(read(join(dir,'wrist.webp')),v.eye,wrist),wrist,'gl',tapShot.gl);
await recheck();
console.log('R484 refusals',refused.length,digest(refused),JSON.stringify(refused));
