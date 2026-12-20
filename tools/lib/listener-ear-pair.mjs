// R447. A real RGB control for the actor-only ear projections.
// Usage: store|read|strict OLD NEW LEFT RIGHT EAR-A.gz EAR-B.gz PAIR.json
// LEFT and RIGHT are independent directories of original browser visits.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {listenerReset,pins} from './comfort-release.mjs';
import {actorOf} from './creature-geometry.mjs';
import {sha,digest} from './locker-night.mjs';
import {releases,traffic} from './statue-reset-release.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {difference} from './lamp-jaw-shape.mjs';
import {strict,project,setup,lenses} from './listener-ear-check.mjs';
import * as route from './listener-ear-route.mjs';

const eq=assert.deepEqual,{impact,hit,modes}=route,src='src/creatures/standins.js';
const pack=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
function input(file){
  const bytes=read(file),raw=gunzipSync(bytes),data=JSON.parse(raw);
  eq(raw.toString(),JSON.stringify(data)+'\n');
  eq(Object.keys(data.eyes),lenses);
  eq(data.visits.map(v=>v.info.key),modes);
  return {data,hash:sha(bytes)};
}
function compare(x,y,u,v){
  for(const p of ['p','parts','entry','device','query','size','key','end'])eq(y[p],x[p],p);
  for(const p of ['path','key','cut','steps','batches','hit','offsets','graph','end'])eq(v.info[p],u.info[p],p);
  eq(u.ids,v.ids);eq(u.inputs,v.inputs);eq(u.motion.length,v.motion.length);
  const changes=[];
  for(const [i,m] of u.motion.entries()){
    const n=v.motion[i],k=m.k;
    eq([n.k,n.other,n.mouth],[k,m.other,m.mouth],'other pose or camera '+k);
    eq(m.full===n.full,m.ears===n.ears);
    if(k<=0)eq(m,n);
    if(n.ears!==m.ears)changes.push(k);
  }
  const skip=(poses,ids)=>poses.filter((_,i)=>!ids.includes(i));
  const except=p=>({...p,transforms:skip(p.transforms,[...u.ids.hinges,...u.ids.flaps]),
    worlds:skip(p.worlds,[3,4]),lenses:p.lenses.map(c=>({...c,draws:skip(c.draws,[3,4])}))});
  eq(x.frames.length,y.frames.length);
  for(const [j,{pose:a,gl,...f}] of x.frames.entries()){
    const {pose:b,gl:other,...g}=y.frames[j];
    eq(f,g,'clock, blackout or rule '+f.offset);
    if(!a||f.offset<=0){eq(a,b);eq(gl,other);continue;}
    eq(except(a),except(b),'unrelated actor or player change at '+f.offset);
    if(f.offset>=impact)assert(changes.includes(f.offset));
  }
  return changes;
}
function perEye(key,k,p,actor,photos,data,name,j){
  const xr=key==='stereo',pose=p.lenses[j];
  const {sample,front,left}=project(actor,p,pose,xr);
  eq({k,...sample},data.eyes[name].rows[k]);
  const {width,height,ears}=sample;
  eq(sample.rendered,[width,height]);
  const rows=ears.map((e,i)=>{
    // The existing pixel comparison uses the labels lip and throat as
    // slots. One slot per invocation, here bound to the visible ear only.
    const d=difference(...photos,{front,left,lip:3+i,stats:{width,height,target:e}});
    eq(d.pixels,e.visible);
    return {side:e.side,...d};
  });
  console.log('Screen',name,k,JSON.stringify(rows.map(v=>[v.side,v.pixels,v.changed,v.over9,v.largestSquare])));
  return {name,rows};
}
export async function pair(old,trial,before,after,r0,r1){
  const l=input(r0),r=input(r1),a=l.data,b=r.data;
  const pin=pins(b.build.game);
  assert(pin!==listenerReset);
  const {a:from,b:to}=releases(old,trial,listenerReset,pin);
  eq([from.summary,to.summary],[a.build,b.build]);
  const proof={games:[a.build,b.build],measures:[l.hash,r.hash],views:[],walks:[]};
  // Verify the loss at both instants, and at the last clear step. A
  // reduced figure moved behind the camera would not count as a fix.
  for(const name of lenses){
    const x=a.eyes[name].rows,y=b.eyes[name].rows;
    eq(x.length,y.length);
    for(const k of [impact,hit,x.length-1]){
      const f=x[k];
      assert(f.ears.every(e=>e.sent&&e.visible===0&&e.projected>0&&e.behind.head===e.projected));
    }
    for(const [k,f] of x.entries()){
      const g=y[k];
      for(const p of ['k','width','height','rendered','near','headMargin','mid'])eq(f[p],g[p]);
    }
    proof.views.push({name,held:x.length-impact,prior:a.eyes[name].summary,trial:b.eyes[name].summary,
      jawChange:x.filter((f,i)=>f.jaw!==y[i].jaw).length,headChange:x.filter((f,i)=>f.head!==y[i].head).length});
  }
  const actor=actorOf((await to.site.load(src)).buildCreatures,2);
  for(const [i,key] of modes.entries()){
    const u=a.visits[i],v=b.visits[i],x=await visit(from,before,key,route),y=await visit(to,after,key,route);
    eq(x.info,u.info);eq(y.info,v.info);
    eq(setup(actor,y.r.parts),v.ids);
    traffic(x.r,y.r,listenerReset,pin);
    const changed=compare(x.r,y.r,u,v),pictures=[];
    for(const [k,im] of x.pictures){
      const next=y.pictures.get(k),same=im.equals(next);
      const info={k,same,original:sha(im),proposed:sha(next),eyes:[]};
      if(k===x.info.cut||k<0){assert(same);pictures.push(info);continue;}
      const p=y.r.frames.find(f=>f.offset===k).pose;
      actor.at(p.transforms);
      const names=key==='stereo'?lenses.slice(2):[key];
      info.eyes=names.map((n,j)=>perEye(key,k,p,actor,[im,next],b,n,j));
      pictures.push(info);
    }
    proof.walks.push({key,changed,archives:[u.info.archive,v.info.archive],inputs:u.inputs,
      report:x.r.end.result.line,requests:[u.info.requests,v.info.requests],pictures});
    console.log('Control',key,changed.length,changed.at(0),changed.at(-1),x.r.end.result.line);
  }
  from.site.clean();to.site.clean();
  return {proof,a,b};
}
export function accept({proof,a,b}){
  assert.throws(()=>strict(a),/missing ears/);
  strict(b);
  for(const v of proof.views)eq(v.jawChange,0,v.name+' covered jaw');
  for(const v of proof.walks)for(const {eyes,k} of v.pictures){
    if(!eyes.length)continue;
    for(const e of eyes)for(const q of e.rows){
      assert(q.changed>0&&q.over9>0,e.name+' ear unchanged at '+k);
      if(k>=impact)assert(q.largestSquare>1,e.name+' no filled patch at '+k);
    }
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [op,old,trial,before,after,r0,r1,dest,...extra]=process.argv.slice(2);
  assert(['store','read','strict'].includes(op));eq(extra,[]);
  for(const p of [old,trial,before,after,r0,r1,dest])eq(dirname(resolve(p)),resolve('out/work'));
  const result=await pair(old,trial,before,after,r0,r1),bytes=pack(result.proof);
  if(op==='store')write(dest,bytes,{flag:'wx',flush:true});
  assert(read(dest).equals(bytes));console.log('EAR PAIR',sha(bytes));
  if(op==='strict')accept(result);
}
