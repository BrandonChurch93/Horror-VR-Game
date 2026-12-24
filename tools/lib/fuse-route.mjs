// R670. Continue the delayed X press from R669. Precompute every packet;
// no steering, catch suppression, placements or repair callbacks.
import assert from 'node:assert/strict';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {route as previous} from './lattice-route.mjs';
import {tape} from './court-crate.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {pathToFileURL} from 'node:url';
import {lever} from './trolley-repair.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
export const through=5221,prefix='e5d740a794fc1cbaf97855a543f98513d4ebfdb457600da020837d66acb33564';
const rest=[-.2,1.21,-.24],H=map.hides[19],I=XR.way.inside;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function walk({delay=0,pace='run',light=true,grab=true}={}){
  const base=previous('wait');
  eq([hash(base.rows),base.timeline.at(-1).k,base.rows.length],[prefix,through,181]);
  eq([H.code,H.ex,H.ey,I.push,XR.turn.smooth,hz,per],['H20',58.1,32.2,.15,90,60,15]);
  assert(Number.isSafeInteger(delay)&&delay>=0&&delay%per===0);
  const {send,rows,timeline,labels}=tape(12);
  const now=()=>timeline.at(-1).k;
  // Borrow only the pad writer. Discard all of its setup packets and
  // retain every original title, hinge, patrol and tablet packet.
  send(through-now());eq(now(),through);
  const offset=rows.length;
  const inside=mm=>[-I.aside,rules.hand.eye-I.under,-I.far-mm/1000];
  send(1,'lower',{tablet:true});
  send(3);
  for(let j=1;j<=6;j++)send(2,j===6?'down':'',{grip:mix(rest,inside(0),j/6),pitch:-5*j});
  if(delay)send(delay,'pause',{grip:inside(0),pitch:-30});
  for(const mm of [0,15,30,45,60,75,90,105,120,135,149,151])
    send(1,({0:'takeInside',75:'halfPush',149:'short',151:'push'})[mm],
      {grab:true,grip:inside(mm),pitch:-30});
  send(1,'release',{grip:inside(151),pitch:-30});
  for(let j=1;j<=6;j++)send(4,'',{grip:mix(inside(151),rest,j/6),pitch:-30+5*j});
  const accept=Math.ceil(labels.push/per)*per;
  const free=accept+(Math.ceil(rules.player.hideExit*hz/per)-1)*per+1;
  send(free-now(),'outside');
  send(12,'clear');
  let x=H.ex,z=H.ey,yaw=90,first=true;
  const corners=[],stride=rules.player[pace]/hz,tilt=pace==='sneak'?.5:1;
  // East and north are the positive map x and negative map y axes.
  // Keep commands cardinal, changing the stance only with the right stick.
  function go(label,tx,tz){
    const dx=tx-x,dz=tz-z;
    assert(Math.min(Math.abs(dx),Math.abs(dz))<stride*.51);
    const ax=Math.round(dx/stride),az=Math.round(dz/stride),n=Math.abs(ax+az);
    assert(n>1&&!(ax&&az));
    const u=Math.sign(ax)*tilt,v=Math.sign(az)*tilt;
    const axes=yaw===90?[-v,u]:yaw===0?[u,v]:[v,-u];
    const click=first&&pace==='run';
    if(click)send(1,'',{axes,click});
    send(n-Number(click),label,{axes});
    x+=ax*stride;z+=az*stride;corners.push([label,now(),x,z]);first=false;
  }
  function turn(label){
    send(hz,label,{stick:1});yaw-=90;first=true;
  }
  go('besideScreen',58.1,30.8);
  go('arch',51.5,30.8);
  turn('north');
  go('beyondArch',51.5,25.2);
  go('westAisle',49.7,25.2);
  go('beyondHead',49.7,18);
  go('jackals',51.5,18);
  go('corridor',51.5,11.5);
  go('plantDoor',55,11.5);
  go('beyondChiller',55,3.6);
  turn('eastAgain');
  go('eastWall',59.05,3.6);
  go('panel',59.05,2.6);
  eq(yaw,-90);
  // At J1 face east. The left hand reaches across the panel, follows
  // the lift for 220 body steps, then holds and releases. No use key.
  const at=h=>[lever.z-z,h,x-lever.x],lo=at(lever.low),hi=at(lever.top);
  send(1,'aim',{trigger:light});send(14);
  for(let j=1;j<=6;j++)send(5,j===6?'reachLever':'',{grip:mix(rest,lo,j/6),pitch:-5*j});
  send(5,'takeLever',{grip:lo,pitch:-30,grab});
  for(let j=1;j<=44;j++)send(5,j===44?'raised':j===22?'halfLift':'',
    {grip:mix(lo,hi,j/44),grab,pitch:-30+22*j/44});
  send(30,'top',{grip:hi,grab,pitch:-8});
  send(5,'letGo',{grip:hi,pitch:-8});
  for(let j=1;j<=6;j++)send(5,j===6?'back':'',{grip:mix(hi,rest,j/6),pitch:-8*(1-j/6)});
  send(1,'beamOff',{trigger:light});send(14);
  send(1,'checkList',{tablet:true});send(30,'report');
  const all=base.rows.concat(rows.slice(offset));
  const order=base.timeline.concat(timeline.slice(offset).map((q,j)=>({...q,i:base.rows.length+j})));
  const tags=Object.fromEntries(order.filter(q=>q.label).map(q=>[q.label,q.k]));
  return {...base,mode:'fuse',rows:all,timeline:order,labels:tags,commands:hash(all),corners,lo,hi,
    opts:{...base.opts,delay,pace,light,grab,until:now()}};
}

// Split the same stretches of held input in both runs, including
// the portion of the quick run that will never execute after contact.
export const delay=10*hz;
const cuts=[5251,5295,5501,5566,5581,5611,5625,5626,5810,5908,6388,6391,6406];
export function route(mode){
  assert(['rush','hold','open'].includes(mode));
  const extra=mode==='rush'?0:delay;
  const base=walk({delay:extra,grab:mode!=='open'});
  const p=markPackets(base,cuts.map(t=>t+extra));
  eq([p.labels.lower,p.labels.down,p.labels.short-extra,p.labels.push-extra,
    p.labels.outside-extra,p.labels.report-extra],[5222,5237,5248,5249,5296,6519]);
  return {...p,mode};
}

export function isolate(rush,hold){
  const index=p=>p.timeline.find(t=>t.k===p.labels.takeInside).i;
  const first=index(rush),second=index(hold);
  eq(second-first,delay/hz);
  eq(rush.rows.slice(0,first),hold.rows.slice(0,first));
  const before=rush.rows[first-1];eq(before.left.buttons[1],0);
  for(const q of hold.rows.slice(first,second))eq(q,{...before,n:hz});
  eq(rush.rows.slice(first),hold.rows.slice(second,second+rush.rows.length-first));
  if(rush.last===undefined)eq(rush.rows.length+delay/hz,hold.rows.length);
  eq(hash(rush.rows.slice(0,181)),prefix);
  eq(hash(hold.rows.slice(0,181)),prefix);
  return {first,second,matched:rush.rows.length-first};
}

// Compare *every* input, including the pose of the hand as it rises.
// Only the squeeze may be different. Include the whole last hold.
export function release(hold,open){
  const removed=[];eq(hold.timeline,open.timeline);
  let steps=0;
  for(const {i,k} of hold.timeline){
    const q=structuredClone(hold.rows[i]);
    if(k>=hold.labels.takeLever&&k<=hold.labels.top){
      eq(q.left.buttons[1],1);removed.push(k);q.left.buttons[1]=0;
      steps+=q.n;
    }
    eq(q,open.rows[i]);
  }
  eq([removed[0],removed.at(-1),removed.length,steps],[6788,7038,48,255]);
  return {packets:removed.length,steps};
}

// Northbound changes of side at the actual three map planes. Ignore a
// sub-micron rounding error on the centre line. Report the first step
// wholly north of it, not a claim that the body has cleared the wall.
export function crossings(steps,from){
  const hits=[];
  for(const code of ['D17','D12','D5']){
    const {x,y,w,wall}=map.doors.find(d=>d.code===code);eq(wall,'h');
    const i=steps.findIndex((r,j)=>j>=from&&r[1]<y-1e-6&&steps[j-1][1]>=y-1e-6);
    if(i===-1)continue;
    const a=steps[i];
    assert(Math.abs(a[0]-x)<w/2);
    eq(a.slice(4,9),['run','free',-1,false,false]);
    hits.push([code,i+1,a[0],a[1]]);
  }
  return hits;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs');
  const {gallery}=await import('./trolley-pass-play.mjs');
  const {traceLever}=await import('./trolley-stride-replay.mjs');
  const {api}=await engine(),rush=route('rush'),hold=route('hold'),open=route('open');
  console.log('Only the idle hold changes',isolate(rush,hold));
  console.log('Grip removed',release(hold,open));
  // The fallback handle gives the last quarter second of credit too
  // early. Load the same moving J1 model as the browser, even offline.
  // Loading temporarily substitutes the asset reader, so run in order.
  const all=[];
  for(const p of [rush,hold,open])
    all.push(await traceLever(api,p,(a,tape)=>gallery(a,tape,12)));
  for(const {plan:p,summary:s,steps,beats,events,frames,poses} of all){
    const q=p===rush,extra=q?0:delay,at=k=>frames.find(f=>f.k===k+extra);
    eq(s.changes,[[4441,74,'entering'],[4516,75.25,'hidden'],[5251+extra,87.5+extra/hz,'exiting'],
      [5296+extra,88.25+extra/hz,'free']]);
    eq(s.uses.filter(x=>x[0]<p.labels.takeLever-4),[[4429,'free'],[5249+extra,'hidden']]);
    eq([at(5238).cur.held,Math.round(at(5248).cur.d*1000),at(5248).pulses,at(5249).cur.d,
      at(5249).pulses,at(5249).cur.spent],[true,149,1,.15,2,true]);
    eq(steps.slice(0,5237),all[0].steps.slice(0,5237));
    eq(steps.slice(5237+extra,5626+extra),all[0].steps.slice(5237,5626));
    const turns=crossings(steps,p.labels.clear);
    eq(turns.map(a=>a.slice(0,2)),q?[['D17',5501]]:[['D17',6101],['D12',6410],['D5',6508]]);
    eq([s.steps,s.t,s.result?.caughtBy??null],q?[5626,93.75,'lamp']:[7119,118.5,null]);
    eq(events.filter(e=>e.type==='fixed'),p===hold?[{step:7005,t:116.75,type:'fixed',job:'J1'}]:[]);
    eq(events.filter(e=>e.step>through&&e.type==='hunt').map(e=>[e.t,e.who]),
      [[q?92.75:116.75,'lamp']]);
    if(p===hold){
      const lever=k=>poses.find(r=>r.k===k).panel;
      const high=lever(6991),done=lever(7006);
      eq([high.real,high.body,high.share,high.use,high.broken,done.use,done.broken],
        [true,'breaker_lever@J1',1,false,true,true,false]);
      assert(high.under>XR.fix.slack&&done.under<=XR.fix.slack);
    }
    if(p===open)eq(beats.filter(b=>b.input.fix>=0),[]);
    console.log(p.mode,JSON.stringify({turns,body:s.body,rules:s.rules,uses:s.uses.length,events:
      events.filter(e=>e.step>through&&e.type!=='aware'),last:beats.at(-1).actors[1]}));
  }
  for(const k of [5238,5510,6100]){
    const b=structuredClone(hold);
    b.rows[b.timeline.find(t=>t.k>=k).i].right.buttons[0]=1;
    assert.throws(()=>isolate(rush,b),assert.AssertionError);
  }
  const missed=structuredClone(open);
  missed.rows[missed.timeline.find(t=>t.k===6991).i].left.buttons[1]=1;
  assert.throws(()=>release(hold,missed),assert.AssertionError);
  console.log('Title, exit, approach and installed lever checked; three extra triggers and an extra grip rejected.');
}
