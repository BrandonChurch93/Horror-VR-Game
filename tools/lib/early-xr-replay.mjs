// R489. How long can the retreat stay at half stick on this one route?
// node tools/lib/early-xr-replay.mjs [--match R486_NEAR R488_TENT VISIT]
// From a checkout, drive the same real controllers, body, hand contacts
// and session as R488, starting at the title for every trial. No renderer.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {routes,encodeNear} from './early-xr-route.mjs';
import {playNight,visit} from './night-xr-tape.mjs';
import {hash,hz,per,dt,nav,rules,sim} from './listener-walk.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const id=nav.hides.findIndex(h=>h.code==='H23'),stall=nav.hides[id].node;
const amounts=[1,3,5,7,9,11,13,15];

// 15 half-speed steps and 36 at full stick, or replace pairs of half
// steps with single walks. Keep the first step and the stand click.
// The request goes through the same read boundary. A zero-length wait
// must not add an input read between the squeeze and the release.
export function variation(set,sneak){
  assert(amounts.includes(sneak));
  const {early,late,adjusted,back,request,pending}=set;
  const saved=(15-sneak)/2,walk=36+saved;
  eq(sneak*rules.player.sneak+walk*rules.player.walk,hz*1.45);
  const list=early.slice();
  if(sneak!==1){
    list[adjusted]={...late[adjusted],n:sneak-1};
    list[back]={...late[back],n:walk};
  }
  const signal=list.slice(3,request+1).reduce((n,r)=>n+r.n,0);
  eq(signal,22834-saved);
  const wait=(per-signal%per)%per;
  if(wait)list[pending]={...list[pending],n:wait};
  else list.splice(pending,1);
  if(sneak===1)eq(list,early);
  if(sneak===15)eq(list.slice(0,late.length),late);
  return {list,sneak,walk,signal,wait};
}

export function sight(entry,prior,now){
  const {actor,awake,step,at,lit,mode}=entry;
  eq([entry.code,entry.stall,prior.time,prior.step,now.time,now.step],['H23',stall,at-dt,step-per,at,step]);
  eq(prior.actors[0].slice(0,5),['statue',awake,mode,actor,-1]);
  const distance=sim.eu(actor,stall),clear=sim.los(actor,stall);
  const radius=lit?rules.statue.seeLit:rules.statue.seeDark;
  const seen=awake&&distance<=radius&&clear;
  const found=now.events.filter(e=>e.type==='found'&&e.who==='statue');
  eq(found,seen?[{type:'found',who:'statue',hide:'H23',how:'saw you get in'}]:[]);
  const after=now.actors[0];
  eq([after[0],after[2],after[4]],['statue',seen?'open':'patrol',seen?id:-1]);
  eq([lit,awake,mode,clear,radius],[false,true,'patrol',true,8]);
  return {...entry,metres:round(distance),radius,clear,seen,after:after[3]};
}

// Record knowledge after each rule update and the position just
// before entry. The first draw in cover uses the later position.
export async function trace(set,trial,v){
  const {list,sneak,walk,wait,signal}=trial;
  const ticks=[],entries=[],moves=[];
  const result=await playNight(set.tape,list,v,{
    entry:e=>entries.push(e),tick:t=>ticks.push(t),
    batch:b=>{if(b.step>=22563&&b.step<=22921)moves.push(b);}
  });
  const {steps,fixed,covers,used,end,seen}=result;
  const knowledge=ticks.map(({time,step,actors})=>({time,step,actors}));
  if(v?.mode==='early')eq(hash(v.knowledge),hash(knowledge),'different creature decisions');
  if(v?.mode==='tent'){
    // R488 only sampled this shorter list after the keypad repair.
    const part=knowledge.slice(v.beats.findIndex(b=>b.step+1===v.knowledge[0].step));
    eq(v.knowledge,part.map(({time:t,step,actors})=>({t,step,
      actors:actors.map(([id,,,node,...k])=>[id,...k,node])})));
  }
  eq([ticks.length,result.ticks,steps],[Math.ceil(steps/per),ticks.length,ticks.at(-1).step]);
  const at=t=>ticks[t/dt],accept=signal+wait+1;
  eq(moves.find(b=>b.pulses===3).step,signal);
  eq(moves.find(b=>b.phase==='entering').step,accept);
  eq(ticks.filter(t=>t.input.hide===id).map(t=>t.step),[accept]);
  const e=entries.find(p=>p.code==='H23'),w=sight(e,at(e.at-dt),at(e.at));
  eq(e.step,accept+Math.ceil(rules.player.hideEnter/dt)*per);
  eq(covers.slice(0,2),[[52.25,'hide','H7'],[e.at,'hide','H23']]);
  const first=moves[0],back=moves.find(b=>b.i===(sneak?set.back:set.near.standing));
  eq([first.step,first.t,first.torch,back.pace,round(back.z),round(back.x)],[22563,376,false,'walk',37.5,37.9]);
  const metres=round(back.z-first.z);
  if(sneak){
    eq([moves[1].step,moves[1].crouch,moves[1].pace,metres,back.step-first.step],
      [22564,false,'sneak',1.45,sneak+walk]);
    eq(moves.filter(b=>b.step>first.step&&b.i<=set.back).map(b=>b.pace),
      ['sneak',sneak===1?'walk':'sneak','walk']);
  }else eq([metres,back.step-first.step],[1.2,36]);
  const feet=ticks.filter(t=>t.time>376&&t.time<e.at).flatMap(t=>
    t.sounds.filter(s=>s.what==='steps').map(s=>[t.time,s.pace,s.x,s.z,s.wet]));
  assert(feet.length&&feet.every(([,pace,,,wet])=>!wet&&['sneak','walk'].includes(pace)));
  const decision=end.result;
  eq([decision.win,decision.caughtBy,decision.reason,decision.bumps],
    [!w.seen,w.seen?'statue':null,w.seen?'caught':'dawn',0]);
  eq(fixed,[[46,'fixed','J1'],[376,'fixed','J12'],...(!w.seen?[[618.75,'fixed','J6']]:[])]);
  eq([decision.endT,end.player.hidden,covers.at(-1)[0]],w.seen?[384,'H23',382]:[rules.night-dt,'H12',658]);
  const summary={sneak,walk,metres,signal,wait,accept,entry:e.step,at:e.at,node:e.actor,
    distance:w.metres,seen:w.seen,used,steps,ticks:ticks.length,reason:decision.reason,
    track:hash(seen),inputs:hash(list.slice(0,used)),knowledge:hash(knowledge)};
  return {summary,witness:w,feet,entries,fixed,covers,decision,at};
}

export async function compare(visits){
  const set=routes(),[a,b,v]=visits??[];
  if(visits)eq(encodeNear(a,b),set.near);
  const old=await trace(set,{list:set.standing,sneak:0,walk:36,signal:22819,wait:11},b);
  const fast=await trace(set,variation(set,1),v);
  const slow=await trace(set,variation(set,15),a);
  eq(old.witness,fast.witness);
  eq([fast.witness.actor,slow.witness.actor],[7428,7427]);
  eq([fast.witness.after,fast.witness.at+dt],[slow.witness.actor,slow.witness.at]);
  for(let t=376;t<=381.75;t+=dt){
    eq(fast.at(t).actors[0],slow.at(t).actors[0],'Statue on the way to the stall at '+t);
  }
  eq(fast.feet.map(f=>f[1]),[...Array(6).fill('walk'),'sneak','sneak']);
  eq(slow.feet.map(f=>f[1]),['sneak',...Array(6).fill('walk'),'sneak','sneak','sneak']);
  return {set,old,fast,slow};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,...paths]=process.argv.slice(2);
  assert((!mode&&!paths.length)||(mode==='--match'&&paths.length===3));
  const {set,old,fast,slow}=await compare(mode?paths.map(visit):null);
  const show=t=>console.log('Retreat',JSON.stringify(t.summary));
  show(old);
  for(const n of amounts){
    const r=n===1?fast:n===15?slow:await trace(set,variation(set,n));
    show(r);
    eq([r.witness,r.decision],n<=7?[fast.witness,fast.decision]:[slow.witness,slow.decision]);
  }
}
