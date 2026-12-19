// R474. Compare two saved views of seed 6. A real RGB difference, a
// projected change of silhouette and a change of joint are three tests.
// node tools/lib/statue-restart-check.mjs store|read|strict GAME VISITS RESULT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as same} from 'node:util';
import {Vector3} from 'three';
import {inspectBuild} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {keySteps,per} from './catch-routes.mjs';
import {wide} from './report-route.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {cameraView} from './creature-camera.mjs';
import {loadVisit} from './statue-restart-read.mjs';
import {marks,base,samples,photos} from './statue-restart-route.mjs';

const eq=assert.deepEqual,{width:w,height:h}=wide;
const diff=(a,b)=>Math.hypot(...a.map((n,i)=>n-b[i]));
const limb=p=>/^(arms|hands) [01]$/.test(p.name);
function confirm(a,p){
  const ids=a.parts.filter(limb).flatMap(v=>v.vertices);
  eq([a.ids,a.meshes[0].skeleton.bones.map(o=>o.name),ids,a.piece('head').vertices.length],
    [p.ids,p.names,p.indices,p.head]);
  eq(ids.length,96);
}
function measure(a,parts,f){
  const p=f.pose;
  eq(p.transforms[parts.ids.findIndex(x=>x[1]==='neck')].slice(3,7),f.neck);
  a.at(p.transforms);
  const geom=a.geometry(),head=new Vector3().setFromMatrixPosition(a.r.head.matrixWorld);
  assert(head.distanceTo(new Vector3(...p.head))<2e-7);
  const corners=parts.indices.map(k=>geom[0].pts[k].toArray());
  if(f.corners){
    eq(f.corners.length,corners.length);
    assert(corners.every((pt,j)=>diff(pt,f.corners[j])<2e-7));
    assert(diff(f.pixel,[w*p.centre[0],h*p.centre[1]])<2e-7);
  }
  const legs=geom.filter(t=>t.name.startsWith('legs ')).flatMap(t=>t.values.map(v=>v.toArray()));
  eq(legs.length,48);
  return {legs,corners,local:head.applyMatrix4(a.space('root')).toArray()};
}
function mask(a,f){
  a.at(f.pose.transforms);
  const {data,front}=cameraView(a,f);
  const head=data.stats.findIndex(p=>p.name==='head');
  const legs=data.stats.flatMap((p,i)=>p.name.startsWith('legs ')?[i]:[]);
  assert(head>=0&&legs.length===2);
  return {head,legs,front,proof:{id:data.mask,head:data.stats[head].visible,
    legs:legs.map(i=>data.stats[i].visible),check:data.check}};
}
// Count RGB at original resolution. The actor-only mask does not include
// the room or its shadows. Also count changes OUTSIDE both head boxes.
function compareRGB(a,b,l,r,x,y){
  const full=w*h;eq([a.length,b.length],[full*3,full*3]);
  const A=x.pose.bounds,B=y.pose.bounds;
  const box=[Math.floor(w*Math.min(A[0],B[0])),Math.floor(h*Math.min(A[1],B[1])),
    Math.ceil(w*Math.max(A[2],B[2])),Math.ceil(h*Math.max(A[3],B[3]))];
  let left=w,top=h,right=-1,bottom=-1;
  let changed=0,inBox=0,head=0,legs=0,peak=0,headPeak=0,headXor=0,legXor=0;
  let headEdgeChanged=0,legEdgeChanged=0;
  for(let j=0;j<full;j++){
    const i=3*j,lh=l.front[j]===l.head,rh=r.front[j]===r.head;
    const ll=l.legs.includes(l.front[j]),rl=r.legs.includes(r.front[j]);
    headXor+=Number(lh!==rh);legXor+=Number(ll!==rl);
    const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
    if(!d)continue;
    headEdgeChanged+=Number(lh!==rh);legEdgeChanged+=Number(ll!==rl);
    const u=j%w,v=Math.floor(j/w);
    changed++;peak=Math.max(peak,d);
    left=Math.min(left,u);top=Math.min(top,v);right=Math.max(right,u);bottom=Math.max(bottom,v);
    if(u>=box[0]&&u<box[2]&&v>=box[1]&&v<box[3])inBox++;
    if(lh||rh){head++;headPeak=Math.max(headPeak,d);}
    if(ll||rl)legs++;
  }
  eq(a.equals(b),changed===0);
  return {changed,peak,extent:changed?[left,top,right,bottom]:null,box,inBox,outside:changed-inBox,
    head,headPeak,headXor,headEdgeChanged,legs,legXor,legEdgeChanged,projection:[l.proof,r.proof]};
}
const maxMM=(a,b)=>round(1000*Math.max(...a.map((p,i)=>diff(p,b[i]))));
function jointDelta(names,x,y){
  const a=x.pose.transforms,b=y.pose.transforms;
  return names.flatMap((p,i)=>same(a[i],b[i])?[]:[p[1]]);
}
const report=({line,night,...rest})=>rest;
export async function comparison(pkg,shelf){
  const restart=await loadVisit(pkg,shelf,'restart'),fresh=await loadVisit(pkg,shelf,'fresh');
  const l=restart.r,r=fresh.r;
  eq(l.identity,r.identity);eq(l.parts,r.parts);
  eq(digest(l.end.trace),digest(r.end.trace));eq(l.end.lights,r.end.lights);
  eq(report(l.end.result),report(r.end.result));
  eq(l.history.ticks,r.history.ticks);eq(l.entry.clock,r.entry.clock);
  for(const k of ['cookie','dust','wob'])assert.notEqual(l.optics[k],r.optics[k]);
  const a=actorOf((await pkg.site.load('src/creatures/standins.js')).buildCreatures,0);
  confirm(a,l.parts);
  const rows=[],scenes=[];
  for(const [i,k] of samples.entries()){
    const x=l.frames[i],y=r.frames[i];
    eq([x.k,y.k],[base+k,base+k]);
    // The previous report belongs to the page, not the camera. It is not
    // erased from the DOM when hidden. Compare the visible UI separately.
    const control=f=>[f.clock,f.phase,f.body,f.t,f.env,f.game,f.caught,
      f.screen.black,f.screen.hidden,f.screen.title,f.screen.starts,f.screen.dot,f.screen.closing];
    eq(control(x),control(y),'view conditions at '+k);
    if(!x.pose){eq(y.pose,null);continue;}
    const lens=({pose:p})=>[p.camera,p.view,p.eye,p.near,p.beam,p.spill,p.calls,p.shown];
    eq(lens(x),lens(y),'lens at '+k);
    const dx=measure(a,l.parts,x),dy=measure(a,r.parts,y);
    const changed=jointDelta(l.parts.ids,x,y),arms=maxMM(dx.corners,dy.corners);
    const row={k,t:x.t,phase:x.phase,torch:x.pose.beam,facts:x.game.facts,
      state:digest(control(x)),lens:digest(lens(x)),pose:[digest(x.pose.transforms),digest(y.pose.transforms)],
      joints:changed,handAndArmMM:arms,legMM:maxMM(dx.legs,dy.legs),
      localMM:round(1000*diff(dx.local,dy.local)),headMM:round(1000*diff(x.pose.head,y.pose.head)),
      centre:x.pixel&&y.pixel?[x.pixel,y.pixel].map(v=>v.map(round)):null,
      screenPx:x.pixel&&y.pixel?round(diff(x.pixel,y.pixel)):null};
    if(x.corners||y.corners)eq(x.corners,y.corners,'recorded arms or hands at '+k);
    if(photos.includes(k)){
      const id='step'+k,L=restart.images[id],R=fresh.images[id];
      if(x.screen.black){assert(L.equals(R));row.black=true;}
      else{
        assert(x.corners&&y.corners);
        row.rgb=compareRGB(L,R,mask(a,x),mask(a,y),x,y);
        scenes.push(k);
      }
    }
    rows.push(row);
  }
  const at=k=>rows.find(v=>v.k===k),{wake,dark,held,off,run,loss}=marks;
  eq(scenes,photos.filter(k=>k!==loss+keySteps.cut));
  const asleep=rows.filter(v=>v.k<wake),moving=rows.filter(v=>v.k>=wake);
  const first=l.prior.frames,neck=k=>first.find(f=>f.offset===k).neck;
  const last=neck(keySteps.cut-1),title=first.at(-1).neck;
  eq(last,neck(keySteps.cut));
  // A different joint on the new night need not be inherited. Compare
  // its full local transform with the previous catch on both sides of
  // the cut and on the last sampled black display. The title records
  // the neck only. Do not infer a leg measurement on the title.
  const before=[keySteps.cut-1,keySteps.cut,keySteps.return-1];
  const carry=at(1).joints.map(name=>{
    const j=l.parts.ids.findIndex(p=>p[1]===name);
    assert(j>=0);
    const transform=l.frames[0].pose.transforms[j];
    return {name,fromCatch:before.filter(k=>same(transform,first.find(f=>f.offset===k).pose.transforms[j])),
      throughTitle:name==='neck'?same(transform.slice(3,7),title):null,
      turn:transform.slice(3,7),fresh:r.frames[0].pose.transforms[j].slice(3,7)};
  });
  for(const s of [l,r]){
    const pose=k=>s.frames.find(f=>f.k===k+base).pose.transforms;
    for(const v of asleep)eq(pose(v.k),pose(1));
    for(const k of [held+per,off,off+1,run-1])eq(pose(k),pose(held));
    assert(!same(pose(wake-1),pose(wake))&&!same(pose(run-1),pose(run)));
  }
  const unlit=rows.filter(v=>v.rgb&&!v.torch);
  eq(unlit.map(v=>v.k),[dark,run,loss-per]);
  for(const t of unlit)eq(l.frames[samples.indexOf(t.k)].env.dustOn,0);
  const checks={arms:rows.every(t=>!t.handAndArmMM),asleep:asleep.every(t=>!t.joints.length),
    moving:moving.every(t=>!t.joints.length),moonlight:at(dark).rgb.changed===0,
    unlitMotion:unlit.slice(1).every(t=>!t.rgb.changed)};
  const result={identity:l.identity,commands:l.commands,ticks:digest(l.history.ticks),
    records:[restart.record,fresh.record],reports:l.history.nights.map(v=>v.line).concat(r.end.result.line),
    neck:{last,title,restart:l.frames[0].neck,fresh:r.frames[0].neck},carry,rows,checks};
  return {result,restart,fresh};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,dir,shelf,file,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['store','read','strict'].includes(mode));
  for(const p of [dir,shelf,file])eq(dirname(resolve(p)),resolve('out/work'));
  const pkg=inspectBuild(dir),{result}=await comparison(pkg,shelf);pkg.site.clean();
  const bytes=Buffer.from(JSON.stringify(result,null,2)+'\n');
  if(mode==='store')write(file,bytes,{flag:'wx',flush:true});
  assert(read(file).equals(bytes));
  for(const v of result.records)console.log('Visit',v.archive,v.steps,v.batches,v.pictures,v.requests);
  console.log('Neck',JSON.stringify(result.neck));
  console.log('Carried joints',JSON.stringify(result.carry));
  for(const v of result.rows){
    console.log('Pose',v.k,v.t,v.joints.join('/')||'-','mm',v.headMM,v.legMM,v.handAndArmMM,'px',v.screenPx);
    if(v.rgb)console.log('RGB',v.k,JSON.stringify(v.rgb));
  }
  console.log('RESTART REPLAY',sha(bytes),bytes.length,'bytes');
  console.log('RESTART CONDITIONS',JSON.stringify(result.checks));
  if(mode==='strict'){
    assert(result.checks.asleep,'the sleeping Statue retained a pose from the previous night');
    assert(Object.values(result.checks).every(Boolean),'new night differs on a matched control');
  }
}
