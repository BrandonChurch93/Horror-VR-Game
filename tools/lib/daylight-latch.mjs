// R707. Drop the final five-step grip, keeping the last wrist rotation,
// approach, sprint and every other input. Replay the night, not a save.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {route} from './breakaway-route.mjs';
import {trim,append} from './crossing-route.mjs';
import {dawn} from './recess-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery,missLatch} from './transom-gallery.mjs';
const eq=assert.deepStrictEqual;
export function release(p=route('beat')){
  const i=947;
  eq(p.commands,'583e441a21457642d003022ceb4103027acb9b02396171dec8494a37defc2d65');
  eq([p.timeline[i].label,p.timeline[i-1].k,p.timeline[i].k,p.rows[i].n],['twistLatch12',31676,31681,5]);
  const rows=p.rows.map(r=>structuredClone(r));
  eq(rows.slice(i-1,i+2).map(r=>r.left.buttons[1]),[1,1,0]);
  rows[i].left.buttons[1]=0;
  const commands=hash(rows);
  eq(commands,'d2b06a30cecd2e49c31faa8c80d57975060ab62e7cec099637ce44a867b2e4fe');
  eq(hash(p.rows),p.commands);
  return {...p,rows,commands};
}
export function hold(p=release()){
  const stop=33081,q=trim(p,stop,[stop]);
  eq(q.rows.length,1018);
  eq(q.rows,p.rows.slice(0,1018));
  const {send,now,finish}=append(q);
  send(dawn-1-now(),'lastUnlatched');send(1,'dawnUnlatched');
  const {rows,timeline,commands,labels}=finish();
  eq(commands,'205ddf4d56aa744daeb1b472b3e30ebe28f61fef1b3fbd377b6f1c1faca436f2');
  const {query,seed,watchRail,watchSheets,cover,next,third,fourth,hand,windows}=p;
  return {query,seed,watchRail,watchSheets,cover,next,third,fourth,hand,windows,
    rows,timeline,commands,labels,mode:'hold',opts:{},last:dawn,marks:[dawn-1,dawn]};
}
export async function play(mode){
  assert(['rush','beat','miss','hold'].includes(mode));
  const {api}=await engine();
  if(mode==='miss'||mode==='hold')return missLatch(api,mode==='miss'?release():hold());
  return leaveGallery(api,route(mode));
}
// The controller stream can end in a catch before its last planned
// command. Do not mistake the remainder of that tape for played steps.
export function outcome(mode,{plan,summary:s,steps,beats,events,window}){
  assert(['miss','hold'].includes(mode));
  const stay=mode==='hold',r=s.result;
  eq([s.tape,s.steps,s.calls,s.body,s.rules],[hash(plan.rows),steps.length,beats.length,hash(steps),hash(beats)]);
  eq([s.steps,s.t,s.calls,s.body,s.rules],stay
    ? [43186,719.75,2880,'7e9baae8a1c97ee51472ac417ef30c2db4fa749d14488ef33189f633892250ec','723bbe15cbc39572652f005675e57129838fbafb577cd52933e2e59ed8b33ab5']
    : [39091,651.5,2607,'d4b436966761242bb7e55e40ba504e3dfda104e7366bf132174724574437b209','ef680a781be9d7e52a2c53e3e1b1b221d6fc835bf92fbe55b79f832da2468185']);
  eq([r.win,r.alive,r.reason,r.caughtBy,r.endT,r.jobs,r.jobsFixed,r.faultsAtEnd],
    [false,stay,stay?'jobs left broken':'caught',stay?null:'listener',s.t,['J6','J2','J8'],2,['J8']]);
  eq(events.filter(e=>e.type==='hide').at(-1).hide,'H19');
  const cells=window.filter(q=>[31676,31681,31682,31712,s.steps].includes(q.k));
  eq(cells.map(q=>q.k),[31676,31681,31682,31712,s.steps]);
  for(const q of cells)eq([q.signal.code,q.fixed,q.worked],['J8',-1,2.75]);
  eq(steps[33080].slice(5,9),['hidden',18,false,false]);
  const cues=beats.at(-1).sounds.filter(q=>['dawn','scream','catch hit'].includes(q.what));
  if(stay){
    for(const step of steps.slice(33081))eq(step,steps[33080]);
    eq(cues,[{what:'dawn',chain:false}]);
  }else{
    eq(steps.at(-1).slice(4,6),['run','free']);
    eq(cues,[{what:'scream',who:'listener'},{what:'catch hit',who:'listener',after:.4}]);
  }
  return {mode,steps:s.steps,end:s.t,cues,reason:r.reason,unfixed:r.faultsAtEnd,
    through:hash(steps.slice(0,33081)),rules:hash(beats.filter(b=>b.step<33081))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const mode=process.argv[2]??'miss';
  const replay=await play(mode),{summary:s,events,window,beats}=replay;
  if(mode==='miss'||mode==='hold')console.log('Outcome',JSON.stringify(outcome(mode,replay)));
  const {uses,...brief}=s;
  console.log('Result',JSON.stringify(brief));
  console.log('Events',JSON.stringify(events.filter(e=>e.step>=31620).slice(-16)));
  console.log('Window',JSON.stringify(window.filter(q=>[31676,31681,31682,31712,s.steps].includes(q.k))
    .map(q=>[q.k,q.fixed,q.worked,q.signal])));
  console.log('Last',JSON.stringify(beats.at(-1).sounds));
}
