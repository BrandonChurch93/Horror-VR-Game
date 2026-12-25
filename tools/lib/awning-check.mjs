// R690. Compare the installed night against the R688 escape and
// against a second execution of the same input by the body and rules.
// node tools/lib/awning-check.mjs [recording] [R688]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {shift} from './tree-xr-device.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {candidate,current} from './sill-build.mjs';
import {sensor} from './crossing-check.mjs';
import {landmarks as earlier,close,point} from './crossing-play.mjs';
import {control,open} from './awning-run.mjs';
import {plans,schedule} from './awning-live.mjs';
import {order,landmarks,contact,stop,from,count,isolate,checkAt} from './awning-route.mjs';
import {play,travel} from './awning-play.mjs';
import {eyes,fork} from './awning-eyes.mjs';
const eq=assert.deepStrictEqual;
export const programs='509f5953651909b7ed3b842a43d42c3b350493db182f6454c16d52eb9148cd90';
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const fields=r=>[r.i,r.t,r.game,r.player,r.actors,r.phase,r.controls,r.pulses,r.cur,r.result];
const view=(v,k)=>v.shots.find(s=>s.step===k).frames[0].rgb;
const awake=t=>t>=rules.wakes[1]?['statue','lamp']:t>=rules.wakes[0]?['statue']:[];
const mm=x=>Math.round(x*1000);

// The frame counters differ because we ask for different diagnostic
// redraws. Compare all controls, body, actors and rules, and live RGB
// at all common samples. Never compare a held frame with a live one.
export function same(v,b){
  eq([b.log.length,b.beats.length,b.final.t],[count,485,121]);
  const first=v.log.slice(0,count).map(fields),beats=v.beats.slice(0,b.beats.length);
  eq(hash(first),hash(b.log.map(fields)),v.mode+' to the sentry box');
  eq(hash(beats),hash(b.beats),v.mode+' rules at sentry box');
  const common=v.shots.filter(s=>s.step<=from).map(s=>s.step);
  eq(common,[5809,7034,from]);
  const samples=common.map(k=>view(v,k));
  eq(samples,common.map(k=>view(b,k)));
  const r=at(v,from);
  eq([r.prompt,r.game.phase,r.game.hidden,r.game.torch,r.game.tablet,r.game.focus],
    ['Sentry box: roped off and padlocked','free',-1,false,false,{kind:'hide',i:10}]);
  return {controls:count,visits:hash(first),calls:beats.length,beats:hash(beats),samples:hash(samples)};
}

// Crossing the input threshold is not the same as seeing that you
// got in. At the last grip sample even the good slide still says
// "hide in here". Check the actual prompt, mask and view on both
// sides of the fade, then again at the pass in front of the tent.
function feedback(v,{slide,enter,hidden},short){
  const cues=[],prefix='Left grip on the edge, drawn aside: ';
  for(const k of [slide,enter,hidden,hidden+hz,18211]){
    const s=v.shots.find(q=>q.step===k),r=v.log[s.index],id=v.mode+' outcome '+k;
    const entering=!short&&k===enter,inside=!short&&k>=hidden;
    const text=entering?null:prefix+(inside?'get out':'hide in here (Campaign tent)');
    eq([r.game.steps,r.game.phase,r.player.hidden,r.hide.on,r.game.torch],
      [k,inside?'hidden':entering?'entering':'free',inside?'H12':null,inside,false],id);
    eq([r.prompt,!!s.draw.board],[text,!!text],id+' cue');
    if(text)eq(r.inside.map(x=>x.whole),[true,true],id+' bounds');
    close(r.head.yaw,inside?90:-90,id+' facing',1e-5);
    const {dark,cut}=r.veil;
    if(entering)eq([dark,cut],[1,1],id+' fade');
    else if(k!==hidden||short)eq([dark,cut],[0,0],id+' clear');
    else assert(dark>=0&&dark<1&&cut===dark,id+' clearing');
    cues.push([k,r.t,r.game.phase,r.head.yaw,text,dark]);
  }
  return cues;
}
// The requested travel, the clamped slide and the visible bar are
// three separate readings. The last 2 mm may change only one use.
export function grip(v,p){
  const short=v.mode==='short',{arrival,slide,enter,hidden}=landmarks[p.opts.motion];
  const first=at(v,arrival),start=at(v,slide-11),poses=[];
  eq([first.game.focus,first.game.phase,first.cur.code,first.cur.open,first.pulses],
    [{kind:'hide',i:11},'free','H12',true,2]);
  const distances=[0,0,20,40,60,80,100,120,140,160,180,199,short?199:201];
  for(const [i,d] of distances.entries()){
    const k=slide-12+i,r=at(v,k),c=r.cur,id=v.mode+' left grip '+k;
    const spent=d>200,held=i>0,delta=start.raw[0]-r.raw[0];
    const left=r.controls.left,offset=shift('left');
    eq([left.rot,r.raw],[[0,0,0,1],left.pos.map((x,j)=>Math.fround(x+offset[j]))],id+' tracked grip');
    eq([c.code,c.kind,c.open,c.mode,c.rest,c.way,c.need,r.game.phase],
      ['H12','soft',true,'in',[13,1.05,28],[0,0,-1],.2,'free'],id);
    eq(r.near,true,id+' in reach');
    eq([r.controls.left.buttons[1],c.held,c.spent,r.pulses,mm(delta),mm(c.d)],
      [+held,held,spent,2+Number(spent),d,Math.min(200,d)],id);
    close(delta,d/1000,id+' actual grip',1e-6);
    close(point(c.handle,[13,1.05,28-c.d]),0,id+' edge');
    close(point(r.bar,c.handle),0,id+' shown bar',1e-6);
    if(p.flap.includes(k))eq(v.shots.find(s=>s.step===k).edgePose.slice(12,15),r.bar,id+' actual model');
    poses.push([k,delta,c.d,r.pulses]);
  }
  const released=at(v,slide+1),inside=at(v,hidden);
  eq([released.controls.left.buttons[1],released.cur.held,released.pulses,released.last.code],
    [0,false,short?2:3,short?'H16':'H12']);
  eq([released.game.phase,released.prompt],['free',at(v,slide).prompt],v.mode+' release before entry');
  eq([at(v,enter).game.phase,inside.game.phase,inside.game.hidden],
    short?['free','free',-1]:['entering','hidden',11]);
  if(!short)eq([released.last.mode,released.last.step,inside.player.hidden,inside.hide.on],
    ['in',slide-1,'H12',true]);
  eq(v.log.filter(r=>r.game.steps>=arrival).map(r=>r.pulses),
     v.log.filter(r=>r.game.steps>=arrival).map(r=>short||r.game.steps<slide?2:3),
     v.mode+' no second attempt');
  return {arrival,slide,near:first.near,entry:short?null:enter,hidden:short?null:hidden,
    pull:poses.at(-1),poses:hash(poses),pulses:released.pulses,cues:feedback(v,landmarks[p.opts.motion],short)};
}

export function activity(v,events){
  const fault=16170,early=sensor({...v,beats:v.beats.filter(b=>b.step<fault)});
  const recent=v.beats.filter(b=>b.step>=fault),short=v.mode==='short';
  eq([recent[0].step,recent[0].witness.t],[fault,269.5]);
  for(const b of recent){
    eq([b.jobs,b.progress,b.sensor,b.input.fix],
      [[['J6',111.75],['J2',-1]],[['J6',4],['J2',0]],{strobe:false,box:0,tent:1},-1],'alerts '+b.step);
    eq([b.witness.hidden,b.witness.lit],[short?-1:11,b.step>=checkAt&&b.step<checkAt+hz],
      'phone and hiding '+b.step);
  }
  const news=events.filter(e=>e.step>from&&
    ['wake','break','fixed','hide','found','unhide','hunt','caught','giveup'].includes(e.type))
    .map(e=>[e.step,e.t,e.type,e.who??e.job??e.hide??null]);
  const entry=short?null:landmarks[v.mode].hidden-1;
  eq(news,[...short?[]:[[entry,entry/hz,'hide','H12']],
    [fault,269.5,'break','J2'],[16200,270,'wake','lamp'],
    ...short?[[18195,303.25,'hunt','statue'],[18225,303.75,'caught','statue']]:[]]);
  const sight=recent.filter(b=>b.witness.sees).map(b=>b.witness.t);
  eq(sight,short?[303.25,303.5,303.75]:[]);
  eq(recent.filter(b=>b.witness.mode!=='patrol').map(b=>[b.witness.t,b.witness.mode]),
    short?sight.map(t=>[t,'chase']):[]);
  const tracked=recent.filter(b=>b.input.tablet).map(b=>b.step);
  eq(tracked,[16230,16245,16260,16275]);
  const patrol=recent.map(({witness:w})=>[w.t,w.mode,w.direct,w.guardNode,w.sees,w.knows]);
  const nearest=patrol.reduce((a,b)=>b[2]<a[2]?b:a);
  return {early,news,sight,tracked,nearest,watch:recent.length,patrol:hash(patrol)};
}
function ending(v,p,ref){
  const hit=v.interruption,last=v.log.at(-1),s=ref.summary;
  if(hit){
    eq([v.mode,hit.step,hit.t,hit.result.caughtBy,s.result.catchWhile,last.catch.steps,last.caught.black],
      ['short',contact,303.75,'statue','idle',85,true]);
    for(const [key,x] of Object.entries(hit.result))eq(x,s.result[key],key);
    eq(v.log.slice(hit.i).map(r=>r.catch.steps),[0,1,6,12,22,42,84,85]);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const r of v.log.slice(hit.i))eq([r.game.steps,r.t,r.rule,r.result,r.reports],
      [hit.step,hit.t,last.rule,hit.result,last.reports]);
  }else eq([p.last,last.phase,last.game.phase,last.t,last.rule,last.player.hidden,s.result],
    [stop,'night','hidden',307,1229,'H12',null]);
  return {step:p.last,t:last.t,phase:last.phase,caught:s.result?.catchWhile??null,
    at:[last.game.x,last.game.z],black:last.caught?.black??false};
}
export function one(a,p,ref,site,b){
  const {v,visit}=a,stats=observe(v,p,current),net=network(v,site),original=same(v,b.v);
  const body=travel(ref),match=matchPlay(v,{...p,points:earlier('clear')},ref,awake);
  const {enter}=landmarks[p.opts.motion];
  eq(match.orders,[[4200,70,15],...v.mode==='short'?[]:[[enter-1,(enter-1)/hz,11]]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[5295]);
  eq([v.beats.length,ref.summary.calls,ref.frames.length],[Math.ceil(p.last/per),v.beats.length,p.rows.length-2]);
  const actors=witness(v,ref),flap=grip(v,p),events=activity(v,match.events),end=ending(v,p,ref);
  const pixels=eyes(a,p);
  return {visit,...stats,net,original,body,actors,flap,events,end,pixels,lamp:match.motions,
    errors:match.errors,clipped:match.clipped,beats:hash(v.beats),inputs:p.commands,observer:p.program};
}

export function paired(result){
  const changes=isolate(),{run:{v:a},short:{v:b},sneak:{v:c}}=result;
  const same=a.log.filter(r=>r.game.steps<changes[0]).length;
  eq(hash(a.log.slice(0,same).map(fields)),hash(b.log.slice(0,same).map(fields)));
  const equal=a.beats.filter(q=>q.step<landmarks.run.enter-1);
  eq(hash(equal),hash(b.beats.slice(0,equal.length)));
  const before=a.shots.filter(s=>s.step<changes[0]).map(s=>s.step);
  for(const k of before)eq(view(a,k),view(b,k),'same view before '+k);
  const shared=a.shots.filter(s=>s.step>landmarks.sneak.hidden).map(s=>s.step);
  for(const k of shared)eq(view(a,k),view(c,k),'same view from cover '+k);
  eq([before.length,shared.length],[9,11]);
  return {changes,same,calls:equal.length,before,shared,views:hash(shared.map(k=>view(a,k)))};
}
export async function proof(archive,site,b,log=false){
  const {api}=await engine(),report={},seal=sha(JSON.stringify(plans())+'\n');
  eq(seal,programs);
  for(const k of order){
    const p=schedule(k),ref=await play(api,p);
    report[k]=one(archive.result[k],p,ref,site,b);
    if(log)console.log('Play',k,JSON.stringify(report[k]));
  }
  const compare={...paired(archive.result),fork:fork(archive.result)};
  const totals=Object.values(report).reduce((a,r)=>a.map((x,i)=>x+
    [r.packets,r.steps,r.body.calls,r.shots,r.frames,r.pixels.lcd.times.length,r.net.requests][i]),Array(7).fill(0));
  if(log)console.log('Paired',JSON.stringify(compare));
  return {current,seal,receipt:hash(archive.store),report,compare,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...more]=process.argv.slice(2);eq(more,[]);
  const base=await control(prior),archive=await open(dir,base),site=await candidate();
  try{
    const audit=await proof(archive,site,base,true);
    console.log('Awning',...audit.totals,audit.receipt,hash(audit));
  }finally{site.site.clean();}
}
