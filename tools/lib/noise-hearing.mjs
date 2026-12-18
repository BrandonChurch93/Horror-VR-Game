// QA 8. Identical player positions and identical footstep signals.
// Find windows on silent patrols only. Test both ordinary sessions and
// check the winning sound with an independent trace of their rules input.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest} from './locker-night.mjs';
import {lab,name,plan,player,calibrate,distance,origin,close} from './noise-route.mjs';
const eq=assert.deepEqual;
export const clean=n=>!n.F.pa&&!n.F.mask&&!n.F.water;
export const patrol=c=>[c.awake,c.mode,c.node,c.budget,c.dP,c.heardAt,c.last,c.station,c.ep?.player??null];
const brain=n=>[n.t,n.P.node,n.jobs.map(q=>q.code),n.sounds,n.C.map(patrol)];
const label={knock:'loud',throw:'thrown',lure:'lure'};
const only=n=>n.C.filter(c=>c.awake).map(c=>c.id);
const cut=n=>n.sounds.filter(v=>v.loud);
const silent=t=>{eq(cut(t.n),[]);eq(t.events,[]);};

// Rules-only search reuses just the normal guard inputs to the station,
// then stays still. On the selected night replay both arms with the body
// from the start. No spawn override, masking override or jump to the room.
function find(m,r,cal){
  const {sim,rules}=m.data,{listener:li,wakes,dt}=rules,{node:goal,r:radius}=cal.event;
  const rehearsal=player(m,r.f,1);rehearsal.reach(r);
  const walk=rehearsal.s.inputs,idle=walk.at(-1);
  eq([idle.pace,idle.bumps,idle.throws,idle.lures],['still',[],[],[]]);
  const last=384;let eligible=0,checked=0;
  for(let seed=1;seed<=last;seed++){
    const n=sim.openNight(structuredClone(rules),null,seed,{tell:true});
    const c=n.C.find(o=>o.id==='listener');
    if(c.wakeAt!==wakes[0])continue;
    eligible++;
    while(!n.done&&n.step*dt<wakes[1]-16){
      n.tick(walk[n.step]??idle);
      if(!c.awake||c.mode!=='patrol'||!clean(n)||n.t<=c.graceUntil+r.delay/m.hz||
        c.dP<=li.hearWalk+.5)continue;
      checked++;
      const d=sim.dist(c.node,goal);
      if(d<=li.hearWalk||d>Math.min(radius,li.hearWalk+5))continue;
      const before=patrol(c),time=n.t+dt;
      n.tick(idle);
      if(clean(n)&&c.mode==='patrol'&&!n.done)return {seed,time,before,d,eligible,checked};
    }
  }
  assert.fail(name(r.f)+': no unmasked patrol in '+last+' seeds');
}

export function paired(m,r,cal,window,on,keep=true){
  const {sim}=m.data,{seed,time}=window,{f}=r;
  const t=player(m,f,seed,keep),{s,b,n,c}=t,heard=[];
  const trace=sim.openNight(structuredClone(n.cfg),null,seed,{tell:true,trace:true});
  let before=null;
  s.onStep(()=>{
    trace.tick(structuredClone(s.inputs.at(-1)));
    eq(brain(n),brain(trace));
    if(n.t===time-m.data.rules.dt)before=patrol(c);
    for(const h of trace.told)if(h.type==='heard')heard.push({t:n.t,what:h.what,from:h.from,r:h.r});
  });
  t.reach(r);
  t.wait(time*m.hz+1-r.delay-b.steps);
  eq(only(n),['listener']);silent(t);
  const act=t.act(r,on);
  eq(n.t,time);eq(before,window.before);eq(only(n),['listener']);assert(clean(n));
  eq(sim.dist(before[2],cal.event.node),window.d);
  if(on)eq(cut(n),[cal.event]);else silent(t);
  if(on&&window.d<=f.radius){
    eq(heard,[{t:time,what:label[f.how],from:+window.d.toFixed(1),r:f.radius}]);
  }else{
    eq(heard,[]);eq(c.mode,'patrol');eq(c.heardAt,before[5]);
  }
  return {...t,act,heard};
}

function flight(m,r,t,source){
  const {rules}=m.data,{hand}=rules,{b,o,act:{arc,record}}=t;
  const held=record.held.slice(0,3),first=arc[0],last=arc.at(-1);
  const cp=Math.cos(b.pitch),speed=hand.throw/m.hz;
  const dx=-Math.sin(b.yaw)*cp,dz=-Math.cos(b.yaw)*cp;
  const v=[dx*speed,(hand.throw*Math.sin(b.pitch)+1.5)/m.hz,dz*speed];
  const g=hand.gravity/(m.hz**2);
  // Reconstruct release before the first movement, not by treating
  // first frame minus previous frame as a teleport.
  const launch=[first[0]-v[0],first[1]-v[1]+g,first[2]-v[2]];
  close(launch[0],b.x+.3*dx);close(launch[1],b.eye-.15);close(launch[2],b.z+.3*dz);
  for(const [j,p] of arc.entries()){
    const k=j+1;
    for(let i=0;i<3;i++){
      const y=launch[i]+k*v[i];
      close(p[i],i===1?Math.max(0,y-g*k*(k+1)/2):y);
    }
  }
  const cueError=distance(source,origin(o)),length=distance(origin(b),origin(o));
  assert(length>2&&cueError<.01);eq(last,[o.x,0,o.z]);
  const delta=launch.map((value,i)=>value-held[i]),gap=Math.hypot(...delta);
  return {offered:t.act.offer,held,first,launch,delta,gap,last,broken:o.broken,length,cueError,
    arc:digest(arc),frames:arc.length};
}
export function compare(m,r,cal,window){
  const {sim,rules,nav}=m.data,{f}=r,{time,before,seed,d}=window;
  const a=paired(m,r,cal,window,true),q=paired(m,r,cal,window,false);
  const {s,n,c,b}=a,byPlayer=f.how==='knock',{node:goal}=cal.event;
  const {bumps,throws,lures,...same}=s.inputs.at(-1);
  eq(q.s.inputs.at(-1),{...same,bumps:[],throws:[],lures:[]});
  eq(s.inputs.slice(0,-1),q.s.inputs.slice(0,-1));
  eq(bumps,byPlayer?[f.i]:[]);eq(throws.map(t=>t.i),f.how==='throw'?[f.i]:[]);
  eq(lures,f.how==='lure'?[f.i]:[]);
  eq(n.sounds.filter(e=>!e.loud),q.n.sounds);
  const steps=s.sounds.filter(v=>v.what==='steps');
  eq(steps,q.s.sounds.filter(v=>v.what==='steps'));
  eq(steps.map(v=>v.pace),byPlayer?['walk']:[]);
  if(byPlayer){
    eq(q.n.sounds.length,1);
    const step=q.n.sounds[0];
    eq([step.r,step.what,step.self],[rules.listener.hearWalk,'walk',true]);
    assert(before[4]-distance([r.p.x,r.p.z],r.p.end)>step.r);
  }
  assert(d<=f.radius);
  eq([c.mode,c.last,c.ep.player,c.heardAt,cal.event.byPlayer],
    ['hunt',goal,byPlayer,byPlayer?time:before[5],byPlayer]);
  eq(s.sounds.some(v=>v.what==='hunt starts'&&v.who==='listener'),byPlayer);
  const cue=a.events.find(e=>e.cue.thing).cue,source=origin(cue);
  const snap=[nav.x[goal],nav.y[goal]],error=distance(source,snap);
  if(f.how!=='throw')eq([goal,source],[f.node,origin(m.body.makers[f.i])]);
  assert(error<rules.hand.reach);
  const release=f.how==='throw'?flight(m,r,a,source):null;
  const active=a.events.map(e=>e.cue),heard=a.heard[0];
  const wait=d/rules.listener.investigate+2;
  const response=[],quiet=[];
  let split=null,graph=Infinity,closest=null;
  for(;;){
    const at=n.posOf(c),empty=q.n.posOf(q.c),now=distance(source,at);
    eq(n.t,q.n.t);silent(q);eq(q.c.mode,'patrol');eq(q.heard,[]);
    eq(only(n),['listener']);eq(only(q.n),['listener']);
    if(split===null&&distance(at,empty)>1e-6)split=n.t;
    graph=Math.min(graph,sim.dist(c.node,goal));
    if(!closest||now<closest.near)closest={at,t:n.t,near:now,empty,quiet:distance(source,empty),
      graph:sim.dist(c.node,goal),onLink:c.budget,node:c.node,
      previous:[nav.x[c.node],nav.y[c.node]],guard:origin(b)};
    response.push([n.t,...at,c.node,c.budget,c.mode,c.dP,c.heardAt]);
    quiet.push([q.n.t,...empty,q.c.node,q.c.budget,q.c.mode,q.c.dP,q.c.heardAt]);
    if(s.over||c.mode==='search'||n.t-time>=wait)break;
    for(let j=0;j<m.period;j++){a.step();q.step();}
  }
  assert(split!==null&&a.events.filter(e=>e.cue.thing).length===1);
  if(s.over)assert(byPlayer&&n.result.caughtBy==='listener'&&n.t-time<=rules.listener.memory);
  else eq([c.mode,c.node],['search',goal]);
  const route={steps:r.approach.length,metres:r.metres,k:r.p.k,approach:digest(r.approach),
    action:digest(r.action),control:digest(r.control),before:a.act.start,cues:active};
  const proof=t=>({commands:t.b.steps,callbacks:t.trace.length,inputs:digest(t.s.inputs),trace:digest(t.trace)});
  return {f,window,route,cal,goal,source,snap,error,byPlayer,steps,heard,
    release,split,graph,withinTwo:graph<=2,closest,caught:s.over,end:n.t,mode:c.mode,
    active:proof(a),control:proof(q),response:digest(response),quiet:digest(quiet)};
}

export async function test(m,saved=null){
  const rows=[],bad=[];
  if(saved){eq(m.pin,saved.pin);eq(saved.rows.map(x=>x.f),m.cases);}
  for(const [i,f] of m.cases.entries()){
    try{
      const r=plan(m,f),cal=calibrate(m,r),window=saved?saved.rows[i].window:find(m,r,cal);
      const row=compare(m,r,cal,window);
      if(saved)eq(JSON.parse(JSON.stringify(row)),saved.rows[i]);
      rows.push(row);
      console.log(name(f),window.seed,window.time,window.d,row.goal,row.caught?'caught':'search',
        'graph',row.graph,'closest',row.closest.near.toFixed(3),'quiet',row.closest.quiet.toFixed(3),
        'throw',row.release?.length.toFixed(3)??'-');
    }catch(e){
      bad.push(name(f));console.log(name(f),e.message.slice(0,255),e.stack.split('\n').filter(x=>x.includes(' at ')).slice(0,2));
    }
  }
  m.pkg.site.clean();eq(bad,[]);
  const result={pin:m.pin,rows};
  console.log('QA 8',rows.length,'pairs',rows.filter(r=>r.caught).length,'catches',
    'outside 2 m by node',rows.filter(r=>!r.withinTwo).map(r=>r.f.code),'result',digest(result));
  return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,file,op]=process.argv.slice(2);eq(dirname(resolve(file)),resolve('out/work'));
  assert(['check','find'].includes(op));
  const m=await lab(dir),rows=await test(m,op==='check'?JSON.parse(readFileSync(file)):null);
  if(op==='find')writeFileSync(file,JSON.stringify(rows)+'\n',{flag:'wx'});
}
