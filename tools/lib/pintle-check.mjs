// R705. Check both nights against the same renderer and R704's
// recorded control. Also verify every image without using a room mask.
// DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1 node tools/lib/pintle-check.mjs [latched|locker ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {endAge} from './daybreak-live.mjs';
import {sample,at} from './homeward-eyes.mjs';
import {pull} from './homeward-check.mjs';
import {mode,off,hit,tests} from './latched-live.mjs';
import {report} from './latched-check.mjs';
import {recount} from './latched-guard.mjs';
import {current as control} from './faceout-build.mjs';
import {current,candidate} from './pintle-build.mjs';
import {forHands} from './pintle-solid.mjs';
import {action,extraAges} from './pintle-window.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const key=s=>s.step+'+'+(s.age??0);
const expand=v=>hash(v.log.flatMap(({controls:{n,...row}})=>n?Array(n).fill(row):[{zero:row}]));
// Paused diagnostic exposures affect the render counter, but not time,
// the simulated night, or the controls. Check the counters in report().
function fixed({i,count,draws,...rest}){return hash(rest);}
function common(r){
  return [r.game,r.player,r.actors,r.t,r.phase,r.rule,r.alerts,r.caught,r.result,r.reports,r.nightClock,
    r.summaryLine,r.screen,r.torch.on,r.fit.body,r.head,r.rig,r.veil,forHands(r)];
}
export function compare({v,plan:p,observations,ref}){
  const b=ref.v,early=v.mode===mode,stop=v.interruption.i;
  eq([v.summary,b.summary,stop],[current,control,p.rows.length-1]);
  for(const k of ['mode','version','card','device','iwer','query','eye','before','first','beats','nextBeats'])
    eq(hash(v[k]),hash(b[k]),k);
  const commands=expand(v);eq(commands,expand(b),'expanded controls');
  const n=early?stop:v.log.length;
  eq(v.log.length-b.log.length,early?extraAges.length:0);
  for(let i=0;i<n;i++)eq(fixed(v.log[i]),fixed(b.log[i]),'unchanged packet '+i);
  const byKey=new Map(observations.map(o=>[key(o.s),o]));
  eq(byKey.size,v.shots.length);
  const frames=[],pairs=[];
  for(const {s,r:old,b:was} of ref.observations){
    const id=key(s),o=byKey.get(id);
    assert(o,id);
    const {r,b:rgb}=o;
    eq(common(r),common(old),'simulation and player '+id);
    eq(o.s.draw.eyes,s.draw.eyes,id+' lenses');
    if(early&&old.phase==='caught'&&!old.caught.black){
      eq([r.catch.steps,r.catch.aim.yaw,r.catch.aim.pitch],[s.age??0,old.catch.aim.yaw,old.catch.aim.pitch]);
      pairs.push(id);
    }else{
      const layers=Object.keys(rgb);
      assert(layers.includes('live'));
      for(const m of layers)assert(was[m]?.equals(rgb[m]),id+' '+m+' RGB');
      frames.push([id,layers.length,sha(rgb.live)]);
    }
    byKey.delete(id);
  }
  eq([frames.length,pairs.length],early?[9,11]:[19,0]);
  eq([...byKey.keys()],early?extraAges.map(k=>hit+'+'+k):[]);
  const handle=pull(v);eq(handle,pull(b));
  return {commands,unchanged:n,paired:frames.length,layers:frames.reduce((a,[,n])=>a+n,0),
    same:hash(frames),compared:pairs.length,handle,events:hash(v.beats),next:hash(v.nextBeats)};
}
export const ages=[...tests,...extraAges].sort((a,b)=>a-b);
export function inspect(data,print=false){
  const {v,observations,store,visit,plan:p}=data,early=v.mode===mode;
  eq([v.program,v.commands,store.records[v.mode],sha(JSON.stringify(v)+'\n')],[p.program,p.commands,visit,visit]);
  const screens=report(v,p,current),shots=observations.map(o=>sample(o,p,v)),film=[];
  eq(shots.map(q=>q.k),p.marks);eq(shots.length,early?26:19);
  const {shell,wall}=observations[0].s.hinge;
  const fitted=[];
  for(const [j,{s,r,b}] of observations.entries()){
    for(const thing of [s.wall,s.faces,s.occluders,b.unveiled,b.unlined,b.noFront,b.noCase])assert(!thing);
    const h=s.hinge,live=early&&r.phase==='caught'&&!r.caught.black;
    eq(!!h.leaf,live,key(s));eq(h.wall,wall,'plaster '+key(s));
    if(live){
      eq(h.shared,true);assert(h.pose?.length>0);
      eq({...h.shell,buffers:null},{...shell,buffers:null});
      eq({...h.leaf,buffers:null,matrix:null},{...shell,buffers:null,matrix:null});
      fitted.push(shots[j].age);
    }else eq(h,{shell,wall,leaf:null,pose:null},'unmodified room '+key(s));
  }
  eq(fitted,early?ages:[]);
  const g={mode:v.mode,visit,shots,store:hash(store)},last=p.last,title=endAge[p.phase];
  const focus=age=>at(g,last,age);
  const wait=focus(title+hz),press=at(g,0,title+hz),release=at(g,per,title+hz+per);
  eq([wait.screen,wait.dark,press.night,release.night,release.room,screens.next],['title',0,2,2,'office',[2,10,15]]);
  assert(wait.tone.every(e=>e.bright>0)&&release.tone.every(e=>e.nonzero>0));
  eq([at(g,39452).handle.mm,at(g,hit).cover,at(g,hit).look.map(Math.abs)],[200,'hidden',[0,0]]);
  const read=k=>v.log.find(r=>r.game.steps===k),out=early?off:39528;
  eq([read(out-1).torch.on,read(out).torch.on],[true,false]);
  if(early){
    for(const k of [39466,39528,hit-1]){
      const r=read(k);
      eq([r.phase,r.game.phase,r.veil.dark,Math.abs(round(r.head.yaw))],['night','entering',1,180]);
    }
    eq(at(g,hit-1).tone.map(e=>e.peak),[0,0]);
    eq(shots.filter(q=>q.phase==='caught').map(q=>q.age),[...ages,85,145,179]);
    for(const [i,age] of ages.entries()){
      const q=focus(age),r=v.log[v.interruption.i+i];
      eq([q.cover,q.t,q.guard,q.room,q.cut,r.hide.on,r.catch.steps,r.catch.who],
        ['hidden',659,[21.2,39.5],'office',false,false,age,0]);
      eq(q.dark,round(Math.max(0,1-(age+1)/(XR.dark.cut*hz))),'fade '+age);
      eq(round(r.veil.cut),q.dark);eq(r.head,v.log[v.interruption.i].head);
      film.push(q);
      if(print)console.log('Eyes',JSON.stringify([age,q.dark,q.beam,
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
  }
  eq(v.interruption.result.jobs,['J6','J2','J8']);
  const first=Object.fromEntries(['changed','strong','projected','headStrong','clears'].map(k=>
    [k,[0,1].map(e=>film.find(q=>q.actor.eyes[e][k])?.age??-1)]));
  const misses=[0,1].map(e=>film.filter(q=>!q.actor.eyes[e].clears).map(q=>q.age));
  return {...g,film,screens,summary:{visit,store:g.store,shots:hash(shots),room:hash({shell,wall}),fitted,first,misses,
    line:screens.line,next:screens.next,frames:screens.frames,samples:shots.length,step:last}};
}
export async function check(id,site,print=false){
  const data=await action(id),match=compare(data),net=network(data.v,site);
  const {summary,shots}=inspect(data,print),counts=recount(id,data.observations,shots);
  const proof={id,match,net,counts,summary};
  console.log('Checked',id,hash(proof),JSON.stringify(proof));
  return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const ids=process.argv.length>2?process.argv.slice(2):[mode,'locker'];
  assert(ids.every(k=>[mode,'locker'].includes(k)));
  sharp.cache(false);sharp.concurrency(1);
  const site=await candidate();
  try{
    const rows=[];
    for(const id of ids)rows.push(await check(id,site,true));
    if(rows.length===2){
      eq(rows.map(q=>q.id),[mode,'locker']);
      eq(rows[0].match.handle,rows[1].match.handle);eq(rows[0].summary.room,rows[1].summary.room);
      console.log('Same pull and stock room',hash(rows));
    }
  }finally{site.site.clean();}
}
