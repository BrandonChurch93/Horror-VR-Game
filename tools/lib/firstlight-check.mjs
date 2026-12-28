// R797. Full title -> Night 1 -> ending -> title -> Night 2 via
// installXR. Each case gets a new game and an unedited input stream.
// node --max-old-space-size=3900 tools/lib/firstlight-check.mjs pace|repair|edge|grip|hands
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {sensors} from './crosshand-game.mjs';
import {other} from './torchpass-input.mjs';
import {tape} from './tins-input.mjs';
import {take,H,dawn,seed} from './firstlight-input.mjs';
import {fixtures,play} from './firstlight-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),span=rules.stage.dawn.doors*hz;
const seq=(n,from,step=1)=>Array.from({length:n},(_,i)=>from+i*step);
const near=(x,y,tag)=>assert(Math.abs(x-y)<.000002,tag+': '+x+' vs '+y);
const before=[[1800,'wake','listener'],[1800,'break','J3'],[3375,'hide','H23'],[3795,'unhide',null],
  [7485,'fixed','J3'],[9780,'hide','H10'],[16200,'wake','lamp'],[17115,'break','J6'],
  [17325,'unhide',null],[20535,'fixed','J6']];
const uses=[[3298,'H23','in'],[3739,'H23','out'],[9705,'H10','in'],[17275,'H10','out'],
  [21134,'H11','in'],[32164,'H11','out']];
const phases=[[3301,'entering'],[3376,'hidden'],[3751,'exiting'],[3796,'free'],[9706,'entering'],
  [9781,'hidden'],[17281,'exiting'],[17326,'free'],[21136,'entering'],[21211,'hidden'],
  [32176,'exiting'],[32221,'free']];
const won='Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.';
const lost='Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the cameras drop out. The doors stayed chained.';
const second='a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8';
const restart='d6582a2b01814ddc22dfb17804fc8d3f6d70fa2e87210b6b17fc652a18e64f56';

function path(p,steps,enter){
  const {m,legs,pace}=p;
  let count=0,metres=0,prev=null;
  const pulses=[];
  for(const row of steps.slice(m.start-1)){
    const [k,x,z,speed,phase,hidden,torch,tab,cam,use]=row;
    const leg=legs.find(l=>k>=l.start&&k<=l.end);
    const expected=!enter||k<m.enter?'free':k<m.hidden?'entering':'hidden';
    eq([speed,phase,hidden,torch,tab,cam],[leg?pace:'still',expected,expected==='free'?-1:21,
      false,k>=m.up&&k<m.down,3],'guard '+k);
    if(use)pulses.push(k);
    if(!prev){near(x,25.3,'start x');near(z,37.45-44/hz,'start z');}
    else if(phase==='free'){
      const d=Math.hypot(x-prev[0],z-prev[1]);near(d,leg?rules.player[pace]/hz:0,'stride '+k);
      metres+=d;
      if(leg){
        const f=(k-leg.start+1)/(leg.end-leg.start+1);
        near(x,leg.x+(leg.u-leg.x)*f,'x '+k);near(z,leg.z+(leg.v-leg.z)*f,'z '+k);count++;
      }
    }else{
      const f=phase==='hidden'?1:Math.min(1,(k-m.enter+1)/(hz*rules.player.hideEnter)),a=legs.at(-1);
      near(x,a.u+(H.x-a.u)*f,'enter x '+k);near(z,a.v+(H.y-a.v)*f,'enter z '+k);
    }
    prev=[x,z];
  }
  eq(pulses,enter?[m.pull]:[]);
  eq(count,364/rules.player[pace]);near(metres,364/hz,'rounding of path');
  return [count,round(metres),pulses];
}
// The two physical pads do not have the same grip transform. Measure
// where the sensor landed before classifying the first squeeze.
function retry({m,rows,out}){
  let k=0,first,at;
  for(const row of rows.slice(2)){
    k+=row.n;if(k===m.miss)first=row;
    if(k===m.take){at=row;break;}
  }
  for(const r of [at,first])eq(r[out].rot,[0,0,0,1]);
  const nominal=r=>new Vector3(...r[out].pos).add(new Vector3(...tape.offset));
  const pad=sensors(first).pads.find(p=>p.handedness===out),target=nominal(at);
  const mm=v=>Math.round(v.distanceTo(target)*10000)/10;
  const d=[mm(nominal(first)),mm(pad.gripSpace.transform.position),XR.way.grip*1000];
  eq(d,[141,out==='left'?141:133,140]);return d;
}
function handle(r,p,enter){
  const {m,pull}=p,held=pull!=='open',again=pull==='retry'?retry(p):null;
  const wanted=again?[m.miss,m.closed,m.again]:[];
  wanted.push(m.take,m.half,m.short,m.pull,m.release);
  eq(r.grips.map(a=>a[0]),wanted);
  for(const [k,id,hold,spent,mm,calls,button,,target] of r.grips){
    const accepted=enter&&k>=m.pull,early=k<m.take,closed=early?k<m.again:held&&k<m.release;
    eq([id,hold,spent,calls,button,target],['H22',early?closed&&again[1]<=again[2]:closed,
      enter&&k===m.pull,accepted?7:6,+closed,[21.38,1.02,39.15]]);
    const v=!held||k<=m.take?0:k===m.half?99.5:k===m.release?(enter?200:199)-1000/120:
      k===m.pull&&enter?200:199;
    assert(Math.abs(mm-v)<.001,'travel '+k+' '+mm);
  }
  return again;
}
function tablet(r,p,working,caught){
  const {m,t}=p,draws=[],pages=[];
  let count=56;
  for(const [at,cam,n] of [[t.up,3,61],[t.change,4,61],...caught?[]:[[m.up,4,121]]]){
    for(const j of seq(n,0)){
      const k=at+j,minutes=Math.floor((k-1)*360/(hz*rules.night));
      const time=Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+' AM';
      if(working&&j%6===0){draws.push([k,cam]);count++;}
      pages.push([k,cam,time,working?'Nothing broken right now.':'Broken: Cameras (Security office)',
        working?null:['No picture.','The camera server is down.'],count]);
    }
  }
  eq(r.draws.slice(56),draws);eq(r.draws.length,count);
  eq(r.pages.length,pages.length);
  for(const [i,row] of r.pages.entries()){
    eq(row.slice(0,6),pages[i]);
    assert(row[6].length===2&&row[6].every(v=>Number.isFinite(v)&&v<1));
  }
}
function ending(r,working,death){
  const q=r.report,win=working&&!death,time=death===33000?'4:35 AM':death?'4:59 AM':'6:00 AM';
  const n=working?3:2;
  const line=death?'Night 1: The Listener caught you at '+time+', with '+n+' of 3 faults fixed.':win?won:lost;
  eq([q.night,q.seed,q.jobs,q.jobsFixed,q.win,q.line,q.clock,q.caughtBy,q.endT],
    [1,seed,['J3','J6','J11'],n,win,line,time,death?'listener':null,(death||dawn-1)/hz]);
  eq([r.stop,r.finish,q.reason],death?[death+1,'caught','caught']:[dawn,'dawn',win?'dawn':'jobs left broken']);
  eq(r.verdict.slice(-2),(death?[180,240]:[390,450]).map(k=>[k,line]));
  if(death){
    eq([r.doors.length,r.verdict.length,r.ages.length],[0,2,180]);
    for(const [i,[age,dark]] of r.ages.entries())eq([age,dark],[i,+(i>=85)]);
  }else{
    eq([r.ages.length,r.verdict.length,r.verdict[0][0]],[0,3,74]);
    eq(r.doors.slice(0,span+1).map(a=>a[0]),seq(span+1,0));
    eq(r.doors.filter(([,f])=>f>0&&f<1).map(a=>a[0]),win?seq(83,64):[]);
    eq(r.doors[180].at(-1),win?-.03025:.85);
    for(const a of r.doors.slice(147,span+1))eq(a.slice(1),r.doors[180].slice(1));
  }
  eq([r.second,r.restart],[second,restart]);
}
export async function verify(f,p,watch){
  const {m,t,key,hand,out,action}=p;
  const dark=p.prior==='dark',working=p.prior==='run',chase=['heard','turn'].includes(key);
  const death=dark?33000:chase?35895:0,enter=!dark&&['full','retry'].includes(p.pull);
  assert(!p.counter&&[0,1590,1605].includes(p.delay));
  let cap;
  const r=await play(f,p,{watch,capture:c=>{cap=c;}});
  eq([hash(cap.steps),hash(cap.beats),hash(cap.trace).length],[r.steps,r.beats,64]);
  const events=[...before];
  if(!dark)events.push([20865,'hunt','lamp']);
  events.push([21210,'hide','H11']);
  if(!dark)events.push([21675,'giveup','lamp']);
  events.push([30600,'wake','statue'],[31935,'break','J11'],[32220,'unhide',null]);
  if(working)events.push([33600,'fixed','J11']);
  if(death)events.push([dark?32850:35685,'hunt','listener']);
  if(enter)events.push([m.hidden-1,'hide','H22']);
  if(death)events.push([death,'caught','listener']);
  eq(r.events,events);eq(r.calls,[...uses,...enter?[[m.pull,'H22','in']]:[]]);
  eq(r.changes,[...phases,...enter?[[m.enter,'entering'],[m.hidden,'hidden']]:[]]);
  const paid=working?8:p.prior==='early'?7.75:0;
  eq(r.jobs,[['J3',30,124.75,5],['J6',285.25,342.25,4],['J11',532.25,working?560:-1,paid]]);
  eq(r.writes,action==='same'?[]:[[3448,{light:hand}]]);
  eq(r.bind,[t.start,t.grip,m.start,m.take,m.up].filter(k=>k<r.stop).map(k=>[k,out,other(out),+(action==='switch')]));
  const progress=r.signals.filter((a,i)=>i&&a[1]!==r.signals[i-1][1]);
  eq(progress.map(a=>a.slice(0,3)),seq(paid*4,1).map(i=>[t.touch+1+i*per,i/4,i===32?560:-1]));
  if(working)eq(progress.at(-1).slice(3),['#30d060',false]);
  const motion=dark?null:path(p,cap.steps,enter);
  const attempt=dark?null:handle(r,p,enter);
  eq(r.hidden.length>0,enter);
  if(enter){
    eq(r.hidden[0],[m.hidden,.944444,null]);eq(r.hidden.at(-1),[r.stop-1,0,'out']);
  }
  if(dark)eq([r.draws.length,r.pages.length,r.grips.length],[56,0,0]);
  else tablet(r,p,working,!!death);
  if(chase){
    eq(r.result.catchWhile,'hidden');
    eq(cap.ear,[[35685,-1,35685,-1,17.298625,18.492466,['run']],
      [35850,21,35850,21,4.672645,4.7217,[]],[35895,21,35850,21,.9758,.9758,[]]]);
  }else eq(r.hearing,[]);
  ending(r,working,death);
  const trace=hash(cap.trace);
  if(chase)eq(trace,'03eec540e000a3b7c6bc45a96f459c8f831524f9a1f0998030152b9b3456fa97');
  if(key==='run'&&hand==='right'&&action==='same')eq(hash(r),'785c53a72324bb286b3a70fb1187e47b9d8b5c2260be68e5001ab45f0459095c');
  return {key,hand,out,action,full:hash(r),inputs:r.inputs,prefix:r.prefix,trace,
    path:r.path,head:r.head,steps:r.steps,beats:r.beats,frames:r.frames,signals:hash(r.signals),
    motion,attempt,grip:r.calls.slice(6),hidden:r.hidden[0]?.[0]??null,ear:cap.ear,draws:r.draws.length,
    last:r.pages.at(-1)?.slice(0,6)??null,paid,stop:r.stop,report:r.report.line,doors:hash(r.doors),
    catch:hash(r.ages),finish:r.finish,second:r.second,restart:r.restart};
}
export const groups={
  pace:[['run'],['walk'],['quiet']],repair:[['shallow'],['early'],['dark']],
  edge:[['clear'],['heard'],['turn'],['hush']],
  grip:[['short'],['open'],['again'],['again','left']],
  hands:[['run','left'],['run','left','switch'],['run','right','switch']]
};
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [group,...extra]=process.argv.slice(2);eq(extra,[]);assert(Object.hasOwn(groups,group));
  const f=await fixtures(group==='hands'),runs=[];
  for(const args of groups[group]){
    const result=await verify(f,take(...args));runs.push(result);
    console.log('Night',JSON.stringify(result));
  }
  if(group==='edge'){
    const [,a,b]=runs;
    for(const k of ['trace','path','steps','beats','grip','ear','report','catch'])eq(a[k],b[k],k);
    assert.notEqual(a.head,b.head);assert.notEqual(a.inputs,b.inputs);
  }
  if(group==='hands')for(const r of runs.slice(1))for(const k of ['path','trace','steps','beats','grip','report'])eq(r[k],runs[0][k],k);
  if(group==='grip')eq(runs[0].path,runs[1].path);
  console.log('Group',group,runs.length,hash(runs));
}
