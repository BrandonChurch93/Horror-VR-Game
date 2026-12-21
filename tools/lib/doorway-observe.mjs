// Read a completed R497 visit without drawing a frame. Bind the original
// on-step eye reads to the normal / absent / restored comparisons. If a
// normal redraw changes, do NOT use it as evidence for the moving frame.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {get,original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {gl} from './xr-edge-pair.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {eye,query} from './van-xr-route.mjs';
import {game,tree,pin} from './cupboard-live.mjs';
import {driver} from './van-xr-live.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {scriptFor} from './doorway-live.mjs';
import {plan,interval,fade} from './doorway-route.mjs';

const eq=assert.deepEqual;
const blank=Buffer.alloc(6*eye*eye);
const dark=[0,1].map(i=>gl(blank,eye,i));
const mt='a7ea6227e4f944c6dc9f7f63b192f6a7c5cc3ce9fd2fa6572d61140c53078d54';
export function transport(v){
  eq([v.summary.game,v.summary.tree,v.summary.manifest,v.summary.files],[game,tree,pin,130]);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.script,v.iwer,v.query,v.eye],[v.summary.js,driver,query,eye]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  assert(v.card.includes('SwiftShader')&&v.version);
  eq([query.sound,query.tier,query.seed,eye,hz],[0,'quest',1,320,60]);
  const seen=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.method,r.url,r.status,r.rejected],['GET',url,200,null]);
    if(seen.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,seen.get(r.key));
    }
    seen.set(r.key,r);
  }
  eq([seen.get(v.summary.asset).hash,seen.get('index.html').hash],[v.script,v.summary.html]);
  eq([hash([...seen].sort()),seen.size],[mt,120]);
  assert(v.requests.length<=seen.size+1);
  return {requests:v.requests.length,unique:seen.size,files:mt};
}

export function displays(v,route){
  eq(v.program,sha(scriptFor(route.payload)));eq(v.commands,route.commands);
  eq(v.log.length,v.displays.length);
  const blank=[],marks=new Map(v.shots.map(s=>[s.index,s]));
  const movement=[];
  for(const [i,d] of v.displays.entries()){
    const r=v.log[i],shot=marks.get(i),k=r.game.steps;
    eq([d.n,d.count,d.clock,d.body,d.phase,d.aligned],
      [r.controls.n,r.count,r.clock,k,r.phase,true],'drawing '+i);
    assert(Number.isFinite(d.unlike)&&d.unlike>=0&&d.unlike<=255);
    eq(d.eyes.length,2);
    for(const [j,e] of d.eyes.entries()){
      eq([e.eye,e.x,e.y,e.width,e.height],[j?'right':'left',j*eye,0,eye,eye]);
      assert(e.mean>=0&&e.mean<=255&&e.lit>=0&&e.lit<=1&&/^[0-9a-f]{1,8}$/.test(e.hash));
    }
    if(shot){
      eq([d.samePNG,d.original],[true,undefined],'different moving PNG: '+shot.label);
      eq(d.eyes,shot.frames[0].gl,'different moving pixels: '+shot.label);
      eq(d.count+1,shot.frames[0].frame);
    }else eq([d.samePNG,d.original],[undefined,undefined]);
    if(d.eyes.some(e=>e.mean===0)){
      eq(d.eyes,dark,'only one eye black or nonzero RGB');eq(d.unlike,0);blank.push(i);
    }
    if(i>=3&&r.i!==null&&k>route.start&&k<=route.through){
      eq([d.n,r.clock-v.log[i-1].clock,k-v.log[i-1].game.steps],[1,1,1]);
      movement.push(k);
    }
  }
  const stop=Math.min(route.through,v.interruption?.step??Infinity);
  eq(movement,interval(route.start+1,stop));
  return {aligned:v.displays.length,equal:marks.size,from:movement[0],through:stop,ones:movement.length,
    readout:hash(v.displays),blank};
}

// A zero average across the entire 8-bit unsigned image is exactly
// black. Zero "lit" alone (thresholded) would not establish that.
export const darkAt=(v,i)=>v.displays[i].eyes.every(e=>e.mean===0);
export const active=v=>v.log.filter(r=>r.i!==null&&r.i>=3);
export const step=(v,k)=>v.log.find(r=>r.i!==null&&r.i>=3&&r.game.steps===k);
const atIndex=(v,q)=>v.log.findIndex(r=>r===q);
const rig=r=>[r.rig.x,r.rig.y,r.rig.z,r.rig.yaw];
const round=x=>+x.toFixed(6);
export function transition(v,route){
  const {begin,close,pull}=route;
  const entering=active(v).filter(r=>r.phase==='night'&&r.game.phase==='entering');
  eq(entering.map(r=>r.game.steps),interval(begin,close-1));
  const before=step(v,begin-1),after=step(v,close);
  eq([before.phase,before.game.phase,before.veil.dark,darkAt(v,atIndex(v,before))],['night','free',0,false]);
  eq([after.game.phase,after.game.hidden,after.game.steps],['hidden',7,close]);
  const hits=active(v).filter(r=>r.pulses>0);
  eq(hits[0].game.steps,pull);assert(hits.every(r=>r.pulses===1));
  const turn=[],lift=[],travel=[];
  let prev=before;
  for(const r of [...entering,after]){
    const k=r.game.steps,black=darkAt(v,r.i);
    eq([r.controls.n,r.fit.body.turned,r.wish.turn],[1,0,0]);
    if(k<close){
      eq([r.veil.cut,r.veil.dark,r.hide.on,r.game.hidden,r.prompt,black],[1,1,false,7,null,true]);
    }
    if(r.rig.yaw!==prev.rig.yaw)turn.push([k,r.rig.yaw-prev.rig.yaw]);
    if(r.rig.y!==prev.rig.y)lift.push(k);
    if(r.rig.z!==prev.rig.z||r.rig.x!==prev.rig.x)travel.push(k);
    if(rig(r).some((x,i)=>x!==rig(prev)[i]))assert(black,'rig shift exposed at '+k);
    prev=r;
  }
  eq(turn.map(([k])=>k),[begin]);
  assert(travel.length>0&&travel.at(-1)<close);
  for(const r of entering)if(r.game.steps>=travel.at(-1))eq(rig(r),rig(after));
  eq(rig(after).slice(0,3).map(v=>Math.abs(round(v))),[10.45,0,10.5]);
  const index=atIndex(v,after),window=v.log.slice(index,index+fade+4);
  eq(window.length,fade+4);
  const measured=[];
  for(const [j,r] of window.entries()){
    const i=index+j;
    eq([r.clock-after.clock,r.controls.n,r.phase,r.game.phase],[j,1,v.interruption?'caught':'night','hidden']);
    if(v.interruption)eq([r.catch.steps,r.game.steps,r.asked,r.hide.on],[j,close,close,false]);
    else eq([r.game.steps,r.asked,r.hide.on],[close+j,close+j,true]);
    assert(Math.abs(r.veil.cut-Math.max(0,1-(j+1)/fade))<1e-12,'unexpected fade at '+j);
    assert(!darkAt(v,i));
    measured.push([r.clock-after.clock,r.veil.cut,r.veil.dark,r.torch.on,r.game.torch,
      ...v.displays[i].eyes.map(e=>round(e.mean))]);
  }
  const zero=measured.findIndex(a=>a[1]===0),off=measured.findIndex(a=>!a[3]);
  const animation=entering.map(r=>[r.game.steps,rig(r),r.head,r.veil,r.torch.on]);
  return {pull,lastOutside:begin-1,begin,black:entering.length,close,turn,offsetChange:lift,
    moved:travel.length,lastTravel:travel.at(-1),start:rig(before),
    rig:hash(animation),end:rig(after),first:measured[0],
    beamOff:off<0?null:off,zero,fullyOpen:measured[zero],fadeTrace:hash(measured)};
}

export function sight(v,photos){
  const groups={},flat=[];
  for(const [i,p] of photos.entries()){
    const s=v.shots[i],r=v.log[s.index],frame=v.displays[s.index];
    eq([p.label,p.black],[s.label,darkAt(v,s.index)]);
    const phase=r.phase==='night'?r.game.phase:r.phase;
    const item={label:p.label,step:p.step,time:r.clock-v.log[2].clock,phase,cut:p.cut,
      beam:r.torch.on,mean:frame.eyes.map(e=>round(e.mean)),actor:p.actor,black:p.black};
    const both=f=>!!p.eyes?.every(f);
    if(p.eyes){
      item.delta=p.eyes.map(e=>[e.changed,e.inside,e.headStrong,e.grid.changed,e.grid.meanDifference]);
      item.signal=both(e=>e.changed>0);
      item.head=both(e=>e.inside>0);
      item.contrast=both(e=>e.grid.clears);
      item.clears=both(e=>e.inside>0&&e.grid.clears);
    }
    (groups[phase]??=[]).push(item);flat.push(item);
  }
  const counts={};
  for(const [phase,rows] of Object.entries(groups)){
    const count=counts[phase]={total:rows.length};
    for(const key of ['black','signal','head','contrast','clears']){
      const seen=rows.filter(r=>r[key]);
      count[key]=[seen.length,seen[0]?.label??null,seen.at(-1)?.label??null];
    }
  }
  const first=Object.fromEntries(['signal','head','contrast','clears'].map(k=>[k,flat.find(r=>r[k])??null]));
  return {counts,first,rows:flat,hash:hash(photos)};
}

export async function observe(dir,route){
  const {record,data:v}=get(dir,'visit'),obs=get(dir,'observations');
  eq(original(v),obs.data);eq(hash(original(v)),hash(obs.data));
  const net=transport(v),timing=packets(v,route),changes=events(v);
  const screen=displays(v,route),photos=await examine(v,dir);
  for(const s of v.shots){
    const [rgb]=await unpack(s,f=>read(join(dir,f)),v.eye);
    // Check the independent stereo difference, not just two GL sums.
    let sum=0;
    for(let k=0;k<rgb.length;k+=6*eye)
      for(let x=k;x<k+3*eye;x++)sum+=Math.abs(rgb[x]-rgb[x+3*eye]);
    eq(sum/(eye*eye)/3,v.displays[s.index].unlike);
  }
  const view=sight(v,photos),cut=transition(v,route);
  const proof={mode:v.mode,record,observations:obs.record,commands:v.commands,program:v.program,
    beats:hash(v.beats),card:v.card,version:v.version,net,timing,screen,cut,
    eyes:view.hash,counts:view.counts,first:view.first};
  return {v,proof,photos,view,changes,dir,route};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const {proof,view}=await observe(dir,plan(mode));eq(proof.mode,mode);
  console.log('Visit',JSON.stringify(proof));console.log('Eyes',JSON.stringify(view.rows));
}
