// R714. Three independent questions: what did each eye receive, where
// is the bulb centre relative to the fixed dock, and which rule fired?
// Rules are checked by amber-check. This file never advances a night.
// node tools/lib/amber-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4 as M,Ray,Vector3 as V} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import sharp from 'sharp';
import {sha,hash,map,hz,rules} from './listener-walk.mjs';
import {isolate} from './lattice-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {distances} from './parallax-depth.mjs';
import {order} from './amber-route.mjs';
import {schedule,ages} from './amber-live.mjs';
import {open} from './amber-run.mjs';
const eq=assert.deepStrictEqual,n=640,round=x=>+x.toFixed(6);
const furn=map.furn.filter(x=>x.room==='dock'&&x.shape==='rect');
const crate=furn.find(x=>x.id==='crate_tall'),van=furn.find(x=>x.id==='van');
const same=(a,b,i)=>a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2];
const pos=eye=>new V().setFromMatrixPosition(new M().fromArray(eye.view));
const inside=(x,min,max)=>min-1e-5<=x&&x<=max+1e-5;

// Use only the triangles submitted by the installed solid room. Match
// a furniture name only when all three vertices belong to one envelope.
// The loader substitutes front-sided materials (src/world/rooms.js).
export async function dock(){
  const record=JSON.parse(read('data/rooms.json')).dock,b=read('public/'+record.file);
  eq([b.length,sha(b)],[record.bytes,record.sha256]);
  eq([crate.x0,crate.x1,crate.y0,crate.y1,crate.h,van.x0,van.x1,van.y0,van.y1,van.h],
    [2.6,4.4,.6,2.4,3.2,1.2,6.4,3.9,6,2.3]);
  const meta=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
  eq([meta.images,meta.textures,meta.buffers.map(x=>x.uri)],[undefined,undefined,[undefined]]);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const faces=[],groups={},objects=[];
  scene.updateMatrixWorld(true);
  scene.traverse(m=>{
    if(!m.isMesh)return;
    objects.push(m.name);
    const {index,attributes:{position}}=m.geometry;
    const points=Array.from({length:position.count},(_,i)=>new V().fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld));
    eq(index.count%3,0);
    for(let j=0;j<index.count;j+=3){
      const tri=[0,1,2].map(k=>points[index.getX(j+k)]);
      const matches=furn.filter(f=>tri.every(p=>inside(p.x,f.x0,f.x1)&&inside(p.y,0,f.h)&&inside(p.z,f.y0,f.y1)));
      const name=matches.length===1?matches[0].id:m.name;
      groups[name]=(groups[name]??0)+1;faces.push({tri,name});
    }
  });
  eq(objects.sort(),['dock_floor','dock_metal','dock_plaster','dock_wood']);
  assert(groups.van>0&&groups.crate_tall>0);
  return {faces,groups,file:record.file,digest:sha(b)};
}

// A centre ray is not an entire sphere, and a ray outside the viewport
// is not an occlusion. Include neither the player nor the XR hide here.
function ray(eye,faces,target){
  const m=new M().fromArray(eye.view),from=pos(eye);
  const to=target?new V(...target):new V(0,0,-20).applyMatrix4(m);
  const ndc=to.clone().applyMatrix4(m.clone().invert()).applyMatrix4(new M().fromArray(eye.proj));
  const aim=new Ray(from,to.clone().sub(from).normalize()),hit=new V();
  let nearest=from.distanceTo(to),name=null,where=null;
  for(const {tri,name:id} of faces){
    if(!aim.intersectTriangle(...tri,true,hit))continue;
    const d=hit.distanceTo(from);
    if(d>=nearest)continue;
    nearest=d;name=id;where=hit.toArray().map(round);
  }
  return {inFrame:ndc.toArray().every(x=>Math.abs(x)<=1),name,where,
    xy:[(1+ndc.x)*n/2,(1-ndc.y)*n/2].map(round),metres:round(nearest)};
}

// Require a change of >3 in mean RGB, a gain in red > green > blue
// and no actor or bulb difference at the same sample. A room label
// here is the fixed surface along the ray, not an ID from the renderer.
// In particular, do not count an omitted shell as the player's view.
function light(eye,e,faces,b,runs,source){
  const metric=compareEye(b.live,b.noSpot,n,e,runs);
  const {changed,strong,box,peakSum}=metric;
  const counts={},rgb=[0,0,0];let amber=0,offFigure=0,above=0;
  const z=strong?distances(eye,faces,box,n):null;
  let cx=0,cy=0,probes=0,blocked=0;
  const floor={probes:0,blocked:0,first:null};
  const transform=new M().fromArray(eye.view),to=new V(),hit=new V();
  const emitter=new V(...source.bulb),test=new Ray(emitter),vehicle=faces.filter(f=>f.name===van.id);
  if(z)for(let y=box[1];y<=box[3];y++)for(let x=box[0];x<=box[2];x++){
    const i=3*((2*y+e)*n+x);
    const R=b.live[i]-b.noSpot[i],G=b.live[i+1]-b.noSpot[i+1],B=b.live[i+2]-b.noSpot[i+2];
    if(Math.abs(R+G+B)<=9)continue;
    above++;
    if(!same(b.live,b.pursuer,i)||!same(b.live,b.bulb,i))continue;
    offFigure++;
    if(!(R>G&&G>B&&B>=0))continue;
    const name=z.names[z.owner[n*y+x]]??'other';
    amber++;counts[name]=(counts[name]??0)+1;rgb[0]+=R;rgb[1]+=G;rgb[2]+=B;
    cx+=x+.5;cy+=y+.5;
    // A regular 16 px lattice on the projected room. Does the line
    // from the light to the modelled receiver cross solid van geometry
    // first? Exclude self-hit and rounding within one millimetre. Do
    // not extrapolate this to all pixels or identify a foreground prop.
    if(x%16!==8||y%16!==8||!z.depth[n*y+x])continue;
    to.set((2*x+1)/n-1,1-(2*y+1)/n,-1).divideScalar(z.depth[n*y+x]).applyMatrix4(transform);
    const limit=emitter.distanceTo(to)-.001;
    test.direction.subVectors(to,emitter).normalize();
    probes++;
    const crosses=vehicle.some(({tri})=>test.intersectTriangle(...tri,true,hit)&&emitter.distanceTo(hit)<limit);
    if(crosses)blocked++;
    if(name==='dock_floor'){
      floor.probes++;
      if(crosses){
        floor.blocked++;
        // Keep a concrete receiver and intercept, not just a count.
        // This is one intervening triangle, not necessarily the closest.
        floor.first??={x,y,to:to.toArray().map(round),hit:hit.toArray().map(round),gain:[R,G,B]};
      }
    }
  }
  eq(above,strong);
  eq(Object.values(counts).reduce((a,b)=>a+b,0),amber);
  return {changed,strong,box,peakSum,offFigure,amber,counts,probes,blocked,floor,
    centroid:amber?[round(cx/amber),round(cy/amber)]:null,meanGain:amber?rgb.map(x=>round(x/amber)):null};
}

// At the first look, trace the centre through the open side and count
// projected samples on the inside back. Compare only with the *same*
// pose, after the trigger. Loose items and hands are not in this model.
function interior(eye,e,faces,b){
  const test=ray(eye,faces);
  eq([test.name,test.inFrame],['crate_tall',true]);
  const {owner,names,depth}=distances(eye,faces,null,n),transform=new M().fromArray(eye.view);
  const c=names.indexOf('crate_tall'),p=new V(),rgb=b.live;
  assert(c>0&&test.where[2]<crate.y1);
  let rear=0,sum=0,total=0;
  for(let j=0;j<owner.length;j++){
    if(owner[j]!==c)continue;
    const y=Math.floor(j/n),x=j%n;
    total++;
    p.set((2*x+1)/n-1,1-(2*y+1)/n,-1).divideScalar(depth[j]).applyMatrix4(transform);
    if(Math.abs(p.z-test.where[2])>1e-5)continue;
    rear++;
    const i=3*((2*y+e)*n+x);sum+=rgb[i]+rgb[i+1]+rgb[i+2];
  }
  assert(rear>0);
  return {centre:test.where,total,rear,mean:round(sum/(3*rear))};
}

export function sample(p,{s,b,r},faces){
  const k=s.step,age=s.age??0,id=[p.mode,k,age].join(':'),source=s.source;
  eq([s.actor,r.actors[1].id,r.figures[1].name,r.views,r.count,r.i,r.catch?.steps??0,s.draw.mode],
     [1,'lamp','lamp',2,s.frames[0].frame,s.index,age,'moving'],id);
  eq([s.draw.drawn,r.game.tablet,!!b.noSpot,!!b.slot,!!b.slotPursuer,!!b.slotBulb],
    [false,false,p.spot.includes(k),...Array(3).fill(p.slots.includes(k))],id);
  eq(s.frames.map(f=>[f.mode,f.rgb]),Object.entries(b).map(([tag,buf])=>[tag,sha(buf)]),id);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' live and diagnostic baselines differ');
  const {eyes}=s.draw,head=[r.head.x,r.head.y,r.head.z],mid=pos(eyes[0]).lerp(pos(eyes[1]),.5);
  assert(mid.distanceTo(new V(...head))<1e-5,id+' not stereo');
  eq(source.bulb,source.light);
  const actor=isolate(b.live,b.pursuer,b.bulb,n,s.head);
  const unlined=b.slot&&isolate(b.slot,b.slotPursuer,b.slotBulb,n,s.head);
  const measurements=eyes.map((eye,e)=>{
    const {body,bulb}=actor[e],all=compareEye(b.live,b.pursuer,n,e,s.head[e]);
    assert(body.strong<=all.strong&&body.changed<=all.changed);
    assert(body.headStrong<=body.inside&&body.inside<=body.projected);
    const shell=unlined?.[e],spot=b.noSpot?light(eye,e,faces,b,s.head[e],source):null;
    const crate=k===1824||k===1885?interior(eye,e,faces,b):null;
    const centre=source.visible?ray(eye,faces,source.bulb):null;
    if(!source.visible||r.caught?.black||r.veil.dark===1)eq([all.changed,bulb.changed],[0,0],id);
    return {mean:round(s.frames[0].gl[e].mean),all:all.changed,strong:all.strong,
      body:body.changed,bodyStrong:body.strong,box:body.box,head:body.headStrong,projected:body.projected,
      bulb,spot,centre,crate,shell:shell?[shell.body.changed,shell.body.strong,shell.bulb.strong]:null};
  });
  const entry=k<3465?null:{eye:r.fit.body.hideEye,lift:r.fit.body.lift,cut:r.veil.cut,
    dark:r.fit.body.dark,hiding:r.hide.on,logicalZ:round(r.game.z),shownZ:round(r.game.shownZ)};
  return {mode:p.mode,k,age,t:r.t,phase:r.phase,body:r.game.phase,torch:r.game.torch,black:r.caught?.black??false,
    entry,catchHead:r.catch?.head.map(round)??null,
    veil:r.veil.dark,prompt:r.prompt,feet:source.root.map(round),bulb:source.bulb.map(round),active:source.visible,
    lamp:r.actors[1].mode,live:s.frames[0].rgb,projection:hash(eyes),head:head.map(round),eyes:measurements};
}
// Characterise the installed version, including its faults. These are
// not targets for a fix. Keep the undisturbed dark route as the control.
function baseline(get){
  const h=map.hides[1],clear=rules.hand.crouch;
  for(const m of order){
    const at=k=>get(m,k),last=at(3465),entry=at(3466);
    for(const k of [3001,3300,3301])for(const e of at(k).eyes){
      eq([e.centre.inFrame,e.centre.name],[true,null]);
      assert(e.bodyStrong>0&&e.bulb.strong>0&&e.spot.amber>0);
    }
    for(const e of at(3316).eyes)eq([e.centre.inFrame,e.centre.name,e.all,e.bulb.changed],[true,'van',0,0]);
    eq([last.body,last.entry.eye,last.entry.lift,last.head[1],last.veil],['free',null,0,clear,0]);
    eq([entry.phase,entry.body,entry.entry.eye,entry.entry.lift,entry.head[1]],
       [m==='light'?'caught':'night','entering',h.eye,h.eye-clear,h.eye]);
    const {cut,dark,hiding,logicalZ,shownZ}=entry.entry;
    eq([cut,dark,hiding,entry.black,entry.veil],[1,0,false,false,1]);
    eq([shownZ,entry.head[2]],[last.head[2],last.head[2]]);
    assert(logicalZ>van.y1&&shownZ>van.y1);
    for(const e of entry.eyes)eq([e.mean,e.all,e.bulb.changed],[0,0,0]);
  }
  const body=get('dark',3571),pool=get('dark',3631);
  for(const e of body.eyes){
    eq([e.centre.inFrame,e.centre.name,e.head,e.bulb.changed],[true,'van',0,0]);
    assert(e.bodyStrong>0&&e.shell[1]>0&&e.spot.amber>0);
    assert(e.spot.floor.probes>0&&e.spot.floor.blocked>0);
  }
  for(const e of pool.eyes){
    eq([e.all,e.bulb.changed,e.shell],[0,0,[0,0,0]]);
    assert(e.spot.amber>0);
  }
  // The observer recognises exactly one radius-.06 sphere. The root's
  // smooth growth tops out at loom[1]; keepClear can only shrink the
  // stalk. Even the upper bound is below the room floor at these poses.
  const bound=.06*Math.max(1,rules.stage.catch.loom[1]),at=a=>get('light',3466,a);
  for(const e of at(12).eyes)assert(e.centre.inFrame&&!e.centre.name&&e.bulb.strong>0);
  for(const t of [17,22,42,84]){
    const row=at(t);
    assert(row.bulb[1]+bound<0&&row.catchHead[1]>0&&row.active);
    for(const e of row.eyes){
      eq([e.centre.inFrame,e.centre.name,e.bulb.changed],[t>=42,'dock_floor',0]);
      // Both signs of rounded zero are on the floor plane.
      assert(e.centre.where[1]===0);assert(e.head>0);
    }
  }
}
export async function measure({store,result},verbose=false){
  const {faces,groups,file,digest}=await dock(),rows=[];
  for(const m of order){
    const p=schedule(m),{v,observations}=result[m];
    eq(v.requests.filter(r=>r.key===file).map(r=>r.hash),[digest]);
    for(const raw of observations){
      const row=sample(p,raw,faces);rows.push(row);
      if(verbose)console.log('View',JSON.stringify(row));
    }
  }
  const key=(m,k,a=0)=>[m,k,a].join(':'),by=new Map(rows.map(q=>[key(q.mode,q.k,q.age),q]));
  const get=(...args)=>{const q=by.get(key(...args));assert(q,key(...args));return q;};
  eq([rows.length,by.size],[50,50]);
  const grab=m=>get(m,3452),inside=get('dark',3571),catchRows=rows.filter(r=>r.phase==='caught');
  eq(catchRows.map(r=>r.age),[0,...ages]);
  eq(catchRows.filter(r=>r.black).map(r=>r.age),[ages.at(-1)]);
  for(const m of order){
    const on=get(m,1824),off=get(m,1885);
    eq(on.projection,off.projection);
    for(const e of [0,1]){
      const a=on.eyes[e].crate,b=off.eyes[e].crate;
      eq([a.rear,a.total,a.centre],[b.rear,b.total,b.centre]);assert(a.mean>b.mean);
    }
    eq([grab(m).body,grab(m).torch,grab(m).prompt.startsWith('Left grip')],['free',m==='light',true]);
    for(const q of [get(m,3000),get(m,3001)])eq([q.active,q.t],[q.k===3001,Math.floor((q.k-1)/15)*15/hz]);
  }
  eq([inside.body,inside.lamp,inside.t],['hidden','search',59.5]);
  eq(grab('dark').projection,grab('light').projection);
  baseline(get);
  return {store,groups,file,digest,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await measure(await open(process.argv[2]),true);
  console.log('Dock',r.digest,JSON.stringify(r.groups));console.log('Measured T5',hash(r));
}
