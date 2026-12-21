// R446: exercise the normal body and night, then dispatch to a timing log.
// No audio context, render, sample data or change to the game.
// node tools/lib/stride-window.mjs [--before] [--require-onset]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {PLAY} from '../../src/audio/table.js';
import {N} from '../../src/audio/numbers.js';
import {makePlaces} from '../../src/audio/place.js';
import {hz,per,dt,active,meet,map,rules,hash,program,record} from './listener-walk.mjs';
import {audit} from './listener-memory.mjs';
import {near} from './listener-geometry.mjs';
import {nights,cases,route} from './stride-route.mjs';

const eq=assert.deepEqual,places=makePlaces(map,N),ear=rules.listener;
const ready=active/hz,contact=meet/hz,round=x=>+x.toFixed(9);
const wetNight=seed=>nights.get(seed)==='J4';
eq([dt,ready,contact,ear.memory,ear.hearSneak],[.25,55,57.75,2.5,2.5]);

// Read the complete stream, including the approach and the real gap. Never
// reset at the point of interest. Do not count a second wet layer as a step.
export function footfalls({rows,feet}){
  const hits=[];
  let moving,side=1;
  const c={dt,places,mem:{feet:{acc:1,n:-9,foot:1}},e:{
    shot(id,{at,when,level}){
      const splash=id.startsWith('step.wet.');
      assert(/^step\.[a-z]+\.[0-3]$/.test(id)&&Number.isFinite(when));
      assert(when>=c.when&&when<=c.when+dt,'must use the emitting batch or its end');
      if(splash){
        const last=hits.at(-1);
        eq([moving.wet,last.wet,last.t,last.when,last.at,last.splash],[true,true,c.when,when,at,null]);
        eq(level,last.level*N.steps.wet);
        last.splash={id,level};return;
      }
      side=-side;
      near(at.x,c.ear.x+Math.cos(c.ear.yaw)*N.steps.side*side,'left/right foot x');
      near(at.z,c.ear.z-Math.sin(c.ear.yaw)*N.steps.side*side,'left/right foot z');
      eq(level,N.steps[moving.pace].level);
      assert(!hits.length||when>hits.at(-1).when,'two footfalls at or before one time');
      hits.push({t:c.when,pace:moving.pace,wet:moving.wet,id,level,at,when,splash:null});
    }
  }};
  for(const row of rows){
    const [k,x,z,,,,yaw]=feet[row.step];
    c.n=k/per+1;c.when=k/hz;c.ear={x,z,yaw};eq(c.when,row.t);
    const cues=row.cues.filter(s=>s.what==='steps');assert(cues.length<=1);
    if(!cues.length)continue;
    moving=cues[0];PLAY.steps(c,moving);
  }
  for(const h of hits)eq(!!h.splash,h.wet,'lost or spurious wet layer');
  return hits;
}

// Reconstruct the original phase analytically. One unit is 1/40 of a
// stride. The three current rates advance 20, 27 and 36 units per tick.
// Do not use floating accumulation from table.js as the expected result.
// A sprint on the next update would have NO strike precisely when
// there are fewer than four units left over from the current strike.
export function original(batches){
  const out=[];
  const run=N.steps.run.rate*dt*40;
  let phase=0,was=false;
  for(const [t,pace] of batches){
    if(pace==='still'){phase=0;was=false;continue;}
    const inc=N.steps[pace].rate*dt*40;
    assert(Number.isInteger(inc)&&inc>0&&inc<40);
    if(!was)out.push({t,pace,when:t,edge:false});
    if(phase+inc>=40)out.push({t,pace,when:t+dt*Math.min(.999,(40-phase)/inc),
      edge:phase+inc-40+run<40});
    phase=(phase+inc)%40;was=true;
  }
  return out;
}

export function checkTimes(actual,reference,before){
  eq(actual.length,reference.length);
  for(const [i,hit] of actual.entries()){
    const a=reference[i];
    eq([hit.t,hit.pace],[a.t,a.pace]);
    if(!before&&a.edge)eq(hit.when,a.t+dt,'a late strike must land at the start of the next update');
    else assert(Math.abs(hit.when-a.when)<1e-9,'other strike moved at '+a.t);
  }
}

export function verify(s,data,before=false){
  const {label,seed,plan,batches,start,stop}=s,wet=wetNight(seed);
  eq([data.commands,data.plan],[s.commands,plan]);
  const v=audit(data),h=v.touch,{feet,rows}=data.trace;
  eq(v.failures,[]);eq([v.broken,v.seenWake,v.grace],[[nights.get(seed)],50,ready]);
  const braking=label==='brake',far=label==='quiet'||label==='walk';
  const expected=far?null:braking?ready:stop/hz;
  const caught=expected!==null&&contact-expected<=ear.memory;
  const selected=v.history.filter(r=>r.best?.personal);
  const last=selected.at(-1);
  const alarms=rows.flatMap(r=>r.cues.filter(e=>['sting','hunt starts'].includes(e.what)).map(e=>[r.t,e.what,e.who]));
  eq(alarms,far?[]:[[ready,'sting','listener'],[ready,'hunt starts','listener']]);
  eq(selected.map(r=>r.t),far?[]:Array.from({length:(expected-ready)/dt+1},(_,i)=>ready+i*dt));
  assert(selected.every(r=>r.best.kind==='run'&&r.best.reason==='selected'&&r.best.hide===-1&&
    r.best.node===rows[r.k/per].guard[0]&&r.best.limit===ear.hearRun));
  eq(rows.filter(r=>r.t>start/hz&&r.t<=stop/hz).map(r=>[r.t,r.input.pace]),batches);
  const cueRows=rows.filter(r=>r.t>start/hz).flatMap(r=>r.cues.filter(e=>e.what==='steps'));
  eq(cueRows.map(c=>[c.pace,c.wet]),batches.filter(([,p])=>p!=='still').map(([,p])=>[p,wet]));
  near(feet[stop][1],14);near(feet[stop][2],11.5);
  eq(v.end.lastFoot,stop);
  eq([v.end.caught,v.end.why,v.end.t],[caught,caught?'idle':null,caught?contact:plan.end/hz-dt]);
  if(braking||far){
    const {sounds:[e]}=v.history[stop/per];
    eq([e.kind,e.reason],[label==='quiet'?'sneak':'walk','outside']);assert(e.d>e.limit);
    eq(e.limit,(label==='quiet'?ear.hearSneak:ear.hearWalk)*(wet?rules.noise.water:1));
  }
  if(far){
    eq([h,last,v.end.lastHeard,rows.at(-1).count],[undefined,undefined,null,0]);
  }else{
    eq([h.t,h.close,h.pursuing,h.matching,h.state,h.hide,h.lastHeard,h.age,h.eligible,h.caught],
      [contact,true,true,true,'open',-1,expected,contact-expected,caught,caught]);
    // The memory must retain the selected spot, not a later, quieter
    // movement out of range. Check it at selection and through contact.
    for(const r of rows.slice(last.k/per,meet/per+1)){
      eq([r.last,r.heardAt,r.heardHide,r.count],[last.best.node,expected,-1,1]);
    }
    if(braking)assert.notEqual(last.best.node,rows[stop/per].guard[0]);
    if(!caught)eq(v.history[meet/per+2].mode,'search');
  }
  const hits=footfalls(data.trace),motion=hits.filter(r=>r.t>start/hz),old=original(batches);
  checkTimes(hits,original(rows.map(r=>[r.t,r.cues.find(c=>c.what==='steps')?.pace??'still'])),before);
  eq(motion.map(r=>[r.t,r.pace,r.wet]),old.map(r=>[r.t,r.pace,wet]));
  for(const r of motion)assert(/^step\.lino\.[0-3]$/.test(r.id));
  const beat=motion.at(-1),prior=old.at(-1).when;
  const after=contact-beat.when;
  assert(beat.when<=stop/hz+dt);
  return {label,seed,wet,job:v.broken[0],broken:rows.find(r=>r.told.some(e=>e.type==='break')).t,
    commands:s.commands,body:feet.length,rules:rows.length,trace:hash(data.trace),events:hash(hits.map(({when,...r})=>r)),
    when:hash(hits.map(r=>r.when)),motion:hash(motion.map(({wet,splash,...r})=>r)),
    footfalls:motion.length,splashes:motion.filter(r=>r.splash).length,warning:alarms.length/2,
    selected:selected.length,heard:expected,node:last?.best.node??null,hide:h?.hide??null,
    contact:h?.t??null,age:h?.age??null,catch:v.end.why,prior:round(prior),batch:beat.t,
    onset:round(beat.when),since:h?round(after):null,stale:caught&&after>ear.memory};
}

export function measure(before=false){
  const all=[],pairs=new Map(),dry=new Map();
  for(const seed of nights.keys())for(const label of cases.keys()){
    const s=route(seed,label),d=record(s.plan),r=verify(s,d,before);
    const onset=before||!['early','edge','late','long','lead','steady'].includes(label)?r.prior:r.batch+dt;
    near(r.onset,onset,label+' strike');
    if(['early','edge','late'].includes(label.split('-')[0])){
      const sprint=s.stop-7*per;
      const rest=[hash(program(s.plan).slice(sprint)),hash(d.trace.feet.slice(sprint+1)),hash(d.trace.rows.slice(sprint/per+1))];
      if(label.endsWith('-gap')){
        const prior=pairs.get(seed+'/'+label.split('-')[0]);
        assert.notEqual(r.commands,prior.commands);eq(rest,prior.rest,'sprint and all later observations');
      }else pairs.set(seed+'/'+label,{rest,commands:r.commands});
    }
    // The same commands on a wet floor, including both the first walk
    // and all input after the player stops. Equal dispatch except splash.
    const joint=[r.commands,r.motion,r.footfalls,r.warning,r.age,r.contact,r.catch,r.heard,r.node,r.hide,r.selected];
    if(seed===10)dry.set(label,joint);
    if(r.wet)eq(joint,dry.get(label),'dry/wet paired commands and floor strikes');
    all.push(r);
  }
  const sum=f=>all.reduce((a,r)=>a+f(r),0);
  const misses=all.filter(r=>r.stale).map(r=>[r.seed,r.label]);
  eq(misses,before?[...nights.keys()].flatMap(seed=>['edge','steady','long','lead'].map(label=>[seed,label])):[]);
  const counts={runs:all.length,body:sum(r=>r.body),rules:sum(r=>r.rules),paired: pairs.size,
    wet:sum(r=>r.wet),caught:sum(r=>!!r.catch),chases:sum(r=>r.warning),selected:sum(r=>r.selected),
    edge:sum(r=>r.age===ear.memory),search:sum(r=>r.age>ear.memory),far:sum(r=>!r.contact),
    footfalls:sum(r=>r.footfalls),splashes:sum(r=>r.splashes),late:misses.length};
  const stable=hash(all.map(({when,motion,onset,since,stale,...r})=>r));
  // Parent 4e538f9: includes every command, body, rule, event, selected
  // spot, sound ID, foot position and level, but not dispatched times.
  eq(stable,'596020fde8461c6ca4b6284feecd4c39d7ce4351f2f48cb19e10395ab623d00e');
  return {counts,stable,misses,all};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const opts=process.argv.slice(2);
  assert(opts.every(x=>['--require-onset','--before'].includes(x)));
  const study=measure(opts.includes('--before'));
  console.log(JSON.stringify(study));
  if(opts.includes('--require-onset')&&study.misses.length)process.exitCode=2;
}
