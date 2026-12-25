// R704. Every input, including the zero-time press to start Night 2.
// DIORAMA=out/work/diorama532 GAME_ROOT=out/work/trial551 node tools/lib/faceout-check.mjs [latched|locker ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {endAge} from './daybreak-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {pull} from './homeward-check.mjs';
import {sample,at} from './homeward-eyes.mjs';
import {mode,off,hit,marks} from './latched-live.mjs';
import {layers} from './latched-eyes.mjs';
import {report} from './latched-check.mjs';
import {recount} from './latched-guard.mjs';
import {current as installed} from './unveil-build.mjs';
import {current,candidate} from './faceout-build.mjs';
import {schedule,reference,tests} from './faceout-run.mjs';
import {open,samples} from './faceout-window.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const key=s=>s.step+'+'+(s.age??0);
const inputs=v=>hash(v.log.flatMap(({controls:{n,...c}})=>n?Array(n).fill(c):[{zero:c}]));
// Paused test redraws change the render counter. They must not change
// the player's step, the simulated night, or any real or simulated input.
function stable(r){
  const {i,count,draws,...rest}=r;
  return rest;
}
export function compare(data,base,p){
  const v=data.v,b=base.v,early=v.mode===mode;
  eq([v.summary,b.summary],[current,installed]);
  const stop=v.interruption.i;
  eq(stop,p.rows.length-1);
  for(const k of ['mode','version','card','device','iwer','query','eye','before','first','beats','nextBeats','interruption'])
    eq(hash(v[k]),hash(b[k]),k);
  const commands=inputs(v);eq(commands,inputs(b),'expanded controls');
  const n=early?stop:v.log.length;
  if(!early)eq(v.log.length,b.log.length);
  for(let i=0;i<n;i++)eq(hash(stable(v.log[i])),hash(stable(b.log[i])),'fixed state '+i);
  const same=r=>[r.game,r.player,r.actors,r.t,r.phase,r.rule,r.alerts,r.caught,r.result,
    r.reports,r.nightClock,r.summaryLine,r.screen,r.torch.on,r.fit.body.turned,
    r.fit.body.eye,r.fit.body.lift,r.head.x,r.head.y,r.head.z,r.head.pitch,r.head.roll,round(r.veil.dark)];
  const lookup=new Map(data.observations.map(o=>[key(o.s),o]));
  eq(lookup.size,v.shots.length);
  const frames=[],turns=[];
  for(const original of base.observations){
    const {r:old,b:was,s}=original,id=key(s),now=lookup.get(id);
    if(!now&&p.small)continue;
    assert(now,id);
    const {r,b:rgb}=now;
    eq(same(r),same(old),'common simulation '+id);
    if(early&&old.phase==='caught'&&!old.caught.black){
      eq([Math.abs(round(r.head.yaw)),Math.abs(round(old.head.yaw)),r.catch.steps],[0,180,s.age??0]);
      turns.push(id);
    }else{
      const modes=Object.keys(was).filter(k=>Object.hasOwn(rgb,k));
      assert(modes.includes('live'));
      if(!early)eq(modes,Object.keys(rgb));
      for(const k of modes)assert(was[k].equals(rgb[k]),id+' '+k+' RGB');
      if(old.phase!=='caught')eq(now.s.draw.eyes,s.draw.eyes,id+' eyes');
      frames.push([id,modes.length,sha(rgb.live)]);
    }
  }
  eq(frames.length+turns.length,p.small?lookup.size:base.observations.length);
  if(early)eq([frames.length,turns.length],p.small?[9,11]:[19,55]);
  else eq([frames.length,turns.length],p.small?[19,0]:[43,0]);
  const handle=pull(v);eq(handle,pull(b));
  return {commands,unchanged:n,paired:frames.length,layers:frames.reduce((a,[,n])=>a+n,0),
    same:hash(frames),turns:turns.length,handle,events:hash(v.beats),next:hash(v.nextBeats)};
}
export function inspect(data,print=false){
  const {v,observations,store,visit}=data,p=data.plan??schedule(v.mode),early=v.mode===mode;
  eq([v.program,v.commands,store.records[v.mode],sha(JSON.stringify(v)+'\n')],[p.program,p.commands,visit,visit]);
  const screens=report(v,p,current),shots=[],tested=[];
  for(const o of observations){
    const q=sample(o,p,v),{k,age}=q;
    const probe=early&&(p.small?k===hit&&p.wall.tests.includes(age):
      [39452,hit-1].includes(k)||k===hit&&tests.includes(age));
    for(const a of [o.s.wall,o.s.faces,o.s.occluders,o.b.unveiled])eq(!!a,probe,'diagnostic '+key(o.s));
    if(probe){
      Object.assign(q,layers(o,q));
      tested.push([k,age]);
      if(k===hit){
        const {lining,panel,edge,inner}=q.occlusion;
        eq([lining,panel,edge,inner],[false,false,false,false]);
        if(print)console.log('Pairs',JSON.stringify({age,sets:q.sets}));
      }
    }
    shots.push(q);
  }
  eq(shots.map(x=>x.k),p.marks);
  const g={mode:v.mode,visit,shots,store:hash(store)},last=p.last,title=endAge[p.phase];
  const focus=age=>at(g,last,age);
  const wait=focus(title+hz),press=at(g,0,title+hz),release=at(g,per,title+hz+per);
  eq([wait.screen,wait.dark,press.night,release.night,release.room,screens.next],['title',0,2,2,'office',[2,10,15]]);
  assert(wait.tone.every(e=>e.bright>0)&&release.tone.every(e=>e.nonzero>0));
  eq([at(g,39452).handle.mm,at(g,hit).cover,at(g,hit).look.map(Math.abs)],[200,'hidden',[0,0]]);
  const film=[];
  if(early){
    const moving=p.small?p.taps:marks,ages=samples(p);
    eq(shots.slice(0,moving.length).map(q=>[q.k,q.age]),moving.map(k=>[k,0]));
    eq(tested,p.small?[[hit,17]]:[[39452,0],[hit-1,0],...tests.map(age=>[hit,age])]);
    eq(new Set(shots.filter(q=>q.sets).map(q=>q.geometry)).size,1);
    const read=k=>v.log.find(r=>r.game.steps===k);
    eq([read(off-1).torch.on,read(off).torch.on],[true,false]);
    for(const k of [39466,39528,hit-1]){
      const r=read(k);
      eq([r.phase,r.game.phase,r.veil.dark,Math.abs(round(r.head.yaw))],['night','entering',1,180]);
      if(!moving.includes(k))continue;
      const q=at(g,k);
      eq([q.phase,q.cover,q.dark,q.tone.map(e=>e.peak),Math.abs(q.look[0])],['night','entering',1,[0,0],180]);
    }
    eq(shots.filter(q=>q.phase==='caught').map(q=>q.age),[...ages,85,145,179]);
    for(const [i,age] of ages.entries()){
      const q=focus(age),r=v.log[v.interruption.i+i];
      eq([q.cover,q.t,q.guard,q.room,q.cut,r.hide.on,r.catch.steps,r.catch.who],
        ['hidden',659,[21.2,39.5],'office',false,false,age,0]);
      eq(q.dark,round(Math.max(0,1-(age+1)/(XR.dark.cut*hz))),'fade at '+age);
      eq(round(r.veil.cut),q.dark);
      eq(r.head,v.log[v.interruption.i].head);
      film.push(q);
      if(print)console.log('Eyes',JSON.stringify([age,q.dark,q.beam,q.actor.angle.degrees,
        ...q.actor.eyes.map(e=>[e.changed,e.strong,e.projected,e.headStrong,e.blocks,e.delta,e.clears])]));
    }
    for(const age of [85,145,179])eq([focus(age).cut,focus(age).tone.map(t=>t.peak)],[true,[0,0]]);
    eq([screens.clock,screens.endT,screens.caughtBy],['5:29 AM',659,'statue']);
  }else{
    eq([at(g,last-1).clock,focus(0).clock,focus(0).cut,focus(180).screen,screens.endT],
      ['5:59 AM','6:00 AM',true,'words',719.75]);
    eq([at(g,39466).cover,at(g,hit).cover,at(g,last-1).guard],['entering','hidden',[21.2,39.5]]);
    for(const age of [60,90,120,180,210,240])assert(focus(age).tone.every(e=>e.nonzero));
    eq(v.interruption.result.win,true);
    eq(v.interruption.result.jobs,['J6','J2','J8']);
  }
  const first=Object.fromEntries(['changed','strong','projected','headStrong','clears'].map(k=>
    [k,[0,1].map(e=>film.find(q=>q.actor.eyes[e][k])?.age??-1)]));
  const misses=[0,1].map(e=>film.filter(q=>!q.actor.eyes[e].clears).map(q=>q.age));
  return {...g,film,screens,summary:{visit,store:g.store,shots:hash(shots),tested,first,misses,
    sparse:!!p.small,observed:film.map(q=>q.age),
    line:screens.line,next:screens.next,frames:screens.frames,samples:shots.length,step:last}};
}
export async function check(id,site,print=false){
  const base=await reference(id),data=await open(id,base);
  const match=compare(data,base,data.plan??schedule(id)),net=network(data.v,site);
  const {summary,shots}=inspect(data,print);
  const counts=recount(id,data.observations,shots);
  const proof={id,match,net,counts,summary};
  console.log('Checked',id,hash(proof),JSON.stringify(proof));
  return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const ids=process.argv.length>2?process.argv.slice(2):[mode,'locker'];
  assert(ids.every(k=>[mode,'locker'].includes(k)));
  sharp.cache(false);sharp.concurrency(1);
  const site=await candidate(process.env.GAME_ROOT||process.cwd());
  try{
    const rows=[];
    for(const id of ids)rows.push(await check(id,site,true));
    if(rows.length===2){
      eq(rows.map(q=>q.id),[mode,'locker']);
      eq(rows[0].match.handle,rows[1].match.handle);
      console.log('Same pull',hash(rows));
    }
  }finally{site.site.clean();}
}
