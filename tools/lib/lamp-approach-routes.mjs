// R476 neighbours. Recreate the captured flat game from inputs and the
// pinned model, then vary ONLY the length of the last sprint and crouch.
// This is a geometric probe, not a substitute for the two-eye game replay.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {PerspectiveCamera,Vector3} from 'three';
import {nav,world,sim} from './listener-walk.mjs';
import {map,rules,hz,cast,C} from './catch-routes.mjs';
import {seq,meta,p} from './lamp-jaw-route.mjs';
import {run,input} from './lamp-clear-plan.mjs';
import {progress} from './catch-poses.mjs';
import {inspectBuild} from './comfort-release.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {readVisit} from './lamp-clear-read.mjs';
import {lensClearance,lensReport} from './lamp-approach-starts.mjs';
import {digest} from './locker-night.mjs';

const [dir,shelf,...rest]=process.argv.slice(2),eq=assert.deepEqual;
const lenses=rest.includes('--lenses'),whole=rest.includes('--at-step');
eq(rest,[...lenses?['--lenses']:[],...whole?['--at-step']:[]]);
for(const path of [dir,shelf])eq(dirname(resolve(path)),resolve('out/work'));
const pkg=inspectBuild(dir),{load}=pkg.site;
const {openSession}=await load('src/game/session.js'),{makeBody}=await load('src/game/body.js');
const {buildCreatures}=await load('src/creatures/standins.js');
const oracle=await readVisit(pkg,shelf,'flat',null,true);
const {near,view}=oracle.r.frames.find(f=>f.offset===0).pose.lenses[0];
// The recorded flat browser draws half way through a step. Run the
// extra whole-step probe with the very same inputs and lens, not a
// headset label. Only the half-step probe may claim a frame match.
const free=new Uint8Array(read('data/free.u8')),alpha=whole?0:.5;
const width=oracle.r.size.width/4,height=oracle.r.size.height/4;
const cam=new PerspectiveCamera(rules.hand.fov,width/height,near,view[14]/(view[10]+1));
const close=(a,b)=>{
  eq(a.length,b.length);
  a.forEach((x,j)=>assert(Math.abs(x-b[j])<1e-8,x+' != '+b[j]));
};
close(cam.projectionMatrix.toArray(),view);
const distance=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
const pose=r=>{
  const q=[];
  r.root.traverse(o=>q.push([...o.position,...o.quaternion,...o.scale]));
  return q;
};
function probe(running,crouch){
  const way=seq.map((s,i)=>i>=p.stop+run&&i<p.stop+run+running?{...s,move:[0,1],pace:'run'}
    :i>=p.stop-crouch?{...s,crouch:true}:s);
  const target=running===8&&crouch===4,control=target&&!whole;
  if(target)eq(way,input);
  assert(running+crouch<=-run);
  const body=makeBody({nav,sight:world.sight,map,rules,free}),b=body.state;
  const source={read:({steps})=>way[steps]};
  const session=openSession({map,nav,sim,body,rules,seed:p.seed,source});
  const group=buildCreatures(map,rules),r=group.rigs[1],actor=actorOf(buildCreatures,1);
  let at,count=0;
  const track=[],checked=[];
  function measure(k,eye,yaw,pitch){
    cam.position.fromArray(eye);cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld();
    const camera=cam.matrixWorld.toArray();
    const q=pose(r);actor.at(q);
    if(control){
      const expected=oracle.r.frames.find(f=>f.offset===k).pose;
      close(q.flat(),expected.transforms.flat());close(camera,expected.lenses[0].camera);
    }
    const mask=nearLoss(actor,{camera,view,near,viewport:[0,0,width,height]},false,true);
    const front=mask.surface.front,lost=mask.summary.lost;
    const z=actor.geometry('world',[actor.piece('head')])[0].values.map(v=>-v.applyMatrix4(cam.matrixWorldInverse).z);
    const behind=z.filter(v=>v<near).length;
    if(lenses){
      const test=lensClearance(actor,{camera,view,near});
      eq(test.head,round(Math.min(...z)));
      if(lost)assert(test.cut.length>0,'pixel lost without a front triangle at '+k);
      checked.push({k,...test});
    }
    if(control){
      const rec=[...oracle.info.approach,...oracle.info.masks].find(o=>o.k===k);
      eq(behind,oracle.info.records.find(o=>o[0]===k)[5]);
      if(rec.dimensions[0]===width)eq([front,lost],[rec.surface.front,rec.lost]);
    }
    const head=actor.r.head.getWorldPosition(new Vector3()).toArray();
    const root=q[0].slice(0,3);
    track.push({k,lost,behind,front,head,root,eye});
  }
  group.reset();
  while(!session.over&&b.steps<p.stop){
    session.step();at=cast.map((_,j)=>session.creature(j,1));
    if(b.pace==='run')count++;
    const h=at[2].heard;
    group.step(at,h<0?null:[nav.x[h],nav.y[h]]);
    const k=b.steps-p.stop;
    if(k>=run&&k<0){
      const {pos,yaw,pitch}=body.view(alpha,0);
      const drawn=cast.map((_,j)=>session.creature(j,alpha));
      group.place(drawn,pos);measure(k,pos,yaw,pitch);
    }
  }
  eq([b.steps,session.state().result?.caughtBy,session.state().t,count],[p.stop,meta.who,meta.caught,running]);
  const eye=body.view(alpha,0).pos,from=[at[1].x,at[1].z],face=Math.atan2(eye[0]-from[0],eye[2]-from[1]);
  let d=(face-b.yaw)%(Math.PI*2);
  if(d>Math.PI)d-=2*Math.PI;if(d< -Math.PI)d+=2*Math.PI;
  for(let k=0;k<=12;k++){
    if(k)group.step(at.map(x=>({...x,vx:0,vz:0})),null);
    group.place(at,eye);
    const t=(k+alpha)/hz,{u,lit,shake}=progress(1,t),turn=Math.min(1,t/C.turn);
    group.lunge(1,from,eye,face+Math.PI,u,shake,lit,C.weave,Math.min(1,t/(.5*C.turn)));
    measure(k,eye,b.yaw+d*turn,b.pitch*(1-turn));
  }
  eq(track.map(f=>f.k),Array.from({length:13-run},(_,i)=>run+i));
  const result={running,crouch,eye:round(eye[1]),far:round(Math.hypot(eye[0]-from[0],eye[2]-from[1])),
    input:digest(way),path:digest(track.map(f=>f.eye)),samples:track.length,
    gaps:track.filter(f=>!f.front).map(f=>f.k),cuts:track.filter(f=>f.lost).map(f=>f.k),
    behind:track.filter(f=>f.behind).map(f=>f.k),min:Math.min(...track.map(f=>f.front))};
  for(const part of ['root','head','eye']){
    const m=track.slice(1).map((x,i)=>({to:x.k,n:distance(x[part],track[i][part])}));
    const peak=m.reduce((a,v)=>v.n>a.n?v:a);
    result[part+'Motion']=[round(m.find(f=>!f.to).n),peak.to,round(peak.n)];
  }
  if(lenses){
    eq(checked.length,track.length);
    console.log('Angle',running,crouch,JSON.stringify(lensReport(checked)),digest(checked));
  }
  console.log('Route',JSON.stringify(result));return {result,track};
}
const cases=[[0,0],[0,4],[6,4],[8,4],[10,4],[11,4],[8,5],[10,5],[11,5],[6,0],[8,0],[10,0],[11,0]];
const rows=cases.map(v=>probe(...v));
const bad=rows.filter(({result:r})=>r.gaps.length||r.cuts.length||r.behind.length);
console.log(whole?'WHOLE STEP MODEL ONLY':'FLAT CONTROL MATCHED',pkg.summary.game,oracle.info.archive);
console.log('NEIGHBOURS',rows.length,'paths',rows.reduce((s,r)=>s+r.track.length,0),
  'poses, flagged',bad.length,'trace',digest(rows));
pkg.site.clean();
