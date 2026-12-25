// R692. The same night from the same start. Check the controller
// program, the physical motion, the rules and what actually reached
// each eye separately. No loading a checkpoint beside the phone.
// node tools/lib/switchback-check.mjs [recording] [R691 recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,dt,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {sensor} from './crossing-check.mjs';
import {landmarks,point,close} from './crossing-play.mjs';
import {arc} from './phone-route.mjs';
import {tilt} from './phone-replay.mjs';
import {XR} from '../../src/xr/numbers.js';
import {current,candidate} from './sill-build.mjs';
import {from as exit,job} from './bellwire-route.mjs';
import {flap,activity as before,handset as earlier,ending as interrupted} from './bellwire-check.mjs';
import {order,from,count,prefix,isolate,saved,look,green,last,receiver} from './switchback-route.mjs';
import {control,open} from './switchback-run.mjs';
import {plans,schedule} from './switchback-live.mjs';
import {travel,play,original,stand,take} from './switchback-play.mjs';
import {eyesAt} from './switchback-eyes.mjs';
const eq=assert.deepStrictEqual;
const awake=t=>t>=rules.wakes[1]?['statue','lamp']:t>=rules.wakes[0]?['statue']:[];
const near=(a,b,id,e=2e-7)=>close(point(a,b),0,id,e);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const state=r=>[r.i,r.controls,r.t,r.game,r.player,r.actors,r.phase,r.cur,r.raw,r.pulses,r.result,r.alerts];
const rgb=s=>s.frames[0].rgb;
const fixed=(green-1)/hz,credits=job.secs/dt,start=green-1-(credits-1)*per;
const paid=k=>Math.max(0,Math.min(credits,1+Math.floor((k-start)/per)));
export const programs='9f77d23d7a369f6b38b92f53e9b3b6d1c39c10c72092b5931a84086d859cd7e0';

export function same(v,base){
  const calls=Math.ceil(from/per),first=v.log.slice(0,count);
  eq([base.mode,first.at(-1).game.steps,first.at(-1).t],['now',from,(from-1)/hz]);
  eq(hash(first.map(r=>r.controls)),prefix);
  const before=hash(first.map(state)),rules=hash(v.beats.slice(0,calls));
  eq(before,hash(base.log.slice(0,count).map(state)));
  eq(rules,hash(base.beats.slice(0,calls)));
  const views=a=>a.shots.filter(s=>s.step<from).map(s=>[s.step,rgb(s)]);
  eq(views(v),views(base));eq(views(v).length,10);
  const feeds=a=>a.cameras.filter(c=>c.step<=from).map(c=>[c.step,c.hash,c.lit]);
  eq(feeds(v),feeds(base));eq(feeds(v).length,4);
  // Compare shifted browser input, even for a packet split just to
  // photograph a moment. Stop at the old interruption, not its lunge.
  const gesture=(a,k)=>{
    const stream=[];
    for(const r of a.log){
      if(r.game.steps<k||r.catch?.steps)continue;
      const {n,...input}=r.controls;
      for(let j=0;j<n;j++)stream.push(input);
    }
    return stream;
  };
  const old=gesture(base,stand+saved+1),next=gesture(v,stand+1);
  eq(old.length,last-stand-saved);eq(next.slice(0,old.length),old);
  const seen=[];
  for(const r of base.log.filter(r=>r.phase==='night'&&r.game.steps>=stand+saved)){
    const k=r.game.steps-saved,u=at(v,k);
    if(!u)continue;
    const pose=r=>[r.phone.held,r.phone.use,r.phone.share,r.phone.angle,r.prompt,r.alerts[1].worked];
    eq(pose(u),pose(r),'aligned phone '+k);
    close(u.t+saved/hz,r.t,'same relative rule time');
    near(r.grasp.grip,u.grasp.grip,'same gesture '+k);
    seen.push(k);
  }
  assert(seen.includes(take)&&seen.includes(stand)&&seen.includes(17686));
  return {packets:count,calls,before,rules,views:views(v),gesture:hash(old),ticks:old.length,seen};
}

// b.step is the rule callback. A picture of its result is one body
// step later. Reject work before the squeeze, a missed tick, extra
// work after the return, or a hand-animated but uncredited repair.
export function activity(v){
  const early=sensor({...v,beats:v.beats.filter(b=>b.step<16170)});
  const history=v.beats.filter(b=>b.step>=16170),alerts=[],actions=[],sight=[],caught=[],approach=[];
  eq([credits,start,history[0].step,history.at(-1).step],[16,17580,16170,last-1]);
  for(const b of history){
    const k=b.step,w=b.witness,c=w.cast[1],n=paid(k),id=v.mode+' rule '+k;
    const inside=k<16410,up=k>=16216&&k<16276||k>=look&&k<look+hz;
    eq([b.jobs,b.progress,b.sensor,b.input.fix],
      [[['J6',111.75],['J2',n===credits?fixed:-1]],[['J6',4],['J2',n*dt]],
       {strobe:false,box:0,tent:1},k>=start&&k<green?1:-1],id);
    eq([w.hidden,b.input.flash,b.input.tablet,w.cast[2].awake],
      [inside?11:-1,false,up,false],id+' cover');
    if(up)alerts.push(k);
    if(b.input.fix===1)actions.push([k,w.t,n,n*dt]);
    if(!inside&&c.sees){
      sight.push(w.t);
      if(c.direct<=rules.catchR&&c.path<=rules.catchR+1.2)caught.push(k);
    }
    if(k>=green-1)approach.push([w.t,c.mode,c.sees,c.direct,c.path,w.freeze,w.pace]);
  }
  eq(alerts,[16230,16245,16260,16275,17865,17880,17895,17910]);
  eq(caught,[last-1]);eq(sight,[298.5,298.75,299]);
  eq(actions,Array.from({length:credits},(_,i)=>[start+i*per,start/hz+i*dt,i+1,(i+1)*dt]));
  const news=history.flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.who??e.job??e.what??null]));
  eq(news,[[269.5,'break','J2'],[270,'wake','lamp'],[273.5,'unhide',null],
    [282.75,'aware','lamp'],[289.5,'aware','lamp'],[289.75,'bump','N9'],
    [fixed,'fixed','J2'],[298.5,'hunt','lamp'],[299,'caught','lamp']]);
  return {early,news,alerts,actions,sight,approach};
}

export function handset(v,ref){
  const samples=[],rows=v.log.filter(r=>r.game.steps>=stand&&r.phase==='night');
  eq(rows.map(r=>r.game.steps),ref.receiver.slice(0,-1).map(x=>x.k));
  let prev=stand-1,angle=0;
  for(const [i,r] of rows.entries()){
    const k=r.game.steps,q=r.phone,u=ref.receiver[i],id=v.mode+' handset '+k;
    const n=paid(k-1),work=n*dt,j=r.alerts[1],on=k<green,held=k>=take&&k<=green;
    const expected=on?tilt+' ('+(job.secs-work).toFixed(1)+' s)':null;
    eq([r.game.phase,r.player.room,r.game.focus??null,r.game.torch,r.prompt,r.game.prompt||null],
      ['free','staff',on?{kind:'job',i:1}:null,false,expected,expected],id);
    eq([j.code,j.fixedAt,j.secs,j.worked,u.worked,u.t,r.player.fixing],
      ['J2',on?-1:fixed,job.secs,work,work,r.t,n&&on?'J2':null],id+' credit');
    const colour=on?r.t*2%1<.5?'#ff2a1a':'#400000':'#30d060';
    eq(r.signal,{code:'J2',colour,set:colour},id+' signal');eq(r.signal,u.signal,id);
    eq([q.real,q.adopted,q.told,q.drawn,q.body,q.kind,q.parts.length,q.parts[0].kind,q.sweep,q.back],
      [true,true,true,false,'phone_handset@J2','handset',1,'handle',45,true],id+' part');
    eq([r.controls.left.buttons[1],q.takes,q.lets,q.broken,q.held,q.use,r.intent.use,u.held,u.use],
      [+(k>=take&&k<=green+per),+(k>=take),+(k>green),on,held,held,held,held,held],id+' hold');
    const target=n&&on?(work-dt+((k-1)%per)/hz)/(job.secs-dt):0;
    const travel=(k-prev)/hz/rules.stage.move.trip;
    angle=Math.max(angle-travel,Math.min(target,angle+travel));prev=k;
    close(q.local,angle,id+' spring');close(q.angle,angle*45,id+' tilt');close(q.value,q.angle,id+' mesh angle');
    close(q.angle,u.angle,id+' independent pose');
    eq([q.share,q.target,q.way.length],[work/job.secs,work/job.secs,17],id+' clock');
    if(k===take)assert(q.far<=XR.fix.grip,id+' initial reach');
    if(held){
      assert(q.off<=XR.fix.hold&&q.ahead>=-XR.fix.slack,id+' missed arc');
      eq(q.goal,q.target,id+' grip target');
    }
    near(q.about,[42.476,1.2,2.2],id);near(q.axis,[0,0,-1],id);
    near(q.handle,arc(angle),id+' arc');near(r.grasp.grip,u.grip,id+' grip');
    eq(r.hook.length,1);
    const [g]=r.hook;
    eq(g,{code:'J2',body:q.body,kind:'turn',back:true,at:g.at,value:q.angle,progress:q.local,
      lo:0,hi:1,inTurn:on},id+' hinge');
    near(g.at,q.handle,id+' mesh');
    if(k>=take-1&&k<=green+per){
      const j=Math.min(credits,Math.ceil((k-take+1)/per));
      near(r.grasp.grip,arc(j<2?0:j/credits),id+' centre',1e-6);
    }
    const shot=v.shots.find(s=>s.step===k);
    if(shot&&receiver.includes(k))near(shot.partPose,u.pose,id+' world transform');
    samples.push([k,r.t,n,q.angle,held,expected,r.inside?.map(x=>x.whole)??null]);
  }
  const hit=at(v,last),j=hit.alerts[1],u=ref.receiver.at(-1);
  eq([hit.t,u.k,j.worked,u.worked,j.fixedAt,u.angle,hit.signal.colour],
    [299,last,job.secs,job.secs,fixed,0,'#30d060']);
  return {samples,final:[u.k,u.t,u.worked,j.fixedAt],trace:hash(ref.receiver)};
}

export function ending(v,ref){
  const s=ref.summary,hit=v.interruption,atEnd=v.log.at(-1),result=hit.result;
  eq([hit.step,hit.t,result.caughtBy,result.faultsAtEnd,result.jobsFixed,s.result.catchWhile],
    [last,299,'lamp',[],2,'idle']);
  for(const [key,value] of Object.entries(result))eq(value,s.result[key],key);
  eq(v.log.slice(hit.i).map(r=>r.catch.steps),[0,1,6,12,22,42,84,85]);
  eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
  for(const r of v.log.slice(hit.i))eq([r.game.steps,r.t,r.rule,r.result,r.reports,r.caught.who,r.game.phase],
    [last,hit.t,atEnd.rule,result,atEnd.reports,'lamp','free']);
  return {step:hit.step,t:hit.t,room:atEnd.player.room,what:s.result.catchWhile,enemy:result.caughtBy,
    black:atEnd.caught.black,faults:result.faultsAtEnd,fixed:result.jobsFixed};
}

export function one(a,p,ref,site,base,old){
  const {v,visit}=a,stats=observe(v,p,current),net=network(v,site),control=same(v,base.v);
  const body=travel(ref,old),match=matchPlay(v,{...p,points:landmarks('clear')},ref,awake);
  eq(match.orders,[[4200,70,15],[7740,129,11]]);
  const actors=witness(v,ref),edge=flap(v,p,exit),events=activity(v),phone=handset(v,ref),end=ending(v,ref);
  const pixels=eyesAt(a,p);
  return {visit,...stats,net,control,body,actors,edge,events,phone,end,pixels,lamp:match.motions,
    errors:match.errors,clipped:match.clipped,beats:hash(v.beats),inputs:p.commands,observer:p.program};
}

// A quarter-turn while reading Camera 1 is the only new input.
// Direction can affect the rules: compare *observed* outcomes, not
// simulated equivalence inferred from the common position.
export function paired(result){
  const changes=isolate(),{strafe:{v:a},look:{v:b}}=result;
  const frames=v=>v.log.filter(r=>r.game.steps<look).map(state);
  const prefix=frames(a);eq(hash(prefix),hash(frames(b)));
  const views=v=>v.shots.filter(s=>s.step<look).map(rgb);
  const same=views(a);eq(same,views(b));
  const feeds=v=>v.cameras.map(c=>[c.step,c.hash,c.lit]);
  eq(feeds(a),feeds(b));
  const path=v=>v.beats.map(({step,events,progress,jobs,witness:w})=>
    [step,w.t,w.guard,w.hidden,w.pace,w.guardNode,w.cast,events,jobs,progress]);
  const calls=path(a);eq(hash(calls),hash(path(b)));
  eq(a.interruption.result,b.interruption.result);
  const after=[];
  for(const [i,r] of a.log.entries()){
    const other=b.log[i],k=r.game.steps;
    if(k<look)continue;
    const control=structuredClone(other.controls);
    if(k<look+hz){eq(control.right.axes[2],-1);control.right.axes[2]=0;}
    eq(control,r.controls,k+' controller');
    eq([r.game.x,r.game.z,r.actors,r.alerts,r.pulses,r.game.pace,r.t],
      [other.game.x,other.game.z,other.actors,other.alerts,other.pulses,other.game.pace,other.t],k+' location');
    close(other.game.yaw-r.game.yaw,90*Math.min(1,(k-look+1)/hz),'turn '+k,1e-6);
    if(r.phase==='night')after.push([k,r.t,r.game.yaw,other.game.yaw]);
  }
  return {changes,packets:prefix.length,views:same.length,live:hash(same),rules:hash(calls),after};
}
export async function proof(archive,site,base,log=false){
  const {api}=await engine(),report={},seal=sha(JSON.stringify(plans())+'\n');
  eq(seal,programs);
  const old=await original(api),v=base.v;
  const prior={visit:base.visit,news:before(v).news,phone:earlier(v,old).final,end:interrupted(v,old)};
  eq(prior.phone,[last,299,2.25,-1]);
  if(log)console.log('Original',JSON.stringify(prior));
  for(const k of order){
    const p=schedule(k),ref=await play(api,p);
    report[k]=one(archive.result[k],p,ref,site,base,old);
    if(log)console.log('Play',k,JSON.stringify(report[k]));
  }
  const compare=paired(archive.result);
  const totals=Object.values(report).reduce((a,r)=>a.map((x,i)=>x+
    [r.packets,r.steps,r.body.calls,r.shots,r.frames,r.pixels.lcd.times.length,r.net.requests][i]),Array(7).fill(0));
  if(log)console.log('Paired',JSON.stringify(compare));
  return {current,seal,receipt:hash(archive.store),report,prior,compare,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await control(prior),archive=await open(dir,base),site=await candidate();
  try{
    const audit=await proof(archive,site,base,true);
    console.log('Switchback',...audit.totals,audit.receipt,hash(audit));
  }finally{site.site.clean();}
}
