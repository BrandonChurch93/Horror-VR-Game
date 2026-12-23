// R605 follow-up, job 462. Input only, appended to trolley-leave's `out`
// plan (350 packets, last step 6240): a smooth turn on the right stick to
// face east, the walk to the Plant room breaker on the left stick with
// the view ahead, and the left hand taking the J1 lever and lifting it.
// Every packet of the base is the base's own object.
// node tools/lib/trolley-repair.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {plans} from './trolley-leave.mjs';
import {from,tape,start} from './trolley-breaker.mjs';
const f=Math.fround,eq=assert.deepStrictEqual,J=JSON.stringify,mm=x=>Math.round(x*1e3)/1e3,rad=Math.PI/180;
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// Corners: due east along the lane, D4 and D9 square through their middles, then the J1 point less 5 cm.
export const route=[[43.45,start[1]],[46,10.45],[46,9.55],[46.55,8.55],[49.05,6.25],[49.55,5],[50.45,5],[58.25,3.05],[59.05,2.6]];
// STATED in the records: the lever's hinge at (59.74, 1.25, 2.6) (data/props.json, breaker_lever, place J1) and its
// grip 0.2314 m out from the hinge and 0.2758 m under it when out, over it when thrown (data/rooms.json, plant, J1).
// The hand goes straight up between the two ends; the handle's arc stands at most 0.13 m off that line.
export const lever={x:59.74-.2314,z:2.6,low:1.25-.2758,top:1.25+.2758};

export function repair(base,{face=270,settle=30,reach=[6,5],lift=[44,5],hold=90,grab=true,least=.16,tack=3,way=route}={}){
  const last=base.rows.at(-1),speed=rules.player.walk/hz,per=XR.turn.smooth/hz,rest=[-.2,1.21,-.24];
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1),XR.turn.mode],[tape,tape,350,{i:349,k:from,label:'after'},'smooth']);
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels},corners=[];
  let k=from,[x,z,yaw]=start;
  const send=(n,label,{axes=[0,0],turn=0,grip=rest,grab=false}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.axes.splice(2,2,...axes);q.right.axes[2]=turn;q.left.buttons[1]=+grab;
    q.left.pos=last.left.pos.map((v,i)=>f(v+grip[i]-rest[i])||0);
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const many=(n,label,c)=>{for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  // the turn: the right stick, left is negative; whole steps at full tilt and one part step
  let deg=((face-yaw/rad)%360+540)%360-180;const side=Math.sign(deg);deg=Math.abs(deg);
  let full=Math.floor(deg/per),part=f(deg/per-full);if(part<least){full--;part=f((part+1)/2);many(1,'',{turn:-side*part});yaw+=side*part*per*rad;}
  many(full,'',{turn:-side});many(1,'turned',{turn:-side*part});yaw+=side*(full+part)*per*rad;
  many(settle,'settled');
  const c=Math.cos(yaw),s=Math.sin(yaw);
  const piece=(u,len,label)=>{
    const axes=u.map(f),g=axes.map(v=>Math.abs(v)<XR.stick.dead?0:v),m=Math.hypot(...g),n=Math.round(len/speed);
    assert(m>=XR.stick.walkAt&&m<1.0001);if(n<1)return;
    x+=(g[0]*c+g[1]*s)/m*speed*n;z+=(-g[0]*s+g[1]*c)/m*speed*n;corners.push([k+n,x,z]);many(n,label,{axes});
  };
  for(const [j,[wx,wz]] of way.entries()){
    const dx=wx-x,dz=wz-z,L=Math.hypot(dx,dz),u=[(dx*c-dz*s)/L,(dx*s+dz*c)/L],i=+(Math.abs(u[1])<Math.abs(u[0])),o=1-i;
    if(Math.abs(u[i])>=least){piece(u,L,'corner'+(j+1));continue;}
    const A=[0,0],B=[0,0];A[o]=Math.sign(u[o]);B[i]=(Math.sign(u[i])||1)*least;B[o]=Math.sign(u[o])*Math.sqrt(1-least*least);
    const beta=L*Math.abs(u[i])/least,alpha=L*Math.abs(u[o])-beta*Math.abs(B[o]),tacks=Math.ceil(L/tack);
    for(let t=1;t<=tacks;t++){piece(A,alpha/tacks/2);piece(B,beta/tacks);piece(A,alpha/tacks/2,t===tacks?'corner'+(j+1):'');}
  }
  many(settle,'atLever');
  // the hand: rig space, forward is -z and right is +x; the body faces `face`
  const fw=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)],ox=lever.x-x,oz=lever.z-z;
  const at=h=>[ox*rt[0]+oz*rt[1],h,-(ox*fw[0]+oz*fw[1])],low=at(lever.low),top=at(lever.top);
  for(let j=1;j<=reach[0];j++)send(reach[1],j===reach[0]?'reachLever':'',{grip:blend(rest,low,j/reach[0])});
  send(reach[1],'takeLever',{grip:low,grab});
  for(let j=1;j<=lift[0];j++)send(lift[1],j===lift[0]?'lifted':'',{grip:blend(low,top,j/lift[0]),grab});
  for(let n=hold;n>0;n-=15)send(15,n<=15?'heldLever':'',{grip:top,grab});
  send(reach[1],'letLever',{grip:top});
  for(let j=1;j<=reach[0];j++)send(reach[1],j===reach[0]?'backLever':'',{grip:blend(top,rest,j/reach[0])});
  many(settle,'doneLever');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,350),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,yaw,ends:[x,z],low,top,corners,grab,opts:{...base.opts,until:k}};
}

export async function check(pin='633ef07384ba25b4edb91eecb39d987d949152e2de67105523ede6ee8d87a6c5'){
  const {engine}=await import('./dock-throw-replay.mjs'),{run}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),base=(await plans()).out,b=run(api,base),out={base:base.commands,from,route,lever};
  for(const [name,p] of [['repair',repair(base)],['open',repair(base,{grab:false})]]){
    const x=run(api,p),s=x.summary,n0=b.beats.length,L=p.labels,later=x.beats.slice(n0),end=x.steps.at(-1),at=k=>x.steps[Math.min(k,x.steps.length)-1];
    eq(x.steps.slice(0,from),b.steps);eq(x.beats.slice(0,n0),b.beats);eq(x.frames.slice(0,b.frames.length),b.frames);
    const miss=p.corners.filter(q=>q[0]<=x.steps.length).map(([k,cx,cz])=>Math.hypot(at(k)[0]-cx,at(k)[1]-cz)),prompts=[],lamp=later.map(q=>{const a=q.actors.find(c=>c.id==='lamp');return [q.t,Math.hypot(a.at[0]-q.guard[0],a.at[1]-q.guard[1]),a];});
    for(const q of x.frames)if(q.k>from&&prompts.at(-1)?.[1]!==q.prompt)prompts.push([q.k,q.prompt]);
    const used=x.steps.flatMap((q,i)=>i>=from&&q[9]?[i+1]:[]),near=lamp.reduce((a,q)=>q[1]<a[1]?q:a);
    out[name]={tape:p.commands,rows:p.rows.length,planned:p.opts.until,steps:s.steps,t:s.t,result:s.result&&[s.result.reason,s.result.caughtBy??null,s.result.jobsFixed,s.result.endT],
      labels:Object.fromEntries(Object.entries(L).filter(q=>q[1]>from)),yawTurned:mm(at(L.turned)[2]/rad),yawPlan:mm(p.yaw/rad),moved:mm(Math.hypot(at(L.settled)[0]-start[0],at(L.settled)[1]-start[1])),
      missMost:mm(Math.max(...miss)),end:[mm(end[0]),mm(end[1]),mm(end[2]/rad),end[5]],plannedEnd:p.ends.map(mm),hand:[p.low.map(mm),p.top.map(mm)],
      prompts,useSteps:used.length?[used[0],used.at(-1),used.length]:[],changes:s.changes.filter(q=>q[0]>from),events:x.events.filter(q=>q.step>=from),
      senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears'])),
      lampNearest:[near[0],mm(near[1]),near[2].at.map(mm),near[2].mode],
      sounds:Object.entries(later.flatMap(q=>q.sounds.filter(c=>!['music','creature','heartbeat','breath'].includes(c.what)).map(c=>c.what+(c.pace?':'+c.pace:''))).reduce((a,w)=>({...a,[w]:(a[w]??0)+1}),{})),
      body:s.body,rules:s.rules};
  }
  // the closed hand lifts the lever and the fault is fixed; the same hand path left open uses and fixes nothing
  eq([out.repair.events.map(q=>[q.step,q.type,q.job??null]).at(-1),out.repair.result,out.repair.senses,out.repair.missMost,out.repair.yawTurned%360],[[7590,'fixed','J1'],null,[],0,270]);
  eq([out.open.useSteps,out.open.events.filter(q=>q.type==='fixed'),out.open.result],[[],[],null]);
  // MEASURED Dec 22, records 245cab3a: the whole report, twice the same
  if(pin)eq(hash(out),pin);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley repair',J(await check()));
