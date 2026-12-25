// R693. Compare two complete starts with the R692 phone visit. The
// only extra rule observation is H6's availability. Prove the single
// controller request before relying on the entry, patrol or loss.
// node tools/lib/bolt-check.mjs [recording] [R692 recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,dt,rules,nav,world} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {landmarks,point,close} from './crossing-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
import {current,candidate} from './sill-build.mjs';
import {from as tent} from './bellwire-route.mjs';
import {flap} from './bellwire-check.mjs';
import {activity as priorActivity,handset as priorHand,ending as priorEnd} from './switchback-check.mjs';
import {look} from './switchback-route.mjs';
import {stand} from './switchback-play.mjs';
import {order,from,door,depths,common,count,prefix,isolate,cut,watch} from './bolt-route.mjs';
import {control,open} from './bolt-run.mjs';
import {plans,schedule} from './bolt-live.mjs';
import {travel,play,control as oldPlay,waitOnly} from './bolt-play.mjs';
import {eyesAt} from './bolt-eyes.mjs';
const eq=assert.deepStrictEqual;
const awake=t=>t>=rules.wakes[1]?['statue','lamp']:t>=rules.wakes[0]?['statue']:[];
const near=(a,b,id,e=2e-7)=>close(point(a,b),0,id,e);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const state=r=>[r.i,r.controls,r.t,r.game,r.player,r.actors,r.phase,r.cur,r.raw,r.pulses,r.result,
  r.alerts,r.phone,r.signal,r.intent,r.prompt,r.hook,r.grasp];
const fixed=(from-1)/hz;
export const programs='860a69d3c24a76f59db4a48d481a2516897341d46296b21037e3f8bf2774a710';

export function same(v,base){
  const late=v.mode==='tablet',n=late?603:count,k=late?look+hz:from,calls=Math.ceil(k/per);
  const start=v.log.slice(0,n);
  eq([base.mode,start.at(-1).game.steps,start[count-1].t],['strafe',k,fixed]);
  eq(hash(start.slice(0,count).map(r=>r.controls)),prefix);
  const before=hash(start.map(state));eq(before,hash(base.log.slice(0,n).map(state)));
  const copy=v.beats.slice(0,calls).map(b=>{
    const {staff,...witness}=b.witness;eq(staff,1);
    return {...b,witness};
  });
  eq(hash(copy),hash(base.beats.slice(0,calls)));
  const seen=late?[...common,17911,17912]:common;
  const eyes=a=>a.shots.filter(s=>seen.includes(s.step)).map(s=>[s.step,s.frames[0].rgb,s.draw.eyes]);
  const views=eyes(v);eq(views.map(x=>x[0]),seen);eq(views,eyes(base));
  const cameras=a=>a.cameras.filter(c=>c.step<=k).map(c=>[c.step,c.hash,c.lit]);
  eq(cameras(v),cameras(base));eq(cameras(v).length,late?6:4);
  return {packets:n,calls,before,rules:hash(copy),views:views.length,images:hash(views),feeds:hash(cameras(v))};
}

export function handset(v,ref){
  const series=v.log.filter(r=>r.game.steps>=stand&&!r.catch?.steps);
  eq(series.map(r=>r.game.steps),ref.receiver.map(u=>u.k));
  const poses=[],returning=[];
  let released;
  for(const [i,r] of series.entries()){
    const u=ref.receiver[i],k=r.game.steps,id='handset '+k,q=r.phone;
    eq([q.adopted,q.real,q.body,r.t,r.signal,r.alerts[1].worked],
      [true,true,'phone_handset@J2',u.t,u.signal,u.worked],id);
    if(r.phase==='night'){
      eq([q.held,q.use,q.sweep],[u.held,u.use,45],id);
      close(q.angle,q.local*q.sweep,id+' tilt');
      close(q.value,q.angle,id+' mesh angle');
      if(k<=from)close(q.angle,u.angle,id+' angle');
      if(k===from)released=q.local;
      if(k>from){
        // The two timestamps in a duration can each round half an
        // ulp. Convert one ulp of time to a fraction of the spring
        // travel. Test the two durations against the game steps
        // separately, with no extra allowance for the 45° sweep.
        const amount=Math.max(0,released-(k-from)/(hz*rules.stage.move.trip));
        const quantum=2**Math.floor(Math.log2(k/hz))*Number.EPSILON/rules.stage.move.trip;
        close(q.local,amount,id+' live return',quantum);
        close(u.angle/q.sweep,amount,id+' replay return',quantum);
      }
    }
    const s=v.shots.find(s=>s.step===k&&s.indicator);
    if(s){near(s.partPose,u.pose,id+' on wall');poses.push(k);}
    if(k<from)continue;
    eq([r.alerts[1].fixedAt,r.signal.colour,u.worked,r.player.room],[fixed,'#30d060',4,'staff'],id);
    if(k===from){eq([q.held,r.controls.left.buttons[1],r.prompt],[true,1,null]);continue;}
    if(r.phase!=='night')continue;
    eq([q.held,q.use,q.takes,q.lets],[false,false,1,1],id+' released');
    if(!returning.length||returning.at(-1)[1]!==u.angle)returning.push([k,u.angle]);
  }
  eq(poses,[17567,17805,from]);eq(returning.at(-1)[1],0);
  return {poses,returning,trace:hash(ref.receiver)};
}

// The physical handle on this side swings about the right-hand jamb;
// its x position changes too. Check the raw tracked grip, the world
// input, the arc, the lit bar, the one-shot edge and the rules packet.
export function handle(v,p){
  const {atLocker:stop,gripH6:grab}=p.labels,{request,receive}=p.opts;
  const w=XR.way,offset=shift('left'),first=at(v,stop),samples=[];
  const arc=d=>[door.ex+w.aside-Math.sqrt((2*w.aside)**2-d*d),1.05,1+d];
  eq([first.game.focus,first.game.phase,first.game.pace,grab,request,receive],
    [{kind:'hide',i:5},'free','run',stop+1,grab+depths.length,per*Math.ceil(request/per)+1]);
  for(const [j,expected] of [0,0,...depths].entries()){
    const k=stop+j,r=at(v,k),c=r.cur,held=k>=grab,spent=k===request,id=v.mode+' H6 '+k;
    const left=r.controls.left;
    eq([left.rot,r.raw],[[0,0,0,1],left.pos.map((x,j)=>Math.fround(x+offset[j]))],id+' raw');
    eq([r.game.phase,r.game.focus,c.code,c.kind,c.mode,c.open,c.need,c.way,r.near],
      ['free',{kind:'hide',i:5},'H6','shut','in',true,w.pull,[0,0,1],true],id);
    eq([r.game.x,r.game.z,r.game.torch,r.game.tablet,left.buttons[0],left.buttons[1]],
      [first.game.x,first.game.z,false,false,0,+held],id);
    eq([c.held,c.spent,r.intent.use,r.pulses],[held,spent,spent,4+Number(spent)],id);
    close(r.game.yaw,0,id+' bearing',1e-6);
    near(c.rest,arc(0),id+' rest');
    const grip=[r.game.x+r.raw[0],r.raw[1],r.game.z+r.raw[2]];
    // input.js places the hand before body.js advances the feet. Only
    // the open-hand arrival still has a moving body. Check the stride
    // against the previous packet *and* the unit stick before comparing
    // that input. The squeeze and all pull samples are stationary.
    const input=grip.slice();
    if(!held){
      const before=v.log[r.i-1].game,[x,z]=left.axes.slice(2);
      const length=Math.hypot(x,z),stride=rules.player.run/hz;
      eq([r.controls.n,k-before.steps,before.pace],[2,2,'run'],id+' arrival');
      close(length,1,id+' full stick',1e-6);
      const dx=stride*x/length,dz=stride*z/length;
      near([r.game.x-before.x,r.game.z-before.z],[2*dx,2*dz],id+' approach');
      input[0]-=dx;input[2]-=dz;
    }
    near(r.intent.hand,input,id+' tracked');near(r.grasp.grip,input,id+' grip source');
    near(grip,arc(expected),id+' hand',1e-6);
    const draw=grip[2]-c.rest[2];
    eq(draw>=w.pull-1e-9,spent,id+' threshold');
    close(c.d,held?Math.max(0,Math.min(w.pull,draw)):0,id+' depth',1e-7);
    near(c.handle,arc(c.d),id+' arc');near(r.bar,c.handle,id+' door bar');
    samples.push([k,draw,c.d,c.held,c.spent,r.pulses,r.panel.turn,r.prompt,r.inside?.map(x=>x.whole)??null]);
  }
  const requestEdge={code:'H6',mode:'in',kind:'shut',open:true,step:request-1};
  for(const r of v.log.filter(r=>r.game.steps>from&&r.phase==='night')){
    const k=r.game.steps;
    eq([r.pulses,!!r.intent.use],[k>=request?5:4,k===request],'one pulse '+k);
    if(k>=request)eq(r.last,requestEdge,'last pulse '+k);
  }
  const r=at(v,receive),rule=v.beats.find(b=>b.step===receive-1);
  eq([r.controls.left.buttons[1],r.cur.held,r.cur.spent,r.game.phase,r.game.hidden,r.player.hidden,
    rule.input.hide,rule.witness.staff,rule.witness.hidden],[0,false,false,'entering',5,null,5,1,-1]);
  assert(rule.witness.entering>0);
  return {samples,request,receive,t:r.t,remaining:rule.witness.entering};
}

// A sight decision precedes the creature's movement, but the witness
// records distances *after* movement. Start from the last hunter pose
// and this update's actual human position. Rather than reusing lampLine,
// split the segment at every grid boundary and test the open intervals.
export function sightLine(a,b){
  const {res,NX}=nav,ts=[0,1],delta=b.map((v,j)=>v-a[j]);
  for(let j=0;j<2;j++){
    const low=Math.min(a[j],b[j]),high=Math.max(a[j],b[j]);
    assert(Number.isFinite(low)&&Number.isFinite(high)&&low>=0);
    assert(high<res*(j?world.sight.length/NX:NX));
    for(let n=1+Math.floor(low/res);n*res<high;n++)ts.push((n*res-a[j])/delta[j]);
  }
  ts.sort((x,y)=>x-y);
  let blocked=0;
  for(let i=1;i<ts.length;i++){
    if(ts[i]-ts[i-1]<=1e-12)continue;
    const t=(ts[i]+ts[i-1])/2;
    const cell=j=>Math.floor((a[j]+t*delta[j])/res);
    if(world.sight[cell(0)+NX*cell(1)])blocked++;
  }
  const metres=Math.hypot(...delta);
  return {metres,blocked,ordinary:!blocked&&metres<=rules.lamp.lampR,
    tablet:!blocked&&metres<=rules.lamp.seeTablet};
}

export function activity(v,p){
  const late=p.mode==='tablet',{request,receive,inside}=p.opts;
  const beats=v.beats.filter(b=>b.step>=from-1),news=[],sight=[],orders=[],screens=[],caught=[],travel=[];
  eq([beats[0].step,beats.at(-1).step,beats.length],[from-1,p.last-1,1+(p.last-from)/per]);
  const rays=[];
  for(const [i,b] of beats.entries()){
    const k=b.step,t=k/hz,w=b.witness,c=w.cast[1],after=k>=inside-1;
    const chase=late&&t>=298.5,id=p.mode+' rule '+k;
    eq([k,w.t,b.jobs,b.progress,b.input.fix,b.sensor,w.staff],
      [from-1+i*per,t,[['J6',111.75],['J2',fixed]],[['J6',4],['J2',4]],i?-1:1,{strobe:false,box:0,tent:1},1],id);
    eq([w.hidden,b.input.flash,b.input.tablet,w.cast[2].awake,c.mode,c.sees,c.knows],
      [after?5:-1,false,late&&k>=look&&k<look+hz,false,chase?'chase':'patrol',chase,-1],id);
    eq(w.entering>0,k>=receive-1&&!after,id+' entry');
    if(i&&k<=17910){
      eq(w.guard,[b.input.x,b.input.y],id+' player position');
      const ray=sightLine(beats[i-1].witness.cast[1].at,w.guard);
      close(point(c.at,w.guard),c.direct,id+' post-move distance');
      eq(c.sees,ray.ordinary||b.input.tablet&&ray.tablet,id+' line of sight');
      rays.push({k,t,...ray});
    }
    if(b.input.tablet)screens.push(k);
    if(b.input.hide>=0)orders.push([k,b.input.hide]);
    if(c.sees)sight.push(t);
    // Once the player starts getting in, the rules use path distance
    // (not just straight-line distance) and a distinct catch threshold.
    const within=w.entering>0?c.path<=rules.catchR+.5:c.direct<=rules.catchR&&c.path<=rules.catchR+1.2;
    if(!after&&within&&c.sees)caught.push([k,t,c.direct,c.path]);
    for(const e of b.events)news.push([t,e.type,e.job??e.who??e.hide]);
    travel.push([t,c.mode,c.sees,c.direct,c.path,point(c.at,[door.x,door.y]),w.hidden,w.entering,c.at]);
  }
  eq(news,[[fixed,'fixed','J2'],...late?[[298.5,'hunt','lamp'],[300.75,'caught','lamp']]:[[300,'hide','H6']]]);
  eq(screens,late?[17865,17880,17895,17910]:[]);
  eq(orders,[[receive-1,5]]);assert(request<=receive-1&&request>receive-1-per);
  eq(caught.map(a=>a[0]),late?[cut-1]:[]);
  eq(sight,late?Array.from({length:10},(_,i)=>298.5+i*dt):[]);
  const nearest=a=>a.reduce((x,y)=>x[5]<=y[5]?x:y);
  const patrol=late?[]:[nearest(travel.filter(a=>a[0]>=300&&a[0]<310)),nearest(travel.filter(a=>a[0]>=310))];
  if(!late){
    const event=beats.find(b=>b.step===inside-1).events[0];
    // 'forced' is an output statistic in night.finishEnter, not a
    // control. The real request, at the unlocked door, is checked above.
    eq(event,{type:'hide',hide:'H6',forced:true});
    assert(beats.find(b=>b.step===inside-1-per).witness.cast[1].path<=20);
  }
  eq(rays.map(r=>r.k),[17820,17835,17850,17865,17880,17895,17910]);
  eq(rays.map(r=>r.blocked),late?[5,4,4,5,5,5,0]:[4,4,2,0,0,0,0]);
  eq(rays.filter(r=>r.ordinary).map(r=>r.k),late?[17910]:[]);
  return {news,orders,screens,caught,sight,patrol,rays,trace:hash(travel),last:travel.at(-1)};
}

export function ending(v,ref){
  const s=ref.summary,hit=v.interruption,r=v.log.at(-1);
  if(v.mode==='dash'){
    eq([hit,s.result,v.final.result,r.game.steps,r.phase,r.t,r.game.phase,r.player.hidden,r.reports],
      [null,null,null,watch,'night',330,'hidden','H6',[]]);
    for(const q of v.log.filter(q=>q.game.steps>=ref.plan.opts.inside))
      eq([q.player.hidden,q.game.hidden,q.game.phase,q.hide.on,q.hide.i,q.game.torch,q.game.tablet],
        ['H6',5,'hidden',true,5,false,false],q.game.steps+' holding');
    return {step:watch,t:r.t,room:r.player.room,cover:r.player.hidden,observed:r.t-(ref.plan.opts.inside-1)/hz};
  }
  const {result}=hit;
  eq([hit.step,hit.t,result.caughtBy,result.faultsAtEnd,result.jobsFixed,s.result.catchWhile,s.result.catchMode],
    [cut,300.75,'lamp',[],2,'getting in','chase']);
  for(const [key,value] of Object.entries(result))eq(value,s.result[key],key);
  eq(v.log.slice(hit.i).map(q=>q.catch.steps),[0,1,6,12,22,42,84,85]);
  eq(v.log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85]);
  for(const q of v.log.slice(hit.i))eq([q.game.steps,q.t,q.rule,q.result,q.reports,q.caught.who,q.game.phase],
    [cut,hit.t,r.rule,result,r.reports,'lamp','entering']);
  return {step:hit.step,t:hit.t,room:r.player.room,what:s.result.catchWhile,enemy:result.caughtBy,
    black:r.caught.black,faults:result.faultsAtEnd,fixed:result.jobsFixed};
}

export function paired({dash:{v:a},tablet:{v:b}}){
  const changes=isolate(),states=v=>v.log.slice(0,count).map(state);
  const shared=hash(states(a));eq(shared,hash(states(b)));
  const frames=v=>v.shots.filter(s=>s.step<=from).map(s=>s.frames[0].rgb);
  eq(frames(a),frames(b));eq(frames(a).length,common.length);
  const run=(v,lo,hi)=>v.log.filter(r=>r.game.steps>=lo&&r.game.steps<=hi).map(r=>{
    const {n,left,right}=r.controls,g=r.game;
    return [g.steps-lo,n,left.axes,left.buttons,right,g.x,g.z,g.yaw,g.pace,r.pulses,r.cur,r.bar,r.panel];
  });
  const steps=run(a,17808,17911);eq(steps,run(b,17914,18017));
  const compare=a.beats.filter(u=>u.step>=from-1&&u.step<=17910).map(u=>{
    const x=u.witness.cast[1],y=b.beats.find(t=>t.step===u.step).witness.cast[1];
    if(u.step<17910)eq(x.at,y.at,'patrol before hunt '+u.step);
    return [u.witness.t,x.at,y.at,x.mode,y.mode,x.direct,y.direct];
  });
  eq(compare.at(-1).slice(3,5),['patrol','chase']);
  return {changes,shared,images:hash(frames(a)),run:hash(steps),packets:steps.length,compare};
}

export function one(a,p,ref,site,base,old){
  const {v,visit}=a,stats=observe(v,p,current),net=network(v,site);
  const start=same(v,base.v),body=travel(ref,old),match=matchPlay(v,{...p,points:landmarks('clear')},ref,awake);
  eq(match.orders,[[4200,70,15],[7740,129,11],[p.opts.receive-1,(p.opts.receive-1)/hz,5]]);
  const actors=witness(v,ref),edge=flap({...v,log:v.log.slice(0,count)},p,tent);
  const phone=handset(v,ref),grip=handle(v,p),events=activity(v,p),end=ending(v,ref);
  const pixels=eyesAt(a,p);
  return {visit,...stats,net,start,body,actors,edge,events,phone,grip,end,pixels,lamp:match.motions,
    errors:match.errors,clipped:match.clipped,beats:hash(v.beats),inputs:p.commands,observer:p.program};
}
export async function proof(archive,site,base,log=false){
  const {api}=await engine(),report={},seal=sha(JSON.stringify(plans())+'\n');
  eq(seal,programs);
  const old=await oldPlay(api),v=base.v;
  const prior={visit:base.visit,news:priorActivity(v).news,phone:priorHand(v,old).final,end:priorEnd(v,old)};
  eq(prior.phone,[17941,299,4,fixed]);
  if(log)console.log('Original',JSON.stringify(prior));
  let delay;
  for(const k of order){
    const p=schedule(k),ref=await play(api,p);
    report[k]=one(archive.result[k],p,ref,site,base,old);
    if(log)console.log('Play',k,JSON.stringify(report[k]));
    if(k==='tablet')delay=await waitOnly(api,ref);
  }
  const compare=paired(archive.result);
  eq(report.dash.body.walk,report.tablet.body.walk);
  const totals=Object.values(report).reduce((a,r)=>a.map((x,i)=>x+
    [r.packets,r.steps,r.body.calls,r.shots,r.frames,r.pixels.lcd.times.length,r.net.requests][i]),Array(7).fill(0));
  if(log){console.log('Paired',JSON.stringify(compare));console.log('Wait only',JSON.stringify(delay));}
  return {current,seal,receipt:hash(archive.store),report,prior,compare,delay,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await control(prior),archive=await open(dir,base),site=await candidate();
  try{
    const audit=await proof(archive,site,base,true);
    console.log('Bolt',...audit.totals,audit.receipt,hash(audit));
  }finally{site.site.clean();}
}
