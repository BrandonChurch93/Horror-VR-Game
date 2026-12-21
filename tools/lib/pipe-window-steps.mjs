// Response checks for the first fault. No browser, made-up sound event or
// position assignment. Each case replays the whole night from the office.
//   node tools/lib/pipe-window-steps.mjs [--edge]
import assert from 'node:assert/strict';
import {BODY_HZ as hz,BODY_PER_RULE as period} from '../../src/core/time.js';
import {planFor} from './pipe-window-plans.mjs';
import {replay,reading,rules} from './pipe-window-replay.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const responses=[],footsteps=[];
const byTime=(a,b)=>a[0]-b[0];
const distance=({listener:{at:[x,z]},pose})=>Math.hypot(x-pose[0],z-pose[1]);
const end=r=>({body:r.poses.length,t:r.finish.t,who:r.finish.result?.caughtBy??null,
  action:r.finish.result?.catchWhile??null,trace:r.hashes.beats});
const plan=planFor('flee'),run=replay(plan),press=run.uses[0];
eq([press.k,press.focus,reading(run).hidden,run.finish.over],[2518,'H15',43.25,false]);
const unchanged=plan.events.filter(e=>e[2]!=='KeyE');
const before=r=>r.poses.slice(0,press.k);
const edge=process.argv[2]==='--edge';
eq(process.argv.length,edge?3:2);
const waits=edge?Array.from({length:hz+1},(_,i)=>i):[0,6,15,30,45,60];
for(const wait of waits){
  // Move ONLY the key-down/key-up pair. Keep the six more running steps
  // after the first prompt, even when the key no longer falls among them.
  const events=plan.events.map(([k,op,v])=>[k+(v==='KeyE'?wait:0),op,v]).sort(byTime);
  eq(events.filter(e=>e[2]!=='KeyE'),unchanged);
  const r=wait?replay({...plan,events}):run,u=r.uses[0],state=reading(r);
  eq(before(r),before(run));eq(u.k,press.k+wait);
  eq(r.inputs.filter(q=>q[2]!=='KeyE'),run.inputs.filter(q=>q[2]!=='KeyE'));
  const up=r.inputs.filter(v=>v[2]==='KeyE'&&v[1]==='keyup');
  eq(up.map(q=>q[0]),[u.k+6]);
  responses.push({delay:wait/hz,pressed:u.k,offered:u.focus==='H15'&&u.bodyPrompt===press.bodyPrompt,
    entering:r.beats.find(b=>b.entering>0)?.t??null,hidden:state.hidden,...end(r)});
}

if(edge){
  // The rules sample the body only once per period. Detect every
  // transition; do not infer monotonicity from sparse endpoints.
  const intervals=[];
  for(const row of responses){
    assert(row.offered&&row.entering!==null);
    if(row.who)eq(row.who,'listener');
    else eq([row.body,row.t],[run.poses.length,run.finish.t]);
    const prev=intervals.at(-1);
    if(!prev||prev.who!==row.who||prev.t!==row.t||prev.entering!==row.entering)
      intervals.push({first:row.pressed,last:row.pressed,entering:row.entering,who:row.who,t:row.t});
    else prev.last=row.pressed;
  }
  const flips=responses.filter((b,i)=>i&&responses[i-1].who!==b.who);
  assert(flips.length>0);
  console.log('EDGE',digest(responses),JSON.stringify({hz,period,intervals,flips}));
  process.exitCode=0;
}else{

const quiet=planFor('quiet'),rest=replay(quiet);
const base=reading(rest);
eq([base.fixed,base.over,base.t,base.water],[85,false,105.25,[]]);
const turn=quiet.events.at(-1)[0];
const stepPlan=(start,count,soft)=>{
  assert(start>turn&&start%period===0);
  const move=[[start,'down','KeyW'],[start+count,'up','KeyW']];
  if(soft)move.push([start,'down','KeyZ'],[start+count,'up','KeyZ']);
  return {...quiet,events:[...quiet.events,...move].sort(byTime)};
};
function after(r,start,count,kind){
  const keyAt=start/hz,b=r.beats.filter(q=>q.t>=keyAt),nearest=b.reduce((p,q)=>distance(p)<distance(q)?p:q);
  const h=b.filter(q=>q.listener.heard>=keyAt);
  const i=r.poses[start-1],j=r.poses[Math.min(start+count,r.poses.length)-1];
  const d=Math.hypot(i.pose[0]-j.pose[0],i.pose[1]-j.pose[1]);
  eq(r.finish.faults[0].fixedAt,base.fixed);
  eq(r.poses.slice(0,start),rest.poses.slice(0,start));
  eq(r.beats.slice(0,start/period),rest.beats.slice(0,start/period));
  if(count)assert(d>0);
  return {kind,keyAt,count,moved:d,nearest:distance(nearest),at:nearest.t,
    lastAtPass:nearest.listener.heard,firstHeard:h[0]?.t??null,...end(r)};
}
// The walking and sneaking cases ask for the same displacement. Whether
// that much motion actually occurs, or is cut short, is measured above.
const start=88*hz,slow=period*rules.player.walk/rules.player.sneak;
assert(Number.isInteger(slow));
footsteps.push(after(rest,start,0,'still'));
for(const s of [start,89*hz,92*hz,100*hz]){
  for(const [type,steps] of [['walk',period],['sneak',slow]]){
    const r=replay(stepPlan(s,steps,type==='sneak'));
    footsteps.push(after(r,s,steps,type));
  }
}
const all={responses,footsteps};
console.log('TREE',JSON.stringify(responses));
console.log('WHEEL',JSON.stringify(footsteps));
console.log('Same start and controls checked.',digest(all));
}
