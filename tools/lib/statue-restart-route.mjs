// R474. Play the same ordinary walk twice, not the same seed twice.
// Seed 6 normally wakes the Listener first. Don't make the Statue move.
import assert from 'node:assert/strict';
import {reference,script,listen,foot,hz,per,rules,plain,hash,keySteps,hitTime} from './catch-routes.mjs';
import {program,nav,world,sim,map} from './listener-walk.mjs';
import {readFileSync} from 'node:fs';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {seed} from './report-route.mjs';

const eq=assert.deepEqual;
export const first=reference(seed),next=seed+1,stop=first.meta.body;
const {plan}=script(seed);
plan.seed=next;
const wake=(rules.wakes[1]+rules.wakeWait)*hz+1;
const held=wake+rules.wakeTell*hz;
plan.off=held-1+hz;
plan.end=plan.off+5*hz;
const aim=plan.look.at(-1)[1],off=plan.off,run=off+per+1;
eq([seed,first.meta.who,stop,first.meta.caught,plan.arrive,aim,off],[5,'statue',3376,56.25,378,439,17760]);

// The flashlight setting, beam test, and the rule which actually freezes
// the Statue are different observations. Read all three, even in grace.
export function lightState(s){
  const n=s.night,c=n.C[0],b=s.body.state;
  return [b.steps,n.t,c.awake,c.mode,c.graceUntil,!!n.beamOn(c),!!c.lit,!!n.roomLitEff(s.R.sculpture),!!b.torch];
}
// The original page seed, not the night seed, chooses the lamp cookie
// and the dust cloud. Also look for one second without either effect,
// before even the Listener has woken. No change to any game resource.
const feet=[],rows=[],lights=[],seq=program(plan),dark=aim+per+hz+2*per;
for(let k=dark-2*per;k<dark+2*per;k++)seq[k].flashlight=false;
const free=new Uint8Array(readFileSync('data/free.u8')),body=makeBody({nav,sight:world.sight,map,rules,free}),b=body.state;
const s=openSession({map,nav,sim,rules,body,seed:next,source:{read(v){feet.push(foot(v));return seq[v.steps];}}});
s.onStep((cues,told,s)=>{
  rows.push(listen(cues,told,s));lights.push(lightState(s));
});
while(!s.over&&b.steps<plan.end)s.step();
const trace=plain({feet,rows}),loss=b.steps;
eq([s.night.result.reason,s.night.result.caughtBy,loss,s.night.t],['caught','statue',17851,297.5]);
eq([lights.find(a=>a[2])[0]+1,lights.find(a=>a[6])[0]+1,
  lights.find(a=>a[0]>held&&!a[6])[0]+1],[wake,held,run]);
eq([rows[0][2],rows.find(a=>a[3])[1]],['listener',rules.wakes[0]]);
eq(trace.feet.length,loss);
eq(trace.feet.slice(0,first.meta.plan.off),first.trace.feet.slice(0,first.meta.plan.off));
export const again={seq:seq.slice(0,loss),trace,lights};
export const hit=Math.ceil(hz*hitTime('statue'))+3;
const cut=keySteps.cut,report=keySteps.return;
export const intro=[-per,-1,...Array.from({length:cut+2},(_,i)=>i),report-1,report,report+1,report+2];
export const base=stop+intro.at(-1),leadPhotos=[hit,cut,report+2];
export const marks={aim,ready:aim+per,dark,wake,held,off,run,loss};
export const samples=[1,plan.arrive,aim,aim+per,dark,dark+hz,rules.wakes[0]*hz+1,wake-1,wake,wake+1,wake+per,
  wake+hz,held-1,held,held+per,off,off+1,run-1,run,run+1,run+per,loss-per,loss-1,loss,
  loss+hit,loss+cut-1,loss+cut,loss+report,loss+report+1];
export const photos=[aim+per,dark,wake-1,wake,held,off,run,loss-per,loss+hit,loss+cut];
eq([base,hit,cut,report,wake,held,run],[3558,53,84,180,17401,17701,17776]);
assert(samples.every((k,i)=>!i||samples[i-1]<k));
assert(photos.every(k=>samples.includes(k)));
export const commands=[first.seq,again.seq].map(a=>hash(a));

// A compact, exact transport for the long waits. The page expands every
// entry back to one independent intent per body step before start().
export function runs(seq){
  const encoded=[];let prev;
  for(const entry of seq){
    const j=JSON.stringify(entry);
    if(j===prev)encoded.at(-1)[0]++;
    else encoded.push([1,entry]);
    prev=j;
  }
  eq(hash(encoded.flatMap(([n,v])=>Array(n).fill(v))),hash(seq));
  return encoded;
}

// Feed the cold page the exact timestamps, including the approach frames
// drawn by catch-stage, while its title stays up. Same number of pictures,
// same carry and shader time. Page-seeded optics are checked separately.
export function schedule(points,large){
  let at=0,full=false;const calls=[];
  for(const k of points){
    // catch-stage keeps the previous canvas through the intermediate
    // displays. It resizes only immediately before the requested one.
    while(k-at>58)calls.push([at+=58,full]);
    assert(k>at);full=large.includes(k);calls.push([at=k,full]);
  }
  return calls;
}
export const ticks=schedule(intro.map(k=>stop+k),leadPhotos.map(k=>stop+k));
export const follow=schedule(samples,photos);
eq(follow.filter(([k,full])=>full&&!photos.includes(k)).map(([k])=>k+base),[4070,4160,21551]);
