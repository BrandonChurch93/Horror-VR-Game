// R474. No changes to the fixed nine QA 15 catches. Find a pair of
// consecutive ordinary nights, then replay the same Security office walk.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {script,reference,listen,foot,hz,per,rules,plain,hash,keySteps,map,fromLogs} from './catch-routes.mjs';
import {nav,world,sim,play} from './listener-walk.mjs';
import {contact} from './catch-review.mjs';
import {runs,schedule} from './statue-restart-route.mjs';
export {runs};

const eq=assert.deepEqual,control=reference(4);
const listener=k=>sim.openNight(rules,null,k).order[0]===2;
export const seed=Array.from({length:control.meta.seed},(_,i)=>i).find(i=>listener(i)&&listener(i+1));
export const next=seed+1,hit=contact('listener'),cut=keySteps.cut,report=keySteps.return;
export const stop=control.meta.body,wake=control.meta.wake*hz+1,hunt=wake+rules.wakeTell*hz;
const {plan,after}=script(4),{arrive,look}=plan,aim=look.at(-1)[1];
export const [sprint,halt]=plan.moves.at(-1);
eq([seed,next,control.meta.who,control.meta.room,control.meta.batches,stop,wake,hunt,hit,cut,report],
  [3,4,'listener','storage',223,3331,3001,3301,27,84,180]);
eq([sprint,halt,arrive,aim],[3282,3318,1725,1786]);
eq(plan.moves.at(-1).slice(2),[1,0,'run']);

// The final movement input and the last rules-level footstep are NOT
// simultaneous. The rules consume the intervening walk on their own tick.
export function facts(s){
  const n=s.night,c=n.C[2],b=s.body.state;
  return [b.steps,n.t,c.awake,c.mode,c.graceUntil,!!b.torch,!!n.P.flash,!!n.roomLitEff(s.R.storage),
    c.heardAt,c.last,!!c.loud,n.P.node,n.P.mode,c.heardHide,s.creature(2,1).heard];
}
export function sounds(cues,told,s){
  return {facts:facts(s),steps:cues.filter(q=>q.what==='steps'&&q.pace==='run'),
    events:told.filter(q=>q.who==='listener'&&['hunt','caught'].includes(q.type))};
}
// The first night keeps the standard lamp. On both second-night walks,
// remove its page-seeded cookie and dust at the same two intervals.
// Input numbers start at zero. Pictures are taken AFTER the body step.
export const windows=[[wake-1-2*per,wake-1+6*per],[hunt-1-2*per,stop-1]];
export const dark=k=>windows.some(([a,b])=>k>a&&k<=b);
const free=new Uint8Array(readFileSync('data/free.u8'));
function walk(id,off){
  const a=structuredClone(plan);a.seed=id;
  const raw={feet:[],rows:[]},rates=[];
  const run=play(a,({s,cues,told})=>{
    raw.rows.push(listen(cues,told,s));rates.push(sounds(cues,told,s));
  },undefined,b=>raw.feet.push(foot(b)));
  const seq=run.seq.slice(0,run.b.steps),trace=plain(raw);
  eq(seq,control.seq);eq(trace,control.trace);eq(fromLogs(trace,'listener').caught,control.meta.caught);
  eq([run.s.state().player.room,run.n.result.caughtBy,run.n.result.catchWhile],['storage','listener','travel']);
  const meta={...control.meta,seed:id,plan:a,order:run.s.state().order,after};
  const positions=[];
  if(off)for(const [i,v] of seq.entries())if(dark(i+1))v.flashlight=false;
  const body=makeBody({nav,sight:world.sight,map,rules,free}),steps=[],feet=[],rows=[];
  const s=openSession({map,nav,sim,body,rules,seed:id,source:{
    read(b){feet.push(foot(b));return seq[b.steps];}
  }});
  s.onStep((c,t,v)=>{rows.push(listen(c,t,v));steps.push(sounds(c,t,v));});
  while(!s.over&&body.state.steps<seq.length){
    s.step();
    const b=body.state;
    positions.push([+b.x.toFixed(3),+b.z.toFixed(3),b.eye]);
  }
  eq(plain({feet,rows}),trace);
  eq([s.night.result.caughtBy,s.night.t,body.state.steps],['listener',meta.caught,stop]);
  eq(positions.at(-1),[...after,rules.hand.eye]);
  for(const [j,v] of steps.entries()){
    const t=v.facts,beam=!off||!dark(t[0]);
    const expected=structuredClone(rates[j]);expected.facts[5]=expected.facts[6]=beam;
    eq(v,expected);
  }
  eq(steps.find(v=>v.facts[2]).facts[0]+1,wake);
  eq(steps.find(v=>v.facts[3]==='hunt').facts[0]+1,hunt);
  eq(steps.flatMap(v=>v.events),[{type:'hunt',who:'listener'},{type:'caught',who:'listener'}]);
  eq(steps.filter(v=>v.steps.length).map(({facts:t,steps})=>[t[1],steps.length,steps[0].x]),
    [[54.75,1,26],[55,1,27],[55.25,1,28],[55.5,1,28.2]]);
  eq(steps.filter(v=>v.facts[8]>=0).map(({facts:t})=>[t[1],t[8],t[9],t[10],t[11],t[14]]),
    [[55,55,822,true,822,822],[55.25,55.25,824,true,824,824],[55.5,55.5,824,true,824,824]]);
  return {meta:{...meta,commands:hash(seq)},seq,trace,lights:steps,positions};
}
export const first=walk(seed,false),again=walk(next,true);
export const commands=[first,again].map(v=>hash(v.seq));
eq(control.meta.commands,commands[0]);assert.notEqual(...commands);
eq(first.positions,again.positions);assert.notDeepEqual(first.meta.order,again.meta.order);
const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const closing=[report-1,report,report+1,report+2];
export const intro=[-2*per,-per,-1,...span(0,cut+1),...closing];
export const leadPhotos=[-per,hit,cut-1,cut,report+2],base=stop+intro.at(-1);
export const samples=[1,arrive,aim,aim+per,windows[0][0],windows[0][0]+1,wake-1,wake,wake+1,
  wake+per,wake+2*per,wake+4*per,windows[0][1],windows[0][1]+1,hunt-hz,windows[1][0],windows[1][0]+1,
  ...span(sprint-1,stop+cut+1),...closing.map(k=>stop+k)];
export const photos=[wake-1,wake,wake+hz,windows[1][0],sprint,hunt-1,hunt,hunt+per,
  stop-8,stop-1,stop,stop+hit,stop+cut-1,stop+cut];
export const ticks=schedule(intro.map(k=>stop+k),leadPhotos.map(k=>stop+k));
export const follow=schedule(samples,photos);
export const grid=[...ticks,...follow.map(([k,f])=>[base+k,f])];
eq(photos.filter(dark),[3000,3001,3061,3282,3300,3301,3316,3323,3330]);
for(const [points,shots] of [[intro,leadPhotos],[samples,photos]]){
  assert(points.every((k,i)=>!i||points[i-1]<k));assert(shots.every(k=>points.includes(k)));
}
if(fileURLToPath(import.meta.url)===resolve(process.argv[1]??'')){
  for(const v of [first,again]){
    console.log('Office to Storage',v.meta.seed,v.meta.order,v.meta.distance,v.trace.feet.length,
      v.trace.rows.length,v.meta.caught,hash(v.trace),hash(v.seq),runs(v.seq).length);
    console.log('Sprint and hearing',JSON.stringify(v.lights.filter(t=>t.steps.length)));
  }
  console.log('Beam off [start,end) inputs',windows,'samples',samples.length,'displays',grid.length,
    'full',grid.filter(x=>x[1]).length,'photos',photos.length,'command changes',
    again.seq.filter((x,k)=>x.flashlight!==first.seq[k].flashlight).length);
}
