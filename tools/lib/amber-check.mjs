// R714. Verify both T5 starts on the installed game. The controller
// sample, movement step, rule decision and displayed pose are different
// clocks. A 'hunt' event by itself is not evidence of continuous sight.
// node tools/lib/amber-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,dt,map,rules} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {loadingBay} from './trolley-pass-play.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {replay as sight} from './chiller-sight.mjs';
import {order,seed} from './amber-route.mjs';
import {ages,isolate,schedule} from './amber-live.mjs';
import {open} from './amber-run.mjs';

const eq=assert.deepStrictEqual,h=map.hides[1];
const van=map.furn.find(f=>f.id===h.obj);
const near=(a,b,id,eps=2**-37)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=eps,id+': '+a+' / '+b);
const round=x=>+x.toFixed(6);
const wake=rules.wakes[0]+rules.wakeWait,grace=wake+rules.wakeTell;
const seenAt=(v,k)=>v.log.find(r=>r.game.steps===k);
const names=['wake','hunt','found','caught','hide','unhide','giveup'];

// The vehicle footprint in sim space. Do not use the eye ray in its
// place: there is visible space between wheels below the solid cab.
function throughVan(a,b){
  let lo=0,hi=1;
  for(const [i,left,right] of [[0,van.x0,van.x1],[1,van.y0,van.y1]]){
    const delta=b[i]-a[i];
    if(delta===0){if(a[i]<=left||a[i]>=right)return 0;continue;}
    const u=(left-a[i])/delta,v=(right-a[i])/delta;
    lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
  }
  return round(Math.max(0,hi-lo)*Math.hypot(a[0]-b[0],a[1]-b[1]));
}

// Compare the live game with an independent controller replay, right
// through the catch tick. The dormant pair are witnesses too. The ray
// in this callback is POST-move, unlike the one at the sees assignment.
function witness(v,ref){
  eq(v.beats.length,ref.beats.length);
  const rows=[];
  for(const [i,b] of v.beats.entries()){
    const w=b.witness,a=ref.beats[i],id=v.mode+' callback '+i;
    eq([w.t,w.own,w.open,w.other,w.grace,w.cast.length,w.tablet,w.dockLight],
       [i*dt,true,1,0,i*dt<wake?-1:grace,3,false,false],id);
    for(const key of ['flash','tablet','dockLight','grace','own'])eq(w[key],a[key],id+' '+key);
    eq(w.ray.length,4);
    w.ray.forEach((x,j)=>near(x,a.ray[j],id+' endpoint '+j));
    for(const [j,c] of w.cast.entries()){
      const {fromCover,at,direct,path,...expected}=a.actors[j],{at:pos,direct:e,path:d,...rest}=c;
      eq(rest,expected,id+' actor '+j);
      for(const t of [0,1])near(pos[t],at[t],id+' actor '+j+' position');
      near(e,direct,id+' range');near(d,path,id+' path');
      near(Math.hypot(pos[0]-h.x,pos[1]-h.y),fromCover,id+' distance to van');
    }
    const c=w.cast[1];
    eq([w.mode,w.at,w.node,w.sees,w.knows,w.heard,w.hide,w.dist,w.direct],
       [c.mode,c.at,c.node,c.sees,c.knows,c.heard,c.heardHide,c.path,c.direct],id);
    rows.push([w.t,w.cast,w.guardNode,w.flash,w.ray,w.entering,w.hidden,w.grace]);
  }
  return hash(rows);
}

// Independently partition each pre-move ray at every sight-grid
// crossing. A bright guard can also be found by *walking* distance:
// glow does not require an open line. It never means a visible bulb.
export function decisions(ref){
  const rows=sight(ref),lit=ref.plan.caught;
  const reasons=[],blocked=[],changes=[],noticed=[],close=[];
  // humanStep subtracts a whole rules tick. finishEnter leaves
  // the remainder in place: test the signed value, not a UI clamp.
  const duration=rules.player.hideEnter,steps=Math.ceil(duration/dt);
  const remainder=duration-steps*dt;
  assert(remainder<=0&&remainder>-dt);
  eq(rows[0].t,grace);
  for(const [i,q] of rows.entries()){
    const {t,k,exact,range,path,after,moving,flash,hidden,entering}=q;
    eq([k,t,q.sees,q.tablet,q.litRoom,q.knows,after.knows],
       [1+t*hz,grace+i*dt,!!exact.length,false,false,-1,-1]);
    eq(q.sees,ref.beats[(k-1)/per].actors[1].sees);
    if(q.sees)noticed.push(t);
    if(exact.length===1&&exact[0]==='glow'&&moving.solid>0){
      assert(path<=rules.lamp.glow&&flash);
      blocked.push(t);
    }
    if(hidden===1){
      eq([q.sees,flash,entering>0],[false,false,false]);
      near(entering,remainder,'completed entry at '+t);
      close.push([t,Math.hypot(after.at[0]-h.x,after.at[1]-h.y),after.mode]);
    }
    const phase=[exact.join('+')||'none',after.mode,entering>0,hidden];
    if(!i||JSON.stringify(changes.at(-1).slice(1))!==JSON.stringify(phase))changes.push([t,...phase]);
    const through=throughVan(q.a,q.b);
    eq(through,throughVan(q.b,q.a));
    if(t<=59||after.caught)reasons.push([t,flash,round(range),round(path),moving.solid,exact,after.mode,round(after.path),through]);
  }
  const nearest=close.toSorted((a,b)=>a[1]-b[1])[0];
  eq(noticed[0],55);
  eq(rows[0].exact,['lamp']);
  const first=rows[1];
  eq([first.t,first.flash,first.exact],[55.25,lit,lit?['glow']:[]]);
  assert(first.moving.solid>0&&first.range<rules.lamp.lampR&&throughVan(first.a,first.b)>0);
  if(lit){
    const q=rows.at(-1);
    eq(blocked,[55.25,55.5,55.75,56,56.25,56.5,56.75,57]);
    eq(noticed,rows.map(r=>r.t));
    for(const r of rows.filter(r=>r.t>blocked.at(-1))){
      eq([r.moving.solid,r.exact],[0,['glow','beam','lamp']]);
    }
    eq([q.t,q.after.caught,q.after.mode,q.sees,q.entering>0,q.hidden],[57.75,true,'chase',true,true,-1]);
    eq(q.entering,duration);
    assert(q.after.path<=rules.catchR+.5);
    eq(nearest,undefined);
  }else{
    eq([noticed,blocked,nearest[0],nearest[2],rows.at(-1).t,rows.at(-1).after.mode],
      [[55],[],59.5,'search',67.5,'patrol']);
    const entry=rows.filter(r=>r.entering>0);
    eq(entry.length,steps);
    entry.forEach((r,j)=>near(r.entering,duration-j*dt,'entry tick '+j));
    eq(close[0][0],entry[0].t+steps*dt);
    eq(close.length,rows.filter(r=>r.t>=close[0][0]).length);
    assert(rows.every(q=>!q.after.caught));
  }
  return {count:rows.length,noticed,blocked,changes,nearest:nearest?[nearest[0],round(nearest[1]),nearest[2]]:null,
    reasons,trace:hash(rows)};
}

export function control(v,p,ref){
  const stats=observe(v,p,current),s=ref.summary,lit=p.caught;
  eq([hz,per,dt,wake,grace,v.cameras,p.seed,p.hand,p.cover,p.enemy],
    [60,15,.25,50,55,[],seed,'left','H2',1]);
  eq([s.steps,s.tape,s.offer,s.calls,s.t,ref.frames.length],
    [p.last,p.commands,3372,Math.ceil(p.last/per),v.final.t,p.rows.length-2]);
  eq(s.uses,[[3452,'free']]);
  eq(s.changes,[[3466,57.75,'entering'],...lit?[]:[[3541,59,'hidden']]]);
  const match=matchPlay(v,p,ref,t=>t>=wake?['lamp']:[]);
  const cast=witness(v,ref);
  const events=match.events.filter(e=>names.includes(e.type)).map(e=>[e.t,e.type,e.who??e.hide]);
  eq(events,[[50,'wake','lamp'],[55,'hunt','lamp'],...lit?[[57.75,'caught','lamp']]:
    [[59,'hide','H2'],[66.25,'giveup','lamp']]]);
  eq(match.orders,[[3465,57.75,1]]);
  const at=k=>seenAt(v,k),take=at(3452),edge=[3.8,.5,6];
  eq([at(1824).game.torch,at(1885).game.torch,at(3300).game.torch,at(3301).game.torch],
    [true,false,false,lit]);
  eq([at(3451).pulses,take.pulses,take.game.focus,take.cur.code,take.cur.kind,take.cur.open,
    take.cur.held,take.cur.spent,take.bar,take.cur.handle,take.last.step,take.game.torch],
    [0,1,{kind:'hide',i:1},'H2','take',true,true,true,edge,edge,3451,lit]);
  eq(v.beats.filter(b=>b.caught).map(b=>b.caught),lit?['getting in']:[]);
  if(lit){
    const a=v.interruption;
    // The player report carries the outcome. The reason within the
    // movement, "getting in", belongs to the rule callback, not the UI.
    eq([a.step,a.t,a.phase,a.result.caughtBy,a.result.reason,a.result.hides,a.result.win,
      a.result.endT,v.beats.at(-1).caught,v.beats.at(-1).witness.t],
      [3466,57.75,'caught','lamp','caught',0,false,57.75,'getting in',57.75]);
    eq(v.shots.filter(o=>o.age).map(o=>o.age),ages);
  }else{
    for(const k of [3541,3571,3631,3976,4051]){
      const r=at(k);
      eq([r.game.phase,r.game.hidden,r.hide.i,r.hide.on,r.game.x,r.game.z,r.game.torch,r.result],
        ['hidden',1,1,true,h.x,h.y,false,null]);
    }
  }
  const holds=v.log.filter(r=>r.prompt&&!r.inside.every(x=>x.whole)).map(r=>[r.game.steps,r.inside.map(x=>x.whole)]);
  return {...stats,mode:p.mode,callbacks:s.calls,cast,body:s.body,rules:s.rules,events,changes:s.changes,
    grip:[take.game.steps,take.bar,take.prompt],orders:match.orders,clipped:match.clipped,holds,errors:match.errors,
    motions:match.motions,sight:decisions(ref)};
}

export function pair(result){
  const {dark,light}=result,a=dark.v,b=light.v;
  const trigger=isolate(schedule('dark'),schedule('light'));
  const active=b.log.slice(0,b.interruption.i+1);
  const changed=[];
  for(const [i,r] of active.entries()){
    const q=a.log[i],k=r.game.steps;
    const c=structuredClone(r.controls);
    if(c.right.buttons[0]!==q.controls.right.buttons[0]){
      changed.push(k);eq([c.n,c.right.buttons[0],q.controls.right.buttons[0]],[1,1,0]);c.right.buttons[0]=0;
    }
    eq(c,q.controls);
    // The application can change the catch rig, not the player's inputs.
    if(k<3466)for(const key of ['steps','x','z','yaw','pitch','phase','pace','tablet'])eq(r.game[key],q.game[key],key+' '+k);
  }
  eq(changed,trigger);
  const same=[],different=[];
  for(const {s,b:frames} of light.observations){
    if(s.age)continue;
    const other=dark.observations.find(q=>q.s.step===s.step);
    if(s.step<3466)eq(s.draw.eyes,other.s.draw.eyes);
    if(s.step<=3300)eq(s.source,other.s.source);
    (frames.live.equals(other.b.live)?same:different).push(s.step);
  }
  eq(same.filter(k=>k<=3300),[1824,1885,2076,3000,3001,3300]);
  assert(different.includes(3301));
  return {active:active.length,changed,same,different};
}

export async function check({result,store},verbose=false){
  const build=await candidate(),{api}=await engine(),nights={};
  try{
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode),ref=loadingBay(api,p),received=network(v,build);
      const q=nights[mode]={...control(v,p,ref),received};
      if(verbose)console.log('Night',JSON.stringify(q));
    }
    const comparison=pair(result);
    return {store,nights,comparison};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const result=await check(await open(process.argv[2]),true);
  console.log('Paired',JSON.stringify(result.comparison));
  console.log('Verified T5',hash(result));
}
