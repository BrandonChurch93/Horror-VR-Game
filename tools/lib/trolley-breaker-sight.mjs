// R605. These two stick routes have the same start, not the same duration.
// Check the distance at which the Lamplighter decides to chase. Its
// position in the rules callback ALREADY includes this step of movement.
// node tools/lib/trolley-breaker-sight.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sim,rules,hash,dt,per} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {run} from './trolley-pass-play.mjs';
import {routes,from} from './trolley-breaker.mjs';
const eq=assert.deepStrictEqual,mm=x=>+x.toFixed(3);
const lamp=q=>q.actors.find(c=>c.id==='lamp');
const distance=(c,h)=>Math.hypot(c.at[0]-h.x,c.at[1]-h.y);
const nearest=rows=>rows.reduce((a,b)=>a.before<=b.before?a:b);

// Only use this reconstruction after leaving cover with a tripped J1,
// room lights unavailable, flashlight and tablet down. It is NOT a
// general visibility function. Test the signed result on every update.
export function observe(x){
  const {steps,events,beats,summary:s}=x,limit=rules.lamp.lampR;
  eq([limit,dt,per,from],[4.5,.25,15,6240]);
  eq(events.filter(e=>['break','fixed','light'].includes(e.type)).map(e=>[e.t,e.type,e.job]),
     [[41.25,'break','J1']]);
  const start=beats.findIndex(q=>q.step===from);
  assert(start>0);eq(beats[start].phase,'free');
  const all=[];
  for(let i=start+1;i<beats.length;i++){
    const last=beats[i-1],q=beats[i],a=lamp(last),b=lamp(q),h=q.input;
    eq([q.t-last.t,q.step-last.step,a.awake,b.awake,q.hidden],
       [dt,per,true,true,-1]);
    // Entering takes 1.2 s in quarter-second steps. The last fractional
    // remainder is not cleared on exit. Mirror the game's > 0 test.
    assert(Number.isFinite(q.entering)&&q.entering<=0&&q.entering>-dt);
    eq([q.guard,h.flash,h.tablet,q.phase],[[h.x,h.y],false,false,'free']);
    eq(steps[q.step-1].slice(0,2),q.guard);
    const before=distance(a,h),after=distance(b,h);
    assert(Math.abs(after-b.direct)<1e-9);
    const clear=sim.los(a.node,q.guardNode),inLight=before<=limit;
    eq(b.sees,clear&&inLight,'dark sight at '+q.t);
    const contact=b.sees&&after<=rules.catchR&&b.path<=rules.catchR+1.2;
    eq(contact,q.events.some(e=>e.type==='caught'),'contact at '+q.t);
    all.push({t:q.t,k:q.step,before,after,clear,inLight,sees:b.sees,contact,
      from:a.node,to:q.guardNode,mode:b.mode,pace:h.pace});
  }
  assert(all.length>0);
  const short=r=>r?{...r,before:mm(r.before),after:mm(r.after)}:null;
  const first=all.findIndex(r=>r.sees),i=first<0?all.indexOf(nearest(all)):first;
  const seen=all.filter(r=>r.sees),caught=all.filter(r=>r.contact);
  eq(events.filter(e=>e.type==='hunt').map(e=>e.t),first<0?[]:[all[first].t]);
  eq(caught.map(r=>r.t),s.result?[s.result.tCatch]:[]);
  return {tape:s.tape,body:s.body,rules:s.rules,limit,checks:all.length,
    inLight:all.filter(r=>r.inLight).length,seen:seen.length,first:short(seen[0]),
    caught:short(caught[0]),nearest:short(nearest(all)),near:all.slice(i-1,i+2).map(short),record:hash(all)};
}
export async function check(){
  const {api}=await engine(),p=await routes(),walk=run(api,p.walk),sprint=run(api,p.run);
  const a=observe(walk),b=observe(sprint);
  eq([a.seen,a.caught,b.first.t,b.caught.t],[0,null,112.25,113.25]);
  // A swapped or fabricated sight flag must fail, not move the threshold.
  const changed=structuredClone(sprint.beats);lamp(changed.find(q=>q.t===b.first.t)).sees=false;
  assert.throws(()=>observe({...sprint,beats:changed}),/dark sight/);
  return {walk:a,run:b};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const q=await check();console.log('Breaker sight',JSON.stringify(q));console.log('Senses',hash(q));
}
