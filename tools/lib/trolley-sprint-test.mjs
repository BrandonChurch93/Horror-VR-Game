// R603. Can starting with two short, noisy sprints make up for the
// two-second delay? Set the route before looking at the result.
// node tools/lib/trolley-sprint-test.mjs plan | read PASS CAUGHT SPRINT
import assert from 'node:assert/strict';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {run} from './trolley-pass-play.mjs';
import {itinerary,observer,load} from './trolley-pass-live.mjs';
import {sprint} from './trolley-sprint.mjs';
import {inspect} from './trolley-pass-check.mjs';
import {check} from './trolley-pass-eyes.mjs';
const eq=assert.deepStrictEqual;
const [action,early,late,race,...rest]=process.argv.slice(2);
assert(action==='plan'||action==='read');
eq(rest,[]);eq([!!early,!!late,!!race],Array(3).fill(action==='read'));
const p=itinerary('sprint'),raw=sprint(),{api}=await engine();
eq([p.rows.length,p.commands,sha(observer(p))],[150,
  '86eb1531018e3a18c1964bf27e2acc3cdcd9f18b806a5be19ec6c7e55baa3314',
  '0dbda1ea59e4ce3d93b9ce905969c330822bbfca8064803aa71e430673ca1d5f']);
const original=run(api,raw),timed=run(api,p);
for(const key of ['steps','beats','events','offers'])eq(original[key],timed[key],key);
const s=timed.summary;
eq({...s,tape:original.summary.tape},original.summary);
eq([s.steps,s.t,s.result,s.uses,s.changes,s.calls],[6015,100,null,[[4794,'free']],
  [[4801,80,'entering'],[4876,81.25,'hidden']],401]);
eq(p.rows.slice(0,65),itinerary('caught').rows.slice(0,65));
const spans=p.timeline.filter(q=>p.rows[q.i].left.buttons[3]).map(q=>{
  const start=q.k-p.rows[q.i].n;
  const arr=timed.steps.slice(start,q.k);
  eq(arr.map(a=>a[4]),Array(60).fill('run'));
  const [a,b]=timed.steps[start-1],[x,z]=arr.at(-1),d=Math.hypot(x-a,z-b);
  assert(Math.abs(d-4)<1e-10);
  eq([p.rows[q.i+1].n,p.rows[q.i+1].left.buttons[3],timed.steps[q.k][4]],[1,0,'still']);
  return [start+1,q.k,q.k+1,d];
});
eq(spans.map(a=>a.slice(0,3)),[[3543,3602,3603],[3701,3760,3761]]);
eq(timed.steps.filter(q=>q[4]==='run').length,120);
const rawReport={raw:raw.commands,recorder:sha(observer(p)),spans,schedule:s.tape,
  marks:p.payload.marks,body:s.body,rules:s.rules,steps:s.steps,calls:s.calls};
console.log('Recorded sprint plan',JSON.stringify(rawReport));
if(action==='read'){
  const {visits:[report]}=await inspect([['sprint',race]]);
  const a=load(early,'pass'),b=load(late,'caught'),c=load(race,'sprint');
  const {timing,route,hand,cues}=report;
  eq([route.body,route.reference,route.changes,route.uses,route.firstOffer],
    [s.body,s.rules,s.changes,s.uses,s.offer]);
  eq([timing.issued,timing.wait,timing.photos,hand.first,route.seen,route.knows,
    cues.pursuit,cues.impact,c.v.stop,c.v.interruption],[150,56,9,4880,[],null,[],[],null,null]);
  eq(hand.fade.at(-1),[4880,81.25,0]);
  for(const key of ['summary','script','iwer','card','version','query','device','before','locator']){
    eq(a.v[key],c.v[key],key);eq(b.v[key],c.v[key],key);
  }
  eq(c.v.log.slice(0,65).map(q=>q.controls),b.v.log.slice(0,65).map(q=>q.controls));
  eq(b.v.interruption.t,83.75);
  const measure=({v})=>v.log.filter(q=>q.controls.left.buttons[3]).map(q=>[q.game.steps,q.game.pace,q.game.phase]);
  eq([measure(a),measure(b),measure(c)],[[],[],[[3602,'run','free'],[3760,'run','free']]]);
  const footsteps=c.v.beats.filter(q=>q.sounds.some(s=>s.what==='steps'&&s.pace==='run')).map(q=>q.witness.t);
  eq(footsteps,[59.25,59.5,59.75,60,60.25,61.75,62,62.25,62.5,62.75]);
  const paths=q=>q.v.beats.map(r=>r.track[1].at);
  eq(paths(c),paths(a));eq(paths(c).length,401);
  // Once the guard is under cover, compare the complete creature state
  // of both patrols and the sound requests. No scripted pose reset.
  const aligned=q=>q.v.beats.filter(r=>r.witness.t>=81.25).map(r=>[r.track,r.events,r.sounds,r.caught]);
  const same=aligned(a);eq(aligned(c),same);eq(same.length,76);
  const camera=await check(race,'sprint');
  eq(camera.visit,report.visit);
  const later=camera.views.filter(r=>r.step>=4895).map(q=>{
    const orig=a.v.shots.find(f=>f.label===q.label);
    eq([q.matches,orig.display.identical],[true,true]);
    eq([q.hidden,q.mode,q.cut,q.torch],['H9','patrol',0,false]);
    return [q.step,q.t,q.liveRGB===orig.frames[0].image.rgb,q.eyes.map(e=>e.blocks)];
  });
  eq(later.map(a=>a[0]),[4895,5131,5178,5238,6015]);
  console.log('Verified sprint',JSON.stringify({report,footsteps,common:hash(same),lamp:hash(paths(c)),
    sameFrom:81.25,comparisons:later,pixels:camera.summary}));
}
