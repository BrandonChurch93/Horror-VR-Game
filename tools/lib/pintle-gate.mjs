// R705. The renderer, the two-sided surfaces and the skinned rig must
// describe the same shot. Never infer this from a bounding rectangle.
// DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1 node tools/lib/pintle-gate.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {DoubleSide,Mesh,MeshBasicMaterial,PerspectiveCamera,Vector2,Raycaster} from 'three';
import {hash,rules} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
import {motion,confirm,trackOf} from './faceout-track.mjs';
import {lens} from './faceout-rays.mjs';
import {bodyRays} from './faceout-gate.mjs';
import {hit,mode} from './latched-live.mjs';
import {action,fingerprint,scoped} from './pintle-window.mjs';
import {ages,inspect} from './pintle-check.mjs';
import {office,guard,fold,solid,beforePull} from './pintle-solid.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const small=(a,b,key)=>{
  eq(a.length,b.length,key);
  for(let i=0;i<a.length;i++)assert(Math.abs(a[i]-b[i])<2e-8,key+' '+i+' '+a[i]+' vs '+b[i]);
};
export function sightline(data){
  const control=trackOf(data.ref),{eyes,taps:[base]}=control;
  const taps=data.observations.filter(({s,r})=>s.step===hit&&r.phase==='caught'&&!r.caught.black);
  const times=taps.map(({s})=>s.age??0);eq(times,ages);
  for(const {s,r} of taps){
    eq(s.draw.eyes,eyes);eq(r.head,base.r.head);eq(r.rig,base.r.rig);
  }
  return {...control,taps,times};
}
export function verifyRoom(h,wall,live){
  const matches=(o,q)=>{
    eq([o.visible,o.depthTest,o.depthWrite,o.transparent,o.side],[true,true,true,false,q.side]);
    eq(o.layers,1);
    eq(o.matrix,q.world);
  };
  matches(h.shell,wall.steel);matches(h.wall,wall.plaster);
  eq(!!h.leaf,live);
  if(live){
    eq(h.shared,true);
    eq({...h.leaf,buffers:null,matrix:null},{...h.shell,buffers:null,matrix:null});
  }
}
export function matched(h,lab,frame){
  const {metal,leaf}=lab.d;
  eq(h.shell.buffers,fingerprint(metal));eq(h.leaf.buffers,fingerprint(leaf));
  eq(h.wall.buffers,fingerprint(metal.parent.getObjectByName('office_plaster')));
  small(h.leaf.matrix,lab.d.swing(lab.angle(frame.k)).toArray(),'door '+frame.k);
  eq(h.pose.length,frame.pose.length);
  for(const [j,row] of h.pose.entries())small(row,frame.pose[j],'joint '+j+' at '+frame.k);
}
function totals(times,rows,keys){
  const first={},numbers={};
  for(const k of keys){
    first[k]=[0,1].map(e=>times[rows.findIndex(r=>r[e][k]>0)]??-1);
    numbers[k]=[0,1].map(e=>rows.reduce((s,r)=>s+r[e][k],0));
  }
  return {first,totals:numbers,stamp:hash({times,rows})};
}

// Second implementation of the lattice check. Raycast directly on the
// Three meshes, with double-sided room solids and a separate closed leaf.
// A hit on skin in front of the door plane is not a hit through the gap.
// An image difference without a skin hit is not credited to the model.
function cast(path,a,lab){
  const {metal,leaf}=lab.d;
  const flat=new MeshBasicMaterial({side:DoubleSide});
  const room=[metal,leaf,metal.parent.getObjectByName('office_plaster')].map(o=>new Mesh(o.geometry,flat));
  const shut=new Mesh(leaf.geometry,flat);
  const cameras=path.eyes.map(({view,proj})=>{
    const cam=new PerspectiveCamera();
    cam.matrixWorld.fromArray(view);cam.projectionMatrix.fromArray(proj);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();return cam;
  });
  const ray=new Raycaster(),ndc=new Vector2(),[body]=a.meshes,ids=a.meshIds.get(body);
  const z=r=>r?ray.ray.origin.z-r.point.z:Infinity;
  return (o,q)=>{
    a.at(q.pose);body.computeBoundingBox();body.computeBoundingSphere();
    room[1].matrixWorld.copy(lab.d.swing(lab.angle(q.k)));
    const {live,pursuer}=o.b;
    return cameras.map((cam,e)=>{
      const result={changed:0,miss:0,blocked:0,open:0,through:0,inside:0,other:0,head:0,headThrough:0,example:null};
      for(let y=8;y<640;y+=16)for(let x=8;x<640;x+=16){
        const i=3*((2*y+e)*640+x);
        const delta=live[i]+live[i+1]+live[i+2]-pursuer[i]-pursuer[i+1]-pursuer[i+2];
        if(Math.abs(delta)<=9)continue;
        result.changed++;
        ray.setFromCamera(ndc.set((x+.5)/320-1,1-(y+.5)/320),cam);
        const part=ray.intersectObject(body,false)[0];
        if(!part){result.miss++;continue;}
        const stop=ray.intersectObjects(room,false)[0];
        if(z(part)+.001>=z(stop)){result.blocked++;continue;}
        result.open++;
        const name=a.parts[ids[part.face.a]].name,head=name==='head';
        result.head+=+head;
        const closed=ray.intersectObject(shut,false)[0];
        if(z(closed)+.001<z(part)){
          result.through++;result.headThrough+=+head;
          const last=result.example;
          if(!last||head&&last.name!=='head'||last.name===name&&Math.abs(delta)>Math.abs(last.delta)){
            result.example={x,y,name,delta,skin:round(z(part)),shut:round(z(closed)),
              crossing:closed.point.toArray().map(round),rgb:[...live.subarray(i,i+3)],without:[...pursuer.subarray(i,i+3)]};
          }
        }else if(part.point.z>39.164)result.inside++;
        else result.other++;
      }
      eq(result.changed,result.miss+result.blocked+result.open);
      eq(result.open,result.through+result.inside+result.other);
      return result;
    });
  };
}

export function views(path,raw,lab,film,print=false){
  const {eyes,wall,taps,times}=path,lines=[],skin=[],direct=[];
  const {metal}=lab.d;
  const fixed=triangles(metal,metal.matrixWorld).map(f=>f.t);
  const plaster=lab.wall.map(f=>f.t);
  eq([fixed.length,plaster.length],[2184,506]);
  const castBoth=cast(path,raw.a,lab);
  // Only reuse a depth cache after checking the actual door transform.
  let previous=null,groups,eyesAt;
  for(const [i,o] of taps.entries()){
    const k=times[i],frame=raw.frames[4*k],h=o.s.hinge;
    eq([frame.k,film[i].age],[k,k]);verifyRoom(h,wall,true);matched(h,lab,frame);
    if(previous!==lab.angle(k)){
      previous=lab.angle(k);
      groups={front:lab.posed(k).map(f=>f.t),case:fixed,plaster};
      eq(groups.front.length,272);
      eyesAt=eyes.map((eye,e)=>lens(eye,e,groups,wall));
    }
    const pair=eyesAt.map((read,e)=>{
      const spans=confirm(o,frame,e),r=read(frame,spans,o.b),f=film[i].actor.eyes[e];
      eq([r.count,r.strong],[f.projected,f.headStrong]);
      return r;
    });
    const short={...path,times:[k],taps:[o]};
    const [mesh]=bodyRays(short,raw,groups).rows;
    const test=castBoth(o,frame);
    for(const e of [0,1]){
      eq([test[e].changed,test[e].open],[mesh[e].changed,mesh[e].open],'grid '+k+' eye '+e);
    }
    lines.push(pair);skin.push(mesh);direct.push(test);
    if(print){
      console.log('Ray',JSON.stringify([k,...pair]));
      console.log('Grid',JSON.stringify([k,...mesh]));
      console.log('Direct',JSON.stringify([k,...test]));
    }
  }
  const summary={head:totals(times,lines,['count','open','rendered','through','strong','coveredStrong']),
    mesh:totals(times,skin,['changed','skin','behind','skull','open']),
    direct:totals(times,direct,['changed','miss','blocked','open','through','inside','other','head','headThrough'])};
  return {summary,direct,skin,lines};
}
export async function gate(print=false){
  const data=await action(mode),paired=await scoped(data);
  const path=sightline(paired),{film,summary:visit}=inspect(data);
  const lab=await office(path,true),original=await motion(),raw=fold(original);
  const hands=await guard(data,path,lab),preflight=beforePull(original,raw,lab,hands);
  const shape=solid(raw,path,lab,hands);
  if(print)console.log('Preflight',JSON.stringify(preflight));
  const sight=views(path,raw,lab,film,print);
  const {metal}=lab.d;lab.finish();
  const stock=fingerprint(metal);
  for(const {s} of data.observations.filter(o=>!o.s.hinge.leaf)){
    verifyRoom(s.hinge,path.wall,false);
    eq(s.hinge.shell.buffers,stock);
  }
  const {report:r}=shape,{report:h}=hands,fail=[];
  if(!r.clear||h.limits.some(v=>v<rules.stage.catch.clear))fail.push('clearance');
  if(Object.keys(r.hits).length)fail.push('Statue versus room or guard');
  if(Object.keys(r.cheek).length)fail.push('palms versus head');
  if(Object.keys(h.hits).length)fail.push('swing');
  if([preflight.original,preflight.trial].some(p=>Object.keys(p.hits).length))fail.push('preflight versus Statue');
  if(hash(h.prefix.hits)!==hash({'door / frame':[[0,0]]}))fail.push('preflight versus guard or room');
  if(h.prior.length||h.still.length)fail.push('gloves versus fixed room');
  if(sight.summary.head.totals.coveredStrong.some(Boolean))fail.push('head footprint behind solid');
  if(sight.summary.mesh.totals.behind.some(Boolean))fail.push('skin behind solid');
  if(sight.summary.direct.totals.headThrough.some(x=>!x))fail.push('no direct approach');
  if(visit.misses.some(a=>a.length))fail.push('contrast gaps');
  const proof={record:visit.store,joints:hash(paired.store),preflight,times:path.times,door:lab.metadata,restored:hash(stock),pose:raw.trace.bow,
    hands:h,shape:r,sight:sight.summary,first:visit.first,misses:visit.misses,fail};
  if(print)console.log('Decision',hash(proof),JSON.stringify(proof));
  return {proof,shape,hands,sight};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);await gate(true);
}
