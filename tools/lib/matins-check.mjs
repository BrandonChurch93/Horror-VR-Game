// R774. Serial comparison. The two entry paths require cold loaders.
// Run the independent reader at recording and device head precision,
// release that process, then give the same input to installXR().
// node tools/lib/matins-check.mjs left run late
// node tools/lib/matins-check.mjs both run lost back escape
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {plans,take,dawn,seed,start} from './matins-input.mjs';
import {lab,play} from './matins-room.mjs';
import {sensors} from './crosshand-game.mjs';
import {swap} from './tins-route.mjs';
import {tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';
import {Vector3} from 'three';
const eq=assert.deepStrictEqual,span=rules.stage.dawn.doors*hz;
const first=hand=>[...(hand==='right'?[[3261,'H21','in'],[4763,'H21','out']]:[[3262,'H21','in'],[4765,'H21','out']]),
  [9904,'H10','in'],[17275,'H10','out'],
  [21915,'H11','in'],[33589,'H11','out']];
// These two earlier H21 pulses occupy the same rule intervals. The
// direct reader uses one grip offset for both hands; the simulated
// Touch Plus has a different offset for the right controller. Assert
// both edges of each pulse, not just the final number of uses.
const pulses=[[3261,false,true],[3262,true,false],[4763,false,true],[4765,true,false]];
const won='Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.';
const lost='Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the cameras drop out. The doors stayed chained.';
const caught='Night 1: The Listener caught you at 5:49 AM, with 3 of 3 faults fixed.';
const seq=(n,step,from)=>Array.from({length:n},(_,i)=>from+i*step);
export function check(r,p){
  const m=p.marks,working=p.press==='full',failed=r.finish==='caught',win=working&&!failed;
  const enter=!failed&&['full','retry'].includes(p.pull),up=!failed&&p.read;
  const {report:q}=r;
  const verdict=failed?caught:win?won:lost;
  eq([q.night,q.seed,q.jobs,q.jobsFixed,q.win,q.line],[1,seed,['J3','J6','J11'],working?3:2,win,verdict]);
  eq([q.clock,q.caughtBy,q.reason,q.endT,r.stop],failed?
    ['5:49 AM','listener','caught',699.25,41956]:['6:00 AM',null,win?'dawn':'jobs left broken',719.75,dawn]);
  eq(r.hand,p.hand);
  const previous=first(r.hand);
  eq(r.calls,enter?[...previous,[m.pull,'H22','in']]:previous);
  eq(r.verdict.slice(-2),(failed?[180,240]:[390,450]).map(age=>[age,verdict]));
  eq(r.events.filter(e=>e[0]>=start),failed?[[41895,'hunt','listener'],[41955,'caught','listener']]:
     enter?[[m.hidden-1,'hide','H22']]:[]);
  eq(r.hidden.length>0,enter);
  if(enter){
    eq(r.hidden[0].slice(0,2),[m.hidden,.944444]);
    eq(r.hidden.at(-1),[m.before,0,'out']);
  }
  const expected=working?[...seq(11,6,35072).map(k=>[k,3]),...seq(11,6,35133).map(k=>[k,4]),
    ...(up?seq(21,6,m.up).map(k=>[k,4]):[])]:[];
  eq(r.requests.map(([k,id])=>[k,id]),expected);
  eq(r.pages.length,up?121:0);
  for(const [j,row] of r.pages.entries()){
    const k=m.up+j,[step,time,camera,tile,task,warning,count,eyes]=row;
    eq([step,time,camera,tile],[k,k<43081?'5:58 AM':'5:59 AM',4,working?3:-1]);
    eq([task,warning],working?['Nothing broken right now.',null]:
       ['Broken: Cameras (Security office)',['No picture.','The camera server is down.']]);
    assert(eyes.every(v=>Number.isFinite(v)&&v<1));
    // Cost is cumulative from midnight: 73 draws precede the outage.
    eq(count,working?96+Math.floor(j/6):73);
  }
  if(failed){
    eq([r.ages.length,r.doors.length,r.verdict.length],[180,0,2]);
    eq(r.ages.map(row=>row[0]),seq(180,1,0));
    for(const [age,dark] of r.ages)eq(dark,age>=85?1:0);
  }else{
    eq([r.ages.length,r.verdict.length,r.verdict[0][0]],[0,3,74]);
    eq(r.doors.slice(0,span+1).map(a=>a[0]),seq(span+1,1,0));
    eq(r.doors.filter(([,f])=>f>0&&f<1).map(a=>a[0]),win?seq(83,1,64):[]);
    eq(r.doors[180].at(-1),win?-.03025:.85);
    for(const a of r.doors.slice(147,span+1))eq(a.slice(1),r.doors[180].slice(1));
  }
  return {stop:r.stop,finish:r.finish,report:r.report.line,grip:r.grip,screen:r.screens,
    events:hash(r.events),frames:r.frames,reads:r.pages.length,draws:r.requests.length,
    doors:hash(r.doors),catch:hash(r.ages),calls:r.calls.slice(previous.length),next:r.next,full:hash(r)};
}

function compare(a,b){
  const fields={},odd=[],edges=[];
  function note(x,y,path,index){
    const f=fields[path]??={count:0,first:[index,x,y],max:0};
    f.count++;f.last=index;
    odd.push([index,path,x,y]);
    return f;
  }
  function visit(x,y,path,index){
    if(x===y)return;
    if(path==='steps.9'){edges.push([index,x,y]);return;}
    if(typeof x==='number'&&typeof y==='number'){
      assert(Number.isFinite(x)&&Number.isFinite(y));
      const d=Math.abs(x-y),f=note(x,y,path,index);
      if(d>f.max){f.max=d;f.at=[index,x,y];}
      return;
    }
    if(x&&y&&typeof x==='object'&&typeof y==='object'){
      if(path==='beats.9'&&x.map(q=>q.what).join()!==y.map(q=>q.what).join()){
        note(x,y,path,index);return;
      }
      if(Object.keys(x).join()!==Object.keys(y).join()){note(x,y,path,index);return;}
      for(const key of Object.keys(x))visit(x[key],y[key],path+'.'+key,index);
      return;
    }
    note(x,y,path,index);
  }
  for(const key of ['steps','beats']){
    eq(a[key].length,b[key].length);
    for(const [i,row] of a[key].entries())visit(row,b[key][i],key,row[0]);
  }
  // R774: close to a nav link at the edge of the warning radius, the
  // direct camera and the float device do NOT give identical readings.
  // Retain the offsets from the original run as a negative control.
  // A new difference anywhere (including a changed cue) fails here.
  const digest=hash(odd);
  eq([odd.length,digest],[8469,'b33b388eddab3b53edaebdc5f67edff97beabcad2bb52e25dc910013cbf41bd6']);
  eq([fields['beats.9'].first[0],fields['beats.8'].count],[8130,2]);
  assert(Object.values(fields).every(f=>f.last<=9986));
  eq(edges,a.result.hand==='right'?pulses:[]);
  return {count:odd.length,digest,fields,...(edges.length?{edges}:{})};
}

// Reconstruct the distance to the handle from the raw input at the
// first squeeze. Neither the guard nor the rig moves between squeezes.
// Keep the 141 mm nominal miss: it is not a miss on every controller.
function retry(p){
  let k=0;
  const rows=new Map();
  for(const row of p.rows.slice(2)){
    k+=row.n;
    if(k===p.marks.miss||k===p.marks.take)rows.set(k,row);
    if(k>=p.marks.take)break;
  }
  const grip=row=>new Vector3(...row.left.pos).add(new Vector3(...tape.offset));
  const row=rows.get(p.marks.miss),at=rows.get(p.marks.take);
  for(const x of [row,at])eq(x.left.rot,[0,0,0,1]);
  const target=grip(at),nominal=grip(row).distanceTo(target);
  const pad=sensors(p.hand==='right'?swap(row):row).pads.find(q=>q.handedness===p.hand);
  const real=pad.gripSpace.transform.position.distanceTo(target);
  const mm=d=>Math.round(d*10000)/10;
  eq([mm(nominal),mm(real),XR.way.grip],[141,p.hand==='right'?133:141,.14]);
  return {nominal:mm(nominal),sensed:mm(real),held:real<=XR.way.grip};
}
export function reference(hand,key){
  const cli=fileURLToPath(new URL('./matins-route.mjs',import.meta.url));
  const data=execFileSync(process.execPath,[cli,'paired',hand,key],{maxBuffer:32*1024*1024});
  const ref=JSON.parse(data),c=ref.result;
  eq([hash(ref.steps),hash(ref.beats),c.hand,c.name],[c.body,c.rules,hand,key]);
  return ref;
}
export async function verify(f,hand,key,inspect){
  const p=take(hand,key),ref=reference(hand,key),c=ref.result;
  let log;
  const r=await play(f,p,inspect,data=>{log=data;});
  eq([hash(log.steps),hash(log.beats),r.pad,r.stop,r.finish],[r.body,r.rules,c.pad,c.stop,c.finish]);
  eq(r.checks.slice(0,c.checks.length),c.checks);
  eq(hash(r.events),c.events);
  eq(r.grip.length,c.grip.length);
  const attempt=p.pull==='retry'?retry(p):null;
  for(const [i,row] of r.grip.entries()){
    const a=c.grip[i];
    const early=attempt&&[p.marks.miss,p.marks.closed].includes(a[0]);
    if(early)eq(a[2],false);
    eq([...row.slice(0,4),row[5]],[a[0],a[1],early?attempt.held:a[2],a[3],a[5]]);
    assert(Math.abs(row[4]-a[4])<.001);
  }
  for(const field of ['win','reason','caughtBy','jobs','endT','jobsFixed'])eq(r.report[field],c.report[field]);
  const {sensor}=ref;
  assert.notEqual(sensor.pad,c.pad);
  eq([sensor.rules,sensor.stop,sensor.finish,sensor.events],
    [r.rules,r.stop,r.finish,hash(r.events)],'head precision '+hand+' '+key);
  if(hand==='left')eq(sensor.body,r.body);
  else{
    const rows=ref.sensorSteps;
    eq([hash(rows),rows.length],[sensor.body,log.steps.length]);
    const edges=[];
    for(const [i,x] of rows.entries()){
      const y=log.steps[i];
      eq(x.slice(0,9),y.slice(0,9),'head precision at '+x[0]);
      eq([x.length,y.length],[10,10]);
      if(x[9]!==y[9])edges.push([x[0],x[9],y[9]]);
    }
    eq(edges,pulses);
    assert.notEqual(sensor.body,r.body);
  }
  const offsets=compare(ref,log),{fields,...differences}=offsets;
  if(key==='run'&&hand==='left')console.log('Offsets',hand,key,JSON.stringify(offsets));
  const info=check(r,p);
  return {key,hand,control:hash(c),sensor:hash(sensor),pad:r.pad,body:r.body,rules:r.rules,obs:info,differences,
    ...(hand==='right'?{headBody:sensor.body}:{}),...(attempt?{attempt}:{}),
    checked:[log.steps.length,log.beats.length],last:log.steps.at(-1)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side='both',...args]=process.argv.slice(2),f=await lab(),results=[],byKey={};
  let fresh;
  for(const hand of side==='both'?['left','right']:[side])for(const key of args.length?args:Object.keys(plans)){
    const z=await verify(f,hand,key);
    fresh??=z.obs.next;eq(z.obs.next,fresh);
    const other=byKey[key];
    if(other){
      eq(z.headBody,other.body);
      for(const field of ['rules','last','checked'])eq(z[field],other[field]);
      for(const field of ['events','report','calls','doors','catch','draws','reads','screen'])eq(z.obs[field],other.obs[field]);
    }
    byKey[key]=z;results.push(z);
    console.log('Pair',hand,key,JSON.stringify(z));
  }
  console.log('Pairs',results.length,results.reduce((s,v)=>s+v.checked[0],0),results.reduce((s,v)=>s+v.checked[1],0),hash(results));
}
