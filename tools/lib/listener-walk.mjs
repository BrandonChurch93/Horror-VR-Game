// Lead QA 14. Drive ordinary inputs from the Security office. No stand(),
// put(), forced wake or changes to a creature, hiding place or clock.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {loadWorld} from './world-node.mjs';
import {points} from './xr-walk-grid.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {blankIntent} from '../../src/game/input.js';
import {BODY_HZ as hz,BODY_PER_RULE as per,RULES_DT as dt} from '../../src/core/time.js';

const read=p=>JSON.parse(readFileSync(p));
const world=loadWorld('data',{losTable:false,keep:1500});
const {nav,sight}=world,sim=createSim(world),map=read('data/map.json'),rules=read('config/rules.json');
const free=new Uint8Array(readFileSync('data/free.u8')),blank=blankIntent();
const spawn=()=>makeBody({nav,sight,rules,map,free});
const cache=new Map(),strides=rules.player,wait=rules.wakes[0]*hz;
export const sha=b=>createHash('sha256').update(b).digest('hex');
export const hash=obj=>sha(JSON.stringify(obj));
export {hz,per,dt,nav,map,sim,rules,blank,wait,world};
assert.deepEqual([hz,per,dt,rules.dt,rules.listener.memory],[60,15,.25,.25,2.5]);
const cellSteps=nav.res*hz/strides.walk;
assert(Number.isInteger(cellSteps));
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
// Each row is [first body input (zero based), end exclusive, x direction,
// z direction, pace]. Generate a route once. Actually walk every sample.
export function pathTo(goal) {
  const key=goal.join(',');
  if(cache.has(key))return structuredClone(cache.get(key));
  const body=spawn(),cells=points(body,nav,goal);
  let {x,z}=body.state,k=0;
  const moves=[];
  for(const [a,b] of cells){
    const dx=Math.round((a-x)/nav.res),dz=Math.round((b-z)/nav.res);
    assert.equal(Math.abs(dx)+Math.abs(dz),1);
    const last=moves.at(-1);
    if(last && last[2]===dx && last[3]===dz)last[1]+=cellSteps;
    else moves.push([k,k+cellSteps,dx,dz,'walk']);
    k+=cellSteps;x=a;z=b;
  }
  const plan={seed:1,moves,look:[],actions:[],blank,at:goal,arrive:k,end:wait+hz*6};
  cache.set(key,plan);
  return structuredClone(plan);
}
export function look(plan,k,pos,aim,samples=30,pitch=0){
  const ang=Math.atan2(pos[0]-aim[0],pos[1]-aim[1]),b=spawn().state;
  const [,,prev=b.yaw,,up=b.pitch]=plan.look.at(-1)??[];
  const yaw=wrap(ang-prev);
  plan.look.push([k,k+samples,prev+yaw,yaw/samples,pitch,(pitch-up)/samples]);
}
// Encode the intent stream once so a page can consume exactly the same
// commands. Keep the command separate from any readback of the outcome.
export function program(plan){
  const {moves,look,actions,end}=plan;
  const ordered=rows=>rows.every(([a,b],j)=>a>=0 && b>a && b<=end &&
    Number.isInteger(a) && Number.isInteger(b) && (!j||rows[j-1][1]<=a));
  assert(ordered(moves)&&ordered(look));
  let yaw=spawn().state.yaw;
  const seq=[];
  for(let k=0;k<end;k++){
    const m=moves.find(([a,b])=>a<=k && k<b),l=look.find(([a,b])=>a<=k && k<b);
    const ang=l?.[3]??0,up=l?.[5]??0;
    yaw+=ang;
    const dx=m?.[2]??0,dz=m?.[3]??0,s=Math.sin(yaw),c=Math.cos(yaw);
    const command={...blank,flashlight:k<(plan.off??Infinity),move:[c*dx-s*dz,-s*dx-c*dz],turn:[ang,up],pace:m?.[4]??'walk'};
    for(const [at,what] of actions)if(at===k)command[what]=true;
    seq.push(command);
  }
  return seq;
}
export function play(plan,observe=()=>{},inspect=()=>{},before=()=>{}){
  const seq=program(plan),body=spawn(),b=body.state;
  const s=openSession({sim,nav,map,rules,body,seed:plan.seed,source:{read:v=>{before(v);return seq[v.steps];}}});
  assert.deepEqual([b.x,b.z],[map.start.x,map.start.y]);
  const n=s.night,c=n.C.find(e=>e.id==='listener');
  assert.equal(c.wakeAt,rules.wakes[0]);
  s.onStep((cues,told)=>observe({s,b,n,c,cues,told}));
  while(!s.over && b.steps<plan.end){
    const k=b.steps;
    s.step();
    if(b.steps===plan.arrive)assert(Math.hypot(b.x-plan.at[0],b.z-plan.at[1])<1e-7,'approach blocked');
    inspect({s,b,n,c,k,intent:seq[k]});
  }
  return {s,b,n,c,seq};
}

export const active=wait+(rules.wakeWait+rules.wakeTell)*hz;
export const meet=active+Math.round(rules.listener.memory*hz)+per;
export function corridor(delay){
  assert(Number.isInteger(delay)&&delay>=-per&&delay<=2*per);
  const p=pathTo([17,11.5]),stop=active+delay;
  p.moves.push([stop-3*hz/strides.run,stop,-1,0,'run']);
  const east=[21,11.5];
  look(p,p.arrive+hz,p.at,east,hz,-.22);
  look(p,meet-hz,[14,11.5],east,hz,-.56);
  p.end=active+6*hz;
  return p;
}

// A second pair. Same view, light, footsteps and final path in both
// visits. Only the cupboard use pulse is one rule tick later. Include
// a brief out-and-back step so the last heard footfall is still fresh
// when the Listener reaches the hide in the otherwise safe case.
export function cupboard(delay){
  assert([0,per].includes(delay));
  const p=pathTo([13.4,11.5]),run=3*hz/strides.run,stop=active+run;
  const ready=stop+hz,turn=ready+per+1,entry=ready+per;
  p.end=active+7*hz;
  p.moves.push([active,stop,-1,0,'run'],[ready-2,ready-1,-1,0,'run'],[ready-1,ready,1,0,'run']);
  const approach=[10.4,11.5],door=[10.45,10.5];
  look(p,p.arrive+hz,p.at,[21,11.5],hz,-.12);
  look(p,stop+per,approach,door,hz-per-1,-.28);
  p.actions.push([ready+delay,'use']);
  look(p,turn,door,[11.6,11.5],hz,-.44);
  // Explicit light command on the same sample, not the keyboard's
  // automatic turn or auto-off. The display is flat, not stereoscopic.
  p.off=entry+Math.ceil(strides.hideEnter/dt)*per;
  return p;
}

export function visit(offset){
  const hiding=offset==='early'||offset==='late';
  assert(hiding||['0','1','16'].includes(offset));
  if(hiding){
    const early=offset==='early',plan=cupboard(early?0:per),on=plan.off;
    const touch=on+2*per+1;
    const steps=early?[active+3*per,on-6*per,on-per,on+5,touch,touch+3*per]
      :[on+per+1,touch,touch+per,touch+2*per];
    return {plan,steps,hiding};
  }
  const plan=corridor(+offset);
  const steps=[meet-3*per+1,meet-per+1,meet,meet+1,meet+per+1,meet+2*per+1,meet+5*per+1];
  if(+offset===0)steps.push(meet+6*per+1);
  return {plan,steps,hiding};
}

// These pure observers are also installed in the isolated browser. These
// are samples from the session, not synthetic "heard" or "caught" events.
export function foot(b){
  return [b.steps,b.x,b.z,b.pace,b.phase,b.holding,b.yaw,b.pitch];
}
export function note(cues,told,s){
  const n=s.night,c=n.C.find(e=>e.id==='listener'),p=n.P,b=s.body.state;
  const result=n.done?{who:n.result.caughtBy,at:n.result.tCatch,while:n.result.catchWhile,reason:n.result.reason,end:n.result.endT}:null;
  return {t:n.t,step:b.steps,input:s.inputs.at(-1),
    guard:[p.node,p.px,p.py,p.hop??null],hidden:p.hidden,entering:p.entering,exit:p.exiting,
    flags:[!!n.F.mask,!!n.F.pa,n.F.water??[]],
    awake:c.awake,grace:c.graceUntil,at:n.posOf(c),node:c.node,goal:c.tgt??null,budget:c.budget,
    mode:c.mode,last:c.last,player:!!c.ep?.player,heardAt:c.heardAt,heardHide:c.heardHide,
    distance:c.dP,direct:c.eP,events:n.sounds,told,cues:cues.filter(o=>!['music','heartbeat','breath','creature','fault'].includes(o.what)),
    count:n.result.chases[c.i],result};
}
export function record(plan){
  const rows=[],feet=[];
  const {seq}=play(plan,({s,cues,told})=>rows.push(note(cues,told,s)),undefined,b=>feet.push(foot(b)));
  return {plan,commands:hash(seq),trace:{rows,feet}};
}
export function plain(v){
  return JSON.parse(JSON.stringify(v,(_,x)=>typeof x==='number'?+x.toFixed(7):x));
}
