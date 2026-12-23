// R607, job 463. Input only, appended to the R606 sneak into H7
// cover(await visit()) (501 packets, last step 8369, hidden in the gap
// between the boilers with the tablet down). The guard holds still to a
// fixed step, with the tablet shown on X over fixed windows or not at
// all, then the left hand takes the edge inside afresh and draws it
// aside to get out. Every packet of the base is the base's own object.
// The steps of the windows and of the exit are numbers of the plan,
// read off the tablet-down replay beforehand; nothing here reads where
// a creature is while the night runs.
// node tools/lib/trolley-next.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hz,hash} from './listener-walk.mjs';
import {visit,cover,code} from './trolley-cover.mjs';
const f=Math.fround,eq=assert.deepStrictEqual,J=JSON.stringify,mm=x=>Math.round(x*1e3)/1e3;
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const from=8369,tape='0df5512dfd94f6b36dc649fa0de4fcbc06b798412d36b8cc2653e9866d08a3b3';
// MEASURED: [x, z, yaw] of the body hidden in H7 and the edge the game stands inside it (frames' `cur`, mode 'out').
export const spot=[53.6,1.5,15.707963267948966];
export const inner={rest:[53.75,1.32,1.85],way:[1,0,0],need:.15};
// MEASURED on the tablet-down replay: the next fault, and the windows [X up, X down] the tablet test uses.
export const fault={job:'J11',step:15945,t:265.75};
export const windows={pass:[[11520,12360]],fault:[[15960,16320]],near:[[17220,17700]],all:[[8400,19500]]};
// MEASURED on the tablet-down replay: the step of the exit, a gap with the Lamplighter gone west.
export const gap=19680;

export function next(base,{shown=[],out=gap,reach=[6,5],draw=[6,5],keep=30,after=120,grab=true}={}){
  const last=base.rows.at(-1),rest=[...last.left.pos];
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1).k,base.timeline.at(-1).label,base.next],[tape,tape,501,from,'stayedGap',code]);
  eq([last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[null,null,0,0],0]);
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels};
  let k=from;
  const send=(n,label,{grip=rest,grab=false,x:tab=false}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.buttons[1]=+grab;q.left.buttons[4]=+tab;q.left.pos=grip.map(v=>f(v)||0);
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const until=(to,label,c)=>{assert(to>k,label);for(let n=to-k;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  // 1. hold still; the tablet up and down on X over each window
  for(const [i,[up,down]] of shown.entries()){until(up,'heldTo'+i);send(1,'shown'+i,{x:true});until(down,'read'+i);send(1,'unshown'+i,{x:true});}
  until(out,'heldGap');
  // 2. the hand: rig space, forward is -z and right is +x; the body looks out of the gap
  const [x,z,yaw]=spot,fw=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)];
  const at=([wx,wy,wz])=>[(wx-x)*rt[0]+(wz-z)*rt[1],wy,-((wx-x)*fw[0]+(wz-z)*fw[1])];
  const on=at(inner.rest),far=inner.need+.03,off=at([inner.rest[0]+inner.way[0]*far,inner.rest[1],inner.rest[2]+inner.way[2]*far]);
  for(let j=1;j<=reach[0];j++)send(reach[1],j===reach[0]?'reachInner':'',{grip:blend(rest,on,j/reach[0])});
  send(reach[1],'takeInner',{grip:on,grab});
  for(let j=1;j<=draw[0];j++)send(draw[1],j===draw[0]?'drawnInner':'',{grip:blend(on,off,j/draw[0]),grab});
  for(let m=keep;m>0;m-=15)send(15,m<=15?'keptInner':'',{grip:off,grab});
  send(reach[1],'letInner',{grip:off});
  for(let j=1;j<=reach[0];j++)send(reach[1],j===reach[0]?'handHome':'',{grip:blend(off,rest,j/reach[0])});
  for(let n=after;n>0;n-=hz)send(Math.min(n,hz),n<=hz?'outsideGap':'');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,501),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,shown,reachAt:[on,off],grab,opts:{...base.opts,until:k}};
}

// Offline body and rules through the R606 `run` (the plain lever of the planner, not the installed mesh).
export async function check(pin='ac5cc846fb312a37abc228f3523fed239c00c4b6695c917a10c0ff31f70bc467'){
  const {engine}=await import('./dock-throw-replay.mjs'),{run}=await import('./trolley-cover-play.mjs');
  const {api}=await engine(),base=cover(await visit()),b=run(api,base),job=map.jobs.find(q=>q.code===fault.job);
  eq([b.summary.steps,b.steps.at(-1).slice(0,3),b.steps.at(-1)[5],b.summary.result],[from,spot,'hidden',null]);
  const out={base:base.commands,from,spot,inner,fault,windows,gap,job:[job.code,job.place,job.what,job.fix,job.secs,[job.x,job.y],job.makes,job.until]};
  for(const [name,o] of [['down',{}],...Object.entries(windows).map(([n,shown])=>[n,{shown}]),['open',{grab:false}]]){
    const p=next(base,o),x=run(api,p),s=x.summary,n0=b.beats.length,later=x.beats.slice(n0),end=x.steps.at(-1),L=p.labels;
    eq(x.steps.slice(0,from),b.steps);eq(x.beats.slice(0,n0),b.beats);eq(x.frames.slice(0,b.frames.length),b.frames);eq(x.events.filter(q=>q.step<=from),b.events);
    const phases=[],prompts=[],tab=x.steps.flatMap((q,i)=>i>=from&&q[8]?[i+1]:[]);
    for(const [i,q] of x.steps.entries())if(i>=from-1&&phases.at(-1)?.[1]!==q[5])phases.push([i+1,q[5],q[6]]);
    for(const q of x.frames)if(q.k>=from&&prompts.at(-1)?.[1]!==q.prompt)prompts.push([q.k,q.prompt]);
    const lamp=later.map(q=>{const a=q.actors.find(c=>c.id==='lamp');return [q.t,mm(Math.hypot(a.at[0]-q.guard[0],a.at[1]-q.guard[1])),a.at.map(mm),a.mode,q.step];});
    const up=lamp.filter(q=>p.shown.some(([u,d])=>q[4]>u&&q[4]<=d)),least=a=>a.length?a.reduce((m,q)=>q[1]<m[1]?q:m).slice(0,4):null;
    out[name]={tape:p.commands,rows:p.rows.length,planned:p.opts.until,steps:s.steps,t:s.t,result:s.result&&[s.result.reason,s.result.caughtBy??null,s.result.tCatch??null],
      labels:Object.fromEntries(Object.entries(L).filter(q=>q[1]>from)),phases,prompts,tabletSteps:tab.length?[tab[0],tab.at(-1),tab.length]:[],
      end:[mm(end[0]),mm(end[1]),mm(end[2]),end[5],end[6]],events:x.events.filter(q=>q.step>from),
      senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears',c.mode])).slice(0,12),
      modes:[...new Set(later.flatMap(q=>q.actors.filter(c=>c.awake).map(c=>c.id+':'+c.mode)))],
      lampNearest:least(lamp),lampNearestTabletUp:least(up),lampAtExit:lamp.find(q=>q[4]>=Math.min(L.takeInner??Infinity,s.steps))?.slice(0,4)??null,lampAtEnd:lamp.at(-1).slice(0,4),
      body:s.body,rules:s.rules};
  }
  // the next fault is J11, at the same step whatever the tablet does while the night lasts
  for(const v of Object.values(out))if(v?.events&&v.steps>fault.step)eq(v.events.filter(q=>q.type==='break').map(q=>[q.job,q.step,q.t]),[[fault.job,fault.step,fault.t]]);
  // tablet down: still hidden and unsensed to the exit, out on the fresh left grip, standing free at the way in
  eq([out.down.phases,out.down.result,out.down.senses,out.down.end],[[[8369,'hidden',6],[19741,'exiting',6],[19786,'free',-1]],null,[],[53.6,3.5,15.708,'free',-1]]);
  // tablet shown in any of the windows: the Lamplighter finds H7 and catches
  eq(['pass','fault','near','all'].map(n=>[out[n].result,out[n].steps,out[n].events.filter(q=>q.type==='found').map(q=>[q.who,q.hide,q.t])]),
    [[['caught','lamp',194.25],11656,[['lamp','H7',192.25]]],[['caught','lamp',266.25],15976,[['lamp','H7',266.25]]],
     [['caught','lamp',287.25],17236,[['lamp','H7',287.25]]],[['caught','lamp',191.5],11491,[['lamp','H7',186.75]]]]);
  // the open hand on the same path stays in
  eq([out.open.phases,out.open.result,out.open.steps],[[[8369,'hidden',6]],null,19930]);
  // MEASURED Dec 22, records bfe08a85: the whole report, twice the same
  if(pin)eq(hash(out),pin);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley next',J(await check()));
