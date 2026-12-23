// R605, job 462. Input only: what follows the seed 20, 55 s wait trolley
// visit, the tracked look and the fresh left grip out of H9, after the
// last step 6240 of trolley-leave's `out` plan. One unbroken left stick
// route from the lane to the breaker in the Plant room, walked, or run
// (one left stick click on the first step) as the contrast. The head and
// both hands stay as the exit left them: only the left stick's two axes
// and, for the run, one click change. Rows are only appended: every
// packet of the base plan is the base's own object.
// node tools/lib/trolley-breaker.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,sim,hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {plans} from './trolley-leave.mjs';
const f=Math.fround,eq=assert.deepStrictEqual,J=JSON.stringify,mm=x=>Math.round(x*1e3)/1e3;
export const from=6240,tape='dfe55bc5cc2f9fe221c93f040c7f39a306f07cf2abd3223a354095dfebfaa2d2';
// MEASURED: where the exit ends, [x, z, yaw] of the body at step 6240; `check` holds the run to it.
export const start=[31.306977076596386,11.517921472154201,7.9721781228549125];
// Corners of the way, east along the lane, through D4 and the staff room, through D9 to the panel's nav node;
// D4 at (46, 10) and D9 at (50, 5) are crossed square through their middles.
export const route=[[43.45,11.45],[46,10.45],[46,9.55],[46.55,8.55],[49.05,6.25],[49.55,5],[50.45,5],[58.25,3.05],[59.05,2.75]];

// base: plans().out of trolley-leave. pace: 'walk' or 'run'. there: steps standing at the end, stick let go.
// least: the smallest axis the planner sends (the dead zone is XR.stick.dead); tack: metres of one tack at most.
export function breaker(base,{pace='walk',there=120,way=route,least=.16,tack=3}={}){
  const last=base.rows.at(-1),speed=rules.player[pace]/hz,[x0,z0,yaw]=start,c=Math.cos(yaw),s=Math.sin(yaw);
  assert((pace==='walk'||pace==='run')&&least>XR.stick.dead&&least<.5);
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1)],[tape,tape,350,{i:349,k:from,label:'after'}]);
  eq([last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[null,null,0,0],0]);
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels},corners=[];
  let k=from,x=x0,z=z0,click=pace==='run';
  const send=(n,label,axes=[0,0],press=false)=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.axes.splice(2,2,...axes);q.left.buttons[3]=+press;
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  // One straight piece on the stick as the head has it: forward is (-sin yaw, -cos yaw) on the map, right is
  // (cos yaw, -sin yaw). The game drops an axis under XR.stick.dead and walks along what is left, whatever its size.
  const piece=(u,len,label)=>{
    const axes=u.map(f),g=axes.map(v=>Math.abs(v)<XR.stick.dead?0:v),m=Math.hypot(...g);let n=Math.round(len/speed);
    assert(m>=XR.stick.walkAt&&m<1.0001);if(n<1)return;
    x+=(g[0]*c+g[1]*s)/m*speed*n;z+=(-g[0]*s+g[1]*c)/m*speed*n;corners.push([k+n,x,z]);
    if(click){send(1,'click',axes,true);click=false;n--;}
    for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',axes);
  };
  for(const [j,[wx,wz]] of way.entries()){
    const dx=wx-x,dz=wz-z,L=Math.hypot(dx,dz),u=[(dx*c-dz*s)/L,(dx*s+dz*c)/L],i=+(Math.abs(u[1])<Math.abs(u[0])),o=1-i;
    if(Math.abs(u[i])>=least){piece(u,L,'corner'+(j+1));continue;}
    // a heading the dead zone will not give: tack between the bare axis and the nearest heading it does give
    const A=[0,0],B=[0,0];A[o]=Math.sign(u[o]);B[i]=Math.sign(u[i])*least;B[o]=Math.sign(u[o])*Math.sqrt(1-least*least);
    const beta=L*Math.abs(u[i])/least,alpha=L*Math.abs(u[o])-beta*Math.abs(B[o]),tacks=Math.ceil(L/tack);
    for(let t=1;t<=tacks;t++){piece(A,alpha/tacks/2);piece(B,beta/tacks);piece(A,alpha/tacks/2,t===tacks?'corner'+(j+1):'');}
  }
  for(let n=there;n>0;n-=hz)send(Math.min(n,hz),n<=hz?'there':'');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,350),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,pace,corners,opts:{...base.opts,until:k,there}};
}
export async function routes(){
  const base=(await plans()).out;
  return {base,walk:breaker(base),run:breaker(base,{pace:'run'})};
}

// Offline body and rules through the recordings' own `run`.
export async function check(pin='e3a35d4ff81c3f56b0c36e6f88249fa532a2735b2aef4cac9eacb29d79578836'){
  const {engine}=await import('./dock-throw-replay.mjs'),{run}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),P=await routes(),b=run(api,P.base),quiet=['music','creature','fault','heartbeat','breath'];
  const e=b.steps.at(-1),job=map.jobs.find(j=>j.code==='J1'),node=sim.jobsAll.find(j=>j.code==='J1').node;
  eq([b.summary.steps,b.steps.length,e.slice(0,3),b.summary.result],[from,from,start,null]);
  const out={base:P.base.commands,from,start,route,panel:[job.x,job.y],stand:[job.wx,job.wy],use:rules.hand.use};
  for(const name of ['walk','run']){
    const x=run(api,P[name]),p=P[name],s=x.summary,n0=b.beats.length;
    // nothing before step 6240 moved: every body step, rules callback, packet-end picture and event of the exit
    eq(x.steps.slice(0,from),b.steps);eq(x.beats.slice(0,n0),b.beats);eq(x.frames.slice(0,b.frames.length),b.frames);
    eq(x.events.filter(q=>q.step<from),b.events);
    const later=x.beats.slice(n0),end=x.steps.at(-1);
    const lamp=later.map(q=>{const a=q.actors.find(c=>c.id==='lamp');return [q.t,Math.hypot(a.at[0]-q.guard[0],a.at[1]-q.guard[1]),a,q.guard];});
    const nearest=lamp.reduce((a,q)=>q[1]<a[1]?q:a),modes=[];
    for(const q of lamp){const m=q[2].mode+(q[2].sees?'+sees':'');if(modes.at(-1)?.[1]!==m)modes.push([q[0],m,mm(q[1]),q[2].at.map(mm),q[3].slice(0,2).map(mm)]);}
    // the planner's own corners against the body's
    const miss=p.corners.filter(q=>q[0]<=x.steps.length).map(([k,cx,cz])=>Math.hypot(x.steps[k-1][0]-cx,x.steps[k-1][1]-cz));
    out[name]={tape:p.commands,rows:p.rows.length,planned:p.opts.until,steps:s.steps,t:s.t,result:s.result,
      labels:Object.fromEntries(Object.entries(p.labels).filter(q=>q[1]>from)),
      changes:s.changes.filter(q=>q[0]>from),events:x.events.filter(q=>q.step>=from),
      paces:x.steps.slice(from).reduce((a,q)=>({...a,[q[4]]:(a[q[4]]??0)+1}),{}),
      end:[mm(end[0]),mm(end[1]),end[5]],toPanel:mm(Math.hypot(end[0]-job.x,end[1]-job.y)),toNode:mm(sim.dist(sim.nodeAt(end[0],end[1]),node)),pieces:miss.length,offPace:x.steps.slice(from,Math.min(p.labels.there-p.opts.there,x.steps.length)).filter((q,i)=>Math.abs(Math.hypot(q[0]-x.steps[from+i-1][0],q[1]-x.steps[from+i-1][1])-rules.player[name]/hz)>1e-6).length,missBeforeLast:mm(Math.max(...miss.slice(0,-1))),missAtLast:mm(miss.at(-1)),
      prompts:[...new Set(x.frames.filter(q=>q.k>from).map(q=>J([q.prompt,q.panel??null])))].map(q=>JSON.parse(q)),
      offers:(o=>o.length?[o[0],o.at(-1),o.length]:[])(x.offers.filter(q=>q>from)),
      senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears'])),
      awake:[...new Set(later.flatMap(q=>q.actors.filter(c=>c.awake).map(c=>c.id+':'+c.mode)))],
      lamp:modes,lampNearest:[nearest[0],mm(nearest[1]),nearest[2].at.map(mm),nearest[2].mode,nearest[3].slice(0,2).map(mm)],lampAtEnd:[lamp.at(-1)[0],mm(lamp.at(-1)[1]),lamp.at(-1)[2].at.map(mm),lamp.at(-1)[2].mode],
      sounds:Object.entries(later.flatMap(q=>q.sounds.filter(c=>!quiet.includes(c.what)).map(c=>c.what+(c.pace?':'+c.pace:''))).reduce((a,w)=>({...a,[w]:(a[w]??0)+1}),{})),
      body:s.body,rules:s.rules};
  }
  // walked: there, unseen and unheard, every step at pace. Run: there, then seen, hunted and caught by the Lamplighter.
  eq([out.walk.result,out.walk.senses,out.walk.events,out.walk.offPace,out.walk.toNode,out.walk.steps],[null,[],[],0,0,P.walk.opts.until]);
  eq([out.run.result.caughtBy,out.run.result.tCatch,out.run.events.map(q=>q.type),out.run.offPace,out.run.toNode],['lamp',113.25,['hunt','caught'],0,0]);
  // MEASURED Dec 22, records 245cab3a: the whole report, twice the same
  if(pin)eq(hash(out),pin);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley breaker',J(await check()));
