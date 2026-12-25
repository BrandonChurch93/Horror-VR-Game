// R689. Rehearse the actual walk before solving anything about the catch.
// Do not take the contact point from a rounded report, or from the next
// rules node. Check the reconstruction against the recorded eye matrices.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Euler,Triangle,Box3} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {actorOf,round} from './creature-geometry.mjs';
import {progress} from './catch-poses.mjs';
import {BODY_DT as dt} from '../../src/core/time.js';
import {rules,map,nav,hash,hz} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {readVisit,folder} from './crossing-run.mjs';
import {play,physical,close} from './crossing-play.mjs';
import {route,contacts} from './crossing-route.mjs';
import {point} from './sidestep-sight.mjs';
import {wood} from './crossing-cover.mjs';

const eq=assert.deepStrictEqual,C=rules.stage.catch,V=(...q)=>new Vector3(...q);
const ageOf=o=>o.s.age??0;
const pt=p=>p.toArray().map(round);
const pos=m=>V().setFromMatrixPosition(m);
const cm=x=>+x.toFixed(2)||0;
const end=Math.round((C.turn+C.face)*hz),mode='again';
export const ages=[0,1,6,12,22,42,84];
const names=['head','hands 0','hands 1'];
const eyeName=['left','right','centre'];

export async function walk(dir=folder){
  const {api}=await engine(),p=route(mode),cast=buildCreatures(map,rules);
  const a=actorOf(()=>cast,0),{root,head}=a.r;
  let steps=0,at,b,game;
  const ref=await play({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(params){
      f.frame(params);
      if(game)return;
      game=o.game;b=game.body.state;
      const s=game.session,advance=s.step;eq(b.steps,0);
      s.step=()=>{
        advance();eq(b.steps,++steps);
        at=[0,1,2].map(j=>s.creature(j,1));
        const i=at[2].heard;
        cast.step(at,i<0?null:[nav.x[i],nav.y[i]],b.phase==='free'?[b.x,b.eye,b.z]:null);
      };
    }};
  }},p);
  const check=physical(ref),box=game.body.hides[10].piece;
  eq([steps,contacts.again,b.phase,b.pace,b.hidden,game.session.night.hideOpen[10],box.id],
    [7051,7051,'free','still',-1,0,'sentry']);
  const {v,observations,visit}=await readVisit(dir,mode);
  eq(visit,'eca600c80c8b68e472192e5597cc4715b3dd252e071b4e0bfa12d6a410c5592e');
  const taps=observations.filter(o=>o.s.step===steps);
  eq(taps.map(ageOf),[...ages,end+1]);
  const {r,s}=taps[0],{eyes}=s.draw;
  const flat=game.body.view(0,steps*dt).pos,centre=[b.x,p.rows.at(-1).head[1],b.z];
  eq(flat,[b.x,b.eye,b.z]);eq(centre,[r.head.x,r.head.y,r.head.z]);
  close(b.pitch,r.head.pitch*Math.PI/180,'pitch',2e-8);
  close(b.yaw,r.head.yaw*Math.PI/180,'yaw',1e-9);
  const from=[at[0].x,at[0].z],start=from.map(cm),pose=cast.contactPose();
  eq([start,pose,end,hz,dt],[[1.56,16.51],null,84,60,1/60]);
  for(const o of taps){
    eq(o.r.head,r.head);eq(o.r.rig,r.rig);eq(o.s.draw.eyes,eyes);
    eq(o.r.caught.from,start);eq(o.r.caught.black,ageOf(o)>end);
  }
  const look=([x,z])=>Math.atan2(flat[0]-x,flat[2]-z);
  const initial=look(start),delta=b.yaw-initial;
  const source=new Matrix4().makeRotationY(initial).setPosition(...flat).invert();
  const saved=new Map(),aim={hx:centre[0],hz:centre[2],eye:centre[1],look:b.yaw};
  const lenses=eyes.map(e=>pos(new Matrix4().fromArray(e.view)));lenses.push(V(...centre));
  const focus=b.focus;
  eq([focus.kind,focus.o.piece.id,focus.open],['hide','sentry',false]);
  // Model the original 60 Hz steps plus independent substeps between
  // them. Only a body step advances the actor's idle and walk state.
  for(let tick=0;tick<=end*4;tick++){
    const k=tick/4,t=k*dt,{u,lit,shake}=progress(0,t);
    if(k&&Number.isInteger(k))cast.step(at.map((c,i)=>({...c,vx:0,vz:0,...(i?{}:{lit})})),null);
    cast.place(at);
    cast.lunge(0,from,flat,look(from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn),pose);
    const w=Math.min(1,t/C.turn),y=initial+Math.atan2(Math.sin(delta),Math.cos(delta))*w,x=b.pitch*w;
    const xr=new Matrix4().makeRotationFromEuler(new Euler(x,y,0,'YXZ')).setPosition(...centre);
    const undo=xr.clone().multiply(source).invert();
    root.updateMatrix();xr.multiply(source).multiply(root.matrix).decompose(root.position,root.quaternion,V());
    cast.group.updateMatrixWorld(true);
    const tap=taps.find(o=>ageOf(o)===k);
    if(tap){
      eq([lit,Math.round(u*1000)/1000],[tap.r.caught.beam,tap.r.caught.k]);
      const parts={feet:root,head,neck:head.parent};
      for(const [name,q] of Object.entries(parts))q.matrixWorld.elements.forEach((z,j)=>
        close(z,tap.s.drawnPose[name][j],name+' '+k,2e-8));
    }
    saved.set(k,{k,t,u,lit,w,pose:a.take(),undo,flat});
  }
  const trace={steps,body:hash(check),visit,from,centre,turn:initial,aim,samples:saved.size,matched:ages};
  return {a,saved,box,eyes,lenses,trace,control:{v,observations,visit},aim,state:b,start};
}

// Minimum Euclidean distance to a triangle, not to the bone, vertex,
// screen centre or angular footprint. Compute it at each *separate* eye.
export function nearest(geometry,lenses){
  const t=new Triangle(),q=V();
  return geometry.map(({pts,tri})=>{
    const best=lenses.map(()=>Infinity);
    for(const [i,j,k] of tri){
      t.set(pts[i],pts[j],pts[k]);if(!t.getArea())continue;
      lenses.forEach((o,e)=>{
        t.closestPointToPoint(o,q);
        best[e]=Math.min(best[e],q.distanceTo(o));
      });
    }
    return best.map(round);
  });
}
export function stats(a,lenses){
  const g=a.geometry(),joints=names.map(n=>point(a.r,n)),near=nearest(g,lenses);
  const all=near.map(q=>Math.min(...q)),best=Math.min(...all),which=all.indexOf(best);
  const at=joints.map(pt),bounds=g.map(p=>new Box3().setFromPoints(p.values));
  const head=g.findIndex(p=>p.name==='head');
  const ends=names.map(n=>g.findIndex(p=>p.name===n));
  return {at,nearest:best,part:g[which].name,lens:eyeName[near[which].indexOf(best)],
    centres:Math.min(...near.map(x=>x[2])),reach:ends.map(i=>near[i]),
    span:ends.map(i=>[pt(bounds[i].min),pt(bounds[i].max)]),
    rear:round(Math.min(...bounds.map(b=>b.min.z))),crown:round(bounds[head].max.y)};
}
export function poses({a,saved,lenses,box,aim,state,start},adjust=null){
  const out=[];let last;
  for(const [k,q] of saved){
    a.at(q.pose);
    if(adjust){
      adjust({a,q,box,aim,state,start});
      a.at(a.take());
    }
    const s=stats(a,lenses);
    const travel=k>=1?s.at.map((p,i)=>round(V(...p).distanceTo(V(...out[out.length-4].at[i])))):null;
    const {root,head}=a.r;
    const drawnPose={feet:root.matrixWorld.toArray(),head:head.matrixWorld.toArray(),neck:head.parent.matrixWorld.toArray()};
    const row={k,u:round(q.u),lit:q.lit,...s,travel,drawnPose,pose:a.take()};
    if(last&&last.u===row.u&&last.k>=C.turn*hz)eq(row.at,last.at,'lit pose '+k);
    out.push(row);last=row;
  }
  return out;
}
export function marks(rows){
  const least=f=>rows.reduce((a,b)=>f(a)<f(b)?a:b);
  const best=least(x=>x.nearest),median=least(x=>x.centres);
  const motion=[0,1,2].map(i=>{
    const l=least(x=>x.travel?-x.travel[i]:0);
    return [l.k,l.travel[i]];
  });
  return {closest:[best.k,best.part,best.lens,best.nearest],central:[median.k,median.centres],motion,
    hands:[1,2].map(i=>{const q=least(x=>Math.min(...x.reach[i]));return [q.k,...q.reach[i]];})};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const path=await walk(process.argv[2]),oak=await wood(),p=poses(path);
  console.log('Path',JSON.stringify(path.trace),oak.front);
  console.log('Original',hash(p),JSON.stringify(marks(p)));
  for(const x of p.filter(r=>r.k%1===0&&r.k<=50))console.log(x.k,x.lit?'lit':'dim',x.u,
    ...x.at[0],x.rear,x.span.map(b=>b[0][2]).join(' '),x.part,x.nearest);
}
