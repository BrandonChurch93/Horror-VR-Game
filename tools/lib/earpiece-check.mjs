// R719. Hold the complete earlier PA visit fixed, then compare a dark
// sprint with and without a second wait at the cupboard. Use the inputs
// for independent replay, never a saved body, hand, job or pursuer.
// AMBER=out/work/amber561 node tools/lib/earpiece-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,dt,map,rules,sim,world} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';

import {playReturn,outcome} from './intercom-return.mjs';
import {order,schedule,ages,isolate,plans,shared,contact,delay,first,panel,paired} from './earpiece-live.mjs';
import {ledger,tablet,hand} from './earpiece-job.mjs';
import {open} from './earpiece-run.mjs';
const eq=assert.deepStrictEqual,h=map.hides[1],round=x=>+x.toFixed(6);
const wake=rules.wakes[0]+rules.wakeWait,second=rules.wakes[1];
const awake=t=>t>=second?['statue','lamp']:t>=wake?['lamp']:[];
const near=(x,y,id,limit=2**-37)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=limit,id+': '+x+' vs '+y);
const place=node=>world.nav.rooms[world.ROOM[node]].id;
eq([hz,per,dt,wake,second,h.code,rules.statue.seeDark,rules.statue.seeLit,rules.catchR],
   [60,15,.25,50,270,'H2',8,30,1]);

function witnesses(v,ref){
  eq(v.beats.length,ref.beats.length);
  const frames=[];
  for(const [i,{witness:w}] of v.beats.entries()){
    const t=i*dt,r=ref.beats[i],id=v.mode+' after move at '+t;
    eq([w.t,w.open,w.other,w.cast.length,w.tablet,w.flash],[t,1,0,3,r.tablet,r.flash],id);
    for(const [j,c] of w.cast.entries()){
      const {fromCover,at,direct,path,...state}=r.actors[j],{at:pos,direct:e,path:d,...flags}=c;
      eq(flags,state,id);
      for(const k of [0,1])near(pos[k],at[k],id+' position');
      near(Math.hypot(pos[0]-h.x,pos[1]-h.y),fromCover,id+' from H2');
      near(e,direct,id+' direct');near(d,path,id+' walk');
    }
    const c=w.cast[0];
    eq([w.at,w.mode,w.node,w.sees,w.knows,w.hide,w.heard,w.dist,w.direct],
       [c.at,c.mode,c.node,c.sees,c.knows,c.heardHide,c.heard,c.path,c.direct],id);
    frames.push([t,w.cast,w.guardNode,w.hidden,w.entering,w.exit,w.lit,w.freeze]);
  }
  return hash(frames);
}

// Derived from the verified 'later' visit of R718. Observations used
// different photo counters. Include the camera exposures and all game
// outcomes but not those arbitrary draw counters in the comparison.
export function beginning(v){
  const head=v.log.slice(0,first),beats=v.beats.filter(b=>b.step<panel);
  const inputs=hash(head.map(r=>[r.controls,r.game,r.player,r.phase,r.t,r.actors,r.alerts,
    r.cupboard,r.tabletWords,r.prompt,r.cur,r.last,r.pulses,r.result]));
  const rules=hash(beats),images=hash(v.cameras.filter(c=>c.step<panel).map(c=>[c.step,c.hash,c.lit]));
  eq([head.length,head.at(-1).game.steps,beats.length],[458,18995,1267]);
  eq(inputs,'669b3d852012c1cae6a71b491f0c91ee3aada753db6b949244fbd86e736465aa',v.mode+' PA visit');
  eq(rules,'7eec7c90becfab1699ed6a76642f20aea40c8fb1a301f541f301f5ce8347b8e3',v.mode+' PA rules');
  eq(images,'2cf2535ea02664b9bd30ccc49823f0a7968525b4fd374ed5fc1f45a111176072',v.mode+' Lobby');
  return {inputs,rules,images};
}

// The guard may be in moonlight even with both hands dark. Test sight
// from the pre-move node; contact uses post-move direct AND path lengths.
// Sight by the Statue tells us nothing about the view back at it.
export function pursuit(v,p){
  const rows=[],samples=[],rooms=[],spans=[],contacts=[],changes=[];
  const shift=p.caught?0:delay;
  for(const [i,b] of v.beats.entries()){
    const {witness:w,step:k}=b,t=w.t;
    if(k<panel)continue;
    if(changes.at(-1)?.[1]!==w.mode)changes.push([t,w.mode]);
    const prev=v.beats[i-1].witness,room=place(w.guardNode),id=p.mode+' sight '+t;
    const {flash,tablet,x,y}=b.input;
    const moon=world.MOON[w.guardNode]===1,lit=moon||flash||tablet;
    eq([w.lit,w.knows,w.flash,w.tablet,w.hidden,b.phase],[lit,-1,flash,tablet,-1,'free'],id);
    near(Math.hypot(x-w.guard[0],y-w.guard[1]),0,id+' position');
    const dx=prev.at[0]-x,dz=prev.at[1]-y,air=Math.hypot(dx,dz);
    const radius=lit?rules.statue.seeLit:rules.statue.seeDark;
    const los=sim.los(prev.node,w.guardNode),sees=air<=radius&&los;
    if(flash)assert(k<=p.opts.depart&&air>rules.flash.range,id+' lamp at cupboard');
    eq([w.sees,w.freeze],[sees,false],id);
    near(w.direct,Math.hypot(w.at[0]-x,w.at[1]-y),id+' post-move');
    const caught=sees&&w.direct<=rules.catchR&&w.dist<=rules.catchR+1.2;
    eq(b.events.some(e=>e.type==='caught'),caught,id+' contact');
    if(caught)contacts.push(t);
    if(rooms.at(-1)?.[1]!==room)rooms.push([t,room]);
    if(sees){
      if(spans.at(-1)?.[1]===t-dt)spans.at(-1)[1]=t;
      else spans.push([t,t]);
    }
    const row=[k,t,room,round(air),radius,los,sees,w.mode,round(w.direct),round(w.dist),caught,moon];
    rows.push(row);
    if(shared.some(s=>s-1+shift===k)||[326.25,341.25,346,346.25,348.25,359.5,360.25].includes(t))samples.push(row);
  }
  eq([spans,contacts],p.caught?[[[326.5,328.25]],[328.25]]:[[[341.5,346]],[]]);
  eq(changes.slice(1),p.caught?[[326.5,'chase']]:
    [[341.5,'chase'],[346.25,'goto'],[348.25,'search'],[360.25,'patrol']]);
  const closest=rows.filter(r=>r[6]).reduce((a,b)=>a[8]<b[8]?a:b);
  return {count:rows.length,spans,rooms,changes,samples,closest,contacts,trace:hash(rows)};
}

// Only count floor crossings through the finite opening. The guard
// turns with the right stick, then walks the final approach, not a jump.
export function floor({steps,plan:p}){
  const doors=['D15','D13','D11','D4'].map(code=>map.doors.find(d=>d.code===code));
  const boundaries=[],route=[];
  let distance=0,peak=0,running=0,walking=0;
  for(let i=panel;i<steps.length;i++){
    const [x,z,,,pace,phase]=steps[i],[u,v]=steps[i-1],d=Math.hypot(x-u,z-v);
    eq(phase,'free');assert(d<=rules.player.run/hz+1e-9);
    if(d>1e-8){
      if(pace==='walk')walking++;else{eq(pace,'run');running++;}
      near(d,rules.player[pace]/hz,p.mode+' distance '+(i+1),1e-9);
    }
    distance+=d;peak=Math.max(peak,d);
    for(const door of doors){
      const east=door.wall==='v';
      if(east?u<door.x&&x>=door.x:v>door.y&&z<=door.y){
        const axis=east?v+(z-v)*(door.x-u)/(x-u):u+(x-u)*(door.y-v)/(z-v);
        if(Math.abs(axis-(east?door.y:door.x))<door.w/2)
          boundaries.push([door.code,i+1,round(east?door.x:axis),round(east?axis:door.y)]);
      }
    }
    if(i>=p.opts.depart)route.push([x,z,pace]);
  }
  eq(boundaries.map(row=>row[0]),p.caught?['D15','D13']:['D15','D13','D11','D4']);
  eq(walking,p.caught?0:p.labels.atPhone-p.labels.facePhone);
  return {boundaries,running,walking,distance:round(distance),peak:round(peak),
    aligned:hash(route.slice(0,contact-panel)),throughEnd:hash(route)};
}

export function checkVisit(v,p,ref){
  const stats=observe(v,p,current),s=ref.summary,l=p.labels;
  const replay=outcome(ref),prefix=beginning(v);
  eq([p.hand,p.cover,p.seed,p.enemy,s.steps,s.tape,s.offer,s.calls,s.t,ref.frames.length],
     ['left','H2',7,0,p.last,p.commands,3372,Math.ceil(p.last/per),v.final.t,p.rows.length-2]);
  const match=matchPlay(v,p,ref,awake),cast=witnesses(v,ref);
  const events=match.events.filter(e=>['wake','hunt','found','caught','hide','unhide','giveup'].includes(e.type))
    .map(e=>[e.t,e.type,e.who??e.hide??null]);
  eq(events,[[50,'wake','lamp'],[55,'hunt','lamp'],[59,'hide','H2'],[66.25,'giveup','lamp'],
    [270,'wake','statue'],[296.25,'unhide',null],...p.caught?
    [[326.5,'hunt','statue'],[328.25,'caught','statue']]:[[341.5,'hunt','statue'],[360.25,'giveup','statue']]]);
  eq(match.orders,[[3465,57.75,1]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[17730]);
  const bumped=match.events.filter(e=>e.step>=panel&&e.type==='bump').map(q=>[q.t,q.what]);
  eq(bumped,p.caught?[[323.25,'N15']]:[[338.25,'N15'],[352.25,'N9']]);
  const last=v.log.at(-1),finish=[last.t,last.player.room,round(last.game.x),round(last.game.z)];
  if(p.caught){
    const {step,t,result:r}=v.interruption;
    eq([step,t,r.reason,r.caughtBy,r.win,r.hides,r.endT,r.jobsFixed,r.faultsAtEnd],
       [contact,328.25,'caught','statue',false,1,328.25,1,['J2']]);
    for(const [key,value] of Object.entries(r))eq(value,s.result[key],key);
    eq(v.shots.filter(o=>o.age).map(o=>o.age),ages);
    eq([last.caught.black,last.game.phase,last.player.room],[true,'free','hall']);
  }else{
    const at=k=>v.log.find(r=>r.game.steps===k);
    eq([last.t,last.player.room,last.result,last.game.phase,last.game.tablet,at(l.phoneList).tablet],
       [361.75,'staff',null,'free',false,true]);
    assert(Math.hypot(last.game.x-42.9,last.game.z-2.2)<.1);
  }
  return {...stats,mode:p.mode,callbacks:s.calls,cast,body:s.body,rules:s.rules,prefix,replay,events,bumped,
    clipped:match.clipped,errors:match.errors,motions:match.motions,finish,floor:floor(ref),
    sight:pursuit(v,p),fault:ledger(v),screen:tablet(v,p),hand:hand(v,p,ref)};
}

export function pair({now,wait,open}){
  const a=now.v,b=wait.v,c=open.v;
  const delta=isolate(...order.map(schedule));
  const pos=r=>['x','z','yaw','pitch','phase','pace','torch','tablet'].map(k=>r.game[k]);
  for(const x of a.log.slice(0,a.interruption.i+1)){
    const shifted=x.i>=first,y=b.log[x.i+(shifted?delta.offset:0)];
    eq([y.controls,pos(y),y.game.steps-x.game.steps],[x.controls,pos(x),shifted?delay:0],x.i+' departure');
  }
  eq(a.beats.filter(q=>q.step<panel),b.beats.filter(q=>q.step<panel));
  eq(b.log.map(pos),c.log.map(pos));
  eq(b.beats.filter(q=>q.step<21345),c.beats.filter(q=>q.step<21345));
  const pairs=[];
  for(const {s,b:rgb} of now.observations){
    if(s.age)continue;
    const peer=wait.observations.find(u=>u.s.step===s.step+delay);
    eq(s.draw.eyes,peer.s.draw.eyes,'lenses '+s.step);
    pairs.push([s.step,peer.s.step,rgb.live.equals(peer.b.live)]);
  }
  eq(pairs.map(([k])=>k),shared);
  const grip=[];
  for(const {s,b:rgb,r} of open.observations){
    const peer=wait.observations.find(u=>u.s.step===s.step);
    eq([s.draw.eyes,r.t,r.grasp.grip],[peer.s.draw.eyes,peer.r.t,peer.r.grasp.grip]);
    grip.push([s.step,rgb.live.equals(peer.b.live)]);
  }
  eq(grip.map(a=>a[0]),paired);eq(grip[0][1],true);eq(grip.at(-2)[1],false);
  return {delta,pairs,grip,movement:hash(b.log.map(pos))};
}

export async function check({result,store},verbose=false){
  eq(hash(plans()),'0ec97b49fce37fbb911068bacabb1827f4216445b290f3f85f38b0be793e6807');
  const build=await candidate(),nights={};
  try{
    const {api}=await engine();
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode),ref=await playReturn(api,p);
      const q=nights[mode]={...checkVisit(v,p,ref),received:network(v,build)};
      if(verbose)console.log('Night',JSON.stringify(q));
    }
    const {now,wait,open}=nights;
    eq(now.floor.aligned,wait.floor.aligned);eq(wait.floor,open.floor);
    eq(wait.sight,open.sight);eq(wait.events,open.events);
    return {store,nights,comparison:pair(result)};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const result=await check(await open(process.argv[2]),true);
  console.log('Paired',JSON.stringify(result.comparison));
  console.log('Verified Earpiece',hash(result));
}
