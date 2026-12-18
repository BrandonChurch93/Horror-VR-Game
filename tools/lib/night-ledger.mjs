// QA 2: ten consecutive seeds, three fixed routes. No bot, fixture,
// overrides, direct placements or re-rolling a night after an early end.
// node tools/lib/night-ledger.mjs GAME --write FILE
// node tools/lib/night-ledger.mjs GAME --verify FILE
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync,writeFileSync,statfsSync} from 'node:fs';
import {atBody,digest,sha} from './locker-night.mjs';
import {setup,draw,tape,routes,observe} from './night-draw.mjs';

const eq=assert.deepEqual,code=h=>h.code,round=x=>+x.toFixed(6);
const hash=()=>createHash('sha256');
const append=(h,row)=>h.update(JSON.stringify(row)+'\n');
const bySeed=(a,b)=>a.seed-b.seed;

export function play(m,input,seed,trace=null){
  const {rules:r,nav,makeBody,openSession}=m.data,{head,commands}=input;
  const {plan,assign}=draw(m,seed);
  const body=makeBody(m.data),b=body.state;
  let count=0,reads=0;
  const source={words:'keys',read(v,current){
    assert(current===s&&v===b&&v.steps===reads&&commands[reads]);
    return commands[reads++];
  }};
  const s=openSession({...m.data,body,source,seed});
  const n=s.night,start=s.state(),moves=hash(),callbacks=hash();
  const initial={open:plan.open,shut:plan.shut};
  const order=plan.wakes.map(w=>w.who);
  eq([start.seed,start.brain,start.order,start.hides,start.faults,start.faultsToCome],
    [seed,null,order,initial,[],r.jobs.count]);
  eq(n.C.map(c=>[c.id,c.wakeAt]).sort((a,b)=>a[1]-b[1]),plan.wakes.map(v=>[v.who,v.due]));
  eq(n.jobTimes,plan.slots.map(row=>row.due));
  eq(n.openHides.map(code),plan.open);
  const bits=nav.hides.map(h=>+plan.open.includes(h.code)).join('');
  const wakes=[],breaks=[],expected=[],held=new Map(),stills={},starts=[];
  const places=()=>({node:n.P.node,dist:n.C.map(c=>[c.dP,c.eP,c.awake])});
  let previous=places();
  s.onStep((sounds,told,sess)=>{
    const at=count*r.dt,k=count*m.period;
    eq([sess===s,b.steps,n.t,n.step],[true,k,at,count+Number(!n.done)]);
    eq(n.hideOpen.join(''),bits,'availability changed during a night');
    const line=observe(sounds,told,s);
    append(callbacks,line);if(trace)trace.push(line);
    const actual=told.filter(e=>e.type==='wake').map(e=>e.who),due=[];
    for(const [i,c] of n.C.entries()){
      const [walk,straight,awake]=previous.dist[i];
      if(awake){assert(c.awake);continue;}
      const slot=plan.wakes.find(w=>w.who===c.id);
      const near=walk<=r.wakeClear;
      if(at>=slot.due&&near&&at<slot.due+r.wakeWait){
        held.set(c.id,(held.get(c.id)??0)+1);
      }else if(at>=slot.due){
        due.push(c.id);
        eq(c.graceUntil,near?at+r.wakeTell:-1);
        wakes.push({who:c.id,due:slot.due,at,delay:at-slot.due,waitTicks:held.get(c.id)??0,
          walk:round(walk),straight:round(straight),node:previous.node,graceUntil:c.graceUntil});
      }
      eq(c.awake,due.includes(c.id));
    }
    eq(actual,due);
    eq(sounds.filter(x=>x.what==='wake').map(x=>x.who),actual);
    const events=told.filter(e=>e.type==='break');
    const slot=plan.slots[expected.length];
    if(slot&&slot.tick===at){
      // opening() runs before humanStep: the incoming body position
      // in s.inputs is NOT the node that chose this fault.
      const wanted=assign(expected.length,previous.node);
      expected.push(wanted);
      const j=n.jobs[breaks.length];
      eq(events.length,1);
      eq([events[0].job,events[0].walk,j.code,j.brokeAt,Math.round(j.walk*100)],
        [wanted.code,+(wanted.cm*.01).toFixed(1),wanted.code,wanted.at,wanted.cm]);
      breaks.push({at,code:events[0].job,walk:round(j.walk),player:previous.node,
        node:j.node,room:nav.jobs.find(x=>x.node===j.node&&x.code===j.code).room});
    }else eq(events,[]);
    eq(sounds.filter(x=>x.what==='fault starts').map(x=>x.job),events.map(e=>e.job));
    eq(n.jobs.map(code),breaks.map(code));
    if(actual.length||events.length)starts.push([count,at,actual,events.map(e=>e.job)]);
    previous=places();count++;
  });
  const marks=new Map(Object.entries(head.marks).map(([name,k])=>[k,name]));
  while(!s.over){
    assert(reads<commands.length&&b.steps===reads);
    const {x,z,eye}=b;
    s.step();
    eq([b.steps,b.px,b.pz,b.peye],[reads,x,z,eye]);
    append(moves,[reads,b.x,b.z,b.yaw,b.pitch,b.eye,b.phase,b.hidden,b.torch,b.tablet,b.cam]);
    const label=marks.get(reads);
    if(!label)continue;
    const state=s.state();
    stills[label]={step:reads,t:n.t,clock:s.clock,prompt:b.prompt,
      focus:b.focus?.kind==='hide'?[body.hides[b.focus.i].code,b.focus.open]:null,
      faults:state.faults.map(code),player:state.player};
    if(label==='offer'){
      const h=body.hides.find(h=>h.code===head.spot),open=plan.open.includes(h.code);
      eq(stills[label].focus,[head.spot,open]);
      assert(b.prompt.includes(h.name)&&b.prompt.includes(open?'hide in here':h.shut));
    }
    if(label==='inside')eq(state.player.hidden,head.spot);
    if(label==='tablet')eq([state.player.tablet,state.player.cam],[true,3]);
  }
  const last=s.state(),end=last.result;
  eq([end.endT,n.step,reads,s.inputs.length],[r.dt*(count-1),count-1,atBody(count),count]);
  eq([n.result.shut,n.result.order,last.hides,last.order],[plan.shut,order,initial,order]);
  eq(wakes.map(w=>w.who),order.slice(0,wakes.length));
  eq(breaks.map(j=>[j.code,j.at]),last.faults.map(j=>[j.code,j.brokeAt]));
  eq(breaks.map(code),end.jobs);
  eq(end.jobsFixed,0);
  eq(s.story.filter(v=>v.type==='wake').map(v=>[v.who,v.t]),wakes.map(w=>[w.who,w.at]));
  eq(s.story.filter(v=>v.type==='break').map(v=>[v.job,v.t]),breaks.map(j=>[j.code,j.at]));
  const missing={wakes:order.slice(wakes.length),slots:plan.slots.slice(breaks.length).map(v=>v.tick)};
  if(end.reason!=='caught'){
    eq([end.reason,missing,count,last.clock],['jobs left broken',{wakes:[],slots:[]},r.night/r.dt,'6:00 AM']);
  }
  return {seed,route:head.name,plan,stills,wakes,expected,breaks,starts,missing,end,
    steps:reads,callbacks:count,body:moves.digest('hex'),rules:callbacks.digest('hex'),
    intent:digest(commands.slice(0,reads)),inputs:digest(s.inputs),story:digest(s.story),final:digest(last)};
}

function group(rows,key){
  const all=new Map();
  for(const r of rows){
    const id=JSON.stringify(key(r));
    if(!all.has(id))all.set(id,[]);
    all.get(id).push(r.seed);
  }
  return {distinct:all.size,repeats:[...all].filter(([,a])=>a.length>1)
    .map(([id,seeds])=>({values:JSON.parse(id),seeds}))};
}
const complete=v=>!v.missing.slots.length&&!v.missing.wakes.length;
export function summarize(rows){
  const first=rows.filter(x=>x.route===routes[0]),names=first.map(x=>x.seed);
  eq(first.length,10);eq(new Set(names).size,names.length);
  const byRoute={};
  for(const name of routes){
    const list=rows.filter(x=>x.route===name),full=list.filter(complete);
    eq(list.map(x=>x.seed),names);
    list.forEach((v,i)=>eq(v.plan,first[i].plan));
    const wraps=list.filter(x=>x.end.reason!=='caught').map(x=>x.seed);
    const faults=list.flatMap(v=>v.breaks),wakes=list.flatMap(v=>v.wakes);
    const seen=[...new Set(faults.map(code))].sort((a,b)=>+a.slice(1)- +b.slice(1));
    const byJob=v=>v.breaks.map(code),byWake=v=>v.wakes.map(w=>w.who);
    const bySpot=v=>v.plan.open;
    byRoute[name]={complete:full.map(x=>x.seed),dawn:wraps,
      events:[faults.length,wakes.length],seen,delayed:wakes.filter(x=>x.delay).length,
      fallback:list.flatMap(x=>x.expected).filter(x=>x.fallback).length,
      short: list.flatMap(v=>v.breaks.filter(x=>x.walk<25).map(x=>[v.seed,x.code,x.walk])),
      scheduled:group(list,x=>x.plan.wakes.map(w=>w.who)),availability:group(list,bySpot),
      orders:group(full,byWake),repairs:group(full,byJob),sets:group(full,x=>byJob(x).sort()),
      combined:group(full,v=>[byJob(v),byWake(v),bySpot(v)])};
  }
  const total=k=>rows.reduce((s,v)=>s+v[k],0);
  const same=[],different=[];
  for(const a of first){
    const b=rows.find(v=>v.route==='plant'&&v.seed===a.seed);
    if(!complete(a)||!complete(b))continue;
    (a.breaks.every((x,i)=>x.code===b.breaks[i].code)?same:different).push(a.seed);
  }
  const main=byRoute.office;
  const strict=[main.orders,main.repairs,main.availability].every(x=>x.distinct===names.length);
  return {steps:total('steps'),callbacks:total('callbacks'),byRoute,same,different,
    strict:strict?'PASS':'FAIL',combinations:main.combined.distinct,
    varying:[main.orders,main.sets,main.availability].every(v=>v.distinct>1)};
}

export async function matrix(dir,reverse=false){
  const m=await setup(dir),inputs=routes.map(name=>tape(m,name));
  const rows=[];
  const seeds=reverse?[...m.seeds].reverse():m.seeds;
  for(const input of reverse?[...inputs].reverse():inputs){
    const batch=[];
    for(const seed of seeds){
      const row=play(m,input,seed);batch.push(row);
      console.log(input.head.name,seed,row.breaks.map(x=>x.code+'@'+x.at).join(' '),
        row.wakes.map(x=>x.who+'@'+x.at).join(' '),row.end.reason,row.end.endT,row.end.caughtBy??'');
    }
    rows.push(...batch);
  }
  rows.sort((a,b)=>routes.indexOf(a.route)-routes.indexOf(b.route)||bySeed(a,b));
  m.pkg.site.clean();
  return {pin:m.pin,seeds:m.seeds,routes:inputs.map(x=>x.head),summary:summarize(rows),rows};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,op,path]=process.argv.slice(2);
  assert(['--write','--verify','--strict'].includes(op));
  eq(dirname(resolve(path)),resolve('out/work'));
  const result=await matrix(dir,op==='--verify'),bytes=Buffer.from(JSON.stringify(result)+'\n');
  if(op==='--write'){
    const st=statfsSync('.');
    assert(st.bsize*st.bavail>2101248*1024+bytes.length+65536);
    writeFileSync(path,bytes,{flag:'wx'});
  }
  assert(readFileSync(path).equals(bytes),'saved night ledger differs');
  console.log(op,sha(bytes),bytes.length,JSON.stringify(result.summary));
  // A complete repeat is not a pass for the literal uniqueness test.
  if(op==='--strict'&&result.summary.strict!=='PASS')process.exitCode=2;
}
