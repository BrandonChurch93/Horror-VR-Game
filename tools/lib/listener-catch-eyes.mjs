// R510. Separate a ray through the ideal head, a change in the submitted
// picture, and the nearest triangle of the actor alone. None measures what
// a person noticed. Never promote a simulated pose to a submitted frame.
// node tools/lib/listener-catch-eyes.mjs DASH STORAGE_STEREO STORAGE_REPORT.gz
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,MathUtils} from 'three';
import {record} from './egress-read.mjs';
import {sha,digest} from './locker-night.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {rim} from './sarcophagus-sight.mjs';
import {actor,round} from './creature-geometry.mjs';
import {setup,project} from './listener-ear-check.mjs';

const eq=assert.deepEqual;
export const marks=[0,3,9,18,33,54,72,84],eyes=['left','right'];
const old='5400bff508825e806e128087062881f463700d89';
const next='a0bdaf5e1c4c3d09959a642442c97397a31e004d';
const iwer='954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844';
export function checkRig(){
  eq(sha(read('src/creatures/standins.js')),'4a66b80a21b79867a356f7d1e815d659d1df12641fcf1f03baae52f98caeacfc');
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),iwer);
}

// Coordinates [left,top,right,bottom], inclusive, local to ONE eye.
// Expand the runs pixel by pixel: a contiguous run can wrap to a new row.
export function bounds(points,w){
  const edges=[0,0,0,0];
  let x0=w,x1=-1,y0=w,y1=-1,last=-1;
  for(const id of points){
    assert(Number.isInteger(id)&&id>last&&id<w*w);last=id;
    const x=id%w,y=Math.floor(id/w);
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    if(!x)edges[0]++;if(!y)edges[1]++;if(x===w-1)edges[2]++;if(y===w-1)edges[3]++;
  }
  return {pixels:points.length,box:last<0?null:[x0,y0,x1,y1],edges};
}
export const expand=runs=>runs.flatMap(([a,n])=>Array.from({length:n},(_,i)=>a+i));
export async function antiquities(dir){
  const {record:visit,data:v}=record(dir);
  eq([v.summary.game,v.iwer,v.mode,v.eye,v.final.result.caughtBy],[next,iwer,'dash',320,'listener']);
  const rows=[],saved=new Map();
  for(const s of v.shots){
    const r=v.log[s.index];
    if(r.phase!=='caught'||r.caught.black)continue;
    const k=r.catch.steps;
    eq([r.caught.who,s.clock,s.step,r.t,s.frames.map(f=>f.mask)],
      ['listener',r.clock,7501,125,[false,true,false]]);
    for(const f of s.frames)eq([f.head,f.catch,f.rig],[r.head,r.catch,r.rig]);
    const [rgb,out,again]=await unpack(s,f=>read(join(dir,f)),v.eye);
    assert(rgb.equals(again));
    const lenses=eyes.map((eye,i)=>{
      const m=compareEye(rgb,out,320,i,s.head[i]);
      const edge=rim(rgb,out,s.head[i],m,i);
      const points=expand(s.head[i]),proxy=bounds(points,v.eye);
      const changed=bounds(points.filter(p=>{
        const y=Math.floor(p/v.eye),x=p%v.eye;
        const start=3*((2*y+i)*v.eye+x);
        return rgb.readUIntBE(start,3)!==out.readUIntBE(start,3);
      }),v.eye);
      eq([proxy.pixels,proxy.edges,changed.pixels,changed.edges],
        [m.projected,edge.projected,m.inside,edge.changed]);
      return {eye,proxy,changed};
    });
    saved.set(k,{s,r});rows.push({label:s.label,k,clock:s.clock,lenses});
  }
  eq(rows.map(x=>x.k),marks);
  eq(rows.map(x=>x.clock-x.k),marks.map(()=>rows[0].clock));
  eq(rows.filter(x=>x.lenses.every(y=>y.changed.edges.some(Boolean))).map(x=>x.k),[3,9,33,54,72,84]);
  eq(rows.slice(4).map(x=>[x.lenses[0].proxy.edges[2],x.lenses[0].changed.edges[2]]),
    [[119,107],[63,0],[0,0],[72,0]]);
  return {visit,v,rows,saved};
}

// Same analytic ellipsoid as the live headIn, sampled at pixel centres.
// This surface is NOT the polygonal mesh used by the colour pass.
export function rays(rig,c){
  const inv=rig.head.matrixWorld.clone().invert(),world=new Matrix4().fromArray(c.camera);
  const m=inv.clone().multiply(world).multiply(new Matrix4().fromArray(c.view).invert());
  const o=new Vector3().setFromMatrixPosition(world).applyMatrix4(inv),a=o.lengthSq()-1;
  const w=c.viewport[2],d=new Vector3(),hits=[];
  assert(a>0&&w===c.viewport[3]);
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){
    d.set((2*x+1)/w-1,1-(2*y+1)/w,.5).applyMatrix4(m).sub(o);
    const b=d.dot(o);
    if(b<0&&b*b>=d.lengthSq()*a)hits.push(y*w+x);
  }
  return hits;
}
export function lensStats(a,pose,c,sample,front,proxy){
  const inv=new Matrix4().fromArray(c.camera).invert();
  const p=new Vector3(...pose.head).applyMatrix4(inv);
  const degrees=x=>round(MathUtils.radToDeg(Math.atan2(x,-p.z)));
  const margin=a.geometry('world',a.parts.slice(1,5)).map(g=>
    round(Math.min(...g.values.map(x=>-x.clone().applyMatrix4(inv).z))-c.near));
  eq([margin[0],...margin.slice(2)],[sample.headMargin,...sample.ears.map(q=>q.margin)]);
  const ids=[];
  for(let i=0;i<front.length;i++)if(front[i]===1)ids.push(i);
  eq(ids.length,sample.head);
  return {depth:round(-p.z),across:degrees(p.x),elevation:degrees(p.y),margin,
    proxy:bounds(proxy,c.viewport[2]),mesh:bounds(ids,c.viewport[2]),jaw:sample.jaw,
    ears:sample.ears.map(e=>[e.projected,e.visible,e.framing.inside,e.state])};
}

export async function storage(dir,file,inspect){
  const bytes=read(file),e=JSON.parse(gunzipSync(bytes,{maxOutputLength:8e6}));
  const {record:visit,data:r}=record(dir),saved=e.visits.at(-1),a=actor(2);
  eq([r.identity.game,r.device,r.key,e.build.game,saved.info.archive],[old,iwer,'stereo',old,visit]);
  eq(r.identity,saved.info.identity);eq(digest(r.parts),saved.info.graph);
  eq(setup(a,r.parts),saved.ids);
  const frames=r.frames.filter(f=>f.pose);
  eq(frames.length,88);
  eq(frames.map(f=>[f.offset,digest(f.pose)]),saved.motion.map(m=>[m.k,m.full]));
  const rows=[];
  for(const {offset:k,pose:p} of frames){
    a.at(p.transforms);eq(p.worlds.length,a.meshes.length);
    for(const [i,m] of a.meshes.entries())assert(m.matrixWorld.toArray().every((x,j)=>Math.abs(x-p.worlds[i][j])<2e-8));
    if(k<0)continue;
    eq(k,rows.length);eq(p.lenses.length,2);
    const lenses=eyes.map((eye,i)=>{
      const c=p.lenses[i];
      eq([c.viewport,c.clipped,c.draws.slice(1,5)],[[640*i,0,640,640],0,[1,1,1,1]]);
      const {front,sample}=project(a,p,c,true);
      eq({k,...sample},e.eyes[eye].rows[k],'Storage, '+eye+' +'+k);
      const stats=lensStats(a,p,c,sample,front,rays(a.r,c));
      inspect?.(a,c,k,i,stats,front);
      return stats;
    });
    rows.push({k,lenses});
  }
  eq(rows.length,saved.info.cut);
  const least=eyes.map((eye,i)=>rows.map(x=>[x.k,x.lenses[i].margin[0]]).sort((a,b)=>a[1]-b[1])[0]);
  eq(least,[[28,.092339],[28,.092339]]);
  for(const lens of rows[24].lenses){
    eq(lens.margin[0],.105294);
    for(const [projected,visible,corners,state] of lens.ears){
      assert(projected>0);eq([visible,corners,state],[0,8,'behind head']);
    }
  }
  return {visit,report:sha(bytes),matched:frames.length,rows,least};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  checkRig();const [dash,dir,file]=process.argv.slice(2);
  const x=await antiquities(dash);
  for(const row of x.rows)console.log('Recorded',JSON.stringify(row));
  const y=await storage(dir,file);
  for(const row of y.rows)console.log('Storage',JSON.stringify(row));
  console.log('Lenses',JSON.stringify({dash:x.visit,colour:digest(x.rows),storage:y.visit,report:y.report,
    matched:y.matched,eyes:2*y.rows.length,least:y.least,actor:digest(y.rows)}));
}
