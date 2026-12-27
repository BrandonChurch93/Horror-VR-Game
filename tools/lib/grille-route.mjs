// R770. Play from the title through the coat rail and Workshop, then
// try to reach the Riser cupboard. Check the sampled game and the
// displayed, interpolated positions separately. Never seek the clock.
// node tools/lib/grille-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,hash,map,rules,sim} from './listener-walk.mjs';
import {load} from './thaw-route.mjs';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';
import {distance} from './sally-route.mjs';
import {record,start} from './grille-input.mjs';
import {XR} from '../../src/xr/numbers.js';
export {load};

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const H=map.hides[9],inside=9,seed=19,quarter=Math.PI/2;
const dash={east:'run',look:true},stop={...dash,brake:292};
const quiet={alarm:true},brisk={...dash,brake:300,alarm:true};
// Options, first new hunt, catch, give-up, situation at contact.
// A failed grip is not the same as a death. Include the controls all
// the way to the next alert even when the guard is still outside.
const cases={
  run:[{pace:'run'},8400,8550],
  walk:[{pace:'walk'},8610,8730],
  sneak:[quiet],
  glance:[{...quiet,look:true}],
  sprint:[dash,9345,9690,null,'getting in'],
  forward:[{...dash,look:false},9345,9690,null,'getting in'],
  clean:[{...dash,grip:'clean'},9345,9690,null,'getting in'],
  earlier:[{...dash,pause:76},9420,9840,null,'hidden'],
  later:[{...dash,pause:77}],
  last:[stop,9345,9990,null,'hidden'],
  fewer:[{...stop,brake:296},9345,null,10245],
  heard:[{...stop,listen:2,alarm:true},9345,9990,null,'hidden'],
  missed:[{...stop,listen:3,alarm:true},9345,null,10245],
  direct:[{...stop,brake:296,grip:'clean'},9345,9945,null,'hidden'],
  brisk:[brisk,9345,null,10230],
  ahead:[{...brisk,look:false},9345,null,10230],
  short:[{...brisk,grip:'short'},9345,null,10230],
  open:[{...brisk,grip:'open'},9345,null,10230],
  stay:[{...brisk,exit:'short'},9345,null,10230],
  loose:[{...brisk,exit:'open'},9345,null,10230]
};
export const routes=Object.keys(cases);
const tick=k=>Math.ceil(k/per)*per+1;
const enterSteps=Math.ceil(rules.player.hideEnter*hz/per)*per;
const leaveSteps=(Math.ceil(rules.player.hideExit*hz/per)-1)*per;
eq([hz,per,enterSteps,leaveSteps,inside,stamp(H)],[60,15,75,45,9,['H10',48.95,12.5]]);
function stamp(h){return [h.code,h.x,h.y];}
function times(p){
  const m=p.marks;
  const use=p.grip==='clean'?m.firstPull:p.grip==='retry'?m.secondPull:Infinity;
  const enter=tick(use),hidden=enter+enterSteps;
  const push=p.alarm&&isFinite(hidden)&&p.exit==='push'?m.pushOut:Infinity;
  const exit=tick(push),free=exit+leaveSteps;
  return {use,enter,hidden,push,exit,free};
}

// Measure the actual hand against the resting handle along its normal.
// Letting go relaxes the spring; it does not complete a short stroke.
function handAt(q,p,t,log){
  const {b,way,row}=q,k=b.steps,m=p.marks;
  const w=way.state(),g=w.cur;
  eq(w.pulses,2+Number(k>=t.use)+Number(k>=t.push),'pulse at '+k);
  for(const name of ['first','second','probe','push']){
    const out=name==='probe'||name==='push';
    const j=['Grip','Under',out?'Out':'Pull','Open'].findIndex(x=>m[name+x]===k);
    if(j<0||out&&!isFinite(t.hidden))continue;
    const active=name==='first'||name==='probe'||(out?p.exit:p.grip)!=='open';
    const full=name==='first'?p.grip==='clean':name==='second'?p.grip!=='short':name==='push'&&p.exit!=='short';
    const need=out?.15:.20,travel=j===0?0:need+(j>=2&&full?.001:-.001);
    const held=active&&j!==3,paid=j===2&&active&&full;
    eq(row[p.hand].buttons[1],+held);
    if(paid)eq([w.last.code,w.last.mode,w.last.step],['H10',out?'out':'in',k-1]);
    if(b.phase==='free'||b.phase==='hidden'){
      eq([g.code,g.kind,g.mode,g.open,g.need,g.held,g.spent],['H10','shut',out?'out':'in',true,need,held,paid]);
      if(!out){
        eq(g.rest.map(round),[p.hand==='left'?49.13:48.77,1.05,12.1]);
        eq(g.way,[0,0,-1]);
      }
      const moved=g.way.reduce((sum,v,i)=>sum+v*(b.hand[i]-g.rest[i]),0);
      near(moved,travel);
      if(j!==3)near(g.d,held?Math.min(travel,need):0);
      if(j===0)near(Math.hypot(...g.rest.map((v,i)=>v-b.hand[i])),0);
    }else eq([b.phase,j],['entering',3]);
    log.push([name,j,k,round(travel*1000),g?round(g.d*1000):null,held,paid,w.pulses]);
  }
}

// Sound is sampled BEFORE the Listener advances. A footstep uses the
// two positions on their links; a hide emits at the spot's graph node.
// The hidden touch test instead uses dP AFTER the same tick's advance.
function sample(n,old,k,a){
  const c=n.C[2],s=n.sounds;
  eq(n.t*hz,k);assert(!n.F.mask&&!n.F.pa&&s.length<=1);
  const e=s[0],heard=c.heardAt===n.t;
  if(e){
    const foot=!!e.self;
    if(foot)eq(e.r,rules.listener['hear'+e.what[0].toUpperCase()+e.what.slice(1)]);
    else eq([e.hide,e.r,e.loud,n.P.hidden],[inside,rules.listener.hearSneak,false,inside]);
    const r=foot?distance(old,n.P):sim.dist(old.node,e.node);
    eq(heard,r<=e.r,'hearing at '+k);
    if(heard)eq([c.heardHide,e.byPlayer],[e.hide,true]);
    a.sounds.push([k,foot?e.what:H.code,round(r),e.r,heard]);
  }else eq(heard,false);
  if(a.modes.at(-1)?.[1]!==c.mode)a.modes.push([k,c.mode]);
  if(n.done||e?.hide===inside||[9420,9435,9975,9990].includes(k))
    a.contacts.push([k,c.mode,round(c.dP),round(c.eP),round(c.heardAt),c.heardHide,n.P.hidden]);
  if(n.done){
    eq([n.result.caughtBy,n.result.tCatch],['listener',n.t]);
    assert(n.t-c.heardAt<=rules.listener.memory);
    if(n.P.hidden>=0){eq(c.heardHide,inside);assert(c.dP<=1.2);}
    else if(n.P.entering>0)assert(c.dP<=rules.listener.touch);
    else assert(c.eP<=rules.listener.touch&&c.dP<=rules.listener.touch+1.2);
  }
}

export async function trace(pool,hand,key,show){
  assert(Object.hasOwn(cases,key));
  const [opts,hunt=null,caught=null,giveup=null,contact=null]=cases[key];
  const p=record(hand,opts),m=p.marks,t=times(p),end=caught?caught+1:m.end;
  const page=panel(),{tablet}=page,handLog=[],poses=[],path=[],ears=[],travel={},checks=[];
  const a={sounds:[],modes:[],contacts:[]};
  let old,prev,heading,closest,door=null,metres=0,drift=0,last,atCatch=null;
  function each(q){
    const {b,session:s}=q,k=b.steps,n=s.night,c=n.C[2];
    if(k>=p.before.resultUp)page.log(q);
    if(k>=start-per&&k%per===1){
      if(k>start)sample(n,old,k-1,a);
      old={node:c.node,tgt:c.tgt,budget:c.budget,px:c.px,py:c.py};
    }
    if(k<start)return;
    const j=n.jobs[0],phase=k<t.enter?'free':k<t.hidden?'entering':k<t.exit?'hidden':k<t.free?'exiting':'free';
    const leg=p.legs.find(v=>k>=v.start&&k<=v.end);
    eq([b.phase,b.hidden,b.pace,b.holding,b.torch],[phase,phase==='free'?-1:inside,leg?leg.speed:'still',-1,false],key+' '+k);
    if(k===start){
      eq([c.mode,c.heardAt,c.heardHide,j.code,j.prog,j.fixedAt,n.hideOpen[4],n.hideOpen[9]],['patrol',52,-1,'J3',5,134,0,1]);
      near(b.x,40.2);near(b.z,1);near(diff(b.yaw,0),0);
    }
    if(leg){
      const u=(k-leg.start+1)/(leg.end-leg.start+1);
      drift=Math.max(drift,Math.hypot(b.x-leg.x-u*(leg.u-leg.x),b.z-leg.z-u*(leg.v-leg.z)));
      assert(drift<1e-7,leg.name+' '+k+' '+drift);
      travel[b.pace]=(travel[b.pace]??0)+1;
    }
    // The player can turn their head even if the grip did nothing.
    // These YXZ poses have zero roll. Strip measured tracking yaw
    // before comparing rig motion to the actual right stick, step by step.
    const row=p.rows[q.at],rigYaw=b.yaw-2*Math.atan2(row.head[4],row.head[6]);
    if(k>start&&k<t.enter){
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?rules.player[b.pace]/hz:0);metres+=d;
      near(diff(rigYaw,heading),-row.right.axes[2]*XR.turn.smooth*Math.PI/(180*hz));
    }
    if(k===m.view)near(diff(b.yaw,p.look?quarter:-quarter),0);
    if(k===m.stop)near(diff(b.yaw,Math.PI),0);
    if(k>=t.enter&&k<t.hidden){
      const f=Math.min(1,(k-t.enter+1)/(rules.player.hideEnter*hz));
      near(b.x,2936/hz+(H.x-2936/hz)*f);near(b.z,700/hz+(H.y-700/hz)*f);
    }else if(k>=t.hidden){
      const f=Math.min(1,Math.max(0,(k-t.exit+1)/leaveSteps));
      near(b.x,H.x+(H.ex-H.x)*f);near(b.z,H.y+(H.ey-H.y)*f);
    }
    const actor=s.creature(2,0),d=Math.hypot(b.x-actor.x,b.z-actor.z);
    if(!closest||d<closest[0])closest=[d,k,b.phase,actor.mode];
    if(n.done)atCatch=n.result.catchWhile;
    path.push([round(b.x),round(b.z),b.phase,b.pace]);
    poses.push([b.yaw,b.pitch]);ears.push([actor.x,actor.z,actor.mode,c.heardAt,c.heardHide,c.dP,c.eP]);
    prev=[b.x,b.z];heading=rigYaw;
  }
  function see(q){
    const {b,things,session:s,fix}=q,k=b.steps;
    if(k===8041||k===8118||k===start){
      const lamp=things.tellLight().tells.find(t=>t.code==='J3'),j=s.night.jobs[0];
      eq([j.fixedAt,j.prog,s.night.F.haze,lamp.set,lamp.colour,fix.state().pieces.J3.broken],
        [134,5,false,'#30d060','#30d060',false]);
      if(k===8118)eq(tablet.words().lines,['1:07 AM    Camera 1 of 9: Lobby','Nothing broken right now.']);
      checks.push(k);
    }
    if(k<start)return;
    handAt(q,p,t,handLog);
    if(!door&&b.z>=10-1e-8){
      const leaf=things.leaves().find(l=>l.code==='D3');
      eq([leaf.shown,leaf.x,leaf.push,leaf.degrees],[true,36,0,[180,180]]);
      near(b.x,36);near(b.z,10);assert(leaf.hinges[0]<b.x&&leaf.hinges[1]>b.x);
      door=[k,round(b.x),round(b.z),leaf.degrees];
    }
    if(k===end){
      eq([!!s.over,b.tablet,tablet.group.visible],[!!caught,false,false]);
      last=[k,b.phase,round(b.x),round(b.z),q.way.state().pulses];
      eq(s.night.jobs.map(j=>[j.code,j.prog,j.fixedAt]),[['J3',5,134],...(end>17115?[['J6',0,-1]]:[])]);
    }
    show?.(q,p,key,t);
  }
  const r=await visit(pool,p,hand,see,each,{seed,tablet,second:{after:start,code:H.code}});
  eq(checks,[8041,8118,start]);eq(path.length,end-start+1);
  eq([r.seed,r.steps,r.grabs,r.throws,r.holding],[seed,end,[],[],-1]);
  if(end>=m.lane)assert(door);
  const changes=[[t.enter,'entering'],[t.hidden,'hidden'],[t.exit,'exiting'],[t.free,'free']].filter(([k])=>k<=end);
  eq(r.changes,[[3271,'entering'],[3346,'hidden'],[4771,'exiting'],[4816,'free'],...changes]);
  const uses=[t.use,t.push].filter(k=>k<=end);
  eq(r.uses.filter(k=>k>start),uses);eq(handLog.filter(v=>v[6]).map(v=>v[2]),uses);
  const events=r.beats.flatMap(b=>b.told.filter(e=>e.type!=='aware').map(e=>[b.step,e.type,e.who??e.job??e.hide??null]));
  const expected=[[1800,'wake','listener'],[1800,'break','J3'],[3090,'hunt','listener'],[3345,'hide','H21'],
    [3855,'giveup','listener'],[4815,'unhide',null],[8040,'fixed','J3']];
  if(hunt)expected.push([hunt,'hunt','listener']);
  if(t.hidden<=end)expected.push([t.hidden-1,'hide',H.code]);
  if(giveup)expected.push([giveup,'giveup','listener']);
  if(caught)expected.push([caught,'caught','listener']);
  if(end>17115)expected.push([16200,'wake','lamp'],[17115,'break','J6']);
  if(t.free<=end)expected.push([t.free-1,'unhide',null]);
  eq(events,expected.sort((a,b)=>a[0]-b[0]));
  if(caught){
    eq([r.result.reason,r.result.endT,r.result.caughtBy,r.result.jobsFixed,r.result.faultsAtEnd],['caught',caught/hz,'listener',1,[]]);
    if(contact)eq(atCatch,contact);
    eq(r.beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  const pages=page.record(),reads=pages.reads.filter((v,i,list)=>!i||v[0]!==list[i-1][0]+1||
    v[4]!==list[i-1][4]||v[5][1]!==list[i-1][5][1]).map(v=>[v[0],v[1],v[4],v[5][1]]);
  const clear='Nothing broken right now.',next='Broken: Motion sensor (Armour hall)',place=isFinite(t.hidden)?'hidden':'free';
  const alarm=end>17115;
  eq(reads,[[p.before.resultUp,'free','1:07 AM',clear],...(alarm?
    [[17057,place,'2:22 AM',clear],[17116,place,'2:22 AM',next],[17161,place,'2:23 AM',next]]:[])]);
  eq(pages.reads.length,31+(alarm?121:0));
  const first=a.sounds.find(v=>v[4])??null,latch=a.sounds.find(v=>v[1]===H.code)??null;
  eq(first?.[0]??null,hunt);eq(latch?.[0]??null,t.hidden<=end?t.hidden-1:null);
  const loc=p.legs.find(l=>l.name==='east'),startRun=loc&&loc.speed==='run'&&loc.start<=end?loc.start:null;
  const feet=a.sounds.filter(v=>v[1]!==H.code);
  return {hand,key,steps:end,frames:r.frames,prefix:p.prefix,checks,door,changes,uses,handLog,travel,
    metres:round(metres),driftMm:round(drift*1000),closest:[round(closest[0]),...closest.slice(1)],startRun,last,
    first,firstRun:feet.find(v=>v[1]==='run')??null,lastHeard:feet.filter(v=>v[4]).at(-1)??null,latch,
    modes:a.modes,contacts:a.contacts,samples:hash(a.sounds),footsteps:hash(feet),reads,pages:hash(pages),
    events,caught,atCatch,input:p.commands,pad:r.inputs,body:r.body,rules:r.rules,display:r.display,
    path:hash(path),approach:hash(path.slice(0,m.stop-start+1)),gaze:hash(poses),actor:hash(ears),proof:hash(r)};
}

function pairs(run){
  for(const [a,b] of [['sneak','glance'],['brisk','ahead'],['sprint','forward'],['short','open'],['stay','loose']]){
    for(const f of ['steps','path','events','actor','uses','door','samples','reads','changes','last','rules'])
      eq(run[a][f],run[b][f],a+' '+b+' '+f);
    if(['glance','ahead','forward'].includes(b))assert(run[a].gaze!==run[b].gaze);
    else assert(run[a].input!==run[b].input);
  }
  const {heard,missed,last,fewer,direct,earlier,later,brisk,short}=run;
  eq(heard.approach,missed.approach);eq(heard.footsteps,missed.footsteps);
  eq([heard.uses[0],missed.uses[0]],[9900,9901]);
  eq(heard.latch,[9975,'H10',2.5,2.5,true]);eq(missed.latch,[9990,'H10',2.89,2.5,false]);
  eq(heard.contacts.at(-1),[9990,'hunt',.818001,.818001,166.25,9,9]);
  eq(last.travel.run-fewer.travel.run,1);eq(fewer.travel.sneak-last.travel.sneak,4);
  eq([last.caught,fewer.caught,direct.caught],[9990,null,9945]);
  eq([earlier.startRun,later.startRun],[9420,9421]);
  eq(earlier.firstRun,[9420,'run',19.600953,20,true]);eq(later.firstRun,[9435,'run',20.986827,20,false]);
  eq(earlier.changes,later.changes);
  eq(brisk.closest,[.800076,11995,'hidden','patrol']);eq(short.closest,[.028086,11984,'free','patrol']);
  eq(brisk.last,[17385,'free',48.95,11.65,4]);eq(run.stay.last,[17385,'hidden',48.95,12.5,3]);
  eq([short.uses,short.changes,short.caught],[[],[],null]);
  eq(brisk.footsteps,short.footsteps);eq(run.sneak.metres,brisk.metres);
}
export const shared=['steps','frames','checks','door','changes','uses','handLog','travel','metres','driftMm','closest',
  'startRun','last','first','firstRun','lastHeard','latch','modes','contacts','samples','footsteps','reads','events',
  'caught','atCatch','path','approach','gaze','actor','rules'];
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',...keys]=process.argv.slice(2),all=!keys.length||keys[0]==='all';
  const pool=await load(),answers=[];
  for(const hand of which==='both'?['left','right']:[which]){
    const run={};
    for(const key of all?routes:keys){
      console.log('Start',hand,key);
      const result=run[key]=await trace(pool,hand,key);
      answers.push(result);console.log('Route',hand,key,hash(result),JSON.stringify(result));
    }
    if(all)pairs(run);
  }
  if(which==='both')for(const a of answers.filter(o=>o.hand==='left')){
    const b=answers.find(o=>o.hand==='right'&&o.key===a.key);
    for(const f of shared)eq(a[f],b[f],a.key+' '+f);
    assert(a.pad!==b.pad);
  }
  console.log('Routes',answers.length,hash(answers),'assets',hash(pool.assets));
}
