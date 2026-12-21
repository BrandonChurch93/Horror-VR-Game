// R496. What is between the eyes and the moving Listener before the pull?
// node tools/lib/cupboard-sight.mjs EARLY_DIR LATE_DIR
// Original inputs, recorded cameras and a second, optical-only comparison.
// Does not draw, change a controller sample or make the guard look at it.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha,map,nav,rules} from './listener-walk.mjs';
import {get} from './van-entry-read.mjs';
import {pieces,span} from './van-xr-motion.mjs';
import {size} from './xr-cover-field.mjs';
import {pins,compare} from './cupboard-read.mjs';
import {pair} from './cupboard-route.mjs';
import {trial} from './cupboard-test.mjs';

const eq=assert.deepEqual,rad=T.MathUtils.degToRad;
const selected=['dock','corridor','storage'];
// Only fixed opaque parts. Not the transparent case or anything the
// game can remove. Match rooms.js: world-space geometry, front faces,
// NOT the two-sided placeholder materials stored in the GLBs.
export async function walls(){
  const index=JSON.parse(read('data/rooms.json')),faces=[],files={};
  for(const id of selected){
    const ref=index[id],bytes=read('public/'+ref.file);
    eq([sha(bytes),bytes.length],[ref.sha256,ref.bytes]);
    const meta=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
    eq([meta.images,meta.textures,meta.buffers.map(b=>b.uri)],[undefined,undefined,[undefined]]);
    const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
    scene.updateMatrixWorld(true);
    const before=faces.length,parts=[];
    scene.traverse(m=>{
      if(!m.isMesh)return;
      assert(m.name.startsWith(id+'_'));
      const part=m.name.slice(id.length+1);
      if(part.includes('__')||part==='case')return;
      parts.push(part);
      const pos=m.geometry.getAttribute('position'),ix=m.geometry.index;
      eq(ix.count%3,0);
      const points=Array.from({length:pos.count},(_,j)=>
        new T.Vector3().fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld));
      for(let i=0;i<ix.count;i+=3){
        const [a,b,c]=[0,1,2].map(j=>points[ix.getX(i+j)]);
        const box=new T.Box3().setFromPoints([a,b,c]);
        faces.push({a,b,c,box,name:m.name});
      }
      m.geometry.dispose();m.material.dispose();
    });
    eq(parts.sort(),['floor','metal','plaster','wood']);
    files[id]={sha:ref.sha256,faces:faces.length-before};
  }
  return {files,faces};
}

function cameras(head,aim){
  const {pitch,yaw,roll,eyesApart}=head;
  assert(Math.abs(eyesApart-.063)<1e-6);
  return [0,1].map(i=>{
    const c=new T.PerspectiveCamera(90,1,.05,140);
    c.position.copy(head);
    if(aim)c.lookAt(aim);
    else c.rotation.set(rad(pitch),rad(yaw),rad(roll),'YXZ');
    c.translateX((i-.5)*eyesApart);c.updateMatrixWorld(true);
    return c;
  });
}

// Independent match to X.headIn. This analytic egg includes its back
// side and ignores walls. It is a pose cross-check, never a visible area.
function projection(cam,mesh,runs){
  const inv=new T.Matrix4().copy(mesh.matrixWorld).invert();
  const lens=new T.Matrix4().multiplyMatrices(inv,cam.matrixWorld).multiply(cam.projectionMatrixInverse);
  const o=cam.position.clone().applyMatrix4(inv),d=new T.Vector3(),p=[];
  const k=o.lengthSq()-1;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    d.set(2*(x+.5)/size-1,1-2*(y+.5)/size,.5).applyMatrix4(lens).sub(o);
    const b=o.dot(d);
    if(b<0&&b*b>=d.lengthSq()*k)p.push(y*size+x);
  }
  eq(p,runs.flatMap(([a,n])=>Array.from({length:n},(_,i)=>a+i)));
  return p.length;
}

// Conserve every centre ray that strikes ANY of the nine opaque meshes.
// For each, take the nearest front-facing triangle ahead of the near clip
// plane but strictly nearer than the moving figure. Prune only by boxes
// that cannot intersect the segment from this eye to any part of it.
export function trace(cam,parts,box,faces){
  const range=span(box,cam),blockers={},targets=[...parts.keys()];
  const frustum=new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const outside=!frustum.intersectsBox(box),bounds=new T.Box3(),front=new T.Vector3();
  const aabb=box.clone().expandByPoint(cam.position).expandByScalar(1e-6);
  const possible=faces.filter(f=>f.box.intersectsBox(aabb));
  const ray=new T.Raycaster(),v=new T.Vector2(),q=new T.Vector3();
  const forward=cam.getWorldDirection(new T.Vector3());
  let hits=0,clear=0,leastGap=null;
  if(range){
    const [left,right,top,bottom]=range;
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      ray.setFromCamera(v.set(2*(x+.5)/size-1,1-2*(y+.5)/size),cam);
      const target=ray.intersectObjects(targets,false)[0];
      if(!target)continue;
      const r=ray.ray,scale=r.direction.dot(forward);
      assert(target.distance*scale>cam.near&&target.distance*scale<cam.far);
      hits++;
      let nearest=target.distance-1e-6,key=null;
      for(const f of possible){
        if(!r.intersectsBox(f.box)||!r.intersectTriangle(f.a,f.b,f.c,true,q))continue;
        const d=q.distanceTo(r.origin);
        if(d*scale>cam.near&&d<nearest){nearest=d;key=f.name;front.copy(q);}
      }
      if(key){
        blockers[key]=(blockers[key]??0)+1;
        bounds.expandByPoint(front);
        leastGap=Math.min(leastGap??Infinity,target.distance-nearest);
      }else clear++;
    }
  }
  eq(hits,clear+Object.values(blockers).reduce((a,b)=>a+b,0));
  if(outside)eq(hits,0);
  const extent=bounds.isEmpty()?null:[bounds.min.toArray(),bounds.max.toArray()];
  return {hits,clear,blockers,leastGap,extent,outside};
}

function sample(game,actors,shot,row,faces){
  const at=[0,1,2].map(i=>game.session.creature(i,0));
  actors.place(at);actors.group.updateMatrixWorld(true);
  const rig=actors.rigs[2],root=rig.root,parts=pieces(rig);
  const box=new T.Box3().setFromObject(root,true);
  const aim=rig.head.getWorldPosition(new T.Vector3());
  eq([row.figures[2].shown,row.figures[2].at],[true,root.position.toArray().map(x=>+x.toFixed(2))]);
  const fixed=cameras(row.head).map((cam,i)=>({
    egg:projection(cam,rig.head,shot.head[i]),...trace(cam,parts,box,faces)
  }));
  const aimed=cameras(row.head,aim).map(cam=>trace(cam,parts,box,faces));
  assert(aimed.every(e=>e.hits>0));
  return {step:shot.step,phase:row.game.phase,fixed,aimed};
}

// As for the R494 replay, animate once after each completed 60 Hz body
// step. The hand-rest observer may be called several times at one step.
// Use the original stored controls' recipe, not a game state from a photo.
export function inspect(lab,actors,faces,dir,mode){
  const {record,data:v}=get(dir,'observations');
  eq([record,v.mode,v.eye],[pins[mode].observations,mode,size]);
  const marks=new Map(),rows=[];
  for(const shot of v.shots){
    const r=v.log[shot.index];
    if(r.phase==='night'&&r.actors[2].awake&&(r.game.phase==='free'||(shot.step===2206&&mode==='early')))
      marks.set(shot.step,{shot,r});
  }
  eq(marks.size,mode==='early'?13:8);
  const build=lab.api.makeHands;
  let game,n=0;
  const observe=()=>{
    const s=game?.session;if(!s||game.body.state.steps===n)return;
    eq(game.body.state.steps,++n);
    const at=[0,1,2].map(i=>s.creature(i,1)),k=at[2].heard;
    actors.step(at,k<0?null:[nav.x[k],nav.y[k]]);
    const m=marks.get(n);if(!m)return;
    eq([game.body.state.phase,s.over,s.night.t],[m.r.game.phase,false,m.r.t]);
    rows.push(sample(game,actors,m.shot,m.r,faces));
  };
  const makeHands=o=>{
    assert(!game);game=o.game;
    const hands=build(o);
    return {...hands,rest(...args){const h=hands.rest(...args);observe();return h;}};
  };
  actors.reset();
  const {r}=trial({...lab,api:{...lab.api,makeHands}},{wait:pair[mode].wait});observe();
  eq(n,r.end[0]);eq(rows.map(row=>row.step),[...marks.keys()]);
  compare(JSON.parse(JSON.stringify(r.beats)),v.beats,mode);
  if(mode==='early')assert(rows.at(-1).fixed.every(s=>s.clear>0));
  return {mode,rows,digest:hash(rows)};
}
// Both visits share some locations. These are counts of observations,
// not different player positions or a duration. The centred alternative
// is only a change of optical axis and eye separation direction.
export function checkSight(visits){
  const cupboard=map.furn.find(f=>f.id===map.hides[7].obj);
  eq([cupboard.id,cupboard.room],['cupboard_w','corridor']);
  const volume=new T.Box3(new T.Vector3(cupboard.x0,0,cupboard.y0),
    new T.Vector3(cupboard.x1,cupboard.h,cupboard.y1)).expandByScalar(1e-5);
  const tally=()=>({outside:0,dock_plaster:0,corridor_plaster:0,corridor_wood:0,rays:0});
  const total={fixed:tally(),aimed:tally()};
  for(const {mode,rows} of visits){
    const approach=rows.filter(r=>r.phase==='free');
    eq(approach.length,mode==='early'?12:8);
    for(const {step,...row} of approach){
      const wall=step<=1965?'dock_plaster':step<2076?'corridor_plaster':'corridor_wood';
      for(const k of ['fixed','aimed']){
        const off=k==='fixed'&&step>1965&&step<=2106;
        eq(row[k].length,2);
        for(const e of row[k]){
          eq(e.clear,0);
          if(off){
            eq([e.outside,e.hits,e.extent,e.egg],[true,0,null,0]);continue;
          }
          assert(!e.outside&&e.hits>0&&e.leastGap>0);
          eq(e.blockers,{[wall]:e.hits});
          if(wall==='corridor_wood')
            for(const p of e.extent)assert(volume.containsPoint(new T.Vector3(...p)));
          total[k].rays+=e.hits;
        }
        total[k][off?'outside':wall]++;
      }
    }
  }
  const hidden=visits.flatMap(v=>v.rows).filter(r=>r.phase==='hidden');
  eq(hidden.map(r=>r.step),[2206]);
  total.hidden=hidden[0].fixed.map(({hits,clear})=>{eq(clear,hits);return clear;});
  eq(total,{fixed:{outside:7,dock_plaster:5,corridor_plaster:0,corridor_wood:8,rays:15082},
    aimed:{outside:0,dock_plaster:5,corridor_plaster:3,corridor_wood:12,rays:13957},hidden:[1924,1961]});
  return total;
}
export async function study(early,late){
  const lab=await engine(),{buildCreatures}=await import('../../src/creatures/standins.js');
  const {files,faces}=await walls();
  const visits=[early,late].map((dir,i)=>inspect(lab,buildCreatures(map,rules),faces,dir,i?'late':'early'));
  return {files,visits,total:checkSight(visits)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);
  console.log('Sight',JSON.stringify(await study(...process.argv.slice(2))));
}
