// R718. A controller rehearsal for the next leg. No browser, captured
// poses, state injection or feedback. Start at the same title, not J9.
// node tools/lib/intercom-return.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {stand} from './intercom-route.mjs';
import {schedule} from './intercom-live.mjs';
import {append} from './crossing-route.mjs';
import {handset,job} from './bellwire-route.mjs';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {loadingBay} from './trolley-pass-play.mjs';
import {mount} from './tree-xr-armour.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,run=rules.player.run,walk=rules.player.walk;
const north=map.doors.find(o=>o.code==='D15'),east=map.doors.find(o=>o.code==='D13');
const prefix='778a3d0c944244928dc5678910478ba82196730147c9c91914b43804963d8cf7';
const originalBody='48c21a9a32c46c51adbc253afac1a3eaa7938689e0e2ae23b4adb4bbb71a1062';
const originalRules='6c7d1135d05341e7ea2a545f9228273516481b59c33589b938e0aaf46a54501d';
const packets=458,endPA=18995,wait=15*hz;
export const returns=['now','lit','wait','open'];
eq([hz,per,run,walk,north.x,east.y,job.code,job.x,job.y,XR.turn.smooth],
   [60,15,4,2,8.5,21.5,'J2',42.9,2.2,90]);

export function toPhone(mode){
  assert(returns.includes(mode));
  const base=schedule('later'),delay=mode==='wait'||mode==='open'?wait:0;
  eq([base.seed,base.rows.length,base.timeline.at(-1).k,hash(base.rows)],[7,packets,endPA,prefix]);
  // Carry over the controls only. The PA's tap list, browser observer
  // and stop step are not instructions for this second check.
  const {seed,hand,cover,eye,query,labels,rows,timeline,opts}=base;
  const {now,finish,send}=append({seed,hand,cover,eye,query,labels,rows,timeline,opts,mode});
  const pos=stand.slice(),legs=[];
  if(delay)send(delay,'afterPA');
  const depart=now();
  send(1,'leavePanel',{stick:1});
  send(hz-1,'northFromPA',{stick:1});
  // The torch is on after the PA. One trigger edge turns it off.
  const first=finish().rows.at(-2);eq(first.n,1);
  first.right.buttons[0]=Number(mode!=='lit');
  let dash=true;
  function leg(axis,target,label,speed=run){
    const delta=target-pos[axis],sign=Math.sign(delta),n=Math.round(Math.abs(delta)*hz/speed);
    const axes=speed===walk?[0,-1]:axis?[0,sign]:[sign,0];
    assert(n>Number(dash)&&sign);
    const start=now()+1;
    if(dash)send(1,'',{click:true,axes});
    send(n-Number(dash),label,{axes});
    pos[axis]+=sign*n*speed/hz;
    legs.push({label,start,end:now(),pos:pos.slice()});dash=false;
  }
  // Back out across the court, pass east of the horse, strafe
  // into the Great Hall and run around the Staff room table.
  leg(1,36.5,'crossBack');
  leg(0,north.x,'backToAisle');
  leg(1,24.4,'backToHorse');
  leg(0,10.6,'eastOfHorse');
  leg(1,east.y,'backToArch');
  leg(0,25.95,'byDais');
  leg(1,18,'pastGlass');
  leg(0,30,'byMammoth');
  leg(1,11.5,'byCorridor');
  leg(0,46,'staffDoor');
  leg(1,7,'byTable');
  leg(0,44,'pastTable');
  leg(1,job.y,'byPhone');
  send(hz,'facePhone',{stick:-1});
  leg(0,job.x,'atPhone',walk);
  send(1,'haltPhone');
  const p=handset(finish({pos,depart,delay,legs}));
  if(mode==='open'){
    for(const {i,k} of p.timeline)if(k>=p.labels.takePhone)p.rows[i].left.buttons[1]=0;
    p.commands=hash(p.rows);
  }
  eq(hash(p.rows.slice(0,packets)),prefix);
  eq(p.commands,hash(p.rows));
  eq([p.labels.takePhone,p.labels.receiver16,p.labels.afterCall],[20432+delay,20671+delay,20807+delay]);
  return p;
}

// Each comparison has just one difference. Compare every packet
// even when the game is going to end before a later command arrives.
export function isolateReturn(){
  const a=toPhone('now'),b=toPhone('lit'),c=toPhone('wait'),d=toPhone('open');
  const skip=c.rows.length-a.rows.length;eq(skip,15);
  for(const row of c.rows.slice(packets,packets+skip))eq(row,{...a.rows[packets-1],n:hz});
  eq(c.rows.slice(packets+skip),a.rows.slice(packets));
  eq(b.timeline,a.timeline);eq(d.timeline,c.timeline);
  const lit=structuredClone(b.rows);
  eq(lit[packets].right.buttons[0],0);lit[packets].right.buttons[0]=1;
  eq(lit,a.rows);
  const open=structuredClone(c.rows);let grips=0;
  for(const {i,k} of c.timeline)if(k>=c.labels.takePhone&&open[i].left.buttons[1]){
    open[i].left.buttons[1]=0;grips+=open[i].n;
  }
  eq(open,d.rows);eq(grips,job.secs*hz+per);
  return [a,b,c,d];
}

// The older tent route has J2 in the second slot. On this night it
// is the first fault. Read both by code and mount the real room part.
export async function playReturn(api,p){
  const props=await mount(api,['phone_handset']),phone=[];
  const night=loadingBay({...api,makeFix(o){
    o.scene.add(props);
    const f=api.makeFix(o),{game}=o;
    return {...f,frame(a){
      f.frame(a);
      const k=game.body.state.steps;
      if(k<p.labels.atPhone)return;
      const n=game.session.night,j=n.jobs.find(t=>t.code==='J2'),q=f.state().pieces.J2;
      const obj=api.propBody('phone_handset@J2');
      assert(obj.parent===props);
      eq([q.real,q.adopted,q.told,q.drawn],[true,true,true,false]);
      eq(n.jobs.find(t=>t.code==='J9').fixedAt,314.5);
      phone.push([k,n.t,j.prog,q.held,q.use,j.fixedAt,n.F.pa,n.F.mask]);
    }};
  }},p);
  return {...night,phone};
}

// Mounting a room part must not change anything on the way to the PA.
// Compare the complete body and rule histories against the original
// controller run. Check turns and waits too, not just the waypoints.
function travel(p,steps,beats){
  eq(hash(steps.slice(0,endPA)),originalBody);
  eq(hash(beats.filter(b=>b.step<endPA)),originalRules);
  const {labels:l,mode,opts:{legs,depart}}=p;
  for(let k=endPA+1;k<=steps.length;k++){
    const a=steps[k-2],b=steps[k-1],id=mode+' movement step '+k;
    const leg=legs.find(o=>o.start<=k&&k<=o.end);
    const pace=leg?(leg.label==='atPhone'?'walk':'run'):'still';
    const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    assert(Math.abs(length-(leg?rules.player[pace]/hz:0))<1e-9,id);
    const using=mode==='wait'&&k>=l.takePhone&&k<=l.receiver16;
    eq([b[4],b[5],b[7],b[8],!!b[9]],
       [pace,'free',mode==='lit'||k<=depart,k>=l.showResult&&k<l.lowerResult,using],id);
  }
}

export function outcome({plan:p,summary:s,events,frames,phone,steps,beats}){
  const mode=p.mode,quick=!p.opts.delay,answered=mode==='wait',l=p.labels;
  eq([steps.length,beats.length,s.tape],[s.steps,s.calls,p.commands]);
  travel(p,steps,beats);
  const fixes=events.filter(e=>e.type==='fixed').map(e=>[e.job,e.step,e.t]);
  eq(fixes,[['J9',18870,314.5],...answered?[['J2',21570,359.5]]:[]]);
  const hunts=events.filter(e=>e.type==='hunt'&&e.step>endPA).map(e=>[e.who,e.t]);
  eq(hunts,[['statue',quick?(mode==='lit'?323.5:326.5):341.5]]);
  const stride=frames.filter(f=>f.k>=l.northFromPA);
  assert(stride.length&&stride.every(f=>f.torch===(mode==='lit')));
  let completed=0;
  for(const {label,end,pos} of p.opts.legs){
    if(end>s.steps)break;
    const r=stride.find(f=>f.label===label);
    eq(r.k,end);
    assert(Math.hypot(r.x-pos[0],r.z-pos[1])<1e-6,label);
    completed++;
  }
  if(quick){
    eq([s.result.caughtBy,s.t,phone.length],['statue',mode==='now'?328.25:330.25,0]);
  }else{
    eq([s.result,s.steps,s.t,completed],[null,21707,361.75,p.opts.legs.length]);
    eq([l.atPhone,l.takePhone,l.beforeGreen,l.receiver16,l.phoneList],[21276,21332,21570,21571,21676]);
    eq(stride.find(f=>f.label==='atPhone').focus,'J2');
    eq(stride.find(f=>f.label==='phoneList').tablet,true);
    eq(stride.at(-1).tablet,false);
    assert(phone.length>0);
    for(const [k,t,work,held,use,fixed,pa,mask] of phone){
      const paid=answered?Math.max(0,Math.min(job.secs,t-355.5)):0;
      const done=paid===job.secs;
      eq([work,fixed,pa,mask],[paid,done?359.5:-1,false,!done],mode+' at '+k);
      if(!answered)eq([held,use],[false,false]);
      else if(k>=l.takePhone&&k<=l.receiver16)eq([held,use],[true,true]);
    }
    eq(events.filter(e=>e.type==='giveup'&&e.who==='statue').map(e=>e.t),[360.25]);
  }
  return {mode,commands:p.commands,packets:p.rows.length,steps:s.steps,t:s.t,caught:s.result?.caughtBy??null,
    completed,fixes,work:phone.at(-1)?.[2]??null,phone:hash(phone),body:s.body,rules:s.rules};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine(),results=[];
  for(const p of isolateReturn()){
    const r=outcome(await playReturn(api,p));results.push(r);
    console.log('Return',JSON.stringify(r));
  }
  console.log('Controller only',hash(results));
}
