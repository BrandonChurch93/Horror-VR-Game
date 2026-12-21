// R497. Compare the no-catch control, the last earlier pull and the
// first later pull. Do not rerun a browser to resolve a discrepancy.
// node tools/lib/doorway-check.mjs EARLY_DIR LATE_DIR CONTROL_DIR
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,per,hz,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {follow} from './dock-handoff.mjs';
import {route as previous} from './cupboard-route.mjs';
import {grips,pins,compare,residuals} from './cupboard-read.mjs';
import {readHearing} from './cupboard-test.mjs';
import {warning} from './cupboard-view.mjs';
import {plan,waits,interval,expanded,fade} from './doorway-route.mjs';
import {observe,active,step,darkAt} from './doorway-observe.mjs';
const eq=assert.deepEqual;

// The display clock can change WHEN the existing turn is reflected in a
// body's yaw. Record that separately from its position and from the rules.
export function run(env,rows){
  const make=env.api.makeHands,track=[];
  let body;
  function note(){
    const b=body?.state;
    if(!b||b.steps===track.length)return;
    eq(b.steps,track.length+1);
    track.push([b.steps,b.x,b.z,b.pace,b.yaw,b.pitch,b.eye,b.phase,b.hidden,b.torch]);
  }
  function makeHands(o){
    assert(!body);body=o.game.body;
    const hands=make(o);
    return {...hands,rest(...args){note();return hands.rest(...args);}};
  }
  const r=follow({...env,api:{...env.api,makeHands}},rows);note();
  eq(hash(track),r.track);
  return {r,track};
}
export function compareCadence(env,p,q){
  eq(expanded(p.payload.rows),expanded(q.payload.rows));
  const {r,track}=run(env,p.payload.rows),b=run(env,q.payload.rows);
  for(const k of ['inputs','state','beats','phases','end','result'])eq(r[k],b.r[k],k);
  const yaw=[];
  eq(track.length,b.track.length);
  for(const [i,row] of track.entries()){
    const other=b.track[i];
    if(row[4]!==other[4]){
      assert(row[7]==='entering'&&row[0]>p.begin&&row[0]<p.close);
      yaw.push(row[0]);
    }
    const fixed=row.slice();fixed[4]=other[4];eq(fixed,other);
  }
  return {r,report:{expanded:hash(expanded(p.payload.rows)),steps:track.length,old:b.r.track,
    new:r.track,ruleState:hash(r.state),yaw,updates:hash(r.beats)}};
}
// A request made inside a multi-step packet can only show on its
// final display. Neither count is the latency of an audible warning.
export function responseTime(v,p){
  const hits=v.beats.filter(b=>b.events.some(e=>e.type==='sting'&&e.who==='listener'));
  eq(hits.length,1);
  const request=hits[0].step,firstBody=request+1;
  const frame=active(v).find(r=>r.game.steps>=firstBody),firstDisplay=frame.game.steps;
  assert(firstDisplay-firstBody<frame.controls.n);
  eq(frame.t,request/hz);
  const reach=p.pull-24;
  return {request,firstBody,firstDisplay,batch:frame.controls.n,reach,
    untilReach:reach-firstBody,untilPull:p.pull-firstBody,
    displayedToReach:reach-firstDisplay,displayedToPull:p.pull-firstDisplay,
    untilEntry:p.begin-1-request,untilClose:p.close-1-request};
}
export function behavior(v,p,changes){
  const {mode}=v,late=mode==='late',control=mode==='control';
  eq([p.commands,mode],[v.commands,Object.keys(waits).find(k=>k===mode)]);
  const hand=grips(v,p),sound=readHearing(v.beats),alerts=warning(v);
  eq([changes.ticks,changes.hand,changes.hides.length,changes.landings.length],
    [v.beats.length,p.pull,1,1]);
  const entry=v.beats.find(b=>b.witness.hidden===7);
  eq([entry.step,entry.witness.t,entry.witness.hide,entry.caught],
    [p.close-1,(p.close-1)/hz,late?7:-1,late?'hidden':null]);
  const entering=v.beats.filter(b=>b.witness.entering>0);
  eq(entering.map(b=>b.step),interval(0,4).map(i=>p.begin-1+per*i));
  eq([hand.pulse,sound.entry.t,sound.entry.before,sound.entry.heard,sound.search,sound.caught,sound.until],
    late?[35.75,37,1.61,true,null,'hidden',37]:
      [control?35.25:35.5,control?36.5:36.75,3.91,false,37.25,null,43.75]);
  eq([sound.first,sound.last,alerts.music,sound.entry.radius],[33.25,34.75,33,rules.listener.hearSneak]);
  eq([v.final.phase,v.final.player.hidden,v.final.result?.caughtBy??null,v.interruption?.step??null],
    late?['title','H8','listener',p.close]:['night','H8',null,null]);
  if(late){
    eq(entry.events.slice(-2).map(e=>e.type),['hide','caught']);
    eq([v.interruption.catch.steps,v.interruption.t,v.log.at(-1).reports.length],[0,37,1]);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85,120,179]);
    eq(v.log.at(-1).title[1],v.log.at(-1).reports[0].line);
    eq(v.log.filter(r=>r.phase==='night'&&r.game.phase==='hidden'),[]);
  }else{
    const inside=active(v).filter(r=>r.game.phase==='hidden');
    eq(inside.filter(r=>r.torch.on).map(r=>r.game.steps),[p.close]);
    eq(inside.filter(r=>r.game.torch).map(r=>r.game.steps),[p.close]);
    eq([inside.at(-1).game.steps,v.final.player.flashlight],[2640,false]);
  }
  const response=responseTime(v,p);
  eq(response.request,sound.first*hz);
  return {hand,sound,alerts,response};
}

export async function check(env,mode,dir){
  const p=plan(mode),q=previous({wait:waits[mode]});
  const result=await observe(dir,p),{v,proof,changes,view}=result;
  eq(v.mode,mode);
  const {r,report:cadence}=compareCadence(env,p,q);
  const diff=pins[mode]?compare(r.beats,v.beats,mode):residuals(r.beats,v.beats);
  eq(proof.timing.shots,proof.screen.equal);
  const metrics=behavior(v,p,changes);
  eq(readHearing(r.beats),metrics.sound);eq(proof.cut.black,p.close-p.begin);
  assert(proof.cut.zero>=fade-2&&proof.cut.zero<=fade);
  eq(proof.cut.beamOff,mode==='late'?null:1);
  const outside=view.rows.filter(r=>r.phase==='free');
  assert(outside.length>=2&&outside.every(r=>r.delta.every(e=>e[0]===0)&&!r.black));
  const blocked=view.rows.filter(r=>r.phase==='entering');
  assert(blocked.length>=2&&blocked.every(r=>r.black&&r.delta.every(e=>e[0]===0)));
  const black=active(v).filter(r=>r.game.steps>=p.arrived&&darkAt(v,r.i));
  eq(black.map(r=>r.game.steps),interval(p.begin,p.close-1));
  const window=view.rows.filter(r=>r.time>=p.close&&r.time<=p.close+fade+3);
  eq(window.map(r=>r.time),interval(p.close,p.close+fade+3));
  if(mode==='late'){
    eq(proof.counts.hidden,undefined);
    eq(view.rows.filter(r=>r.black&&r.phase==='caught').map(r=>r.label),['end-85','end-120','end-179']);
    eq(view.rows.at(-1).label,'end-180');eq(view.rows.at(-1).black,false);
    eq(view.rows.find(r=>r.phase==='caught').label,'interrupted');
  }
  Object.assign(proof,metrics,{cadence,diff});
  return result;
}

// The two escapes are different when aligned on the fade. Align them on
// the night instead: does an earlier entry leave a different camera or
// a missing creature after both fades have ended?
export function sameSearch(a,c){
  const collect=v=>v.shots.filter(s=>s.step>=2236).map(s=>{
    const r=v.log[s.index],d=v.displays[s.index];
    eq([d.samePNG,r.game.hidden,r.torch.on,r.veil.dark,r.actors[2].mode],[true,7,false,0,'search']);
    const rgb=s.frames.map(f=>f.image.rgb);
    eq(rgb.length,3);eq(rgb[0],rgb[2]);
    return {step:s.step,clock:r.clock,rig:r.rig,head:r.head,pose:r.figures[2],mode:r.actors[2].mode,
      rays:r.rays,unlike:d.unlike,eyes:d.eyes,rgb};
  });
  const rows=collect(a);eq(rows,collect(c));
  const steps=rows.map(x=>x.step),figure=rows.map(x=>x.rgb[0]!==x.rgb[1]);
  eq(steps,[2236,2281,2311,2640]);eq(figure,[false,true,true,true]);
  return {steps,figure,digest:hash(rows)};
}

export function align(...items){
  const [a,b,c]=items;
  eq(items.map(t=>t.v.mode),['early','late','control']);
  const paths=[],hands=[],light=[],entries=[],input=[],common=[];
  for(const {v,proof,route:p} of items){
    const span=(lo,hi)=>interval(lo,hi).map(k=>step(v,k));
    const prefix=v.log.slice(0,129).map(({count,...r})=>r);
    eq(prefix.at(-1).game.steps,2076);
    paths.push(hash(prefix));
    input.push(hash(v.displays.slice(0,129).map(d=>d.eyes)));
    const same=v.beats.filter(b=>b.step<=34.75*hz);
    eq(same.length,140);common.push(hash(same));
    const hand=span(p.pull-24,p.pull).map(r=>[r.controls,r.cur,r.hand,r.gloves,r.pulses,r.head]);
    hands.push(hash(hand));
    light.push(proof.cut.beamOff);
    entries.push([p.begin,p.close]);
    eq([v.version,v.card,v.first],[a.v.version,a.v.card,a.v.first]);
    const held=span(p.arrived+1,p.pull-25);
    eq(held.length,waits[v.mode]);for(const r of held)eq(r.controls,held[0].controls);
    assert(held.every(r=>r.game.pace==='still'&&r.controls.left.buttons[1]===0));
    const last=hand.at(-1);
    eq([last[1].code,last[1].spent,last[1].d],['H8',true,.2]);
    const s=v.shots.find(s=>s.label==='step-'+p.pull);
    eq(s.frames[0].image.rgb,a.v.shots.find(s=>s.label==='step-'+a.route.pull).frames[0].image.rgb);
  }
  for(const list of [paths,hands,common,input])eq(new Set(list).size,1);
  eq(paths[0],'60b2067998ebcac157fc749c7765f482917ea177ca74eba10b8d5b3f97c01ee9');
  eq(hands[0],'238cfed82dd323161cacc87a4d01a28b3dddb96c9de71f2853f53525915e153a');
  eq(entries,[[2131,2206],[2146,2221],[2116,2191]]);
  eq([a.proof.sound.caught,b.proof.sound.caught,c.proof.sound.caught],[null,'hidden',null]);
  eq(a.v.beats.filter(b=>b.witness.t<=35),b.v.beats.filter(b=>b.witness.t<=35));
  const rejoined=sameSearch(a.v,c.v);
  return {approach:paths[0],motion:hands[0],eyeTrace:input[0],common:common[0],light,entries,rejoined,
    earlyLate:b.route.pull-a.route.pull,earlyControl:a.route.pull-c.route.pull};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2),items=[],env=await engine();
  eq(dirs.length,3);
  for(const [i,mode] of Object.keys(waits).entries()){
    const item=await check(env,mode,dirs[i]);items.push(item);
    console.log('Visit',JSON.stringify(item.proof));console.log('Eyes',JSON.stringify(item.view.rows));
  }
  console.log('Aligned',JSON.stringify(align(...items)));
}
