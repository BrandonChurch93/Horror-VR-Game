// R503. Replay through the actual end of each night, with the room
// meshes, hands and sticks. Match only the part recorded in Chromium.
// node tools/lib/stall-dash-replay.mjs [SPRINT_DIR BEAM_DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {nav,sim,dt,per,hz,hash,rules} from './listener-walk.mjs';
import {pair} from './stall-dash-route.mjs';
import {playNight,visit} from './night-xr-tape.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const id=nav.hides.findIndex(h=>h.code==='H23'),stall=nav.hides[id].node;
// finishEnter checks the node before this rule update moves the Statue.
// The player's torch is off at entry, even on the run with the sweep.
export function sight(e,before,now){
  const {at,step,actor,awake,mode,lit}=e;
  eq([e.code,e.stall,before.time,now.time,before.step,now.step],['H23',stall,at-dt,at,step-per,step]);
  eq(before.actors[0].slice(0,5),['statue',awake,mode,actor,-1]);
  const range=lit?rules.statue.seeLit:rules.statue.seeDark;
  const d=sim.eu(actor,stall),clear=sim.los(actor,stall),seen=awake&&clear&&d<=range;
  const found=now.events.filter(t=>t.type==='found');
  eq(found,seen?[{type:'found',who:'statue',hide:'H23',how:'saw you get in'}]:[]);
  const a=now.actors[0];
  eq([a[0],a[2],a[4]],['statue',seen?'open':'patrol',seen?id:-1]);
  return {...e,metres:round(d),clear,range,seen,after:a[3]};
}

// Reconcile controller batches and every quarter-second rules update.
// Only analogue coordinates may differ slightly between JS runtimes.
function reconcile(v,p,r,moves,ticks){
  const rows=v.log.filter(a=>a.i!==null);
  eq([v.mode,v.commands],[p.mode,p.commands]);
  eq(rows.map(row=>row.controls),p.list.slice(0,rows.length));
  const residual={};let identical=0,drift=0;
  function compare(x,y,name,i){
    if(x===y)return;
    if(Array.isArray(x)&&Array.isArray(y)){
      eq(x.length,y.length);
      return x.forEach((q,j)=>compare(q,y[j],name+'[]',i));
    }
    if(!['x','y','fx','fy','fh','fup','ftall[]'].includes(name)||!Number.isFinite(x)||!Number.isFinite(y))
      return eq(x,y,name+' at '+i);
    const d=Math.abs(x-y);assert(d<1e-5,name+' at '+i);
    residual[name]=Math.max(residual[name]??0,d);
  }
  for(const [i,b] of v.beats.entries()){
    const t=ticks[i];
    eq([t.step,t.time,t.actors,t.events,t.sounds],[b.step+1,b.witness.t,b.actors,b.events,b.sounds],'rule '+i);
    eq(Object.keys(t.input).sort(),Object.keys(b.input).sort());
    for(const key of Object.keys(t.input))compare(t.input[key],b.input[key],key,i);
    if(JSON.stringify(t.input)===JSON.stringify(b.input))identical++;
  }
  for(const a of rows.slice(2)){
    const m=moves[a.i-2],g=a.game;
    eq([m.i,m.step,m.t,m.phase,m.pace,m.torch,m.pulses],[a.i,g.steps,a.t,g.phase,g.pace,g.torch,a.pulses]);
    drift=Math.max(drift,Math.hypot(m.x-g.x,m.z-g.z));
  }
  assert(drift<1e-5);
  eq(v.beats.length,Math.ceil(rows.at(-1).game.steps/per));
  if(v.interruption)eq([v.final.result,rows.length,v.beats.length],[r.result,r.used,ticks.length]);
  else eq([v.final.result,rows.length,rows.at(-1).game.steps],[null,p.payload.rows.length,p.end]);
  return {visit:v.record,packets:rows.length,ticks:v.beats.length,identical,drift,residual};
}

async function run(p,v){
  const moves=[],ticks=[],entries=[],beam=p.mode==='beam';
  const r=await playNight(p.tape,p.list,null,{batch:m=>moves.push(m),tick:t=>ticks.push(t),entry:e=>entries.push(e)});
  eq([r.used,r.ticks,r.steps],[moves.length+2,ticks.length,ticks.at(-1).step]);
  const at=t=>ticks[t/dt];
  const e=entries.find(q=>q.code==='H23');
  eq([e.step,e.at,e.awake,e.lit],[22906,381.75,true,false]);
  const sightline=sight(e,at(e.at-dt),at(e.at));
  eq([sightline.clear,sightline.range,sightline.seen,sightline.actor,sightline.mode,sightline.metres],
    [true,8,beam,beam?7534:7428,beam?'chase':'patrol',beam?3.701352:8.321658]);
  const request=moves.find(q=>q.pulses===3),accept=moves.find(m=>m.step>=request.step&&m.phase==='entering');
  eq([request.step,accept.step,e.step-accept.step],[22827,22831,Math.ceil(rules.player.hideEnter/dt)*per]);
  eq(ticks.filter(t=>t.input.hide===id).map(t=>t.step),[accept.step]);
  eq(r.fixed.slice(0,2),[[46,'fixed','J1'],[376.25,'fixed','J12']]);
  eq(r.covers.slice(0,2),[[52.25,'hide','H7'],[381.75,'hide','H23']]);
  const walk=moves[p.walk-2],run=moves[p.run-2];
  eq([walk.pace,run.pace,run.step-walk.step,round(walk.x-run.x),round(run.z-walk.z)],['walk','run',per,1,0]);
  const window=ticks.filter(t=>t.time>=377&&t.time<=382);
  const steps=window.flatMap(t=>t.sounds.filter(x=>x.what==='steps'&&x.pace==='run').map(x=>[t.time,x.wet]));
  eq(steps,[[377.25,false],[377.5,false]]);
  const on=window.filter(t=>t.input.flash).map(t=>t.time);
  eq(on,beam?[378.25,378.5]:[]);
  const events=window.flatMap(t=>t.events.map(x=>[t.time,x.type,x.who??x.hide]));
  eq(events,beam?[[378.25,'hunt','statue'],[381.75,'found','statue'],[381.75,'hide','H23'],[382,'caught','statue']]
    :[[381.75,'hide','H23']]);
  const states=window.flatMap((t,i)=>{
    const a=t.actors[0],last=window[i-1]?.actors[0];
    return !last||a[2]!==last[2]||a[7]!==last[7]?[[t.time,a[2],a[3],a[7]]]:[];
  });
  eq(states.map(s=>s.slice(0,2)),beam?[[377,'patrol'],[378.25,'chase'],[378.75,'goto'],[380.25,'chase'],[381.75,'open']]
    :[[377,'patrol']]);
  const {win,reason,caughtBy,endT,jobsFixed,hides}=r.result;
  eq([win,reason,caughtBy,endT,jobsFixed,hides],beam?[false,'caught','statue',382,2,2]:[true,'dawn',null,rules.night-dt,3,3]);
  const match=v&&reconcile(v,p,r,moves,ticks);
  const info={mode:p.mode,packets:r.used,steps:r.steps,ticks:r.ticks,commands:hash(p.list.slice(0,r.used)),
    path:hash(r.seen),fixed:r.fixed,hiding:r.covers,run:[walk.step,run.step],soundRequests:steps,
    on,events,states,request:request.step,accept:accept.step,sightline,result:r.result,match};
  return {moves,ticks,info};
}

export async function replay(a,b){
  const [p,q]=pair(),x=await run(p,a),y=await run(q,b);
  // End the comparison at the *last common live input*, never pad out
  // the caught body to a nominal time or treat a held redraw as motion.
  eq(x.ticks.slice(0,378.25/dt),y.ticks.slice(0,378.25/dt));
  for(let i=2;i<=p.idx(605);i++){
    const {torch:A,...u}=x.moves[i-2],{torch:B,...v}=y.moves[i-2];
    eq(u,v,'pose '+i);
    eq(A!==B,i>=q.trigger[0]&&i<q.trigger[1]);
  }
  return [x.info,y.info];
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);assert(!paths.length||paths.length===2);
  for(const row of await replay(...paths.map(visit)))console.log('Replay',JSON.stringify(row));
}
