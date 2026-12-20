// R494. Does an actual moving stand-in ever cross the proposed view?
// Test the original inputs, plus two optical controls. No change to any input,
// sight or hearing in the game, the dock or an eye picture. Not a renderer.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {engine} from './dock-throw-replay.mjs';
import {visit} from './dock-diversion.mjs';
import {hash,sha,hz,nav,map,rules} from './listener-walk.mjs';
import {original,schedule} from './van-xr-route.mjs';
import {room,held} from './van-xr-gaze.mjs';
import {pair,start,stereo,opacity} from './van-xr-pane.mjs';
import {size,site} from './xr-cover-field.mjs';

const eq=assert.deepEqual,H=site('H2');
const pins={
  'src/creatures/standins.js':'4a66b80a21b79867a356f7d1e815d659d1df12641fcf1f03baae52f98caeacfc',
  'src/game/game.js':'21556dcbcd17546633033c56d407ae76a7a3904954caadd86cae5449e37224e3',
  'src/game/session.js':'48fd84646dd8bec4501a3870beac30632d3005b64940ddbbe7d281f6d640bda5',
  'tools/lib/dock-diversion.mjs':'636f13281dc01d8ebffacb0025bb74d6247c75b159a558c072037fd495f5d802'
};
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-6,a+' vs '+b);

// Use the full transformed bounds of all nine meshes, not the head
// position, the nav point or the suggestion's target rectangle. If a
// box crosses the near plane we can't bound it by projected corners.
export function span(box,cam){
  assert(!box.isEmpty()&&cam.isPerspectiveCamera);
  const corners=[];
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])
    for(const z of [box.min.z,box.max.z]){
      const p=new T.Vector3(x,y,z).applyMatrix4(cam.matrixWorldInverse);
      assert(p.toArray().every(Number.isFinite));corners.push(p);
    }
  if(corners.every(v=>-v.z<cam.near)||corners.every(v=>-v.z>cam.far))return null;
  if(corners.some(v=>-v.z<cam.near))return [0,size-1,0,size-1];
  const p=corners.map(v=>v.applyMatrix4(cam.projectionMatrix));
  const range=a=>[Math.max(0,Math.floor(Math.min(...a))),Math.min(size-1,Math.ceil(Math.max(...a)))];
  const [l,r]=range(p.map(v=>(1+v.x)*size/2)),[t,b]=range(p.map(v=>(1-v.y)*size/2));
  return l<=r&&t<=b?[l,r,t,b]:null;
}

export function pieces(rig){
  const {root,body,head,jaw,ears,legs}=rig;
  assert(root.visible&&root.name==='listener'&&body.parent===root);
  const parts=new Map([[body.children[0],'torso'],[head,'head'],[jaw.children[0],'jaw']]);
  for(const [k,a] of [ears,legs].entries())for(const g of a)parts.set(g.children[0],k?'legs':'ears');
  const meshes=[];root.traverseVisible(m=>{if(m.isMesh)meshes.push(m);});
  eq([meshes.length,parts.size,legs.length,ears.length],[9,9,4,2]);
  for(const m of meshes){
    assert(parts.has(m)&&m.material.visible&&!m.material.transparent&&m.material.side===T.FrontSide);
    assert(m.matrixWorld.elements.every(Number.isFinite));
  }
  return parts;
}

export function bucket(a){
  assert(Number.isFinite(a)&&a>=H.dim-1e-6&&a<=1+1e-6);
  return a>=1-1e-6?'black':a<=H.dim+1e-6?'pane':'edge';
}

// A ray counts only the nearest front-facing stand-in triangle. A static
// triangle in front disqualifies it. The hiding interior is painted over
// the room without depth testing, so trace it out to the wall even when
// a paw is closer to the camera than the wall. Count gradients separately.
export function sight(parts,box,cam,probe,old,trial){
  const range=span(box,cam),o=cam.position.toArray(),ray=new T.Raycaster();
  const uv=new T.Vector2(),q=new T.Vector3(),meshes=[...parts.keys()];
  const zero=()=>({torso:0,head:0,jaw:0,ears:0,legs:0});
  const tally=()=>({black:0,edge:0,pane:0,through:zero()});
  const a=tally(),b=tally(),raw=zero(),blocked=zero(),witness=[];
  let hits=0,closer=0,free=0;
  if(range){
    const [l,r,t,d]=range;
    for(let y=t;y<=d;y++)for(let x=l;x<=r;x++){
      uv.set((x+.5)*2/size-1,1-(y+.5)*2/size);
      ray.setFromCamera(uv,cam);
      const h=ray.intersectObjects(meshes,false)[0];
      if(!h)continue;
      const p=h.point,depth=-q.copy(p).applyMatrix4(cam.matrixWorldInverse).z;
      assert(depth>cam.near&&depth<cam.far);
      q.copy(p).project(cam);near(q.x,uv.x);near(q.y,uv.y);
      const part=parts.get(h.object);
      raw[part]++;hits++;
      if(!probe.first(o,p.toArray()).free){blocked[part]++;closer++;continue;}
      free++;
      const far=ray.ray.at(10,q).toArray();
      const alpha=opacity(old,o,far),beta=opacity(trial,o,far);
      assert(beta<=alpha+1e-6);
      const before=bucket(alpha),after=bucket(beta);
      a[before]++;b[after]++;
      if(before==='pane')a.through[part]++;
      if(after==='pane')b.through[part]++;
      witness.push([x,y,part,before,after]);
    }
  }
  const total=k=>Object.values(k).reduce((u,v)=>u+v,0);
  eq([total(raw),total(blocked),free+closer],[hits,closer,hits]);
  for(const row of [a,b])eq([row.pane+row.edge+row.black,total(row.through)],[free,row.pane]);
  return {range,hits,raw,closer,blocked,free,base:a,trial:b,digest:hash(witness)};
}

// Observe one completed simulation step at the next hand rest, plus the
// final step on return. A packet can call rest more than once. Neither
// duplicate nor skip an animation tick. Sample the interpolated root
// with alpha 0, as in a held XR frame (animation steps use alpha 1).
export function follow(lab,creatures,plan,record,sample){
  const shown=[],active=held(plan),{release:ref}=record;
  eq([record.name,record.walk,plan.name],['sprint',[106,1],'sprint']);
  const marks=new Set(plan.payload.marks),make=lab.api.makeHands;
  let game,step=0;
  const observe=()=>{
    const s=game?.session;if(!s||game.body.state.steps===step)return;
    const b=game.body.state;eq(b.steps,++step);
    const now=alpha=>[0,1,2].map(i=>s.creature(i,alpha)),at=now(1);
    const k=at[2].heard;creatures.step(at,k<0?null:[nav.x[k],nav.y[k]]);
    if(!marks.has(step)||b.phase!=='hidden')return;
    const h=game.body.hides[b.hidden];
    eq([h.code,b.hidden,b.x,b.z,h.eye,b.torch],['H2',1,H.place[0],H.place[2],H.place[1],false]);
    const drawn=now(0),c=drawn[2];
    eq([c.id,c.awake,s.over],['listener',true,false]);
    creatures.place(drawn);creatures.group.updateMatrixWorld(true);
    const rig=creatures.rigs[2],parts=pieces(rig),box=new T.Box3().setFromObject(rig.root,true);
    eq(rig.root.position.toArray(),[c.x,0,c.z]);
    const pose=hash([...parts.keys()].map(m=>m.matrixWorld.toArray()));
    const eyes=sample({parts,box,spot:h,pitch:active.pitch});
    shown.push({step,time:s.night.t,mode:c.mode,at:[c.x,c.z],pose,eyes});
  };
  const makeHands=o=>{
    assert(!game);game=o.game;
    const hands=make(o),rest=hands.rest;
    return {...hands,rest(...args){const v=rest(...args);observe();return v;}};
  };
  creatures.reset();
  const v=visit({...lab,api:{...lab.api,makeHands}},true,36*hz,[106,1]);observe();
  const ids={inputs:hash(v.inputs),tape:v.rows,track:hash(v.track),rules:hash(v.beats)};
  for(const [k,id] of Object.entries(ids))eq(id,ref[k],k);
  eq([step,v.phases,v.outcome,v.end[1]],[plan.timeline.at(-1).k,ref.phases,null,ref.stop]);
  eq(shown.map(s=>s.step),plan.payload.marks.filter(k=>k>=v.phases.at(-1)[0]));
  eq(new Set(shown.map(s=>s.pose)).size,shown.length);
  return {ids,steps:step,commands:active.commands,pitch:active.pitch,shown};
}

export async function motion(dir,earlier){
  for(const [f,h] of Object.entries(pins))eq(sha(read(f)),h,f);
  const [ref]=original(earlier),plan=schedule('sprint'),mods=await pair(dir);
  const lab=await engine(),{buildCreatures}=await import('../../src/creatures/standins.js');
  const probe=await room(),a=start(mods.base),b=start(mods.pane);
  try{
    const out=follow(lab,buildCreatures(map,rules),plan,ref,({parts,box,spot,pitch})=>{
      a.place(spot);b.place(spot);
      eq(a.state.place,H.place);eq(b.state.place,H.place);
      near(a.lookOut(spot),H.yaw*Math.PI/180);near(b.lookOut(spot),a.lookOut(spot));
      const read=(turn,d)=>[0,1].map(i=>sight(parts,box,stereo(i,turn,d),probe,a.mesh,b.mesh));
      const views={recorded:read(0,pitch),level:read(0,0),right:read(-90,0)};
      for(const v of [views.recorded,views.level])for(const e of v)eq(e.base,e.trial);
      return views;
    });
    eq(hash(plan.payload.rows),out.commands);
    return {scope:'Motion and triangle intersections only. No light, fade, dynamic occluders, overlay, human or hardware result.',
      controls:'recorded pitch, level forward, level right. Only the first matches the head inputs.',...out};
  }finally{a.end();b.end();probe.dispose();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);console.log(JSON.stringify(await motion(...process.argv.slice(2))));
}
