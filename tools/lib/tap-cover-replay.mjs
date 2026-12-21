// R502. Use the room models, pose conversion, body, rules, hand contacts
// and normal title start even without a renderer. No browser data needed.
// node tools/lib/tap-cover-replay.mjs [TURN_DIR RETAKE_DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {nav,dt,hz,per,hash,rules} from './listener-walk.mjs';
import {route,seam} from './tap-cover-route.mjs';
import {playNight,visit} from './night-xr-tape.mjs';
import {sight} from './early-xr-replay.mjs';

const eq=assert.deepEqual;
const h=nav.hides.findIndex(v=>v.code==='H23');
const round=x=>+x.toFixed(6);
// Two non-rendered controls. Keep the 15 steps but do not release;
// or retake and click the left stick for the last metre across.
export function schedule(mode){
  assert(['turn','retake','hold','sprint'].includes(mode));
  const p=route(mode==='turn'?'turn':'retake'),list=structuredClone(p.list);
  if(mode==='hold'){
    list[seam].left.buttons[1]=1;
    eq(list[seam],{...list[seam-1],n:per-1});
  }
  if(mode==='sprint'){
    const i=p.idx(579),walk=list[i],run=structuredClone(walk);
    eq([walk.n,walk.left.axes.slice(2),walk.left.buttons[3],list[i+1].left.axes.slice(2)],
      [42,[-1,0],0,[0,0]]);
    run.left.buttons[3]=1;run.n=per;
    const n=walk.n-2*per;
    eq([rules.player.run*per,hz,rules.player.walk*2*per],[hz,60,hz]);
    list.splice(i,1,{...walk,n},run);
  }
  return {p,list};
}
function checkRun(v,ticks,moves,list,decision){
  const active=v.log.filter(r=>r.i!==null);
  eq(active.map(r=>r.controls),list.slice(0,active.length));
  const inputs=[],residual={};
  function match(x,y,name,k){
    if(x===y)return;
    if(Array.isArray(x)&&Array.isArray(y)){
      eq(x.length,y.length);x.forEach((q,i)=>match(q,y[i],name+'[]',k));return;
    }
    if(!Number.isFinite(x)||!Number.isFinite(y)||!['x','y','fx','fy','fh','fup','ftall[]'].includes(name))
      return eq(x,y,name+' '+k);
    const d=Math.abs(x-y);assert(d<1e-5,name+' '+k);residual[name]=Math.max(residual[name]??0,d);
  }
  for(const [i,b] of v.beats.entries()){
    const t=ticks[i];
    eq([t.step,t.time,t.actors,t.events,t.sounds],[b.step+1,b.witness.t,b.actors,b.events,b.sounds],'rule '+i);
    eq(Object.keys(t.input).sort(),Object.keys(b.input).sort());
    for(const key of Object.keys(t.input))match(t.input[key],b.input[key],key,i);
    inputs.push(JSON.stringify(t.input)===JSON.stringify(b.input));
  }
  for(const r of active.slice(2)){
    const m=moves[r.i-2],g=r.game;
    eq([m.i,m.step,m.t,m.phase,m.pace,m.torch,m.pulses],[r.i,g.steps,r.t,g.phase,g.pace,g.torch,r.pulses]);
    assert(Math.hypot(m.x-g.x,m.z-g.z)<1e-5,'path at '+r.i);
  }
  eq(v.beats.length,Math.ceil(active.at(-1).game.steps/per));
  if(v.interruption)eq([v.final.result,active.length,v.beats.length],[decision,moves.length+2,ticks.length]);
  else eq(v.final.result,null);
  return {visit:v.record,packets:active.length,rules:inputs.length,identical:inputs.filter(Boolean).length,residual};
}

export async function trace(mode,v){
  const {p,list}=schedule(mode),moves=[],ticks=[],entries=[];
  const r=await playNight(p.tape,list,null,{tick:t=>ticks.push(t),batch:m=>moves.push(m),entry:e=>entries.push(e)});
  eq([r.used,r.ticks,r.steps],[moves.length+2,ticks.length,ticks.at(-1).step]);
  const at=t=>ticks[t/dt];
  const entry=entries.find(q=>q.code==='H23');assert(entry,mode+' did not reach the stall');
  const before=at(entry.at-dt),on=at(entry.at);
  const signal=moves.find(m=>m.pulses===3),accept=moves.find(m=>m.step>=signal.step&&m.phase==='entering');
  eq(ticks.filter(t=>t.input.hide===h).map(t=>t.step),[accept.step]);
  eq(entry.step,accept.step+Math.ceil(rules.player.hideEnter/dt)*per);
  eq(r.covers.slice(0,2),[[52.25,'hide','H7'],[entry.at,'hide','H23']]);
  const payments=ticks.filter(t=>t.input.fix===1).map(t=>t.time);
  const fixed=r.fixed.find(a=>a[2]==='J12')[0];
  eq([payments.length,payments.at(-1)],[8,fixed]);
  const steps=ticks.filter(t=>t.time>fixed&&t.time<=entry.at)
    .flatMap(t=>t.sounds.filter(q=>q.what==='steps').map(q=>[t.time,q.pace,q.wet]));
  const outcome=[r.result.win,r.result.caughtBy,r.result.endT];
  const info={mode,packets:r.used,ticks:ticks.length,steps:r.steps,commands:hash(list.slice(0,r.used)),path:hash(r.seen),
    payments,fixed,stepsHeard:steps,request:signal.step,accept:accept.step,inside:entry.step,time:entry.at,
    statueBefore:before.actors[0],statueAfter:on.actors[0],events:on.events,reason:r.result.reason,outcome};
  // Releasing a controller is not the cause of discovery. Match the
  // lost time with a hold, then make it back on foot with a retake.
  const w=sight(entry,before,on),late=mode==='retake'||mode==='hold';
  Object.assign(info,{distance:w.metres,limit:w.radius,clear:w.clear,seen:w.seen});
  eq([w.seen,w.at,w.actor,w.metres],[late,late?382:381.75,late?7427:7428,late?7.823042:8.321658]);
  eq(outcome,w.seen?[false,'statue',384]:[true,null,rules.night-dt]);
  eq(fixed,376+p.delay/hz);
  if(mode==='sprint'){
    const run=moves.filter(m=>m.pace==='run'&&m.step>22500&&m.step<22800);
    eq(run.length,1);
    const q=run[0],prior=moves[q.i-3];
    eq([q.step-prior.step,round(prior.x-q.x),round(q.z-prior.z)],[per,1,0]);
    info.sprint=[q.step,round(q.x),round(q.z)];
  }
  if(v){
    eq([v.mode,v.commands],[mode,p.commands]);
    info.matched=checkRun(v,ticks,moves,list,r.result);
  }
  return {info,moves,ticks,r,at};
}

export async function compare(a,b){
  const fast=await trace('turn',a),late=await trace('retake',b);
  const hold=await trace('hold'),sprint=await trace('sprint');
  const {idx}=route('retake');
  for(const m of fast.moves){
    if(m.i>607)break;
    const delayed=late.moves[idx(m.i)-2],d=m.i<seam?0:per;
    eq([m.step+d,m.phase,m.x,m.z,m.pulses,m.pace,m.crouch,m.torch,m.yaw],
      [delayed.step,delayed.phase,delayed.x,delayed.z,delayed.pulses,delayed.pace,delayed.crouch,delayed.torch,delayed.yaw],
      'movement at original packet '+m.i);
  }
  for(let t=0;t<=fast.info.time;t+=dt)
    eq(fast.at(t).actors[0],late.at(t).actors[0],'Statue at '+t);
  eq([fast.info.request,fast.info.accept,late.info.request,late.info.accept],[22827,22831,22842,22846]);
  const clock=r=>['fixed','request','accept','inside','time','distance','seen','outcome'].map(k=>r.info[k]);
  eq(clock(hold),clock(late));
  eq(hold.info.path,late.info.path);
  eq(hold.info.stepsHeard,late.info.stepsHeard);
  eq(clock(sprint),[late.info.fixed,...clock(fast).slice(1)]);
  eq(sprint.info.payments,late.info.payments);
  eq(sprint.info.stepsHeard.filter(([,pace])=>pace==='run'),[[377.25,'run',false],[377.5,'run',false]]);
  // Do not equate the noise made by the two approaches. Check both the
  // outcome and the actual route from the end of the sidestep to cover.
  const walkAt=579;
  for(let i=walkAt;i<=606;i++){
    const {i:row,...m}=fast.moves[i-2],{i:r,...s}=sprint.moves[idx(i)+1-2];
    eq([row,r],[i,idx(i)+1]);
    assert(Math.hypot(m.x-s.x,m.z-s.z)<1e-5);
    eq([m.step,m.t,m.phase,m.yaw,m.torch,m.pulses],[s.step,s.t,s.phase,s.yaw,s.torch,s.pulses]);
  }
  return [fast,late,hold,sprint].map(t=>t.info);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);assert(!paths.length||paths.length===2);
  for(const row of await compare(...paths.map(visit)))console.log('Replay',JSON.stringify(row));
}
