// R702. Count each eye independently. A rule that says the Statue
// sees the player is NOT evidence of a visible Statue, or vice versa.
// DIORAMA=out/work/diorama532 node tools/lib/homeward-eyes.mjs [dark|lit|locker ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz,per} from './listener-walk.mjs';
import {ink} from './shrine-eyes.mjs';
import {direction} from './hasp-eyes.mjs';
import {difference} from './awning-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {endAge} from './daybreak-live.mjs';
import {order,points,ends,start,trigger} from './homeward-route.mjs';
import {program,read} from './homeward-run.mjs';
import {report} from './homeward-check.mjs';

const eq=assert.deepStrictEqual,n=640,sides=[0,1],round=x=>+x.toFixed(6);
const where=(k,age=0)=>k+'+'+age;
export function at(g,k,age=0){
  const samples=g.shots.filter(x=>x.k===k&&x.age===age);
  eq(samples.length,1,where(k,age));
  return samples[0];
}
function range(buf,e){
  let peak=0,sum=0,nonzero=0,bright=0;
  for(let y=0;y<n;y++){
    for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
      const max=Math.max(buf[i],buf[i+1],buf[i+2]);
      sum+=buf[i]+buf[i+1]+buf[i+2];peak=Math.max(peak,max);
      nonzero+=+(max>0);bright+=+(max>=128);
    }
  }
  return {mean:round(sum/(3*n*n)),peak,nonzero,bright};
}
const differs=(a,b,j)=>a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2];
// Four images of the SAME posture. Do not subtract two pixel totals:
// account for disjoint sets of pixels lost and gained in each lens.
function opening(b,e,head,seen){
  const {live,pursuer,unlined:on,unlinedEmpty:off}=b;
  const q=compareEye(on,off,n,e,head);
  let lost=0,gained=0,shared=0;
  for(let y=0;y<n;y++)for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
    const before=differs(live,pursuer,i),after=differs(on,off,i);
    if(before&&after)shared++;else if(before)lost++;else if(after)gained++;
  }
  eq([seen.changed,q.changed,seen.projected],[shared+lost,shared+gained,q.projected]);
  return {changed:q.changed,strong:q.strong,head:q.headStrong,gained,lost,shared};
}
function figure({s,b,r},w,index){
  // R706 can photograph the Listener while keeping the Statue as the
  // primary rules witness. Never select the expected actor from the shot.
  assert(index===0||index===2);
  const a=r.actors[index],fig=r.figures[index],watch=w.cast[index],name=index?'listener':'statue';
  eq([a.id,fig.name,watch.id,s.actor,s.head.length],[name,name,name,index,2]);
  const grid=contrast(b.live,b.pursuer,n);
  const eyes=sides.map(e=>{
    const q=compareEye(b.live,b.pursuer,n,e,s.head[e]);
    const {changed,strong,box,headStrong,inside,projected}=q;
    const d=difference(b.live,b.pursuer,e);
    eq([changed,box],[d.pixels,d.box]);
    assert(changed>=strong&&strong>=headStrong&&changed>=inside&&inside>=headStrong&&projected>=inside);
    const lining=b.unlined?opening(b,e,s.head[e],q):null;
    return {changed,strong,projected,headStrong,box,blocks:grid[e].changed,
      delta:grid[e].meanDifference,clears:grid[e].clears,lining};
  });
  // Actor 'at' in the renderer is a world XYZ, not the last XZ rule
  // point. During the catch it includes the entire scripted lunge.
  return {angle:direction(r.head,fig),drawn:fig.at.map(round),action:a.mode,
    rule:{at:watch.at.map(round),mode:watch.mode,sees:watch.sees,held:index===0&&w.freeze,t:w.t},eyes};
}
export function sample(o,p,v,index=0){
  const {s,r,b}=o,k=s.step,age=s.age??0,id=p.mode+' '+where(k,age),first=s.frames[0];
  eq([s.index,s.clock,s.draw.mode,first.mode,first.copy,first.frame,r.views,r.game.steps,r.game.tablet,s.draw.drawn],
    [r.i,r.clock,'moving','live',null,r.count,2,k,false,false],id);
  eq(s.frames.map(f=>[f.mode,f.rgb]),Object.entries(b).map(([m,buf])=>[m,sha(buf)]),id);
  const [left,right]=s.draw.eyes;
  eq([left.vp,right.vp],[[0,0,n,n],[n,0,n,n]],id+' viewports');
  const separation=Math.hypot(...left.view.slice(12,15).map((x,i)=>x-right.view[12+i]));
  eq([round(separation),round(r.head.eyesApart)],[.063,.063],id+' stereo');
  for(const e of sides){
    eq(first.gl[e].eye,e?'right':'left',id);
    assert(s.draw.eyes[e].view.every(Number.isFinite)&&s.draw.eyes[e].proj.every(Number.isFinite));
  }
  const compare=r.night===1&&(r.phase==='night'||r.phase==='caught'&&!r.caught.black);
  const grip=p.homeward.grip.includes(k),slot=p.homeward.opening.includes(k);
  eq([!!b.pursuer,!!s.head,!!b.glovesOut,!!b.edgeOnlyOut,!!b.unlined,!!b.unlinedEmpty],
    [compare,compare,grip,grip,slot,slot],id);
  if(compare)assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' altered on redraw');
  else eq(Object.keys(b),['live'],id);
  const w=compare?v.beats[Math.floor((k-1)/per)].witness:null;
  if(w)eq([w.t,w.cast[0].at,w.cast[0].sees],[r.t,w.at,w.sees],id+' sight');
  const actor=w?figure(o,w,index):null,tone=sides.map(e=>range(b.live,e));
  const cut=!!r.caught?.black||r.veil.dark===1&&r.screen!=='title';
  if(cut)eq(tone.map(q=>q.peak),[0,0],id+' black');
  if(r.screen==='title'&&!cut)assert(tone.every(q=>q.nonzero>0),id+' title');
  if(compare)eq(r.torch.on,r.caught?.beam??r.game.torch,id+' actual beam');
  const words=b.bare?sides.map(e=>ink(b,e,n)):null;
  let handle=null;
  if(grip){
    eq([r.player.room,r.cur.code,r.cur.held,r.cur.spent,r.cur.handle,s.hands,r.intent.use],
      ['office','H22',true,k===39452,r.bar,2,k===39452],id);
    eq(s.edgeWorld.slice(12,15).map(round),r.bar.map(round),id+' actual handle');
    handle={mm:round(1000*r.cur.d),grip:sides.map(e=>difference(b.live,b.edgeOnlyOut,e)),
      hands:sides.map(e=>difference(b.live,b.glovesOut,e))};
  }
  return {k,age,t:r.t,night:r.night,phase:r.phase,cover:r.game.phase,room:r.player.room,clock:r.nightClock,
    screen:r.screen,cut,dark:round(r.veil.dark),beam:r.torch.on,torch:r.game.torch,guard:[r.game.x,r.game.z].map(round),
    look:[r.head.yaw,r.head.pitch].map(round),live:first.rgb,lens:hash(s.draw.eyes),tone,words,handle,actor};
}
const key=q=>[q.k,q.age];
export function inspect(mode,data,log=false){
  const {v,observations,store,visit}=data,p=program(mode);
  eq([v.mode,v.eye,v.program,v.commands,store.records[mode],v.first.seed],[mode,n,p.program,p.commands,visit,9]);
  const result=report(v,p),shots=observations.map(o=>sample(o,p,v));
  const g={mode,visit,shots,store:hash(store)},last=ends[mode],title=endAge[p.phase];
  const wait=at(g,last,title+hz),press=at(g,0,title+hz),release=at(g,per,title+hz+per);
  eq(shots.map(q=>q.k),p.marks);
  eq(shots.slice(0,points[mode].length).map(key),points[mode].map(k=>[k,0]));
  eq([at(g,last-1).phase,at(g,last).phase,wait.screen,wait.dark,press.night,release.night,release.room],
    ['night',p.phase,'title',0,2,2,'office']);
  assert(wait.tone.every(q=>q.bright>0)&&release.tone.every(q=>q.nonzero>0));
  const playable=shots.filter(q=>q.actor);
  const controls=shots.filter(q=>q.handle);
  const unlined=playable.filter(q=>q.actor.eyes[0].lining);
  eq(controls.map(q=>q.k),p.homeward.grip);eq(unlined.map(q=>q.k),p.homeward.opening);
  if(p.caught){
    const tail=shots.filter(q=>q.phase==='caught');
    eq(tail.map(q=>[q.age,q.cut]),[0,1,6,12,22,27,42,72,84,85,145,179].map(a=>[a,a>84]));
    for(const age of [42,72,84])assert(at(g,last,age).actor.eyes.every(e=>e.strong>0));
  }else{
    eq([at(g,last-1).clock,at(g,last).clock,at(g,last).cut,at(g,last,180).screen],
      ['5:59 AM','6:00 AM',true,'words']);
    for(const age of [60,90,120,180,210,240])assert(at(g,last,age).tone.every(q=>q.nonzero>0));
    eq([at(g,39466).cover,at(g,39541).cover,at(g,43185).guard],['entering','hidden',[21.2,39.5]]);
    for(const q of controls)for(const e of sides){
      assert(q.handle.hands[e].pixels>0);
      assert(q.handle.grip[e].pixels>0);
    }
  }
  const both=playable.filter(q=>q.actor.eyes.every(e=>e.changed)).map(key);
  const clear=playable.filter(q=>q.actor.eyes.every(e=>e.clears)).map(key);
  const details=playable.map(({k,age,beam,look,actor:{angle,rule,eyes}})=>
    [k,age,look,beam,angle.degrees,angle.metres,rule.sees,rule.held,...eyes.map(e=>
      [e.changed,e.strong,e.projected,e.headStrong,e.blocks,e.delta,e.clears])]);
  const handle=controls.map(q=>[q.k,q.handle,q.words]);
  const lining=unlined.map(q=>[q.k,...q.actor.eyes.map(e=>e.lining)]);
  const stats={mode,samples:shots.length,count:result.frames,playable:playable.length,shots:hash(shots),both,clear,
    cuts:shots.filter(q=>q.cut).map(key),line:result.line,next:result.next,handle,lining};
  if(log){
    for(const row of details)console.log('Actor',mode,JSON.stringify(row));
    console.log('Sight',mode,JSON.stringify(stats));
  }
  return {...g,stats};
}
// Take the same first-person turns in all visits. Compare only poses up
// to the first contact, not that catch's camera with a continuing stride.
export function combine(groups){
  const {dark,lit,locker}=groups,same=[];
  eq(Object.keys(groups),order);
  for(const k of points.dark.filter(k=>k<ends.dark)){
    const a=at(dark,k),b=at(lit,k),c=at(locker,k);
    for(const q of [b,c]){
      eq([q.guard,q.look,q.lens,q.t,q.phase],[a.guard,a.look,a.lens,a.t,a.phase],'lens '+k);
      eq([a.torch,q.torch],[false,k>=trigger]);
    }
    if(k===start)eq(a.live,b.live);
    eq(b.live,c.live,'same wrist '+k);
    same.push([k,a.live===b.live]);
  }
  const pair=points.lit.filter(k=>points.locker.includes(k)&&k>39135&&k<=39195);
  for(const k of pair){
    const a=at(lit,k),b=at(locker,k);
    eq([a.guard,a.lens,a.look],[b.guard,b.lens,b.look]);
  }
  return {same,pair,visits:order.map(m=>groups[m].stats)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const modes=process.argv.slice(2),groups={};
  for(const m of modes.length?modes:order)groups[m]=inspect(m,await read(m),true);
  if(order.every(m=>groups[m])){
    const result=combine(groups);
    console.log('Views',hash(result),JSON.stringify(result.same),JSON.stringify(result.pair));
  }
}
