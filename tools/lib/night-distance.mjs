// The 25 m minimum is a separate assertion from QA 2's variety test.
// Start each branch at the desk. Never splice player or creature state.
// node tools/lib/night-distance.mjs GAME LEDGER --write|--verify|--strict REPORT
// node tools/lib/night-distance.mjs GAME LEDGER --starts|--verify-starts STARTS REPORT
// node tools/lib/night-distance.mjs GAME LEDGER --all-starts|--verify-all-starts ALL REPORT STARTS
import assert from 'node:assert/strict';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {sha,digest} from './locker-night.mjs';
import {crossing} from './first-repair-plan.mjs';
import {setup,draw,tape,observe} from './night-draw.mjs';
import {play,summarize} from './night-ledger.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6),wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
export function branch(m,original,row,expected,control,look=false){
  const {hz,period,g}=m,{map,nav,rules,makeBody,openSession}=m.data,minimum=rules.jobs.minWalk;
  const nodeXY=k=>[nav.x[k],nav.y[k]];
  const {seed,breaks}=row,last=breaks.at(-1);
  eq([last.code,breaks.length],['J12',3]);
  const due=last.at*hz+1,fork=due-(control?2*hz:0);
  const commands=original.commands.slice(0,fork),trace=[],foot=[],doors=[],stops=[];
  const body=makeBody(m.data),b=body.state;
  const s=openSession({...m.data,seed,body,source:{read(v,session){
    assert(session===s&&v===b&&commands[b.steps]);return commands[b.steps];
  }}});
  const {assign,plan}=draw(m,seed),n=s.night;
  const guesses=[],actual=[];
  let previous=n.P.node;
  s.onStep((sounds,told)=>{
    const line=observe(sounds,told,s);
    if(b.steps<fork)eq(line,expected[trace.length]);
    trace.push(line);
    for(const v of told.filter(e=>e.type==='break')){
      const j=n.jobs[actual.length],spec=assign(actual.length,previous);
      eq([spec.at,spec.code,spec.cm],[n.t,v.job,Math.round(j.walk*100)]);
      guesses.push(spec);actual.push({at:n.t,code:v.job,metres:round(j.walk),node:previous});
    }
    previous=n.P.node;
  });
  while(b.steps<fork){assert(!s.over);s.step();}
  const onFloor=()=>[b.x,b.z],xyz=()=>onFloor().map(round);
  const mark=label=>stops.push({label,k:b.steps,t:n.t,xy:xyz(),yaw:round(b.yaw),
    player:n.P.node,prompt:b.prompt,torch:b.torch,phase:b.phase,mode:n.C[0].mode});
  let metres=0;
  function step(move,turn,pace){
    assert(!s.over&&commands.length===b.steps&&Math.hypot(...move)<=1+1e-9);
    const from=onFloor(),opts={...commands.at(-1),move,turn:[turn,0],pace};
    commands.push(opts);s.step();
    const to=onFloor(),d=Math.hypot(to[0]-from[0],to[1]-from[1]);
    eq([b.phase,b.px,b.pz,b.torch,b.tablet],['free',...from,false,false]);
    assert(body.ok(...to)&&d<=rules.player[pace]/hz+1e-9);
    g.check(...to,b.eye);g.check((from[0]+to[0])/2,(from[1]+to[1])/2,b.eye);
    const door=crossing(map,from,to,rules.hand.body);
    if(door)doors.push({...door,k:b.steps});
    foot.push([b.steps,b.x,b.z,b.yaw,d,b.prompt]);metres+=d;
  }
  // Turn at rest. Once looking along the aisle, hold the stick in the
  // local direction of each straight part; don't slide off an obstacle.
  function turn(yaw,steps){
    const delta=wrap(yaw-b.yaw)/steps;
    for(let i=0;i<steps;i++)step([0,0],delta,'walk');
    assert(Math.abs(wrap(b.yaw-yaw))<1e-9);
  }
  function to(x,z,pace){
    const start=onFloor(),dx=x-b.x,dz=z-b.z;
    const stride=rules.player[pace]/hz,len=Math.hypot(dx,dz),count=Math.ceil(len/stride-1e-8);
    const c=Math.cos(b.yaw),sn=Math.sin(b.yaw);
    const move=[(dx*c-dz*sn)/(count*stride),(-dx*sn-dz*c)/(count*stride)];
    for(let i=1;i<=count;i++){
      step(move,0,pace);
      assert(Math.hypot(b.x-start[0]-dx*i/count,b.z-start[1]-dz*i/count)<1e-8,
        'blocked '+seed+' step '+b.steps+' at '+xyz());
    }
  }
  mark('fork');
  if(control){
    // Stand farther west for the last break only. Retain the first
    // two wings, same three random values, same clock, same direction.
    to(b.x-1.5,b.z,'walk');
    while(b.steps<due)step([0,0],0,'walk');
  }
  eq(b.steps,due);mark('break');
  const prefix=trace.slice(0,Math.ceil(fork/period));
  eq(digest(prefix),digest(expected.slice(0,prefix.length)));
  eq(guesses.slice(0,2),row.expected.slice(0,2));
  const spec=guesses[2],tap=body.jobs.find(j=>j.code===last.code);
  const taken=guesses.slice(0,2).map(j=>j.wing);
  const options=nav.jobs.filter(j=>!taken.includes(j.wing)).map(j=>[j.code,j.wing,spec.distances[j.code]]);
  eq(plan,row.plan);eq(guesses.length,3);
  if(control){
    eq(spec.fallback,false);
    assert(spec.cm>=minimum*100);
  }else{
    eq(guesses,row.expected);eq(spec.fallback,true);
    eq(spec.cm,Math.max(...options.map(a=>a[2])));
    assert(spec.cm<minimum*100&&options.every(v=>v[2]<minimum*100));
    turn(-Math.PI/2,hz/2);
    to(19.85,37.35,'run');mark('west door');
    to(34.25,37.35,'run');mark('restrooms');
    to(37.25,36.45,'run');
    turn(Math.atan2(b.x-tap.wx,b.z-tap.wz),period);
    mark('prompt');
    eq(doors.map(d=>d.door),['D20','D21','D22']);
    eq([b.focus?.kind,b.focus?.o.code,b.pace],['job',tap.code,'still']);
    assert(b.prompt.includes(tap.fix)&&!s.over&&metres<minimum);
  }
  eq(s.inputs.length,trace.length);
  const output={seed,control,due,fork,chosen:spec,from:nodeXY(spec.node),to:nodeXY(tap.node),
    taken,options,actual,stops,doors,metres:round(metres),last:xyz(),target:[tap.wx,tap.wz],
    steps:b.steps,callbacks:trace.length,sharedCallbacks:prefix.length,matched:digest(prefix),
    intent:digest(commands),trace:digest(trace),inputs:digest(s.inputs),foot:digest(foot)};
  console.log(seed,control?'west control':'as played',actual.at(-1),spec.fallback?'fallback':'normal',
    'moved',output.metres,'m',b.prompt||'-',stops.at(-1).t,'s');
  if(look){
    // Optional extension *after* the measured stop. Look down, bring up
    // the light, then read the three notices. Do not touch the tap.
    assert(!control);
    const d=Math.hypot(tap.wx-b.x,tap.wz-b.z);
    const angle=(Math.atan2(.9-b.eye,d)-b.pitch)/period;
    const idle=commands.at(-1);
    for(let i=0;i<2*hz;i++){
      assert(!s.over);
      commands.push({...idle,turn:[0,i<period?angle:0],flashlight:true,
        tablet:i>=hz,cam:i===hz?3:-1});
      s.step();
      eq(xyz(),output.last);eq(b.focus?.o.code,tap.code);
    }
    eq(s.state().faults.map(j=>j.fixedAt),[-1,-1,-1]);
  }
  return {output,trace,commands,foot};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)
  await main();

async function main(){
const [dir,path,op,file]=process.argv.slice(2);
if(op==='--all-starts'||op==='--verify-all-starts'){
  assert(process.argv[7],'pass the smaller departure survey for comparison');
  return departures(dir,path,file,process.argv[6],op==='--verify-all-starts',process.argv[7]);
}
if(op==='--starts'||op==='--verify-starts')
  return departures(dir,path,file,process.argv[6],op==='--verify-starts');
assert(['--write','--verify','--strict'].includes(op));eq(dirname(resolve(file)),resolve('out/work'));
const raw=read(path),study=JSON.parse(raw),m=await setup(dir),{pin}=m;
const {map,rules}=m.data,minimum=rules.jobs.minWalk;
eq([pin,m.seeds,summarize(study.rows)],[study.pin,study.seeds,study.summary]);
eq([minimum,map.job_rule.min_walk],[25,25]);
const original=tape(m,'court');
const short=study.rows.filter(r=>r.breaks.some(j=>j.walk<minimum));
assert(short.length>0&&short.every(r=>r.route==='court'));
const results=[];
for(const row of short){
  const trace=[];
  eq(JSON.parse(JSON.stringify(play(m,original,row.seed,trace))),row);
  for(const control of [false,true])results.push(branch(m,original,row,trace,control).output);
}
const bytes=Buffer.from(JSON.stringify({pin,ledger:sha(raw),minimum,results})+'\n');
if(op==='--write'){
  const fs=statfsSync('.');assert(fs.bavail*fs.bsize>2101248*1024+bytes.length+65536);
  write(file,bytes,{flag:'wx'});
}
eq(sha(read(file)),sha(bytes));m.pkg.site.clean();
console.log(op,sha(bytes),bytes.length,'bytes');
if(op==='--strict'&&results.some(v=>v.chosen.cm<minimum*100))process.exitCode=2;
}

// The same 1914 sprint, with more time spent standing still before
// turning. Compare all quarter-second starts up to the original catch.
// For each adjacent pair with different outcomes, fill that interval
// one body step at a time. No monotone-response assumption or save states.
async function departures(dir,path,file,tap,reverse,survey=null){
  eq(dirname(resolve(file)),resolve('out/work'));
  const raw=read(path),study=JSON.parse(raw),prior=read(tap),routes=JSON.parse(prior);
  const m=await setup(dir),{pin,hz,period}=m,{makeBody,openSession}=m.data;
  eq([study.pin,study.seeds,study.summary,routes.pin,routes.ledger],
    [pin,m.seeds,summarize(study.rows),pin,sha(raw)]);
  const route=tape(m,'court'),row=study.rows.find(x=>x.route==='court'&&x.seed===1914);
  const expected=[],seed=row.seed;
  eq(JSON.parse(JSON.stringify(play(m,route,seed,expected))),row);
  const run=branch(m,route,row,expected,false),a=run.output;
  eq(JSON.parse(JSON.stringify(a)),routes.results.find(v=>v.seed===seed&&!v.control));
  const {due}=a,script=run.commands.slice(due),span=row.steps-due;
  const goal=a.stops.at(-1).prompt;
  eq([row.end.caughtBy,span%period,span/hz],['statue',0,row.end.endT-a.chosen.at]);
  assert(span>0&&goal.length&&script.length===run.foot.length);
  const coarse=Array.from({length:1+span/period},(_,i)=>i*period);
  const seen=new Map(),crossingAt=new Map();
  const {catchR}=m.data.rules;
  const sample=survey&&read(survey),baseline=sample&&JSON.parse(sample);
  if(sample)eq([baseline.pin,baseline.ledger,baseline.tap,baseline.seed,baseline.script,
    baseline.hz,baseline.period,baseline.due,baseline.span,baseline.coarse],
    [pin,sha(raw),sha(prior),seed,digest(script),hz,period,due,span,coarse]);
  function tryAt(wait){
    const fork=due+wait,commands=route.commands.slice(0,fork).concat(script);
    const body=makeBody(m.data),b=body.state,trace=[];
    const s=openSession({...m.data,seed,body,source:{read(v,current){
      assert(v===b&&current===s&&commands[b.steps]);return commands[b.steps];
    }}});
    s.onStep((sounds,events)=>{
      trace.push(observe(sounds,events,s));
      const n=s.night;
      if(!sample||n.t!==row.end.endT)return;
      // Read after the rules and before this callback's next body step.
      // Use the rules' actor, not its interpolated visual stand-in.
      const {P}=n,c=n.C.find(v=>v.id==='statue');
      assert(!crossingAt.has(wait)&&P.human&&P.hidden<0&&P.entering<=0&&b.phase==='free');
      eq([b.steps,P.px,P.py],[n.t*hz,b.x,b.z]);
      const straight=Math.hypot(c.px-b.x,c.py-b.z);
      assert(Math.abs(straight-c.eP)<1e-10&&c.dP>=straight-1e-10);
      const active=c.awake&&n.t>=c.graceUntil,close=straight<=catchR,byPath=c.dP<=catchR+1.2;
      const taken=events.some(v=>v.type==='caught'&&v.who===c.id);
      eq(taken,!!(active&&!c.lit&&c.sees&&close&&byPath));
      crossingAt.set(wait,{wait,k:b.steps,t:n.t,player:[b.x,b.z],statue:[c.px,c.py],
        active,lit:!!c.lit,sees:!!c.sees,straight,walk:c.dP,close,byPath,taken});
    });
    let first=null,metres=0,firstMotion=null;
    while(!s.over&&b.steps<commands.length){
      s.step();
      if(b.steps<=fork||s.over)continue;
      const d=Math.hypot(b.x-b.px,b.z-b.pz);
      metres+=d;
      if(d>1e-8&&firstMotion===null)firstMotion=b.steps;
      // The player follows the very same path as long as still free.
      const v=run.foot[b.steps-fork-1];
      eq([b.x,b.z,b.yaw,d,b.prompt],v.slice(1));
      if(!first&&b.prompt===goal){
        eq(b.focus?.o.code,a.chosen.code);
        first={step:b.steps,t:s.night.t,metres:round(metres)};
      }
    }
    const end=s.state().result,prefix=Math.ceil(fork/period);
    eq(digest(trace.slice(0,prefix)),digest(expected.slice(0,prefix)));
    eq(s.night.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt]),
      row.breaks.map(j=>[j.code,j.at,-1]));
    if(!wait)eq([digest(trace),b.steps],[a.trace,a.steps]);
    if(wait===span)eq([trace.length,digest(trace),end],[expected.length,digest(expected),row.end]);
    if(s.over)eq(end.reason,'caught');
    else{
      assert(first);
      eq([b.steps,b.prompt,round(metres)],[commands.length,goal,a.metres]);
    }
    const v={wait,seconds:round(wait/hz),firstMotion,first,metres:round(metres),
      steps:b.steps,t:s.night.t,who:end?.caughtBy??null,room:s.state().player.room,
      result:s.over?'caught':'arrived',rules:digest(trace),intent:digest(commands.slice(0,b.steps))};
    assert(!seen.has(wait));seen.set(wait,v);
  }
  const visit=times=>(reverse?[...times].reverse():times).forEach(tryAt);
  if(sample){
    visit(Array.from({length:span+1},(_,i)=>i));
    eq(seen.size,span+1);
    eq(baseline.samples,baseline.samples.map(v=>seen.get(v.wait)));
    for(const w of coarse)assert(baseline.samples.some(v=>v.wait===w));
    for(const v of seen.values())eq(crossingAt.has(v.wait),v.t>=row.end.endT);
  }else{
    visit(coarse);
    for(const w of coarse.slice(1))if(seen.get(w).result!==seen.get(w-period).result)
      visit(Array.from({length:period-1},(_,i)=>w-period+i+1));
  }
  const samples=[...seen.values()].sort((a,b)=>a.wait-b.wait);
  const changes=samples.filter((v,i)=>i&&v.result!==samples[i-1].result)
    .map(v=>[seen.get(v.wait-1).wait,v.wait]);
  const extended=sample?{survey:sha(sample),catchR,
    crossings:[...crossingAt.values()].sort((a,b)=>a.wait-b.wait)}:{};
  const bytes=Buffer.from(JSON.stringify({pin,ledger:sha(raw),tap:sha(prior),seed,hz,period,
    due,span,coarse,script:digest(script),samples,changes,...extended})+'\n');
  if(!reverse){
    const st=statfsSync('.');assert(st.bsize*st.bavail>2101248*1024+bytes.length+65536);
    write(file,bytes,{flag:'wx'});
  }
  eq(read(file).equals(bytes),true);m.pkg.site.clean();
  console.log(reverse?'verified':'saved',sha(bytes),bytes.length,'bytes',samples.length,'starts',changes);
  if(sample){
    console.log('arrived',samples.filter(x=>!x.who).length,'caught',samples.filter(x=>x.who).length);
    for(const w of changes.flat())console.log(seen.get(w),crossingAt.get(w));
    return;
  }
  for(const v of samples)console.log(v.wait,v.seconds,v.result,v.who,v.room,v.t,v.metres,v.first);
}
