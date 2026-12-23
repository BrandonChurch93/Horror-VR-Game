// R624. Tell a turn away from an occlusion or a clipped head. Use the
// headset at the actual draw, not the point used to decide a catch.
// node tools/lib/between-turn.mjs PREFIX REPORT.json
import assert from 'node:assert/strict';
import {readFileSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,hz,rules,sha} from './listener-walk.mjs';
import {load} from './between-live.mjs';
import {join} from './between-report.mjs';
import {inspect} from './between-aim.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6)||0;
const delta=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const close=(a,b,limit=1e-4)=>assert(Number.isFinite(a)&&Math.abs(a-b)<limit,a+' vs '+b);
const wrap=x=>Math.atan2(Math.sin(x*Math.PI/180),Math.cos(x*Math.PI/180))*180/Math.PI;
const eyeState=q=>[q.changed,q.blocks,q.headStrong,q.frame.inset,q.frame.signal];

// A silhouette can change colour without passing the grid. Even a strong
// signal can come from the torso. Keep those observations separate.
export function visibility(view){
  assert(view.matches&&!view.black&&view.cut===0);
  const result={};
  for(const id of ['lamp','listener']){
    const s=view[id];
    eq([s.name,s.eyes.length,s.drawn],[id,2,true]);
    const signal=s.eyes.every(q=>q.changed>0),grid=s.eyes.every(q=>q.passes);
    const head=s.eyes.every(q=>q.headStrong>0),inside=s.eyes.every(q=>q.frame.inset>0);
    eq([s.changes,s.both,s.clearHead,s.insetHead],[signal,grid,grid&&head,grid&&head&&inside]);
    for(const q of s.eyes){
      eq([q.passes,q.frame.visible,q.frame.area],
        [q.blocks>=12&&q.delta>=16,q.headStrong,q.projected]);
      eq(q.frame.inset===0,q.frame.edge.some(Boolean));
      assert(q.frame.signal.every((a,i)=>a<=q.frame.edge[i]));
    }
    result[id]={signal,grid,head,inset:s.insetHead,eyes:s.eyes.map(eyeState)};
  }
  return result;
}

// The test turns the tracked head and countersteers with the left stick.
// The right hand keeps aiming west. Audit all intervening packets too,
// even where no picture was requested. Never interpolate a visibility.
export function glance(item){
  const {p,v}=item,L=p.labels;
  eq([p.mode,L.sprint,L.lookStart,L.lookBack,L.lookLast,L.lookEnd],
    ['shoulder',16834,16851,16923,16959,17031]);
  const rows=v.log.filter(r=>r.phase==='night'&&r.game.steps>=L.lookStart&&r.game.steps<=L.lookEnd);
  const [start]=rows,end=rows.at(-1),a=rows.find(r=>r.game.steps===L.lookBack);
  eq(rows.length,L.lookEnd-L.lookStart+1);
  const speed=rules.player.run/hz,rad=Math.PI/180;
  let travelled=0,peak=0,minPitch=0;
  for(const [i,r] of rows.entries()){
    const {game:g,head:h,controls:c}=r;
    eq([g.steps,r.clock,r.phase,g.phase,c.n,r.torch.on],[L.lookStart+i,start.clock+i,'night','free',1,true]);
    eq(c.right,start.controls.right);
    eq(c.left.buttons,start.controls.left.buttons);
    const yaw=wrap(h.yaw-start.head.yaw);
    close(r.rig.yaw,start.rig.yaw);close(h.roll,0);
    close(c.left.axes[2],Math.sin(yaw*rad));close(c.left.axes[3],-Math.cos(yaw*rad));
    if(g.steps>=L.lookBack&&g.steps<=L.lookLast){close(yaw,-150);close(h.pitch,-8);}
    if(i){
      const prev=rows[i-1].game;
      const d=delta(g,prev);assert(d<=speed+1e-5,'impossible stride');
      travelled+=d;
    }
    peak=Math.min(peak,yaw);minPitch=Math.min(minPitch,h.pitch);
  }
  eq(start.controls.head,end.controls.head);
  close(wrap(end.head.yaw-start.head.yaw),0);close(peak,-150);close(minPitch,-8);
  return {start:L.lookStart,back:L.lookBack,last:L.lookLast,end:L.lookEnd,
    peak:round(peak),pitch:round(minPitch),held:(L.lookLast-L.lookBack)/hz,
    packets:rows.length,travelled:round(travelled),straight:round(delta(start.game,end.game)),
    facing:round(wrap(a.head.yaw)),side:round(end.game.z-start.game.z),
    paces:[...new Set(rows.map(r=>r.game.pace))],poses:hash(rows.map(r=>[r.clock,r.head,r.controls.left.axes]))};
}

function review(item,record){
  const {p,v}=item,{audit:a,eyes,read}=record;
  const check=inspect(item,record),t=read.timing;
  eq([a.mode,v.mode,p.mode],[p.mode,p.mode,p.mode]);
  const live=eyes.views.filter(s=>s.phase==='night'),L=p.labels;
  const show=live.map((q,i)=>{
    const r=v.log[q.index],m=a.roots.marks[i];
    eq([q.step,q.t,q.yaw,q.torch,q.liveRGB,r.game.steps,r.head.yaw],
      [m.step,m.t,m.yaw,r.torch.on,v.shots.find(s=>s.label===q.shown).frames[0].image.rgb,m.step,m.yaw]);
    const k=visibility(q);
    for(const actor of m.actors)Object.assign(k[actor.name],
      {at:round(actor.bearing),distance:round(actor.fromHead)});
    return {step:q.step,before:t.contact-q.step,night:q.t,flash:q.torch,
      yaw:round(wrap(q.yaw)),pitch:round(r.head.pitch),gap:i?q.step-live[i-1].step:null,...k};
  });
  const hit=eyes.views.find(x=>x.age===0);
  eq([show.at(-1).before,hit.step,hit.torch],[1,p.contact,true]);
  const dark=p.mode==='dark';
  eq(show.at(-1).flash,!dark);
  const during=eyes.views.filter(s=>s.phase==='caught'&&s.age<=12);
  eq(during.map(q=>q.age),Array.from({length:13},(_,i)=>i));
  const catchRows=during.map(q=>({age:q.age,...visibility(q)}));
  const clear=(key,kind)=>show.filter(m=>m[key][kind]).map(m=>m.step);
  const lamps=clear('lamp','grid'),behind=clear('listener','grid');
  const sight={lamps,behind,lampHead:clear('lamp','inset'),listenerHead:clear('listener','inset'),
    simultaneous:lamps.filter(k=>behind.includes(k))};
  const checks={};
  if(dark){
    assert(show.every(m=>!m.flash));
    const end=show.slice(-4);
    eq(end.map(m=>m.step),[17116,17131,17140,17145]);
    eq(end.map(m=>m.lamp.grid),[true,true,false,false]);
    assert(end.at(-1).lamp.at>90);
    assert(end.slice(2).every(m=>m.lamp.eyes.every(q=>q[0]===0)));
    eq([t.first,t.insetAfter],[6,10]);
    assert(catchRows.slice(0,t.first).every(m=>m.lamp.eyes.every(q=>q[0]===0)));
    checks.lastPass=end[1].step;checks.nextMiss=end[2].step;
  }else if(p.mode==='shoulder'){
    checks.turn=glance(item);
    const back=show.filter(x=>x.step>=L.lookBack&&x.step<=L.lookLast);
    eq(back.map(q=>q.step),[16923,16951,16959]);
    checks.look=back.map(q=>[q.step,q.listener.grid,q.listener.inset,q.before]);
    checks.forward=show.filter(q=>q.step>=L.lookEnd).map(q=>[q.step,q.lamp.grid,q.lamp.inset,q.before]);
  }
  const summary={mode:p.mode,visit:a.visit,timing:t,sight,checks,hit:check.summary};
  return {summary,show,catchRows,entry:check.poses.slice(0,2).map(q=>q.centre)};
}

export function turns(prefix,report){
  eq(join(report.records),report);
  const names=['west','late','dark','shoulder'];eq(Object.keys(report.records),names);
  const results={};
  for(const k of names){
    const item=load(prefix+'-'+k,k),record=report.records[k];
    const first=structuredClone(record.eyes.views.at(0));
    first.lamp.both=!first.lamp.both;
    assert.throws(()=>visibility(first));
    results[k]=review(item,record);
    if(k==='shoulder'){
      const index=item.v.log.findIndex(q=>q.game?.steps===item.p.labels.lookBack);
      const log=item.v.log.slice();log[index]=structuredClone(log[index]);log[index].controls.left.axes[2]=0;
      assert.throws(()=>glance({...item,v:{...item.v,log}}));
    }
  }
  const time=k=>results[k].summary.timing.contact;
  eq([time('dark')-time('west'),time('shoulder')-time('west')],[hz,hz/4]);
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,file,...extra]=process.argv.slice(2);eq(extra,[]);
  eq(realpathSync(file),resolve(file));const bytes=readFileSync(file);
  const results=turns(prefix,JSON.parse(bytes));
  for(const k of Object.keys(results))console.log('Sight',JSON.stringify(results[k]));
  console.log('Checked turns',sha(bytes),hash(results));
}
