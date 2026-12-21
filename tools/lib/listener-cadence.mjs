// QA 14. Compare three clocks, without making, requesting or playing audio.
// Only the stock cue dispatch table runs, with a log in place of the engine.
// Play times here are offsets on a nominal game timeline. Not device times.
// node tools/lib/listener-cadence.mjs SPARE EDGE INSIDE EARLY LATE [--require-onset]
import assert from 'node:assert/strict';
import {PLAY} from '../../src/audio/table.js';
import {N} from '../../src/audio/numbers.js';
import {makePlaces} from '../../src/audio/place.js';
import {dt,hz,per,map,rules,corridor,record,pathTo,look,meet,active,program,hash} from './listener-walk.mjs';
import {near} from './listener-geometry.mjs';
import {audit} from './listener-memory.mjs';
import {boundary} from './listener-controls.mjs';
import {load,compare} from './listener-replay.mjs';

const places=makePlaces(map,N),memory=rules.listener.memory;
const fixed=x=>+x.toFixed(6);
const offsets=['0','1','16','early','late'],dirs=process.argv.slice(2);
const strict=dirs.at(-1)==='--require-onset';
if(strict)dirs.pop();
assert.equal(dirs.length,offsets.length);
const observations=dirs.map((d,i)=>load(d,offsets[i]));
compare(observations);

function requests({trace:{feet,rows}}){
  const shots=[];
  let kind;
  const c={places,dt,mem:{feet:{acc:1,n:-9,foot:1}},
    hideKind:code=>map.hides.find(h=>h.code===code).kind,
    e:{shot(name,{when,level}){
      assert(Number.isFinite(when) && when>=c.when);
      shots.push({kind,name,tick:c.when,when,level});
    }}};
  for(const r of rows){
    const [k,x,z,,,,yaw]=feet[r.step];
    c.ear={x,z,yaw};c.n=1+k/per;c.when=k/hz;assert.equal(c.when,r.t);
    for(const cue of r.cues){
      kind=cue.what;
      if(['steps','in hiding','catch hit'].includes(kind))PLAY[kind](c,cue);
    }
  }
  const hits=shots.filter(s=>s.kind==='catch hit');
  assert.equal(hits.length,+!!rows.at(-1).result);
  if(hits.length){
    const fall=rules.stage.catch;
    near(hits[0].when,rows.at(-1).t+fall.turn/2+fall.face*fall.lunge,'hit offset');
  }
  return shots;
}

const visits=[],groups=new Map();
for(let d=0;d<=2*per;d++){
  const live=observations.find(o=>o.s.delay===d);
  const data=live?.data??record(corridor(d)),v=live?.values??audit(data);
  const {lastFoot,heard,at,age}=boundary(v,d);
  const start=data.plan.moves.at(-1)[0],after=start/hz;
  const shots=requests(data).filter(r=>r.kind==='steps' && r.tick>=after);
  const batch=data.trace.rows.filter(r=>r.cues.some(e=>e.what==='steps' && e.pace==='run'));
  assert(batch.length && shots.length);
  assert.equal(batch.at(-1).t,heard);
  assert.equal(batch[0].t,(Math.floor(start/per)+1)*dt);
  assert.equal(heard,Math.ceil(lastFoot/per)*dt);
  assert.equal(shots.length,1+Math.floor(batch.length*dt*N.steps.run.rate));
  for(const [i,shot] of shots.entries()){
    assert(shot.name.startsWith('step.') && !shot.name.startsWith('step.wet.'));
    assert.equal(shot.level,N.steps.run.level);
    near(shot.when,batch[0].t+i/N.steps.run.rate,'run cadence');
  }
  const when=shots.at(-1).when,caught=v.end.caught;
  const row={d,body:fixed(lastFoot/hz),heard,scheduled:fixed(when),contact:at,
    age,still:fixed(at-lastFoot/hz),sinceShot:fixed(at-when),caught};
  visits.push(row);
  const key=JSON.stringify([heard,when,caught]);
  if(!groups.has(key))groups.set(key,{first:d,last:d,row,shots:shots.map(e=>fixed(e.when))});
  groups.get(key).last=d;
  // A result of these particular sprints, not a general bound on the
  // player's audible signal or on room acoustics and hardware latency.
  assert.equal(caught,at-when<=memory);
  assert.equal(caught,age<=memory);
}
const counts=['still','age','sinceShot'].map(field=>visits.filter(r=>r.caught && r[field]>memory).length);
assert.deepEqual(counts,[per-1,0,0]);
console.log('beyond memory while caught: body, selection, scheduled footfall',counts);
for(const g of groups.values())console.log(JSON.stringify(g));
for(const {s,data,values} of observations.slice(3)){
  const shots=requests(data),entry=shots.filter(r=>r.kind==='in hiding');
  const cue=values.history.find(r=>r.sounds.some(s=>s.kind==='entry'));
  assert.equal(entry.length,1);
  assert.equal(entry[0].when,cue.t);
  assert.equal(entry[0].name,'hide.in.'+map.hides.find(h=>h.code==='H8').kind);
  const last=shots.findLast(e=>e.kind==='steps');
  near(last.when,values.touch.lastFoot/hz,'isolated final sprint');
  console.log(s.delay,'intent',s.plan.actions[0][0]/hz,'last footfall',last.when,'entry request',entry[0].name,
    cue.t,cue.sounds[0].reason,'last personal',values.touch.lastHeard,'end',values.end.t,values.end.why);
}

// A different route, in the game session in Node only. Can the last
// "steps" message refresh memory without issuing any new footfall?
// Keep the same half-metre walk and the same seven-metre sprint. Move
// only the walk one tick earlier to obtain the split-pace control.
function changePace(d,pause){
  const plan=pathTo([21.5,11.5]),stop=active+d,start=stop-7*per;
  const before=start-pause*per;
  assert.equal(7*dt*rules.player.run,7);
  assert.equal(dt*rules.player.walk,.5);
  plan.moves.push([before-per,before,-1,0,'walk'],[start,stop,-1,0,'run']);
  plan.end=active+6*hz;
  look(plan,plan.arrive+hz,plan.at,[30,11.5],hz,-.22);
  look(plan,meet-hz,[14,11.5],[21,11.5],hz,-.56);
  const data=record(plan),v=audit(data),h=boundary(v,d,7),rows=data.trace.rows;
  assert.deepEqual(v.failures,[]);
  assert.equal(h.lastFoot,stop);near(data.trace.feet[stop][1],14);
  const lead=before/hz,run=start/hz+dt;
  const signal=rows.filter(r=>r.t>=lead && r.events.length);
  assert.deepEqual(signal.map(r=>[r.t,r.events.map(e=>e.what)]),
    [[lead,['walk']],...Array.from({length:7},(_,i)=>[run+i*dt,['run']])]);
  assert.equal(h.heard,signal.at(-1).t);
  assert.equal(v.history[h.heard/dt].best.kind,'run');
  assert(!rows.some(r=>r.t>=lead && r.cues.some(c=>c.what==='cloth')));
  const steps=requests(data).filter(r=>r.kind==='steps' && r.tick>=lead);
  assert.equal(steps[0].when,lead);
  assert(steps.every(r=>r.name.startsWith('step.') && !r.name.startsWith('step.wet.')));
  // Cross-check the table's accumulator with a closed-form phase.
  const rate=N.steps.run.rate,prior=pause?0:dt*N.steps.walk.rate;
  const count=Math.floor(prior+7*rate*dt)+Number(pause);
  assert.equal(steps.length,1+count);
  for(const [i,s] of steps.slice(1).entries()){
    const time=run+(i+1-pause-prior)/rate;
    // In this uninterrupted walk-to-sprint pattern only the final strike
    // moves to the next boundary. Its emitting batch must not move with it.
    near(s.when,!pause&&i===count-1?h.heard:time,'phase across the pace change');
    assert.equal(s.tick,Math.floor(time/dt)*dt);
  }
  const last=steps.at(-1),since=h.at-last.when;
  const report={d,pause:pause*dt,heard:h.heard,lastBatch:last.tick,lastOnset:fixed(last.when),
    age:h.age,sinceOnset:fixed(since),caught:v.end.caught,sha:data.commands};
  assert.equal(last.tick,h.heard-(pause?0:dt));
  return {start,data,report,stale:v.end.caught && since>memory};
}
const stale=[];
for(const d of [0,per,2*per]){
  const a=changePace(d,0),b=changePace(d,1);
  const strip=({plan})=>program(plan).slice(a.start);
  assert.equal(a.start,b.start);
  assert.notEqual(a.data.commands,b.data.commands);
  assert.equal(hash(strip(a.data)),hash(strip(b.data)));
  // Require the entire sprint through contact (not just its result)
  // to match. The preceding WALK and STILL ticks intentionally differ.
  for(const [k,from] of [['feet',a.start+1],['rows',a.start/per+1]]){
    assert.equal(hash(a.data.trace[k].slice(from)),hash(b.data.trace[k].slice(from)),k+' after starting the sprint');
  }
  for(const v of [a,b]){
    if(v.stale)stale.push([d,v.report.pause]);
    console.log('mixed',JSON.stringify(v.report));
  }
}
console.log('catches older than the nominal footfall onset limit (not measured output audio):',JSON.stringify(stale));
if(strict && stale.length)process.exitCode=2;
