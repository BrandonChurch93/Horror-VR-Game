// R601. Did the moving bar's neighbourhood change in the actual pictures?
// node tools/lib/slat-grip.mjs CONTROL_PREFIX TRIAL_PREFIX
// This is a conservative box around the bar (including anything in front of
// it), NOT a measure of how much of that bar is recognisable through a glove.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {camera} from './amphora-sight.mjs';
import {entry} from './passage-check.mjs';
import {itinerary,load} from './passage-live.mjs';
import {loadCopy} from './slat-live.mjs';
import {paired,pixels} from './slat-check.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,n=640;
const {long,thick}=XR.way.bar;
eq([long,thick],[.24,.035]);
const range=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const signs=[-.5,.5];
function box(r,e){
  const c=camera(r,e),p=new Vector3(),lo=[n,n],hi=[0,0];
  // src/xr/way.js: a shut leaf rotates, but its vertical grip is not rotated.
  const corners=[];
  for(const i of signs)for(const j of signs)for(const k of signs){
    corners.push(new Vector3(...r.bar).add(new Vector3(i*thick,j*long,k*thick)).applyMatrix4(c.matrixWorldInverse));
  }
  // On the walk west the prompt is already active but the bar lies
  // behind both cameras. Do not reflect a rear point onto the screen.
  if(corners.every(q=>q.z>0))return null;
  for(const q of corners){
    assert(q.z<=-c.near);
    p.copy(q).applyMatrix4(c.projectionMatrix);
    assert(p.z>=-1&&p.z<=1);
    for(const [a,t] of [(1+p.x)*n/2,(1-p.y)*n/2].entries()){
      lo[a]=Math.min(lo[a],Math.max(0,Math.floor(t)-2));
      hi[a]=Math.max(hi[a],Math.min(n,Math.ceil(t)+2));
    }
  }
  return [...lo,...hi];
}
function diff(a,b,e,[x0,y0,x1,y1]){
  let count=0,peak=0,sum=0,changed=0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const i=((2*y+e)*n+x)*3;
    let d=0;
    for(let k=i;k<i+3;k++)d=Math.max(d,Math.abs(a[k]-b[k]));
    count++;sum+=d;peak=Math.max(peak,d);changed+=+(d>0);
  }
  return {count,changed,peak,sum};
}
const [oldPrefix,newPrefix,firstOnly,...rest]=process.argv.slice(2);
eq(rest,[]);assert(oldPrefix&&newPrefix&&oldPrefix!==newPrefix);
if(firstOnly)eq(firstOnly,'crate');
const earlier=[];
for(const mode of firstOnly?['crate']:['crate','lean']){
  const before=oldPrefix+'-'+mode,after=newPrefix+'-'+mode;
  const {v:a,plan:p}=load(before,mode),{v:b}=loadCopy(after,itinerary(mode));
  paired(a,b);eq(entry(a,p),entry(b,p));
  // R600 recorded the same entry tape twice, but only stopped for
  // pictures during the first entry. The second test is controls only.
  const edges=b.log.filter(r=>r.cur?.code==='H14'&&r.cur.mode==='in').map(r=>
    [r.game.steps,r.cur,r.bar,r.edge,r.fit,r.hand,r.controls,r.pulses]);
  if(mode==='lean'){
    eq(edges,earlier[0].edges);assert(b.shots.every(s=>s.step>=p.labels.patrol));
    console.log('Lean controls',edges.length,hash(edges));continue;
  }
  const checks=[],shapes=[];
  for(const step of [p.labels.west,p.labels.take,p.labels.under,p.labels.pull]){
    const s=a.shots.find(f=>f.step===step),t=b.shots.find(f=>f.step===step);
    const r=b.log[t.index];
    eq([r.cur.code,r.cur.mode,r.cur.kind,r.cur.handle,r.edgeShown,r.edge.handle,r.inner],
      ['H14','in','shut',r.bar,true,r.bar,null]);
    eq([r.fit.leftShown,r.fit.rightShown,r.tabletState,r.torch.on,r.cur.held,r.pulses,r.veil.dark,r.veil.cut],
       [true,true,false,false,step!==p.labels.west,+(step===p.labels.pull),0,0]);
    const hand=range(r.bar,r.hand)*1000;
    if(r.cur.held)assert(hand<(r.pulses?1.3:.001));
    const [A,,AA]=await pixels(before,s,n),[B,,BB]=await pixels(after,t,n);
    assert(A.equals(AA)&&B.equals(BB));
    const eyes=[0,1].map(e=>{
      const bounds=box(r,e),grip=bounds&&diff(A,B,e,bounds),full=diff(A,B,e,[0,0,n,n]);
      if(r.cur.held)assert(grip&&grip.count>0);else eq(bounds,null);
      return {bounds,grip,full};
    });
    const result={step,held:r.cur.held,bar:r.bar,handMM:hand,pulses:r.pulses,eyes};
    checks.push(result);
    shapes.push([s.frames[0].image.rgb,t.frames[0].image.rgb]);
    console.log('Edge',mode,JSON.stringify(result));
  }
  earlier.push({checks,shapes,edges});
}
console.log('Approach pictures',hash(earlier));
