// R464. Use real controllers and real nights for the two arms. The search
// only chooses a seed and a number of stationary steps with the prop held.
// Replay the exact body inputs again in the tracing simulator. A landing,
// a heard signal, a chase of a person and a search at the object differ.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {drive} from './throw-controls.mjs';
import {releaseLab} from './throw-contact.mjs';
import {cases,key} from './throw-check.mjs';
import {clean,patrol} from './noise-hearing.mjs';
import {distance,near} from './xr-shelter-stick.mjs';
import {flat} from './throw-line.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual,listener=n=>n.C.find(q=>q.id==='listener');
const snapshot=n=>[n.step,n.t,n.P.node,n.sounds,n.C.map(patrol)];
const clear=n=>clean(n)&&!n.F.fire&&!n.done;
export function choose(lab,row,inputs){
  const {sim,rules}=lab.m.data,{dt,wakes,listener:ear}=rules;
  const {node,r}=row.event.loud,idle=inputs.at(-1);
  eq([idle.pace,idle.throws,idle.bumps,idle.lures],['still',[],[],[]]);
  let tested=0;
  for(let seed=1;seed<=384;seed++){
    const n=sim.openNight(structuredClone(rules),null,seed,{tell:true}),c=listener(n);
    if(c.wakeAt!==wakes[0])continue;
    while(!n.done&&n.t<wakes[1]-16){
      n.tick(inputs[n.step]??idle);
      if(!c.awake||n.t<=c.graceUntil||!clear(n)||c.mode!=='patrol'||c.dP<=ear.hearWalk)continue;
      const d=sim.dist(c.node,node);tested++;
      if(d<=ear.hearWalk||d>Math.min(ear.hearWalk+5,r))continue;
      const time=n.t+dt,wait=(time-row.event.t)/dt,before=patrol(c);
      const after=Math.ceil((d/ear.charge+2)/dt);
      let ok=true;
      for(let j=0;j<=after+2;j++){
        n.tick(idle);
        if(!clear(n)||c.mode!=='patrol'||n.sounds.some(v=>v.loud)){ok=false;break;}
      }
      if(ok)return {seed,time,wait,d,after,before,tested};
    }
  }
  assert.fail('No quiet, unmasked window through seed 384 for '+row.id);
}

function play(lab,test,row,window,quiet,original){
  const {sim,rules}=lab.m.data,{seed,wait,time,after,d,before}=window;
  const {node,r}=row.event.loud,seen=[],heard=[],events=[];
  const trace=sim.openNight(structuredClone(rules),null,seed,{tell:true,trace:true});
  let inputs=null;
  function watch(sounds,told,s){
    const n=s.night,c=listener(n);
    trace.tick(structuredClone(s.inputs.at(-1)));eq(snapshot(trace),snapshot(n));
    for(const e of trace.told)if(e.type==='heard')heard.push([n.t,e.what,e.r,e.from]);
    if(n.t<time-rules.dt)return;
    eq(n.C.filter(v=>v.awake).map(v=>v.id),['listener']);assert(clear(n));
    if(n.t===time-rules.dt)eq(patrol(c),before);
    const active=!quiet&&n.t===time;
    eq(n.sounds.filter(e=>e.loud),active?[row.event.loud]:[]);
    eq(told.filter(e=>e.type==='thrown'),active?[row.event.rule]:[]);
    eq(sounds.filter(e=>e.what==='landed'),active?[row.event.object]:[]);
    assert(!sounds.some(e=>e.what==='hunt starts'&&e.who==='listener'));
    if(active){
      eq(sim.dist(before[2],node),d);eq([c.mode,c.last,c.ep?.player,c.loud],['hunt',node,false,true]);
      events.push([n.t,c.node,c.last]);
    }
    if(quiet)eq(c.mode,'patrol');
    eq(c.heardAt,before[5]);
    seen.push({time:n.t,mode:c.mode,node:c.node,target:c.last,at:n.posOf(c),distance:sim.dist(c.node,node)});
    inputs=s.inputs;
  }
  const a=drive(lab,{...test,quiet},null,null,row.air,{seed,wait,after,watch}),v=a.row;
  eq([v.seed,v.mark,v.floor,v.due],[seed,...[row.mark,row.floor,row.due].map(n=>n+wait*lab.m.period)]);
  eq(heard,quiet?[]:[[time,'thrown',r,+d.toFixed(1)]]);
  eq([events.length,v.voices.length,v.events.length],[+!quiet,+!quiet,+!quiet]);
  let repeat=null;
  if(!quiet){
    // The delayed grip opens on a different input clock. Compare the
    // actual directions, speeds, and *every* point to the original at
    // the existing source tolerance, not just the rounded cue position.
    // Keep the two raw hashes, timing difference and largest errors.
    eq(v.flight.length,original.flight.length);
    const delta=v.flight.map((pt,j)=>distance(pt,original.flight[j]));
    const max=Math.max(...delta),speed=distance(v.velocity,original.velocity);
    const swing=(v.thrown?.over??0)-(original.thrown?.over??0);
    repeat={flight:digest(v.flight),reference:row.flight,max,speed,swing,last:v.flight.at(-1)};
    if(repeat.flight!==row.flight)console.log('Delayed swing',row.id,JSON.stringify(repeat));
    eq(v.held,original.held);eq(v.point,original.point);
    eq(v.thrown?.foot,original.thrown?.foot);
    near(swing,0);near(max,0);near(speed,0);
    if(!swing)eq(repeat.flight,row.flight);
    eq(v.events[0],{...row.event,step:v.due,t:time});
    eq(v.voices[0],{...row.voice,step:v.due,when:time});
  }
  return {inputs,seen,heard,physics:v.physics,beats:v.beats,proof:digest(a),repeat};
}

function probe(lab,test,row){
  let inputs;
  const control=drive(lab,{...test,quiet:true},null,(q,t,s)=>{
    if(q.label==='settled')inputs=s.inputs;
  },row.air);
  eq(digest(inputs),row.hold);eq(digest(control),row.quiet);
  const instant=drive(lab,{...test,quiet:false},null,null,row.air);
  eq(digest(instant),row.active);eq(digest(instant.row.flight),row.flight);
  eq(instant.row.flight.at(-1),row.last);
  const w=choose(lab,row,inputs),a=play(lab,test,row,w,false,instant.row),b=play(lab,test,row,w,true);
  const {last}=a.repeat;
  eq([a.physics,a.beats,a.inputs.length,a.seen.length],[b.physics,b.beats,b.inputs.length,b.seen.length]);
  const tick=w.time/lab.m.data.rules.dt,goal=row.event.loud.node;
  for(const [j,v] of a.inputs.entries()){
    eq(b.inputs[j].throws,[]);
    if(j===tick)eq(v,{...b.inputs[j],throws:[{i:control.row.i,x:last[0],y:last[2]}]});
    else eq(v,b.inputs[j]);
  }
  eq(a.seen[0],b.seen[0]);
  const arrival=a.seen.find(v=>v.mode==='search');
  assert(arrival);
  const split=a.seen.findIndex((v,j)=>distance(v.at,b.seen[j].at)>1e-6);
  assert(split>0);eq([arrival.target,arrival.node,arrival.distance],[goal,goal,0]);
  assert(a.seen.filter(v=>v.time>=w.time&&v.time<arrival.time).every(v=>v.mode==='hunt'&&v.target===goal));
  const snap=distance(arrival.at,flat(last));assert(snap<lab.m.data.rules.hand.reach);
  return {id:row.id,window:w,goal,repeat:a.repeat,last,heard:a.heard,arrived:arrival.time,at:arrival.at,snap,
    split:a.seen[split].time,hold:b.seen.find(v=>v.time===arrival.time).at,
    inputs:a.inputs.length,active:digest(a),quiet:digest(b)};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,contact,out,mode,...only]=process.argv.slice(2);
  const release=only[0]==='--release';
  if(release)only.shift();
  assert(out&&['--test','--make','--read'].includes(mode)&&(!only.length||mode==='--test'));
  const lab=await releaseLab(dir);
  try{
    const data=JSON.parse(read(contact)),rows=[];
    eq(data.identity,lab.identity);
    const targets=cases.filter(t=>t.kind==='wall'||release&&t.method==='mouse'&&t.kind==='open');
    eq(targets.length,release?36:27);
    for(const t of targets.filter(t=>!only.length||only.includes(key(t)))){
      const row=data.rows.find(r=>r.id===key(t)),r=probe(lab,t,row);
      console.log(r.id,r.window.seed,r.heard[0].join(' '),'to',r.goal,'search',r.arrived,'separation',r.split,'snap',r.snap.toFixed(3));
      rows.push(r);
    }
    eq(rows.length,only.length||targets.length);
    const report={contact:sha(read(contact)),rows};
    if(mode==='--make')write(out,JSON.stringify(report)+'\n',{flag:'wx'});
    if(mode!=='--test'){
      eq(JSON.parse(read(out)),report);
      console.log('Listener receipt SHA-256',sha(read(out)));
    }
  }finally{await lab.close();}
}
