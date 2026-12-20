// R474, Loading dock. Two ordinary office starts. Take the walk again
// after a real report, or wait on a clean title for the same displays.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {reference,listen,foot,hz,per,rules,plain,hash,keySteps,map} from './catch-routes.mjs';
import {nav,world,sim} from './listener-walk.mjs';
import {contact} from './catch-review.mjs';
import {runs,schedule} from './statue-restart-route.mjs';
export {runs};

const eq=assert.deepEqual;
export const seed=11,next=seed+1,hit=contact('lamp'),cut=keySteps.cut,report=keySteps.return;
const ref=reference(seed),control=reference(next);
export const stop=ref.meta.body,wake=ref.meta.wake*hz+1,hunt=wake+rules.wakeTell*hz;
const {arrive,look}=ref.meta.plan,aim=look.at(-1)[1];
eq([ref.meta.who,ref.meta.room,ref.meta.batches,ref.meta.caught,stop,wake,hunt,hit,cut,report],
  ['lamp','dock',227,56.5,3391,3001,3301,27,84,180]);
eq(control.seq,ref.seq);eq(control.trace,ref.trace);
eq(control.meta.order[0],'lamp');assert.notDeepEqual(control.meta.order,ref.meta.order);

// Body inputs count from zero, samples are taken *after* the step. One
// window straddles the wake; the other is inside the creature's own light.
// Require the original feet, AI motion, phases, scream and loss in both.
export const windows=[[wake-1-2*per,wake-1+6*per],[hunt-1+2*per,stop-1-per]];
export const dark=k=>windows.some(([lo,hi])=>k>lo&&k<=hi);
export function facts(s){
  const n=s.night,c=n.C[1],b=s.body.state;
  return [b.steps,n.t,c.awake,c.mode,c.graceUntil,!!b.torch,!!n.P.flash,!!c.sees,!!n.roomLitEff(s.R.dock)];
}
const free=new Uint8Array(readFileSync('data/free.u8'));
function play({meta,seq:original,trace:expected},off){
  const seq=structuredClone(original),feet=[],rows=[],lights=[];
  if(off)for(const [i,v] of seq.entries())if(dark(i+1))v.flashlight=false;
  const body=makeBody({nav,sight:world.sight,map,rules,free});
  const s=openSession({map,nav,sim,body,rules,seed:meta.seed,source:{
    read(b){feet.push(foot(b));return seq[b.steps];}
  }});
  s.onStep((c,t,v)=>{rows.push(listen(c,t,v));lights.push(facts(v));});
  while(!s.over&&body.state.steps<seq.length)s.step();
  const trace=plain({feet,rows});
  eq(trace,expected);
  eq([s.night.result?.caughtBy,s.night.t,body.state.steps],['lamp',meta.caught,stop]);
  eq([lights.find(t=>t[2])[0]+1,lights.find(t=>t[3]==='chase')[0]+1],[wake,hunt]);
  return {seq,trace,lights,meta};
}
export const first=play(ref,false),again=play(control,true);
export const commands=[first,again].map(v=>hash(v.seq));
eq(first.meta.commands,commands[0]);assert.notEqual(...commands);
const withoutBeam=([k,t,a,m,g,b,f,...rest])=>[k,t,a,m,g,...rest];
eq(again.lights.map(withoutBeam),first.lights.map(withoutBeam));
for(const [k,,,,,torch,flash] of again.lights)eq([torch,flash],[!dark(k),!dark(k)]);
const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const closing=[report-1,report,report+1,report+2];
export const intro=[-2*per,-per,-1,...span(0,cut+1),...closing];
export const leadPhotos=[hit,cut-1,cut,report+2],base=stop+intro.at(-1);
export const samples=[1,arrive,aim,aim+per,windows[0][0],windows[0][0]+1,wake-1,wake,wake+1,
  wake+per,wake+2*per,wake+4*per,windows[0][1],windows[0][1]+1,hunt-hz,
  ...span(hunt-1,stop+cut+1),...closing.map(k=>stop+k)];
export const photos=[wake-1,wake,wake+hz,hunt-1,hunt+per,hunt+2*per-1,hunt+3*per,
  stop-2*per,stop-per-1,stop-8,stop,stop+hit,stop+cut-1,stop+cut];
export const ticks=schedule(intro.map(k=>stop+k),leadPhotos.map(k=>stop+k));
export const follow=schedule(samples,photos);
export const grid=[...ticks,...follow.map(([k,f])=>[base+k,f])];
eq([arrive,aim,base],[1656,1717,3573]);
eq(photos.filter(dark),[3000,3001,3061,3346,3361,3375]);
for(const [points,shots] of [[intro,leadPhotos],[samples,photos]]){
  assert(points.every((k,i)=>!i||points[i-1]<k));assert(shots.every(k=>points.includes(k)));
}
if(fileURLToPath(import.meta.url)===resolve(process.argv[1]??'')){
  for(const v of [first,again])console.log('Office to dock',v.meta.seed,v.meta.order,v.meta.distance,
    v.trace.feet.length,v.trace.rows.length,v.meta.caught,hash(v.trace),hash(v.seq),runs(v.seq).length);
  console.log('Beam off [start,end) inputs',windows,'samples',samples.length,'displays',grid.length,
    'full',grid.filter(x=>x[1]).length,'photos',photos.length,'command changes',
    again.seq.filter((x,k)=>x.flashlight!==first.seq[k].flashlight).length);
}
