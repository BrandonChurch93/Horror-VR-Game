// R722. Verify real, independent title starts, not a saved player or
// a teleported creature. Distinguish a pull, an order and actual cover.
// AMBER=out/work/amber561 node tools/lib/clasp-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,dt,rules,map} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {bar,dawn} from './effigy-route.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {order,ends,first,start,before,schedule,plans,rehearsal} from './clasp-live.mjs';
import {open} from './clasp-run.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b,id,e=2**-37)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=e,id+': '+a+' vs '+b);
const vec=(a,b,id,e)=>{eq(a.length,b.length,id);a.forEach((x,i)=>near(x,b[i],id+' '+i,e));};
const at=(v,k)=>{const r=v.log.find(q=>q.game.steps===k);assert(r,v.mode+' missing '+k);return r;};
const times=[rules.wakes[0]+rules.wakeWait,...rules.wakes.slice(1)];
const awake=t=>t>=times[2]?['statue','lamp','listener']:t>=times[1]?['statue','lamp']:t>=times[0]?['lamp']:[];
const jobs=[['J2',359.5],['J9',314.5],['J7',632.75]];
const travel=[0,50,100,150,199,201,201],offsets=[25,28,31,34,37,38,40];
const arrive={run:38400,sneak:38975,beam:38990};
eq([hz,per,dt,times,first,start,dawn,XR.turn.mode,XR.way.pull],[60,15,.25,[50,270,510],958,38089,43186,'smooth',.2]);

// Ignore diagnostic frame counters. The three visits must agree down
// to the delivered hands, actor positions, tablet words and first ten
// exposures. Neither their controls nor their rules may be reconstructed
// by loading the result of a previous visit.
export function prefix(v){
  const head=v.log.slice(0,first),beats=v.beats.filter(b=>b.step<start);
  const frames=head.map(r=>[r.controls,r.game,r.player,r.phase,r.t,r.actors,r.alerts,r.cupboard,
    r.phone,r.cabinet,r.tabletWords,r.prompt,r.cur,r.last,r.pulses,r.result]);
  const calls=beats.map(({witness:w,step,rule,phase,input,sounds,events,jobs,progress,awake})=>
    [step,rule,phase,input,sounds,events,jobs,progress,awake,w.t,w.guard,w.guardNode,w.open,
      w.other,w.staff,w.cast,w.flash,w.tablet,w.sound,w.hidden,w.entering,w.ray]);
  const exposures=v.cameras.map(c=>[c.step,c.hash,c.lit]);
  const hand=at(v,38043),end=head.at(-1);
  eq([head.length,beats.length,exposures.length,end.game.steps,end.t,end.phase,end.game.phase,
    end.player.room,end.game.torch,end.game.tablet,end.pulses,end.result],
    [first,Math.ceil(start/per),10,start,634.75,'night','free','antiq',false,false,4,null]);
  eq([hand.tabletWords.sheet,hand.tabletWords.camera,hand.tabletWords.jobs,hand.nightClock],
     ['Nothing broken right now.',1,[],'5:17 AM']);
  eq(end.alerts.map(q=>[q.code,q.fixedAt]),jobs);
  // Pin the R721 browser evidence too. A shared error in all three
  // visits must not turn into a new baseline here.
  eq([hash(frames),hash(calls),hash(exposures)],[
    '9251b70fcecf50d1f23734b0f10262d53b3b2ec3659867f138ca56963228f42f',
    'e01d045a01916e9995383f555c82546b1a6f00985f3f84a79fdc6a611b0f9e8b',
    'cfdab101c5d504453b5fc82a01798d32b4527480ff75aa1dd52b8ebfca6e7195'
  ],v.mode+' vs quiet case');
  return {through:start,packets:head.length,calls:calls.length,exposures:exposures.length,
    frames:hash(frames),rules:hash(calls),camera:hash(exposures)};
}

function approach(v,p,ref){
  const m=p.mode,{entry,offer}=ends[m],lit=m==='beam',run=m==='run';
  const until=arrive[m],begin=38209+(lit?per:0),pace=run?'run':'sneak';
  const part=v.log.slice(first),pressed=(side,j)=>part.filter(r=>r.controls[side].buttons[j]).map(r=>r.game.steps);
  eq([p.end,p.labels['H17-west'],p.labels['H17-move'],p.labels['H17-arrive'],p.pace,p.light],
    [until,38209,begin+1,until,pace,lit]);
  eq([pressed('right',0),pressed('left',0),pressed('left',3),pressed('right',1)],
    [lit?[38210]:[],[],run?[38210]:[],[]]);
  eq(pressed('left',1),offsets.map(i=>until+i));
  eq(part.find(r=>r.game.focus?.kind==='hide'&&r.game.focus.i===16).game.steps,offer);
  eq([at(v,offer).player.room,at(v,offer).game.phase,at(v,offer).controls.left.buttons[1]],
    ['antiq','free',0]);
  const walk=part.filter(r=>r.game.steps>begin&&r.game.steps<=until);
  assert(walk.some(r=>r.controls.left.axes[3]<0));
  eq(walk.some(r=>r.controls.left.axes[3]>0),lit);
  let total=0,steps=0,longest=0;
  for(let k=start+1;k<=p.last;k++){
    const a=ref.steps[k-2],b=ref.steps[k-1],id=m+' step '+k;
    const moving=k>begin&&k<=until;
    const phase=k<entry?'free':k<39106?'entering':'hidden';
    eq([b[4],b[5],b[7],b[8]],[moving?pace:'still',phase,lit&&k>=38210&&k<=39106,false],id);
    if(phase!=='free')continue;
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    near(d,moving?rules.player[pace]/hz:0,id+' movement',1e-10);
    if(moving){total+=d;steps++;longest=Math.max(longest,d);}
  }
  eq(steps,until-begin);eq(part.every(r=>r.player.room==='antiq'),true);
  const point=k=>ref.steps[k-1].slice(0,2).map(round);
  vec(point(start),[58.5,23.2],'repaired case',1e-6);
  eq(point(start),point(begin));eq(point(until),point(entry-1));
  return {from:point(start),to:point(until),offer,begin,until,steps,pace,
    backwards:walk.filter(r=>r.controls.left.axes[3]>0).reduce((x,r)=>x+r.controls.n,0),
    metres:round(total),longest:round(longest)};
}

function hinge(v,orders,path){
  const m=v.mode,base=arrive[m],{entry}=ends[m],wanted=XR.way.pull,span=2*XR.way.aside;
  const startAt=at(v,base),end=at(v,base+41),ready=at(v,base+24);
  eq([startAt.game.focus,ready.near,ready.cur.held,ready.pulses,ready.lid],
    [{kind:'hide',i:16},true,false,4,bar]);
  // The authored hand follows the arc relative to the planned stop.
  // The real stick has an axial dead zone on the backward turn. Verify
  // its offset from the diagonal, not a snap of the glove to the bar.
  const job=map.jobs.find(j=>j.code==='J7'),door=map.hides[16];
  const delta=[door.ex-job.x,door.ey-job.y],dist=Math.hypot(...delta);
  const rate=rules.player[path.pace]/hz;
  eq(path.steps,Math.round(dist/rate));
  const plan=[job.x,job.y].map((x,j)=>x+path.steps*rate*delta[j]/dist);
  const shift=[startAt.game.x-plan[0],0,startAt.game.z-plan[1]];
  assert(Math.hypot(...shift)<.01);
  const pulls=[];
  for(const [j,mm] of travel.entries()){
    const k=base+offsets[j],r=at(v,k),c=r.cur,fire=j===5,id=m+' handle '+k;
    eq([r.game.phase,c.code,c.mode,c.kind,c.open,c.given,c.need,c.held,c.spent,r.pulses,
      r.controls.left.buttons[1],!!r.intent.use],
      ['free','H17','in','shut',true,true,wanted,true,mm>200,mm>200?5:4,1,fire],id);
    eq(c.rest,bar);vec(c.way,[0,0,-1],id+' direction');
    const hand=r.grasp.grip,along=bar[2]-hand[2];
    const edge=d=>[bar[0]-span+Math.sqrt(span*span-d*d),bar[1],bar[2]-d];
    vec(hand,edge(mm/1000).map((x,i)=>x+shift[i]),id+' glove',1e-6);
    near(c.d,Math.max(0,Math.min(wanted,along)),id+' clipped travel',1e-7);
    vec(c.handle,edge(c.d),id+' hinge');vec(r.bar,c.handle,id+' drawn bar',1e-7);
    eq(c.d===wanted,mm>200,id);
    pulls.push([k,mm,round(along*1000),round(c.d*1000),r.pulses,!!r.intent.use]);
  }
  eq([end.cur.held,end.controls.left.buttons[1],end.pulses,at(v,entry).game.phase],[false,0,5,'entering']);
  near(end.cur.d,wanted-wanted/(hz*XR.way.back),m+' returning leaf');
  eq(orders,[[3465,57.75,1],[21915,365.25,5],[entry-1,(entry-1)/hz,16]]);
  const after=v.log.filter(r=>r.game.steps>=base+38);
  for(const r of after){
    eq(r.pulses,5);eq(r.last,{code:'H17',mode:'in',kind:'shut',open:true,step:base+37});
  }
  return {offsetMm:shift.map(x=>round(1000*x)),pulls,release:[base+41,round(end.cur.d*1000)],entry,orders};
}

function actors(v,ref,events){
  const m=v.mode,{who,entry,last,time,enemy}=ends[m],survived=!who;
  const changes=[],lit=[],heard=[],cast=[],close=[];
  let closest;
  for(const [i,b] of v.beats.entries()){
    const w=b.witness,k=b.step,r=ref.beats[i],id=m+' rule '+k;
    eq([w.open,w.other,w.staff,w.lid,w.flash,w.tablet,w.own,w.grace,w.dockLight,w.cast.length],
      [1,0,1,1,r.flash,r.tablet,r.own,r.grace,r.dockLight,3],id);
    vec(w.ray,r.ray,id+' ray');
    for(const [j,c] of w.cast.entries()){
      const {at,direct,path,fromCover,...flags}=r.actors[j],{at:pos,direct:d,path:p,...state}=c;
      eq(state,flags,id+' actor '+j);
      vec(pos,at,id+' position');near(d,direct,id+' direct');near(p,path,id+' path');
    }
    if(k<=start)continue;
    eq([b.jobs,b.progress,b.outage,b.input.fix],[jobs,[['J2',4],['J9',2],['J7',3]],false,-1],id);
    const c=w.cast[enemy],state=[k,w.t,c.mode,c.sees,round(c.direct),round(c.path),c.at.map(round),w.hidden];
    if(c.mode!==changes.at(-1)?.[2])changes.push(state);
    if(c.heard===w.t)heard.push([k,w.t,c.id,b.input.pace]);
    if(c.direct<2)close.push(state);
    eq(w.hidden,survived&&k>=39105?16:-1,id);
    if(w.hidden===16){
      assert(w.cast.every(a=>a.knows!==16),id+' detected hide');
      if(!closest||c.direct<closest.direct)closest={direct:c.direct,state};
    }
    cast.push([k,w.cast]);
  }
  const result=v.interruption.result;
  eq([result.win,result.reason,result.caughtBy,result.endT,result.hides,result.jobs,result.jobsFixed,result.faultsAtEnd],
     [survived,survived?'dawn':'caught',who,time,survived?3:2,jobs.map(a=>a[0]),3,[]]);
  for(const [key,x] of Object.entries(result))eq(ref.summary.result[key],x,m+' result '+key);
  const tail=events.filter(e=>e.step>start&&e.type!=='aware');
  const hunt={run:38280,sneak:38985,beam:38430}[m];
  eq(tail,[{step:hunt,t:hunt/hz,type:'hunt',who:who??'statue'},...survived?[
    {step:39105,t:651.75,type:'hide',hide:'H17',forced:true},
    {step:39885,t:664.75,type:'giveup',who:'statue'}]:[{step:last-1,t:time,type:'caught',who}]]);
  if(survived){
    const b=k=>v.beats[k/per].witness;
    const fixed=b(38760).cast[0].at;
    for(let k=38760;k<=38925;k+=per)eq(b(k).cast[0].at,fixed,'held '+k);
    eq([b(39105).flash,b(39120).flash,b(39165).cast[0].mode,b(39885).cast[0].mode],
      [true,false,'search','patrol']);
    eq(closest.state[0],39420);
    for(const r of v.log.slice(first)){
      const k=r.game.steps;
      if(r.actors[0].lit)lit.push([k,r.t,r.actors[0].mode]);
      if(k>=39106)eq([r.player.hidden,r.game.phase,r.game.torch],['H17','hidden',false]);
    }
    eq(v.log.find(r=>r.game.steps>=39106).game.steps,39121);
    eq([at(v,last-1).game.x,at(v,last-1).game.z],[46.8,29.3]);
  }else{
    eq([at(v,last-1).game.phase,at(v,last).game.phase,closest],['entering','entering',undefined]);
  }
  return {changes,heard,close,lit,nearest:closest?.state??null,cast:hash(cast),tail,
    entryToContact:who?last-entry:null,report:[result.reason,result.caughtBy,result.hides,result.jobsFixed]};
}

export async function visit(api,v,p){
  eq([v.mode,p.seed,p.cover,p.next,p.third,p.enemy],[p.mode,7,'H2','H6','H17',ends[v.mode].enemy]);
  const display=displays(v,p,current,{seed:7,count:first,tape:before});
  const end=ending(v,p,{seed:7,hide:p.caught?null:'H17'});
  const one={...v,log:v.log.slice(0,p.rows.length),shots:v.shots.filter(s=>s.age===undefined)};
  const {v:ref,u}=await rehearsal(api,p),s=ref.summary;
  eq([s.steps,s.calls,s.t,ref.frames.length],[p.last,v.beats.length,end.endT,p.rows.length-2]);
  const {events,orders,errors,clipped}=matchPlay(one,{...p,points:[]},ref,awake);
  const path=approach(one,p,ref),door=hinge(one,orders,path),world=actors(one,ref,events);
  return {mode:v.mode,...display,callbacks:s.calls,body:s.body,rules:s.rules,actual:hash(v.beats),
    path,door,world,errors,clipped,receipt:u,...end};
}

export async function check({result,store},verbose=false){
  eq(Object.keys(result),order);
  eq(hash(plans()),'01ba586580915985b469db0718650a26037149481f52fe489f00e66ccbbb4148');
  const shared=prefix(result.run.v),build=await candidate(),nights={};
  try{
    const {api}=await engine();
    for(const m of order){
      const {v}=result[m],p=schedule(m);
      eq(prefix(v),shared,m+' through case');eq(v.card,result.run.v.card);
      const q=nights[m]={...await visit(api,v,p),received:network(v,build)};
      if(verbose)console.log('Night',JSON.stringify(q));
    }
    eq(hash(order.map(m=>nights[m].receipt)),'754a9a7d6ec4055c67cc252239daacb6817c0500011f582c659e424d9c7013f6');
    return {store,nights,shared};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await check(await open(process.argv[2]),true);
  console.log('Shared',JSON.stringify(r.shared));console.log('Verified Clasp',hash(r));
}
