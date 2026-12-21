// R501. Controller inputs into fresh, real game sessions, including
// the room's GLBs. Not a draw test or a physical-headset measurement.
// node tools/lib/wrist-controls.mjs before|after [J12|J3|J8...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,per,hz,rules,map} from './listener-walk.mjs';
import {readOptions,XR} from '../../src/xr/numbers.js';
import {fixture} from './wrist-parts.mjs';
import {first,codes,group,motion,wrist} from './wrist-route.mjs';
import {plan} from './wrist-visit.mjs';
const eq=assert.deepEqual,copy=structuredClone;
const close=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-5,x+' vs '+y);
const pins={
  J12:[22450,0,0,-90,376,377.75,'69a249cb41d896d97c7a49208a3891bb10428871dda83408beb741e38e7497a0'],
  J3:[4050,3,-90,0,69.5,71.25,'ae68d076ef359b2c65a43acdf5088743907d06983bf8273a5c96aa948267edea'],
  J8:[3015,2,-75,0,51.25,52,'ab3d94c1f49dc90841cb7479867fca2b6a2dfe7cb30926322b46fd07e58821d3']
};
export function otherHand(r){
  const q=copy(r);
  for(const [a,b] of [['right','left'],['left','right']]){
    for(const k of ['rot','pos'])q[a][k]=[...r[b][k]];
    for(const k of [0,1,4])q[a].buttons[k]=r[b].buttons[k];
    eq(q[a].axes,r[a].axes);eq(q[a].buttons[3],r[a].buttons[3]);
  }
  return q;
}
export function path(p){
  const c=(n,d=0)=>wrist(p,n,d),up=n=>wrist(p,n,0,false);
  const move=(a,b,ticks,n=5)=>{
    assert(ticks%n===0);
    return Array.from({length:ticks/n},(_,i)=>c(n,a+(b-a)*(i+1)*n/ticks));
  };
  // A picture is posted at least every five steps, even during long
  // holds. Never use this helper for a deliberately stale picture.
  const timed=(f,rows)=>rows.map(row=>{
    if(row.e!==undefined)return f.send(row);
    let last;
    for(let i=0;i<row.n;i+=5)last=f.send({...row,n:Math.min(5,row.n-i)});
    return last;
  });
  return {c,up,move,timed};
}
export async function controls(code,version){
  assert(codes.includes(code)&&['before','after'].includes(version));
  const old=version==='before',p=first(code),v=plan(code),stamp=hash(p);
  const [turn,pre,start,end,genuine,premature,prefix]=pins[code];
  const {c,up,move,timed}=path(p);
  const {secs}=map.jobs.find(q=>q.code===code);
  const count=p.span/per,quiet=code==='J8'?1:2,firstTime=Math.ceil((turn+1)/per)*rules.dt;
  eq([p.turn,pre+p.span/hz,hz,per,XR.fix.behind],[turn,secs,60,15,8]);
  const travel=i=>start+(end-start)*Math.min(1,i/(count-1));
  const cases={},log=(name,f)=>{
    const r=f.report();assert(!cases[name]);
    eq(r.paid,f.beats.filter(b=>b.step>=turn&&b.input.fix>=0).map(b=>b.t));
    eq(r.work,pre+r.paid.length*rules.dt);
    console.log('Control',code,name,JSON.stringify(r));
    return cases[name]=r;
  };
  let baseline;
  async function fresh(){
    eq(XR.hands.light,'right');
    const f=await fixture(),before=f.start(p);
    baseline??=before;eq(before,baseline);
    eq([before.work,before.takes,before.lets,before.inputs],[pre,0,0,prefix]);
    eq(f.state().degrees,start);eq(f.state().done,-1);
    return f;
  }
  function complete(r,t=r.paid.at(-1)){
    eq([r.paid.length,r.work,r.degrees,r.fixed,r.lets],[count,secs,end,[[1+t*hz,t,code]],r.takes]);
    eq(r.paid.at(-1),t);
  }
  const still=(r,takes)=>{
    const credited=r.paid.length;
    // A shorter squeeze can miss the second count of a continuous
    // grip. It must not buy any extra counts, even over many retakes.
    if(takes===1)eq(credited,quiet);else assert(credited>=1&&credited<=quiet);
    eq([r.work,r.fixed,r.takes,r.lets],[pre+credited*rules.dt,[],takes,takes]);
    close(r.degrees,travel(credited));eq(r.paid[0],firstTime);
  };
  const natural=await fresh();
  for(const row of p.original)natural.send(row);
  const good=log('turn',natural);complete(good,genuine);eq([good.takes,good.lets],[1,1]);
  const observed=natural.frames.map(q=>Math.abs(q.turned));
  assert(Math.max(...observed)>0);
  const visits={};
  for(const light of ['right','left']){
    const flip=light==='left';
    try{
      const sets={one:group(p,5,false),many:group(p,5,true),sweep:motion(p)};
      for(const [kind,rows] of Object.entries(sets)){
        readOptions('?xrlight=right');
        const f=await fresh();
        // Swap only at the open-hand contact. Leave movement, click
        // and crouch on their real sticks throughout the approach.
        readOptions('?xrlight='+light);eq(XR.hands.light,light);
        const reported=rows.map(r=>f.send(flip?otherHand(r):r));
        const r=log(kind+(flip?'Right':'Left'),f);
        const data=reported.map(q=>[q.k,q.t,q.held,q.turned,q.work,q.done,q.degrees]);
        assert(reported.some(q=>q.held));
        if(flip)eq(data,visits[kind]);else visits[kind]=data;
        if(kind==='sweep'){
          complete(r,genuine);eq(r.takes,1);
        }else{
          eq(r.step,turn+2*p.span);
          assert(reported.every(q=>q.turned===0));
          for(const q of reported)eq(q.hand,reported[0].hand);
          const takes=kind==='many'?count:1;
          eq([r.takes,r.lets],[takes,takes]);
          if(old&&kind==='many')complete(r,premature);else still(r,takes);
        }
      }
    }finally{readOptions('?xrlight=right');}
  }
  const run=await fresh();
  for(const r of v.payload.rows.slice(p.approach.length))run.send(r);
  const browser=log('visit',run);complete(browser);
  const check=run.frames.find(q=>q.k===v.stopped+2*per);
  eq([check.work,check.done,check.takes,check.lets],
    [cases.manyLeft.work,old?premature:-1,count,count]);
  close(check.degrees,cases.manyLeft.degrees);
  if(old)eq(browser.fixed,cases.manyLeft.fixed);
  else assert(browser.fixed[0][0]>v.again&&browser.takes===count+1);
  const reverse=await fresh();
  timed(reverse,[c(1),...move(0,-60,20),c(2*per,-60),up(2*per)]);
  const back=log('reverse',reverse);
  eq(back.fixed,[]);assert(back.paid.length<=1);
  close(Math.max(...reverse.frames.map(x=>Math.abs(x.turned))),60);
  const rapid=await fresh();
  for(let k=0;k<p.span;k++){rapid.send(c(1));rapid.send(up(1));}
  timed(rapid,[up(2*per)]);
  const short=log('rapid',rapid);
  assert(rapid.frames.every(q=>q.turned===0));
  if(!old)assert(!short.fixed.length&&short.paid.length<=quiet);
  const resumed=await fresh(),half=p.degrees/3;
  timed(resumed,[c(1),...move(0,half,per),c(per,half),up(3*per)]);
  const pause=resumed.state();
  assert(pause.work>pre&&pause.work<secs&&!pause.held);
  const [retry]=timed(resumed,[c(2*per),...move(0,p.degrees-half,p.span),c(3*per,p.degrees-half),up(2*per)]);
  const twice=log('resume',resumed);complete(twice);eq(twice.takes,2);
  if(!old)assert(retry.work<=pause.work+rules.dt);
  for(const loss of ['pose','pad']){
    const f=await fresh();
    const rows=timed(f,[c(3*per),wrist(p,per,0,true,loss),c(per),c(per,60),up(2*per)]);
    const lost=log(loss,f);still(lost,1);
    eq(rows.map(q=>q.held),[true,false,false,false,false]);
    eq(rows.map(q=>q.seen),[true,false,true,true,true]);
    timed(f,[c(per),...move(0,p.degrees,p.span),c(2*per,p.degrees),up(per)]);
    const returned=log(loss+'Return',f);complete(returned);eq(returned.takes,2);
  }
  const slow=await fresh();
  timed(slow,[c(1),...move(0,p.degrees,2*p.span),c(2*per,p.degrees),up(2*per)]);
  const later=log('slow',slow);complete(later);assert(later.fixed[0][1]>genuine);
  // Non-feedback tapes above. Only these three follow the last
  // displayed pose, rather than using a precomputed orientation.
  for(const n of [1,3,5]){
    const f=await fresh();
    for(let k=0;k<3*p.span;k+=n){
      const q=f.state(),d=Math.abs(q.degrees-start),now=f.send(c(n,d));
      if(now.held&&q.done<0)close(Math.abs(now.turned),d);
    }
    f.send(up(2*per));complete(log('follow'+n,f));
  }
  const warm=await fresh();
  timed(warm,[c(1),...move(0,half,per),c(per,half),up(2*per)]);
  const partial=log('partial',warm);
  assert(partial.work>pre&&partial.work<secs);
  const next=warm.start(p);
  eq([next.guard,next.work,next.ticks,next.paid,next.fixed],
     [baseline.guard,baseline.work,baseline.ticks,baseline.paid,baseline.fixed]);
  for(const row of group(p,5,true))warm.send(row);
  const restarted=log('freshFault',warm),ref=cases.manyLeft;
  for(const k of ['paid','fixed','work','degrees','clock','step','takes','lets'])eq(restarted[k],ref[k]);
  eq(hash(p),stamp);
  for(const n of ['one','many','sweep'])eq(cases[n+'Left'].clock,cases[n+'Right'].clock);
  // Equal time down is not identical *timing*: a released grip cannot
  // work until the next press. Keep both histories; compare the credit
  // and part position after the two schedules have both ended.
  if(!old){
    for(const k of ['step','fixed'])eq(cases.oneLeft[k],cases.manyLeft[k]);
    assert(cases.manyLeft.work<=cases.oneLeft.work);
  }
  return {code,version,count:Object.keys(cases).length,approach:prefix,repeat:next.inputs,
    observed:Math.max(...observed),firstTime,checks:hash(cases),sides:hash(visits),
    resume:[pause.work,retry.work],keys:cases.visit.inputs,fixed:cases.visit.fixed,
    sameClock:cases.oneLeft.clock===cases.manyLeft.clock};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [version,...targets]=process.argv.slice(2);
  for(const code of targets.length?targets:codes)console.log('Controls',JSON.stringify(await controls(code,version)));
}
