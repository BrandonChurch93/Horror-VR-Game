// R682. The running choice after the last key turn. No saved scene,
// frame, visibility flag or rounded monster coordinates drive the replay.
// node tools/lib/dusk-replay.mjs   (no browser or recording required)
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Euler,PerspectiveCamera} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {BODY_DT as dt} from '../../src/core/time.js';
import {engine} from './dock-throw-replay.mjs';
import {map,nav,rules,hash,hz} from './listener-walk.mjs';
import {casework} from './spill-replay.mjs';
import {history} from './effigy-route.mjs';
import {tape} from './casket-live.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {progress} from './catch-poses.mjs';

const eq=assert.deepStrictEqual,C=rules.stage.catch;
export const size=640,impact=36406,pre=[36319,36379,36394,36405];
export const sampled=[0,1,6,12,22,27,42,72,84],end=(C.turn+C.face)*hz;
export const stride=Array.from({length:impact-pre[2]},(_,i)=>pre[2]+i);
const cm=x=>+x.toFixed(2)||0;
const point=()=>new Vector3();
const key=step=>step-impact;

// The top row of a viewport can be covered even if the true top of
// the head lies outside the view. Measure the extremal vertices before
// viewport clipping. Not an estimate of the number of visible pixels.
export function edges(a,{view,proj,vp}){
  const w=size,h=size;
  eq(vp.slice(1),[0,w,h]);assert([0,w].includes(vp[0]));
  const inv=new Matrix4().fromArray(view).invert(),m=new Matrix4().fromArray(proj);
  const near=proj[14]/(proj[10]-1),far=proj[14]/(proj[10]+1);
  const vs=a.geometry('world',[a.piece('head')])[0].values.map(p=>p.applyMatrix4(inv));
  const depth=vs.map(q=>-q.z),closest=Math.min(...depth);
  // The first, rear-facing control is entirely outside the field.
  if(Math.max(...depth)<=0)return {behind:true};
  assert(closest>near&&Math.max(...depth)<far,'head intersects a depth plane');
  const xy=vs.map(p=>p.applyMatrix4(m)),max=f=>Math.max(...xy.map(f));
  const margins=[1-max(p=>-p.x),1-max(p=>p.y),1-max(p=>p.x),1-max(p=>-p.y)].map(x=>x*w/2);
  return {near:round(closest-near),margins:margins.map(round),whole:margins.every(x=>x>=0)};
}

// Record every body step in the last stride and the entire visible catch.
// Some steps share one controller packet. Read, don't feed back.
export async function replay(make=buildCreatures,observe=null){
  const {api}=await engine(),p=tape('dash');
  eq([p.mode,p.last,p.seed,p.enemy,p.hand,p.eye,end,hz,dt],
    ['dash',impact,12,0,'left',size,84,60,1/60]);
  const commands=hash([...p.rows,...p.extra]);
  eq(commands,p.commands);
  eq([commands,p.program,p.rows.length,p.extra.length],
    ['4bad8422065e21e4b1f0832058648b6e6c92a5addf3c34be7ab799bd8f1983cf',
     'ec5ff1fe5f3d08f5225f7453bb692a564776b72ffd9b3db5ca755d0c83a9fb37',1246,15]);
  const cast=make(map,rules),a=actorOf(()=>cast,0),saved=new Map();
  const approach=[...pre.slice(0,2),...stride];
  // Each packet covers n body steps. The final stick and headset inputs
  // do not change through either end of the interval we model.
  const run=p.rows.slice(-4);
  eq(run.map(r=>r.n),[14,1,10,1]);
  for(const {n,...row} of run)eq({...row,n:1},p.rows.at(-1));
  const {root,head}=a.r;
  const take=(k,info)=>{
    cast.group.updateMatrixWorld(true);assert(!saved.has(k)&&root.visible);
    saved.set(k,{...info,k,actor:root.position.toArray().map(cm),
      head:head.getWorldPosition(point()).toArray(),pose:a.take()});
  };
  let steps=0,at,previous,b,body;
  const ref=await casework({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(params){
      f.frame(params);
      const s=o.game.session;
      if(body)return;
      body=o.game.body;b=body.state;eq(b.steps,0);
      const advance=s.step;
      s.step=()=>{
        advance();eq(b.steps,++steps);
        at=[0,1,2].map(i=>s.creature(i,1));
        const j=at[2].heard,hear=j<0?null:[nav.x[j],nav.y[j]];
        cast.step(at,hear,b.phase==='free'?[b.x,b.eye,b.z]:null);
        if(!approach.includes(steps))return;
        cast.place([0,1,2].map(i=>s.creature(i,0)));
        const c=at[0],r=a.r;
        take(key(steps),{step:steps,beam:b.torch,pace:b.pace,centre:[b.px,b.pz],
          aim:[b.yaw,b.pitch],eye:[b.x,b.eye,b.z],at:[c.x,c.z],lit:c.lit,mode:c.mode,
          hip:r.body.rotation.x,nod:r.neck.rotation.x,folded:!!cast.contactPose()?.body});
      };
    }};
  }},p);
  history(ref);
  const s=ref.summary;
  eq([steps,s.steps,s.result.reason,s.result.caughtBy,s.result.jobsFixed,s.body,s.rules],
    [impact,impact,'caught','statue',3,'64649f9cbcae1032466f515674394b26c37b890a4c2aa474c3eec4773f759bf3',
     'e648ee449ed322d85a37d88ac4eb86e75231ea69dc2a0ad229f638454e0a8eaf']);
  const pose=cast.contactPose(),from=[at[0].x,at[0].z],turnFrom=from.map(cm);
  // R684: an upright rig can carry just its sleeves. Record the step
  // the game actually saves, separately from the previous picture.
  if(observe)observe({a,cast,at,pose});
  const flat=body.view(0,steps*dt).pos,last=p.rows.at(-1).head;
  const target=[b.x,last[1],b.z],pitch=b.pitch,yaw=b.yaw;
  eq([b.phase,b.pace,b.tablet,b.torch,last[0],last[2]],['free','run',false,false,0,0]);
  eq(flat,[b.px,b.peye,b.pz]);assert(pitch<0);
  // Head and sticks remain released from the first extra packet to the
  // cut. Use the actual headset height, not the hand.eye setting.
  eq(p.ages.slice(0,sampled.length-1),sampled.slice(1));
  for(const t of p.extra.slice(0,sampled.length-1)){
    eq(t.head,last);
    for(const hand of [t.left,t.right]){
      eq(hand.axes.slice(2),[0,0]);assert(hand.buttons.every(x=>x===0));
    }
  }
  const look=([x,z])=>Math.atan2(flat[0]-x,flat[2]-z);
  const initial=look(turnFrom),delta=yaw-initial;
  const source=new Matrix4().makeRotationY(initial).setPosition(...flat).invert();
  for(let k=0;k<=end;k++){
    // Independent integral of the dark intervals. Catch progress and
    // headset presentation turn are separate; never call the latter a stride.
    const t=k*dt,{u,lit,shake}=progress(0,t);
    if(k)cast.step(at.map((c,i)=>({...c,vx:0,vz:0,...(i?{}:{lit})})),null);
    cast.place(at);
    cast.lunge(0,from,flat,look(from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn),pose);
    const w=Math.min(1,t/C.turn),y=initial+Math.atan2(Math.sin(delta),Math.cos(delta))*w,x=pitch*w;
    const xr=new Matrix4().makeRotationFromEuler(new Euler(x,y,0,'YXZ')).setPosition(...target);
    root.updateMatrix();
    xr.multiply(source).multiply(root.matrix).decompose(root.position,root.quaternion,point());
    // First picture only: the display is still at the previous stride.
    const centre=k?target:[flat[0],target[1],flat[2]];
    take(k,{step:impact,seconds:+t.toFixed(3),u:+u.toFixed(3),beam:lit,aim:[y,x],centre});
    if(previous)assert(u+1e-12>=previous.u);
    previous={u};
  }
  eq([...saved.keys()],[...approach.map(key),...Array.from({length:end+1},(_,i)=>i)]);
  for(const k of stride){
    const q=saved.get(key(k));
    eq([q.pace,q.beam,q.aim],['run',false,[yaw,pitch]]);
  }
  eq(sampled.map(k=>saved.get(k).beam),[true,true,true,false,false,false,true,true,true]);
  const trace={commands,program:p.program,body:s.body,rules:s.rules,steps,clock:s.t,turnFrom,folded:!!pose?.body,
    stride:round(Math.hypot(flat[0]-b.x,flat[2]-b.z)),poses:saved.size};
  return {a,saved,trace,yaw,pitch,height:target[1]};
}

export function lensAt(centre,yaw,pitch,e){
  const c=new PerspectiveCamera(90,1,.05,140);
  c.position.fromArray(centre);c.rotation.set(pitch,yaw,0,'YXZ');
  c.translateX((e-.5)*Math.fround(.063));c.updateMatrixWorld(true);
  return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround),
    vp:[size*e,0,size,size]};
}

// The fixed emulator view between taps is a model, NOT submitted RGB.
// Full numerical projection checks against the actual per-eye matrices
// are in dusk-exposure. No artificially posed actor, standalone night or
// actual headset is implied by an unsampled age below.
export function sweep({a,saved,yaw,pitch},lenses){
  const rows=[];
  for(let k=0;k<=end;k++){
    const q=saved.get(k);
    a.at(q.pose);
    const eyes=[0,1].map(e=>{
      if(lenses)return edges(a,lenses(k,e));
      return edges(a,lensAt(q.centre,yaw,pitch,e));
    });
    rows.push({k,lit:q.beam,u:q.u,eyes});
  }
  const periods=[];
  for(const {k,lit,eyes} of rows){
    const cropped=eyes.map(z=>z.margins.map((v,i)=>v<0?'LTRB'[i]:'').join('')||'none');
    const id=cropped.join('/');
    if(id!==periods.at(-1)?.id)periods.push({first:k,last:k,id,lit:0});
    const span=periods.at(-1);span.last=k;span.lit+=+lit;
  }
  const near=Math.min(...rows.flatMap(q=>q.eyes.map(z=>z.near)));
  return {rows,periods,near};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const m=await replay(),{rows,periods,near}=sweep(m);
  console.log('Sprint',JSON.stringify(m.trace));
  for(const k of sampled)console.log('Model',JSON.stringify(rows[k]));
  console.log('Head edges',JSON.stringify({periods,near,hash:hash(rows)}));
}
