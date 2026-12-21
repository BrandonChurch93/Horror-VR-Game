// R510, Antiquities. Offline under the recorded, unturned look. This is
// a calculation, NOT another WebXR submission. Never invent a photograph
// at +24. Check the pose and every head ray against each existing picture.
// node tools/lib/listener-catch-replay.mjs DASH [--marks]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Euler,PerspectiveCamera,MathUtils} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {BODY_DT as dt} from '../../src/core/time.js';
import {nav,rules,hash} from './listener-walk.mjs';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {route} from './sarcophagus-route.mjs';
import {compare} from './sarcophagus-replay.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {cameraView} from './creature-camera.mjs';
import {marks,eyes,antiquities,expand,rays,checkRig,lensStats} from './listener-catch-eyes.mjs';

const eq=assert.deepEqual,rad=MathUtils.degToRad,C=rules.stage.catch;
const cast=2,size=320;
const look=(at,p)=>Math.atan2(p[0]-at[0],p[2]-at[1]);
const step=(a,b,w)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*w;
const dist=(u,v)=>Math.hypot(...u.map((x,i)=>x-v[i]));

// Keep the active rule path. Do not stand the Listener where a rounded
// XR report says it was. Remember the model's whole gait through contact.
async function approach(v){
  const env=await engine(),p=route('dash');
  let g,actors,at,body=0;
  const a=actorOf((m,r)=>actors=buildCreatures(m,r),cast);
  function observe(){
    const s=g.session,k=s?.body.state.steps;
    if(!s||k===body)return;
    eq(k,++body);
    at=[0,1,2].map(i=>s.creature(i,1));
    const h=at[cast].heard;
    actors.step(at,h<0?null:[nav.x[h],nav.y[h]]);
  }
  function makeHands(o){
    g=o.game;const hand=env.api.makeHands(o);
    return {...hand,rest(...args){const r=hand.rest(...args);observe();return r;}};
  }
  const session=follow({...env,api:{...env.api,makeHands}},p.payload.rows);
  observe();
  const proof=compare(session,v);
  eq([p.commands,body,session.end,session.result.caughtBy],[v.commands,7501,[7501,125,'free',-1,false],'listener']);
  const b=g.body.state,view=g.body.view(0,b.steps*dt);
  eq(view.pos,[b.px,b.peye,b.pz]);
  return {a,actors,at,body,view,trace:{steps:body,commands:p.commands,track:session.track,decisions:proof.decisions}};
}

// As in R508, use the headset centre, both eye positions and fixed
// emulator lens, NOT the camera behind the head used to cull the scene.
// This archive lacks the two matrix arrays; calibration is tested below.
function lens(h,i,a){
  const cam=new PerspectiveCamera(90,1,.05,140);
  cam.position.copy(h);cam.rotation.set(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ');
  cam.translateX((i-.5)*h.eyesApart);cam.updateMatrixWorld(true);
  const camera=cam.matrixWorld.toArray(),view=cam.projectionMatrix.toArray().map(Math.fround);
  const projection=new Matrix4().fromArray(view),near=view[14]/(view[10]-1);
  const points=a.geometry('world',[a.piece('head')])[0].values.map(p=>p.applyMatrix4(cam.matrixWorldInverse));
  const minDepth=Math.min(...points.map(p=>-p.z)),kept=points.filter(p=>-p.z>=near);
  const x=[],y=[];
  for(const p of kept){p.applyMatrix4(projection);x.push((1+p.x)/2);y.push((1-p.y)/2);}
  assert(x.length>0);
  return {camera,view,near,viewport:[i*size,0,size,size],clipped:points.length-x.length,minDepth,
    bounds:[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
}
function model(a,head,h,k,i,shot,inspect){
  const c=lens(h,i,a),mask=rays(a.r,c);
  if(shot){
    const saved=expand(shot.head[i]);
    eq(mask.length,saved.length,shot.label+' '+eyes[i]+' analytic area');
    assert(mask.every((p,j)=>p===saved[j]),shot.label+' '+eyes[i]+' ray positions');
  }
  const {data,front}=cameraView(a,{width:size,height:size,xr:true,pose:{...c,head}});
  const sample={headMargin:round(c.minDepth-c.near),head:data.stats[1].visible,jaw:data.stats[2].visible,
    ears:data.stats.slice(3,5).map((e,j)=>{
      const pts=a.geometry('world',[a.parts[3+j]])[0].values;
      const inv=new Matrix4().fromArray(c.camera).invert();
      const margin=round(Math.min(...pts.map(p=>-p.applyMatrix4(inv).z))-c.near);
      const state=e.visible?'exposed':!e.projected?'no sample':e.behind.head===e.projected?'behind head':'other obstruction';
      return {...e,margin,state};
    })};
  const stats=lensStats(a,{head},c,sample,front,mask);
  inspect?.(a,c,k,i,stats,front);
  return stats;
}

// Reproduce frame() and catchOnHead(). The flat, frozen body uses the
// previous step, XR targets the current step. On the crossing picture
// only, the displayed headset lags by one running step as well. The
// look starts from the rounded public 'from'; lunge uses the true root.
export async function replay(dir,sparse=false,inspect){
  checkRig();
  const {v,saved,visit,rows:rgb}=await antiquities(dir);
  const {actors,a,at,view,trace}=await approach(v);
  const start=saved.get(0).r,still=saved.get(3).r,g=start.game;
  const from=[at[cast].x,at[cast].z],rounded=from.map(x=>+x.toFixed(2));
  eq(rounded,start.caught.from);
  const flat=[g.shownX,g.eye,g.shownZ],target=[g.x,still.head.y,g.z];
  assert(dist(flat,view.pos)<1e-5);
  eq([target[0],target[2]],[still.head.x,still.head.z]);
  eq([start.head.x,start.head.z],[flat[0],flat[2]]);
  const first=look(rounded,flat),face=look(from,flat)+Math.PI;
  for(const [k,{r}] of saved){
    eq([r.game,r.controls.head,r.caught.from,r.wish.turn,r.views,r.head],
      [g,start.controls.head,rounded,0,2,k?still.head:start.head]);
    assert(Math.abs(r.head.eyesApart-.063)<1e-8);
  }
  const slow=at.map(t=>({...t,vx:0,vz:0,lit:false})),rows=[];
  const checks=[];
  for(let k=0;k*dt<=C.turn+C.face;k++){
    if(k)actors.step(slow,null);
    const shot=saved.get(k);
    if(!shot&&sparse)continue;
    const time=k*dt,w=Math.min(1,time/C.turn),lead=Math.min(1,2*time/C.turn);
    const reach=Math.max(0,Math.min(1,(time-C.turn/2)/(C.face*C.lunge)));
    actors.place(at);
    actors.lunge(cast,from,flat,face,reach,time,true,C.weaveHeadset??C.weave,lead);
    const root=a.r.root;
    const yaw=step(first,rad(g.yaw),w),pitch=rad(g.pitch)*w;
    root.updateMatrix();
    const old=new Matrix4().makeRotationY(first).setPosition(...flat);
    const now=new Matrix4().makeRotationFromEuler(new Euler(pitch,yaw,0,'YXZ')).setPosition(...target);
    old.invert().multiply(root.matrix).premultiply(now).decompose(root.position,root.quaternion,new Vector3());
    actors.group.updateMatrixWorld(true);
    const head=a.r.head.getWorldPosition(new Vector3()).toArray();
    if(shot){
      const b=shot.r.catch;
      const delta=dist(head,b.head);
      assert(delta<1e-6,'head error '+delta+' at +'+k);
      assert(Math.abs(yaw-b.aim.yaw)<1e-10&&Math.abs(pitch-b.aim.pitch)<1e-10);
      eq(root.position.toArray().map(x=>+x.toFixed(2)||0),shot.r.figures[cast].at);
      eq(+reach.toFixed(3),shot.r.caught.k);
      checks.push([k,delta]);
    }
    const lenses=eyes.map((eye,i)=>model(a,head,k?still.head:start.head,k,i,shot?.s,inspect));
    rows.push({k,compared:!!shot,lenses});
  }
  eq(checks.map(d=>d[0]),marks);
  eq(rows.length,sparse?marks.length:85);
  const matched=rows.filter(q=>q.compared),edge=matched.map(row=>row.lenses.map(l=>l.proxy));
  eq(edge,rgb.map(row=>row.lenses.map(l=>l.proxy)));
  const least=eyes.map((eye,i)=>['head','jaw','ear0','ear1'].map((name,j)=>
    rows.map(r=>[r.k,r.lenses[i].margin[j]]).sort((u,v)=>u[1]-v[1])[0]));
  return {rows,case:{visit,trace,from,shift:round(dist(flat,target)),checks,
    checkedLenses:2*matched.length,least,matched:hash(matched),steps:rows.length,projection:hash(rows)}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,opt,...rest]=process.argv.slice(2);eq(rest,[]);assert(!opt||opt==='--marks');
  const {rows,case:result}=await replay(dir,opt==='--marks');
  for(const row of rows)console.log('Model',JSON.stringify(row));
  console.log('Reconstruction',JSON.stringify(result));
}
