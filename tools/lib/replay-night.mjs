// QA 5, game half. Each baseline starts in a new process. No generated
// route on replay, bot brain, position injection, clock edits or saved run
// as a stand-in for a second run. Records never go in either game copy.
// node tools/lib/replay-night.mjs GAME PLAN LIVE_RECORD_GZ REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {gunzipSync,gzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {game,tree,js,digest,sha} from './locker-night.mjs';
import {winning} from './sunrise-light.mjs';
import {setup,visit} from './sunrise-route.mjs';

const eq=assert.deepEqual;
export function schedule(plan){
  const p=JSON.parse(readFileSync(plan)),win=p.trials[0];
  eq(digest(p),winning);
  eq([p.pin.game,p.pin.tree,p.pin.js,p.seed,win.seed,win.stopped,win.body,win.beats,win.result.win],
    [game,tree,js,32,32,'',43186,2880,true]);
  eq(digest(p.commands),win.events);
  const altered=structuredClone(p.commands);
  const [at,events]=altered.find(([,g])=>g.some(([type])=>type==='mousemove'));
  const move=events.find(([type])=>type==='mousemove');
  eq([at,...move],[1740,'mousemove',1324,34]);move[1]++;
  const groups=p.commands.length,actions=p.commands.flatMap(([,g])=>g).length;
  eq([groups,actions],[190,232]);
  return {p,win,altered,at,groups,actions};
}

export function previous(files,live){
  const b=readFileSync(live),r=JSON.parse(gunzipSync(b)),{p,win}=files;
  eq([r.plan,r.complete,r.served,r.errors,r.bad,r.loss,r.sent],[winning,true,js,[],[],0,p.commands.length]);
  eq(r.pin,p.pin);
  eq(r.phases.map(s=>s.phase),['title','night','dawn','title']);
  const keys=r.keys.slice(2).map(k=>[k.body,k.cmd]);
  eq(keys,p.commands.flatMap(([body,g])=>g.map(cmd=>[body,cmd])));
  eq(r.keys.slice(0,2).map(x=>[x.cmd,x.trusted]),[[['keydown','Enter'],true],[['keyup','Enter'],true]]);
  const beats=r.beats.map((b,i)=>{
    eq([b.seed,b.speed,b.brain,b.locked,b.run,b.actual.body,b.actual.t],
      [p.seed,1,false,true,r.base+15*i,15*i,i/4]);
    return b.actual;
  });
  eq([beats.length,digest(beats),r.callbacks],[win.beats,win.callbacks,win.callbacks]);
  return {beats,keys,inputs:r.inputs,version:r.version,live:sha(b)};
}

// Shared with the browser observer. Take the copy now, not after a mutable
// night has advanced. Preserve unrounded values, negative zero, undefined
// and non-finite fields rather than silently folding them into JSON null.
export function detail(s,a,e){
  const n=s.night,b=s.body.state;
  const actor=n.C.map((c,i)=>[c,n.posOf(c),s.ruledCreature(i,1),s.creature(i,1)]);
  const row=[s.seed,b.steps,n.t,n.step,s.clock,
    [b.x,b.z,b.eye,b.px,b.pz,b.peye,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,b.cam,
      b.crouch,b.holding,b.focus?.kind,b.focus?.o.code,b.prompt],
    s.inputs.at(-1),n.P,actor,n.jobs,n.jobTimes,n.order,n.F,n.hideOpen,n.roomLit,n.litUntil,
    n.coolUntil,n.nmDone,a,e,n.done];
  return JSON.stringify(row,(_,v)=>{
    if(v===undefined)return {numberOrMissing:'undefined'};
    if(typeof v==='number'&&(!Number.isFinite(v)||Object.is(v,-0)))
      return {numberOrMissing:v===0?'-0':String(v)};
    return v;
  });
}
async function once(root,plan,change){
  const {p,altered}=schedule(plan),m=await setup(root),raw=[];
  eq(m.pin,p.pin);
  let session;
  const data={...m.data,openSession(args){
    assert(!session);
    session=m.data.openSession(args);eq(session.brain,null);
    session.onStep((audio,told,s)=>raw.push(detail(s,audio,told)));
    return session;
  }};
  const test={...m,data,distance(){throw Error('must not replan');}};
  const r=visit(test,p.seed,change?altered:p.commands,null,{untilCaught:change});
  eq([session.over,session.inputs.length,raw.length],[true,r.beats.length,r.beats.length]);
  eq(digest(session.inputs),r.summary.inputs);
  m.pkg.site.clean();
  // Child -> parent in memory. Only small verified receipts persist.
  return {...r,raw,inputs:session.inputs,story:session.story};
}
function spawn(root,plan,change=false){
  const b=execFileSync(process.execPath,[fileURLToPath(import.meta.url),'--child',root,plan,change?'control':'same'],
    {maxBuffer:64*1024*1024});
  return gunzipSync(b);
}
function firstDifference(a,b){
  const i=a.findIndex((v,i)=>JSON.stringify(v)!==JSON.stringify(b[i]));
  return i===-1&&b.length!==a.length?a.length:i;
}
function identify(a){
  return Object.fromEntries(['commands','traces','beats','raw','inputs','story','lamp','final'].map(k=>[k,digest(a[k])]));
}
function baseline(a,b,files,v){
  const {p,win}=files;
  eq(a.summary,win);eq(b.summary,win);
  eq([a.steps,b.steps,digest(a.traces)],[p.steps,p.steps,p.steps]);
  for(const k of ['commands','traces','beats','raw','inputs','story','lamp']){
    eq(a[k].length,b[k].length,k+' length');
    for(let i=0;i<a[k].length;i++)eq(a[k][i],b[k][i],k+' at '+i);
  }
  eq(a.commands,p.commands);eq(a.final,b.final);eq(a.final.result,win.result);
  eq([a.traces.length,a.beats.length,a.raw.length,a.lamp.length],[win.body,win.beats,win.beats,win.beats]);
  for(const [i,t] of a.traces.entries()){
    eq(t[0],i+1);assert(t.slice(1,6).every(Number.isFinite));
  }
  for(const [i,f] of a.beats.entries()){
    eq(f,v.beats[i],'session vs live desktop rule '+i);
    const [seed,step,time,index,clock,pose,input,,actors]=JSON.parse(a.raw[i]);
    eq([seed,step,time,index,clock,input],[p.seed,f.body,f.t,f.step,f.clock,a.inputs[i]]);
    eq(actors.map(([c])=>c.id),['statue','lamp','listener']);
    for(const [,point,rule,draw] of actors)assert([...point,rule.x,rule.z,draw.x,draw.z].every(Number.isFinite));
    if(step){
      const t=a.traces[step-1];
      eq([pose[0],pose[1],pose[2],pose[6],pose[7]],t.slice(1,6));
    }
  }
  eq(a.final.clock,'6:00 AM');
  eq(a.story.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),win.jobs.map(j=>[j.code,j.fixedAt]));
  eq(a.story.filter(e=>e.type==='hide').map(e=>e.hide),['H7','H23','H12']);
  eq(a.story.filter(e=>e.type==='wake').map(e=>e.who),win.order);
}
function report(root,plan,live){
  const files=schedule(plan),v=previous(files,live),{p,at,groups,actions}=files;
  const left=spawn(root,plan),right=spawn(root,plan),a=JSON.parse(left),b=JSON.parse(right);
  baseline(a,b,files,v);
  assert(left.equals(right),'complete independent sessions differ');
  const c=JSON.parse(spawn(root,plan,true)),start=firstDifference(a.traces,c.traces);
  const changed={deltaX:1,at,firstBody:start+1,firstRaw:firstDifference(a.raw,c.raw),
    firstCallback:firstDifference(a.beats,c.beats),firstInput:firstDifference(a.inputs,c.inputs),
    firstStory:firstDifference(a.story,c.story),result:c.summary.result,body:c.traces.length,
    digest:identify(c)};
  eq([changed.firstBody,changed.firstRaw,changed.firstCallback,changed.firstInput],[at+1,at/15+1,at/15+1,at/15+1]);
  assert(a.traces[start][4]!==c.traces[start][4]);assert(changed.digest.raw!==digest(a.raw));
  // The result alone would miss a changed event. Keep the original receipt
  // identical and expose the first divergence from the same in-memory run.
  const i=changed.firstStory;
  assert(i>=0);eq(a.story.slice(0,i),c.story.slice(0,i));assert.notDeepEqual(a.story[i],c.story[i]);
  const control={step:changed.firstBody,originalYaw:a.traces[start][4],changedYaw:c.traces[start][4],
    firstEventIndex:i,original:a.story[i],changed:c.story[i],sameResult:digest(a.final.result)===digest(c.summary.result)};
  console.log('FIRST CHANGED EVENT',JSON.stringify(control));
  return {pin:p.pin,plan:winning,live:v.live,seed:p.seed,node:process.version,chromium:v.version,
    groups,actions,runs:2,body:a.traces.length,rules:a.beats.length,rawActorRows:3*a.beats.length,
    clock:a.final.clock,complete:sha(left),bytes:left.length,hashes:identify(a),
    browserInputs:v.inputs,events:a.summary.story,result:a.final.result,changed};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);
  if(args[0]==='--child'){
    const [,dir,plan,name]=args;assert(['same','control'].includes(name));
    const run=await once(dir,plan,name==='control');
    process.stdout.write(gzipSync(JSON.stringify(run),{level:1}));
  }else{
    const [root,plan,live,out,mode]=args;eq(dirname(resolve(out)),resolve('out/work'));
    assert(!mode||mode==='--verify');
    const data=report(root,plan,live),b=Buffer.from(JSON.stringify(data,null,1)+'\n');
    if(mode)assert(b.equals(readFileSync(out)));else writeFileSync(out,b,{flag:'wx'});
    console.log(JSON.stringify(data,null,1));console.log('SESSION REPLAY PASS',sha(b));
  }
}
