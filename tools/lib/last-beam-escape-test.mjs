// Negative checks for R479 and R480. Change in-memory readings only,
// one field at a time. No new browser, gameplay or edits to archives.
// node tools/lib/last-beam-escape-test.mjs GAME OLD_VISITS GLANCE NEW_VISITS REPORT [--arc SPRINT ESCAPE]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {sha,digest} from './locker-night.mjs';
import {model} from './last-beam-plan.mjs';
import {sprint} from './last-beam-sprint.mjs';
import {load,finish,pageCheck} from './last-beam-read.mjs';
import {project} from './last-beam-view.mjs';
import {common,strides,look,shelter} from './last-beam-escape.mjs';
import {arc} from './last-beam-arc.mjs';
import {gesture,match,sight} from './last-beam-arc-check.mjs';
const eq=assert.deepEqual,[game,folder,original,visits,report,option,previous,saved,...extra]=process.argv.slice(2);
eq(extra,[]);
const rolling=option==='--arc';
if(!rolling)eq([option,previous,saved],[undefined,undefined,undefined]);
const a=load(folder,'glance'),b=load(visits,rolling?'arc':'sprint'),{r,v}=b;
const prior=rolling?load(previous,'sprint'):null,control=rolling?JSON.parse(read(saved)):null;
const old=read(original),q=JSON.parse(old),result=JSON.parse(read(report)),m=await model(game);
const {measured:t}=result;
if(rolling)eq([sha(old),sha(read(saved))],[result.loss,result.control]);
else eq(sha(old),result.control);
const frame=k=>v.frames.find(f=>f.name===k),point=k=>t.projections.find(f=>f.name===k);
const files=()=>pageCheck(m,b,rolling?arc():sprint(576));
const prefix=()=>rolling?match(a,prior,b,q,control,t):common(a,b,q,t);
const steps=()=>strides(b,m.data.rules),visible=()=>rolling?sight(b,t,control):look(b,t,q);
const cover=()=>shelter(b,t,q.turned),end=()=>finish(b,m.data);
const lens=()=>project(frame('before'),r,m.data.rules.hand);
const packet=v.photos.find(p=>p.name==='before').bulb;
const refused=[];
async function clean(){
  eq(files(),t.replies);eq(prefix(),result.prefix);eq(steps(),result.route);
  eq(lens(),point('before'));eq(await visible(),result.vision);
  eq(cover(),result.tent);eq(end(),t.ending);
}
async function reject(label,read,obj,key,replacement){
  assert(Object.hasOwn(obj,key),label);
  const before=obj[key];assert.notDeepEqual(before,replacement,label);
  try{
    obj[key]=replacement;
    await assert.rejects(async()=>read(),{code:'ERR_ASSERTION'},label);
    refused.push(label);
  }finally{obj[key]=before;}
}
try{
  await clean();
  await reject('game script',files,v.identity,'js','changed');
  await reject('no pointer lock',files,v.start,6,false);
  await reject('earlier flashlight tap',prefix,r.keys.find(k=>k[0]===34260),0,34245);
  await reject('last common pose',prefix,r.traces[34559],1,0);
  await reject('different camera',prefix,frame('aisle').view.eye,1,1.7);
  await reject('turn sampler',prefix,r.senses[2304],'seen',false);
  await reject('sprint starts early',prefix,r.keys.find(k=>k[0]===34560),0,34559);
  await reject('new catch',prefix,frame('next'),'phase','caught');
  await reject('old escape',prefix,a.r.history[0],'caughtBy',null);
  await reject('bulb not drawn',visible,point('before').bulb,'calls',0);
  await reject('sample off centre',visible,packet,'x',packet.x+1);
  await reject('pre-turn eye moved',lens,frame('before').view.eye,0,17);
  if(rolling){
    const turn=()=>gesture(r),first=()=>project(frame('break'),r,m.data.rules.hand);
    const event=r.keys.find(k=>k[0]===34561&&k[1][0]==='mousemove');
    await reject('second control changed',prefix,prior.r.traces[34558],2,0);
    await reject('missing first moving bulb',visible,point('break').bulb,'calls',0);
    await reject('early look away',visible,point('break'),'excluded',true);
    await reject('false sight around bend',visible,point('reverse'),'excluded',false);
    await reject('eye replaced on first running step',first,frame('break').view.eye,0,3);
    await reject('intermediate action moved',turn,event,0,34562);
    await reject('intermediate pointer unlocked',turn,event,4,false);
    await reject('mouse distance changed',turn,event[1],1,event[1][1]+1);
    await reject('instant quarter turn',turn,r.traces[34560],4,r.traces[34559][4]-Math.PI/2);
    await reject('heading between events',turn,r.traces[34625],4,r.traces[34625][4]+.001);
    await reject('missing downward glance',turn,r.traces[34725],5,r.traces[34724][5]);
  }else await reject('after turn still visible',visible,point('break'),'excluded',false);
  await reject('teleport',steps,r.traces[34574],1,10);
  await reject('run becomes walk',steps,r.inputs[2305],'pace','walk');
  await reject('sprint one beat too long',steps,r.inputs[2315],'pace','run');
  await reject('step while stopped',steps,r.traces[34725],2,0);
  await reject('jump on entry',steps,r.traces[34740],1,15);
  await reject('jump on last step',steps,r.traces[34815],1,15);
  await reject('unstated exit',steps,r.traces.at(-1),6,'free');
  await reject('prompt hidden before press',cover,frame('offer').dom,'visible',false);
  await reject('prompt after press only',cover,frame('offer').screen,'prompt','');
  await reject('different destination',cover,r.inputs[2316],'hide',0);
  await reject('late press',cover,r.keys.find(k=>k[0]===34725&&k[1][1]==='KeyE'),0,34726);
  await reject('instant entry',cover,frame('enter').screen,'hidden',1);
  await reject('out of cover',cover,frame('tent').player,'hidden',null);
  await reject('no search',cover,r.senses[2315],'mode','patrol');
  await reject('still hunted',cover,r.senses[2355].sounds.find(e=>e.what==='heartbeat'),'hunted',true);
  await reject('wrong repair count',end,r.history[0],'jobsFixed',2);
  await reject('lock stuck',end,frame('down').links.m,157,.85);
  await reject('lost title',end,frame('report').screen,'last',a.r.history[0].line);
  await clean();
  eq(new Set(refused).size,refused.length);
  console.log('Clean before and after. Refused:',refused.join('; '));
  console.log(rolling?'R480 refusals':'R479 refusals',refused.length,digest(refused));
}finally{m.pkg.site.clean();}
