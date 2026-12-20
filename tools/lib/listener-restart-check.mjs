// R474. Compare a second start and a fresh page on the same seed.
// node tools/lib/listener-restart-check.mjs store|read|strict GAME VISITS RESULT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as same} from 'node:util';
import {Matrix4,Vector3} from 'three';
import {inspectBuild} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {wide} from './report-route.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {readVisit} from './listener-restart-read.mjs';
import {samples,photos,base,wake,hunt,stop,hit,cut,report,dark} from './listener-restart-route.mjs';

const eq=assert.deepEqual,{width:w,height:h}=wide;
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const near=(a,b)=>assert(a.length===b.length&&distance(a,b)<2e-8);
const names=['head','jaw','ear 0','ear 1'],degrees=r=>round(r*180/Math.PI);
const common=({night,line,...rest})=>rest;
const point=m=>new Vector3().setFromMatrixPosition(m);
function setup(a,p){
  const nodes=[];a.r.root.traverse(o=>nodes.push(o));
  eq(a.ids,p.ids);
  // JSON preserves every finite coordinate except the sign of zero.
  eq(a.meshes.map(m=>({id:nodes.indexOf(m),type:m.geometry.type,color:m.material.color.getHexString(),
    position:Array.from(m.geometry.attributes.position.array,x=>x===0?0:x),index:Array.from(m.geometry.index.array)})),p.geometry);
  const r=a.r;
  eq(p.neck,nodes.indexOf(r.neck));eq(p.hinges,[r.jaw,...r.ears].map(o=>nodes.indexOf(o)));
  eq(a.parts.slice(1,5).map(p=>p.name),names);
  for(const [i,k] of names.entries()){
    const mesh=a.piece(k).mesh;
    assert(mesh===a.meshes[i+1]&&mesh.parent===[r.neck,r.jaw,...r.ears][i]);
  }
}
function inspect(a,f){
  if(!f.pose)return;
  const p=f.pose;a.at(p.transforms);
  for(const [i,j] of [a.r.neck,a.r.jaw,...a.r.ears].entries())
    near(j.rotation.toArray().slice(0,3),[f.neck,...f.hinges][i].slice(0,3));
  for(const [j,m] of a.meshes.entries())if(f.draws[j])near(m.matrixWorld.toArray(),f.draws[j]);
  if(!f.visible||f.screen.black)return;
  const inv=new Matrix4().fromArray(p.camera).invert(),projection=new Matrix4().fromArray(p.view);
  const local=a.space('head'),parts={};
  for(const [i,name] of names.entries()){
    // Only a world transform captured by the main camera is evidence
    // of a submitted part. A centre may be OUTSIDE a clipped silhouette.
    const m=f.draws[i+1];if(!m)continue;
    const matrix=new Matrix4().fromArray(m),world=point(matrix);
    const q=world.clone().applyMatrix4(inv).applyMatrix4(projection);
    const uv=[(1+q.x)*.5,(1-q.y)*.5];
    if(!i){near(world.toArray(),p.head);near(uv,p.centre);}
    parts[name]={world:world.toArray(),pixel:[f.width*uv[0],f.height*uv[1]],
      local:local.clone().multiply(matrix).toArray(),inside:Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))<=1};
  }
  return parts;
}
function difference(a,b){
  if(!a||!b)return;
  const changes={};
  for(const name of names){
    const l=a[name],r=b[name];if(!l||!r)continue;
    near(l.local,r.local); // includes flap and jaw rotation relative to the skull
    changes[name]={mm:round(1000*distance(l.world,r.world)),px:round(distance(l.pixel,r.pixel)),
      centres:[l.pixel.map(round),r.pixel.map(round)],inside:[l.inside,r.inside]};
  }
  return changes;
}
function mask(a,f){
  if(!f.visible||f.screen.black)return null;
  eq([f.width,f.height],[w,h]);a.at(f.pose.transforms);
  let front;const pixels=[];
  const lens={...f.pose,viewport:[0,0,w,h]};
  const {summary,surface}=nearLoss(a,lens,false,true,(actual,labels)=>{
    front=actual.front;eq(labels.slice(1,5),names);
    for(const [i,name] of names.entries()){
      let n=0,left=w,top=h,right=-1,bottom=-1;
      for(let j=0;j<front.length;j++)if(front[j]===i+1){
        const x=j%w,y=(j-x)/w;
        left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);n++;
      }
      if(n)assert(f.draws[i+1],name+' projected without a draw');
      pixels.push({name,n,extent:n?[left,top,right,bottom]:null});
    }
  });
  eq(surface.front,pixels[0].n);
  return {front,proof:{pixels,digest:sha(front),lost:summary.lost,rays:summary.clipped}};
}
// Per-part counts use the union of the two masks for that part. They
// can overlap at a boundary. The 'outside' count uses both whole actors.
// These are real browser pixels, not the CPU raster's shaded colours.
function comparePixels(l,r,a,b){
  eq([a.length,b.length],[w*h*3,w*h*3]);eq(!!l,!!r);
  const stats=()=>({changed:0,peak:0}),all=stats(),outside=stats();
  const parts=Object.fromEntries(names.map(n=>[n,{...stats(),differentMask:0,changedEdge:0}]));
  let left=w,top=h,right=-1,bottom=-1;
  const note=(p,d)=>{p.changed++;p.peak=Math.max(d,p.peak);};
  for(let j=0;j<w*h;j++){
    const L=l?.front[j]??-1,R=r?.front[j]??-1,i=j*3;
    const delta=Math.max(...[0,1,2].map(k=>Math.abs(a[i+k]-b[i+k])));
    if(L===R&&!delta)continue;
    for(const n of L===R?[L]:[L,R])if(n>0&&n<=names.length){
      const p=parts[names[n-1]];
      p.differentMask+=Number(L!==R);
      if(delta){note(p,delta);p.changedEdge+=Number(L!==R);}
    }
    if(!delta)continue;
    const x=j%w,y=(j-x)/w;
    note(all,delta);if(L<0&&R<0)note(outside,delta);
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  eq(!all.changed,a.equals(b));
  return {...all,outside,parts,extent:all.changed?[left,top,right,bottom]:null,projection:l?[l.proof,r.proof]:null};
}
function seam(v,events){
  const at=k=>v.frames.find(f=>f.offset===k).roll;
  const last=at(cut-1),black=at(cut),late=at(report-1),title=at(report),ready=at(report+2);
  const [start,loss,returning]=events.map(t=>t[2]);
  // The title event fires before reset. The first title picture follows
  // reset. The next night resets again BEFORE its first screen event.
  eq([start,loss,returning],[v.frames[0].roll,at(-1),late]);
  eq([last,black,title,ready],[late,late,at(report+1),title]);assert(last!==0);
  return {start,loss,first:at(0),impact:at(hit),last,black,late,beforeReset:returning,
    title,ready,lastDegrees:degrees(last)};
}
function jointIds(neck,x,y){
  const a=x.pose.transforms,b=y.pose.transforms;
  const changed=a.flatMap((p,i)=>same(p,b[i])?[]:[i]);
  // Checking just the raw quaternion would not isolate the axis.
  eq(x.neck.slice(0,2),y.neck.slice(0,2));eq(x.hinges,y.hinges);
  for(const j of changed){
    eq(j,neck);assert(x.roll!==y.roll);
    eq([a[j].slice(0,3),a[j].slice(7)],[b[j].slice(0,3),b[j].slice(7)]);
  }
  return changed;
}
export async function comparison(pkg,shelf){
  const restart=await readVisit(pkg,shelf,'restart'),fresh=await readVisit(pkg,shelf,'fresh');
  const l=restart.r,r=fresh.r;
  eq([l.identity,l.parts,l.history.ticks,l.start.clock],[r.identity,r.parts,r.history.ticks,r.start.clock]);
  eq(l.end.trace,r.end.trace);eq(l.end.lights,r.end.lights);eq(common(l.end.result),common(r.end.result));
  for(const k of ['cookie','dust','wob'])assert.notEqual(l.optics[k],r.optics[k]);
  const a=actorOf((await pkg.site.load('src/creatures/standins.js')).buildCreatures,2);
  setup(a,l.parts);
  for(const f of l.prior.frames)inspect(a,f);
  const prior=seam(l.prior,l.history.seams.slice(1,4)),second=seam(l,l.history.seams.slice(-3)),
    clean=seam(r,r.history.seams.slice(-3));
  eq([prior.start,prior.loss,clean.start,clean.loss],[0,0,0,0]);eq(prior.ready,l.start.roll);
  const control=f=>[f.clock,f.phase,f.body,f.t,f.visible,f.env,f.game,f.caught,f.screen.hidden,
    f.screen.title,f.screen.black,f.screen.starts,f.screen.dot,f.screen.closing];
  const lens=p=>[p.camera,p.view,p.eye,p.near,p.beam,p.spill,p.shown];
  const rows=[];
  for(const [i,k] of samples.entries()){
    const x=l.frames[i],y=r.frames[i];
    eq([x.k,y.k],[base+k,base+k]);eq(control(x),control(y),'view conditions at '+k);
    if(!x.pose){eq(y.pose,null);continue;}
    eq(lens(x.pose),lens(y.pose),'lens at '+k);
    const joints=jointIds(l.parts.neck,x,y),m=inspect(a,x),n=inspect(a,y);
    if(k<stop){eq(x.roll,second.start);eq(y.roll,clean.start);}
    const row={k,t:x.t,phase:x.phase,width:x.width,torch:x.pose.beam,visible:x.visible,roll:[x.roll,y.roll],
      calls:[x.pose.calls,y.pose.calls],draws:[x,y].map(f=>f.draws.map(Boolean)),facts:x.game.facts,
      state:digest(control(x)),lens:digest(lens(x.pose)),hinges:digest(x.hinges),
      pose:[digest(x.pose.transforms),digest(y.pose.transforms)],joints,motion:difference(m,n)};
    if(photos.includes(k)){
      const id='step'+k;
      row.rgb=comparePixels(mask(a,x),mask(a,y),restart.images[id],fresh.images[id]);
      if(!row.torch)eq([x.env.on,y.env.on],[0,0]);
      if(x.screen.black)eq(row.rgb.changed,0);
    }
    rows.push(row);
  }
  const at=k=>rows.find(t=>t.k===k),asleep=rows.filter(t=>t.k<wake),
    patrol=rows.filter(t=>t.k>=wake&&t.k<hunt),chase=rows.filter(t=>t.k>=hunt&&t.k<stop),
    caught=rows.filter(t=>t.k>=stop),unlit=rows.filter(t=>t.rgb&&!t.torch);
  eq(unlit.map(t=>t.k),photos.filter(dark));eq(rows.filter(t=>t.rgb).map(t=>t.k),photos);
  assert(!at(wake-1).visible&&at(wake).visible&&at(hunt).motion);
  const still=v=>v.length>0&&v.every(t=>!t.joints.length&&same(...t.draws));
  const match=v=>{
    const lit=v.filter(t=>t.rgb&&!t.torch);
    assert(lit.length&&lit.some(t=>t.rgb.projection.every(p=>p.pixels.some(q=>q.n>0))));
    return lit.every(t=>!t.rgb.changed);
  };
  const checks={title:[prior,second,clean].every(v=>v.title===0),press:second.start===0,
    dormant:still(asleep),patrol:still(patrol),hunt:still(chase),catch:still(caught),
    beforeWake:at(wake-1).rgb.changed===0,unlitPatrol:match(patrol),unlitHunt:match(chase)};
  const counts=Object.fromEntries(Object.entries({asleep,patrol,hunt:chase,caught}).map(([k,v])=>
    [k,{samples:v.length,different:v.filter(t=>t.joints.length).length,
      pairedHeads:v.filter(t=>t.motion?.head).length,pairedEars:v.filter(t=>t.motion?.['ear 0']&&t.motion['ear 1']).length}]));
  const result={identity:l.identity,commands:l.commands,grid:digest(l.history.ticks),parts:digest(l.parts),
    records:[restart.record,fresh.record],reports:[...l.history.nights,r.end.result].map(v=>v.line),
    neck:l.parts.neck,prior,second,clean,counts,checks,rows};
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
  for(const k of ['prior','second','clean','counts'])console.log(k,JSON.stringify(result[k]));
  for(const t of result.rows)if(t.rgb){
    const v=t.rgb;
    console.log('Step',t.k,t.t,t.torch,'RGB',v.changed,'exterior',v.outside.changed,'parts',
      JSON.stringify(names.map(n=>[n,t.motion?.[n]?.mm,t.motion?.[n]?.px,v.parts[n].changed,v.parts[n].changedEdge])));
  }
  console.log('LISTENER REPLAY',sha(bytes),bytes.length,'bytes');
  console.log('LISTENER CONDITIONS',JSON.stringify(result.checks));
  if(mode==='strict')assert(Object.values(result.checks).every(Boolean),'Listener restart differs from clean night');
}
