// R567. Locate the Statue in the three retained visits. Do NOT infer a
// skin from the colour of a pixel, the rules marker or the rounded root.
// Run on the recorder build, not on the earlier build of the press tape.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {engine} from './dock-throw-replay.mjs';
import {map,rules,hash,sha,hz} from './listener-walk.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {progress} from './catch-poses.mjs';
import {optics} from './xr-edge-read.mjs';
import {mount} from './tree-xr-armour.mjs';
import {device,rawGrips} from './tree-xr-device.mjs';
import {run} from './tree-xr-replay.mjs';
import {baseline,schedule} from './tree-xr-cue-check.mjs';
import {load} from './tree-xr-cue-live.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,cm=x=>+x.toFixed(2),vec=(...a)=>new T.Vector3(...a);
const n=640,C=rules.stage.catch;
export const targets={press:[878,880],center:[880,1010,1011,1016,1017],fixed:[1010,1011,1012,1014]};
const find=(v,i)=>{const a=v.shots.filter(s=>s.index===i&&s.head);eq(a.length,1,'head '+i);return a[0];};
export function inputs(press,center,fixed){
  const dirs={press,center,fixed},tracks={};
  for(const [key,dir] of Object.entries(dirs)){
    const x=key==='press'?baseline(dir,key):load(dir,key);
    const {v,plan}=x;rawGrips(v,plan);
    if(key!=='press')schedule(v,plan);
    eq([v.eye,v.final.result.jobsFixed,v.final.result.win,v.final.phase],[n,3,key!=='fixed','title']);
    for(const i of targets[key]){
      const s=find(v,i),a=v.log[i];
      eq([s.step,s.clock,s.parts,s.frames.map(f=>f.mask),s.frames.map(f=>f.glError)],
        [a.game.steps,a.clock,11,[false,true,false],[0,0,0]]);
      for(const f of s.frames)eq([f.head,f.catch,f.veil,f.torch],[a.head,a.catch,a.veil,a.torch]);
      eq([a.i,a.head.pitch,a.head.roll,a.game.tablet,a.veil.dark,a.veil.edge,a.veil.cut,a.tier,a.light],
        [key==='fixed'&&i>1011?null:i,0,0,false,0,0,0,'quest','right']);
    }
    tracks[key]={dir,...x};
  }
  const a=tracks.press.v,b=tracks.center.v,c=tracks.fixed.v;
  for(const v of [b,c]){
    eq(v.log.slice(0,1006).map(r=>r.controls),a.log.slice(0,1006).map(r=>r.controls));
    for(const i of [878,879,880]){
      const pose=r=>[r.head,r.game,r.nightSteps,r.actors,r.figures,r.torch];
      eq(pose(v.log[i]),pose(a.log[i]));
    }
  }
  eq(a.log.slice(878,881).map(r=>[r.nightSteps,r.torch.on,r.controls.right.buttons[0]]),
    [[36547,false,0],[36548,true,1],[36554,true,0]]);
  assert(!a.shots.some(s=>s.index===879));
  eq(find(a,880).head,find(b,880).head);
  eq(find(a,880).frames.map(f=>f.image.rgb),find(b,880).frames.map(f=>f.image.rgb));
  eq([c.final.result.caughtBy,c.log[1011].nightSteps,c.log[1014].catch.steps],['statue',37621,18]);
  return tracks;
}

// Mirror the game's two transforms. The flat lunge uses the full-precision
// take-off position. XR then turns it about the eyes using caught().from
// (cm). The recorded headset camera is one step behind the *body* on turns.
function caught(actors,at,eye,row,previous){
  const {caught:k,catch:q,fit:{body:h}}=row,t=q.steps/hz;
  eq([k.who,k.since,k.black,h.eye,h.hx,h.hz],['statue',t,false,row.head.y,row.head.x,row.head.z]);
  const from=[at[0].x,at[0].z],root=actors.rigs[0].root;
  eq(k.from,from.map(cm));
  const angle=([x,z])=>Math.atan2(eye[0]-x,eye[2]-z),face=angle(k.from);
  for(let step=previous+1;step<=q.steps;step++){
    const flag=progress(0,step/hz).lit;
    actors.step(at.map((p,i)=>({...p,vx:0,vz:0,...(!i?{lit:flag}:{})})),null);
  }
  actors.place(at);
  const {u,lit,shake}=progress(0,t);
  eq([+u.toFixed(3),lit,row.torch.on],[k.k,k.beam,k.beam]);
  actors.lunge(0,from,eye,angle(from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn));
  const delta=h.look*rad-face;
  assert(Math.abs(delta)<Math.PI);
  const yaw=face+delta*Math.min(1,t/C.turn);
  assert(Math.abs(q.aim.yaw-yaw)<1e-9&&q.aim.pitch===0);
  const flat=new T.Matrix4().makeRotationY(face).setPosition(...eye);
  const xr=new T.Matrix4().makeRotationY(yaw).setPosition(h.hx,h.eye,h.hz);
  root.updateMatrix();
  xr.multiply(flat.invert()).multiply(root.matrix).decompose(root.position,root.quaternion,vec());
  actors.group.updateMatrixWorld(true);
  const head=actors.rigs[0].head.getWorldPosition(vec());
  assert(head.distanceTo(vec(...q.head))<1e-8,'lunge centre '+row.i);
  return q.steps;
}

// A single full replay for each distinct ending. The press approach is
// also covered, by the matching centre prefix above. Observe only after
// each real step, not just once per packet of up to sixty steps.
export async function poses(api,track,key){
  const {v,plan}=track,actors=buildCreatures(map,rules),a=actorOf(()=>actors,0);
  const mounts=await mount(api,['recorder_restart','recorder_lamp']);
  const saved=new Map(),want=key==='center'?[878,...targets.center]:targets.fixed;
  let steps=0,at,eye;
  function take(row,index=row.i){
    const root=a.r.root;
    eq([root.position.toArray().map(cm),root.visible,root.name],[row.figures[0].at,true,'statue'],'root '+row.i);
    saved.set(index,a.take());
  }
  const wrap={...device(api,'left'),makeFix(args){
    args.scene.add(mounts);
    const fix=api.makeFix(args),{game}=args;
    let i=2;
    return {...fix,frame(opts){
      fix.frame(opts);
      const r=v.log[i],session=game.session;
      eq([game.body.state.steps,steps,session.night.t],[r.nightSteps,r.nightSteps,r.t],'packet '+i);
      if(i===2){
        const step=session.step;
        session.step=()=>{
          step();steps++;
          at=[0,1,2].map(j=>session.creature(j,1));
          actors.step(at,null); // Listener ear direction cannot affect the Statue
        };
      }
      if(r.phase==='caught')eye=game.body.view(0,steps/hz).pos;
      else if(want.includes(i)){
        actors.place([0,1,2].map(j=>session.creature(j,0)));
        take(r);
      }
      i++;
    }};
  }};
  const result=run(wrap,plan);
  eq([result.summary.steps,result.publicResult.win,result.publicResult.hides],[key==='center'?43186:37621,key==='center',1]);
  if(key==='fixed'){
    let since=0;
    for(let i=1011;i<=1014;i++){
      const row=v.log[i];
      since=caught(actors,at,eye,row,since);
      if(want.includes(i))take(row,i);
    }
  }
  eq([...saved.keys()],want);
  return {a,saved,summary:result.summary};
}

export function lens(h,e){
  const {ipd,tan}=optics();
  eq([ipd,h.pitch,h.roll],[.063,0,0]);assert(Math.abs(h.eyesApart-ipd)<2e-9);
  const c=new T.PerspectiveCamera(2*Math.atan(tan)/rad,1,.05,140);
  c.rotation.y=h.yaw*rad;
  c.position.set(h.x,h.y,h.z).add(vec((e-.5)*h.eyesApart,0,0).applyQuaternion(c.quaternion));
  c.updateMatrixWorld(true);
  return c;
}
// Independent ray/ellipsoid intersection at every pixel centre. This is
// the recorded headIn(0) region, not a depth test and not the triangle skin.
export function projection(r,c){
  const s=r.shapes.find(b=>b.on===r.head);
  const inv=r.head.matrixWorld.clone().multiply(new T.Matrix4().makeTranslation(...s.at))
    .multiply(new T.Matrix4().makeScale(...s.ball)).invert();
  const m=inv.multiply(c.matrixWorld),o=vec().setFromMatrixPosition(m),d=vec(),k=o.lengthSq()-1;
  assert(k>0);
  const runs=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    d.set((x+.5)*2/n-1,1-(y+.5)*2/n,.5).applyMatrix4(c.projectionMatrixInverse).applyMatrix4(m).sub(o);
    const b=o.dot(d);
    if(b>=0||b*b<d.lengthSq()*k)continue;
    const j=y*n+x,p=runs.at(-1);
    if(p&&p[0]+p[1]===j)p[1]++;else runs.push([j,1]);
  }
  return runs;
}
export function skin(model,row,s,e){
  const {a,saved}=model;
  a.at(saved.get(s.index));
  const c=lens(row.head,e),ranges=projection(a.r,c);
  eq(ranges,s.head[e],s.label+' eye '+e+' projection');
  const lensData={camera:c.matrixWorld.toArray(),view:c.projectionMatrix.toArray(),near:c.near,viewport:[e*n,0,n,n]};
  let draw,names;
  const check=nearLoss(a,lensData,true,true,(d,labels)=>{draw=d;names=labels;});
  const {front,depth}=draw;
  const count=names.map(()=>0);
  for(const j of front)if(j>=0)count[j]++;
  eq(check.summary.lost,0);
  return {c,front,depth,names,summary:{eye:e,head:ranges.reduce((s,[,k])=>s+k,0),projection:hash(ranges),
    mesh:sha(front),count:Object.fromEntries(names.map((name,i)=>[name,count[i]])),tested:check.summary.clipped}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);eq(dirs.length,3);
  const tracks=inputs(...dirs),{api}=await engine(),report=[];
  for(const key of ['center','fixed']){
    const m=await poses(api,tracks[key],key);
    console.log(key,m.summary.body,m.summary.rules);
    for(const [i,t] of m.saved){
      const {v}=tracks[i===878?'press':key],s=find(v,i);
      const row={key,i,step:s.step,pose:hash(t),eyes:[0,1].map(e=>skin(m,v.log[i],s,e).summary)};
      report.push(row);console.log(JSON.stringify(row));
    }
  }
  console.log('Verified stereo Statue poses',hash(report));
}
