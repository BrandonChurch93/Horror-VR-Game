// R703. One lens at a time. A difference when the metal is removed
// need not be a difference in the Statue: remove the actor a second
// time in each diagnostic scene, leaving the projected head fixed.
// DIORAMA=out/work/diorama532 node tools/lib/latched-eyes.mjs before
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {sample,at} from './homeward-eyes.mjs';
import {endAge} from './daybreak-live.mjs';
import {program} from './latched-run.mjs';
import {report,sources} from './latched-check.mjs';
import {mode,hit,off,tests,marks,probes} from './latched-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,n=640,round=x=>+x.toFixed(6);
const changed=(a,b,k)=>a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2];
const strong=(a,b,k)=>Math.abs(a[k]+a[k+1]+a[k+2]-b[k]-b[k+1]-b[k+2])>9;
// A mask in front of the actor can both cover a limb and change the
// background behind another limb. Keep the two pixel sets separate.
export function cells(a,b,c,d,e){
  let shared=0,lost=0,gained=0,hiddenStrong=0,addedStrong=0,mean=0,altered=0;
  for(let y=0;y<n;y++)for(let i=3*n*(y*2+e),end=i+3*n;i<end;i+=3){
    const p=changed(a,b,i),q=changed(c,d,i);
    if(p&&q)shared++;else if(p)lost++;else if(q)gained++;
    const l=strong(a,b,i),r=strong(c,d,i);
    if(l&&!r)hiddenStrong++;else if(!l&&r)addedStrong++;
    mean+=c[i]+c[i+1]+c[i+2];altered+=+changed(a,c,i);
  }
  return {mean:round(mean/(3*n*n)),shared,lost,gained,hiddenStrong,addedStrong,altered};
}
export function layers({b,s,r},q){
  const o=s.occluders,faces=s.faces;
  eq([o.opacity,o.fade],[r.veil.dark,r.veil.dark>.001]);
  eq([faces.front.length,faces.steel.length],[977,1128]);
  const all=new Set(faces.steel);
  for(const list of Object.values(faces)){
    assert(list.every((v,i)=>Number.isInteger(v)&&v%3===0&&v>=0&&v<4356&&all.has(v)&&(!i||v>list[i-1])));
  }
  const sets={};
  for(const name of probes){
    const on=b[name],empty=b[name+'Pursuer'],clear=name==='unveiled';
    const a=clear?b.live:b.unveiled,d=clear?b.pursuer:b.unveiledPursuer;
    const grid=contrast(on,empty,n);
    const eye=[0,1].map(e=>{
      const x=compareEye(on,empty,n,e,s.head[e]),delta=cells(a,d,on,empty,e);
      const ref=clear?q.actor.eyes[e]:sets.unveiled[e];
      const {changed,strong,projected,headStrong}=x;
      eq([delta.lost+delta.shared,delta.gained+delta.shared,projected,
        ref.strong+delta.addedStrong-delta.hiddenStrong],[ref.changed,changed,ref.projected,strong]);
      return {changed,strong,headStrong,projected,blocks:grid[e].changed,delta:grid[e].meanDifference,
        clears:grid[e].clears,...delta};
    });
    if(clear&&r.veil.dark===0)assert(b.live.equals(on)&&b.pursuer.equals(empty));
    sets[name]=eye;
  }
  return {occlusion:o,geometry:hash(faces),sets};
}
export function inspect(data,build,print=false){
  const {v,observations,store,visit}=data,p=program(),title=endAge.caught;
  eq([v.mode,v.eye,store.records[mode],v.first.seed,observations.length],[mode,n,visit,9,p.marks.length]);
  eq(sha(JSON.stringify(v)+'\n'),visit);
  const screens=report(v,p,build.current),shots=[],tested=[];
  for(const o of observations){
    const q=sample(o,p,v),{k,age}=q;
    const diagnostic=[39452,hit-1].includes(k)||k===hit&&tests.includes(age);
    eq([!!o.s.occluders,!!o.s.faces,!!o.b.unveiled],[diagnostic,diagnostic,diagnostic]);
    if(diagnostic){
      Object.assign(q,layers(o,q));tested.push([k,age]);
      if(print){
        const row={k,age,cover:q.cover,angle:q.actor.angle,beam:q.beam,dark:q.dark,
          cut:o.r.veil.cut,actor:q.actor.eyes,tone:q.tone,fit:o.r.fit.body,occlusion:q.occlusion};
        console.log('View',JSON.stringify(row));
        console.log('Layers',JSON.stringify({k,age,...q.sets}));
      }
    }
    shots.push(q);
  }
  eq(shots.map(q=>q.k),p.marks);
  eq(tested,[[39452,0],[hit-1,0],...tests.map(a=>[hit,a])]);
  eq(new Set(shots.filter(q=>q.sets).map(q=>q.geometry)).size,1);
  eq(shots.slice(0,marks.length).map(q=>[q.k,q.age]),marks.map(k=>[k,0]));
  const g={mode,visit,shots,store:hash(store)},focus=age=>at(g,hit,age);
  eq([at(g,off-1).beam,at(g,off).beam,at(g,39452).handle.mm],[true,false,200]);
  for(const k of [39466,39528,39540]){
    const q=at(g,k);
    eq([q.phase,q.cover,q.dark,q.tone.map(e=>e.peak)],['night','entering',1,[0,0]]);
  }
  eq(shots.filter(q=>q.phase==='caught').map(q=>q.age),[...tests,85,145,179]);
  const interval=XR.dark.cut*hz;
  for(const age of tests){
    const q=focus(age);
    eq([q.cover,q.t,q.guard,q.room,q.cut],['hidden',659,[21.2,39.5],'office',false]);
    eq(q.dark,round(Math.max(0,1-(age+1)/interval)),'fade at '+age);
  }
  for(const age of [85,145,179])eq([focus(age).cut,focus(age).tone.map(t=>t.peak)],[true,[0,0]]);
  eq([focus(title+hz).screen,at(g,0,title+hz).night,at(g,per,title+hz+per).room],['title',2,'office']);
  const stats={screens,record:g.store,visit,layers:screens.frames,shots:hash(shots),tested,
    faces:focus(0).geometry,clock:focus(0).clock,
    clear:tests.filter(a=>focus(a).actor.eyes.every(e=>e.clears)),
    withoutFade:tests.filter(a=>focus(a).sets.unveiled.every(e=>e.clears))};
  if(print)console.log('Latched eyes',hash(stats),JSON.stringify(stats));
  return {...g,stats};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),['before']);
  sharp.cache(false);sharp.concurrency(1);
  const {early,build}=await sources();
  inspect(early,build,true);
}
