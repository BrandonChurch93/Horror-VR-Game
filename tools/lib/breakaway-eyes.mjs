// R706. DIORAMA=out/work/diorama532 node tools/lib/breakaway-eyes.mjs [rush|beat]
// Never infer sight from a hunting rule. Compare the same eye with and
// without the Listener, between two exact restores of the live picture.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per} from './listener-walk.mjs';
import {endAge} from './daybreak-live.mjs';
import {at,sample as stereo} from './homeward-eyes.mjs';
import {current} from './unveil-build.mjs';
import {order,split,places,route} from './breakaway-route.mjs';
import {program,visit} from './breakaway-run.mjs';
import {report} from './breakaway-check.mjs';
const eq=assert.deepStrictEqual;
const key=q=>[q.k,q.age];
export function sample(o,p,v){
  eq([o.s.actor,p.enemy],[2,2]);
  const q=stereo(o,p,v,2);
  if(q.actor){
    const b=v.beats[Math.floor((q.k-1)/per)],c=b.witness.cast[2];
    eq([c.id,b.witness.t,c.mode,c.sees],['listener',q.t,q.actor.rule.mode,q.actor.rule.sees]);
    for(const e of q.actor.eyes)eq(e.clears,e.blocks>=12&&e.delta>=16);
  }
  return q;
}
export function inspect(mode,data,print=false){
  const {v,observations,store,visit}=data,p=program(mode),last=p.last;
  eq([v.mode,v.eye,v.summary,v.program,v.commands,store.records[mode],v.first.seed],
    [mode,640,current,p.program,p.commands,visit,9]);
  const screens=report(v,p),shots=observations.map(o=>sample(o,p,v));
  const g={mode,visit,shots,store:hash(store)};
  const title=endAge[p.phase]+hz,wait=at(g,last,title),press=at(g,0,title),release=at(g,per,title+per);
  eq(shots.map(q=>q.k),p.marks);
  eq(shots.slice(0,route(mode).marks.length).map(key),route(mode).marks.map(k=>[k,0]));
  eq([at(g,last-1).phase,at(g,last).phase,wait.screen,wait.dark,press.night,release.night,release.room],
    ['night',p.phase,'title',0,2,2,'office']);
  assert(wait.tone.every(q=>q.bright>0)&&release.tone.every(q=>q.nonzero>0));
  const door=at(g,p.arrival),back=at(g,p.free+240),final=at(g,last-1);
  for(const q of [door,back,final]){
    eq([q.cover,q.room,q.guard,q.dark,q.beam,q.torch,q.phase],
      ['free','lobby',[30,38.5],0,false,false,'night']);
    assert(q.tone.every(e=>e.nonzero>0));
  }
  // Absolute head angles are unwrapped in the game. Measure direction
  // on the circle rather than claiming a full turn at the +/-180 seam.
  const angle=a=>Math.atan2(Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180))*180/Math.PI;
  assert(Math.abs(angle(door.look[0]-180))<.001);
  for(const q of [back,final]){
    assert(Math.abs(angle(q.look[0]))<.001);
    assert(Math.abs(q.look[1]+12)<.001);
  }
  const before=shots.filter(q=>q.k>=p.free&&q.phase==='night'&&q.night===1);
  const caught=shots.filter(q=>q.phase==='caught'&&q.actor);
  const both=q=>q.actor.eyes.every(e=>e.changed>0),pass=q=>q.actor.eyes.every(e=>e.clears);
  const eye=q=>q.actor.eyes.map(e=>[e.changed,e.strong,e.projected,e.headStrong,e.blocks,e.delta,e.clears]);
  const summary=a=>({samples:a.length,both:a.filter(both).map(key),pass:a.filter(pass).map(key)});
  const stats={mode,visit,store:g.store,samples:shots.length,frames:screens.frames,proof:hash(shots),
    free:summary(before),catch:summary(caught),last:[...key(final),...eye(final)],
    cuts:shots.filter(q=>q.cut).map(key),line:screens.line,next:screens.next};
  if(print){
    for(const q of shots){
      const a=q.actor;
      console.log('Lens',mode,JSON.stringify([q.k,q.age,q.phase,q.t,q.room,q.look,q.dark,
        ...q.tone.map(e=>e.mean),...(a?[a.rule.mode,a.angle.degrees,a.angle.metres,...eye(q)]:[])]));
    }
    console.log('View',mode,JSON.stringify(stats));
  }
  return {...g,stats};
}
export function combine(groups){
  eq(Object.keys(groups),order);
  const {rush:a,beat:b}=groups,common=a.shots.filter(q=>q.k>per&&q.k<=split);
  eq(common.length,5);
  for(const q of common)eq(q,at(b,q.k),'shared control '+q.k);
  const paired=[],u=program('rush'),v=program('beat');
  for(const n of places){
    const x=at(a,u.free+n),y=at(b,v.free+n);
    eq([x.guard,x.look,x.lens,x.cover,x.room,x.phase,x.dark,x.torch,x.beam],
      [y.guard,y.look,y.lens,y.cover,y.room,y.phase,y.dark,y.torch,y.beam],'same viewpoint '+n);
    eq([x.t+.25,x.k+per],[y.t,y.k]);
    paired.push([n,x.k,y.k,x.live===y.live]);
  }
  return {common:hash(common),paired,visits:order.map(m=>groups[m].stats)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const names=process.argv.slice(2),groups={};
  for(const m of names.length?names:order)groups[m]=inspect(m,await visit(m),true);
  if(order.every(m=>groups[m])){
    const proof=combine(groups);
    console.log('Breakaway eyes',hash(proof),JSON.stringify(proof.paired));
  }
}
