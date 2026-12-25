// R508. Why is no Listener visible from H17? Check all nine meshes
// against fixed opaque room triangles at the recorded pixel centres.
// node tools/lib/sarcophagus-occlusion.mjs HUSH
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {map,nav,rules,sha,hash} from './listener-walk.mjs';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {pieces} from './van-xr-motion.mjs';
import {trace} from './cupboard-sight.mjs';
import {record} from './egress-read.mjs';
import {route} from './sarcophagus-route.mjs';
import {compare} from './sarcophagus-replay.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {size} from './xr-cover-field.mjs';

const eq=assert.deepEqual,rad=T.MathUtils.degToRad;
export async function opaque(v){
  const room=JSON.parse(read('data/rooms.json')).antiq;
  const bytes=read('public/'+room.file),stamp=sha(bytes);
  eq([stamp,bytes.length],[room.sha256,room.bytes]);
  eq(v.requests.filter(r=>r.key===room.file).map(r=>[r.hash,r.n,r.status]),[[stamp,bytes.length,200]]);
  const meta=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  eq([meta.textures,meta.images,meta.buffers.map(b=>b.uri)],[undefined,undefined,[undefined]]);
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
  scene.updateMatrixWorld(true);
  const seen=[],faces=[];
  scene.traverse(m=>{
    if(!m.isMesh)return;
    const name=m.name;seen.push(name);
    // rooms.js draws the glass separately, with no depth write. Use
    // front faces only. Never infer a blocked view from the floor plan.
    if(name==='antiq_case')return;
    assert(/^antiq_(floor|metal|wood|plaster)$/.test(name));
    const pos=m.geometry.getAttribute('position'),ix=m.geometry.index;
    eq(ix.count%3,0);
    const points=Array.from({length:pos.count},(_,j)=>new T.Vector3().fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld));
    for(let i=0;i<ix.count;i+=3){
      const [a,b,c]=[0,1,2].map(j=>points[ix.getX(i+j)]);
      faces.push({a,b,c,name,box:new T.Box3().setFromPoints([a,b,c])});
    }
  });
  eq(seen.sort(),['antiq_case','antiq_floor','antiq_metal','antiq_plaster','antiq_wood']);
  return {stamp,faces};
}

function measure(r,shot,rig,faces){
  const parts=pieces(rig),box=new T.Box3().setFromObject(rig.root,true);
  eq([r.figures[2].shown,r.figures[2].at],[true,rig.root.position.toArray().map(x=>+x.toFixed(2))]);
  const {pitch,yaw,roll,eyesApart}=r.head;
  assert(Math.abs(eyesApart-.063)<1e-6);
  return [0,1].map(i=>{
    const c=new T.PerspectiveCamera(90,1,.05,140);
    c.position.copy(r.head);c.rotation.set(rad(pitch),rad(yaw),rad(roll),'YXZ');
    c.translateX((i-.5)*eyesApart);c.updateMatrixWorld(true);
    // Reproduce the complete analytic head mask, not just its size.
    const inv=rig.head.matrixWorld.clone().invert();
    const m=inv.clone().multiply(c.matrixWorld).multiply(c.projectionMatrixInverse);
    const o=c.position.clone().applyMatrix4(inv),k=o.lengthSq()-1,d=new T.Vector3(),hits=[];
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      d.set(2*(x+.5)/size-1,1-2*(y+.5)/size,.5).applyMatrix4(m).sub(o);
      const b=o.dot(d);
      if(b<0&&b*b>=d.lengthSq()*k)hits.push(y*size+x);
    }
    eq(hits,shot.head[i].flatMap(([a,n])=>Array.from({length:n},(_,j)=>a+j)));
    const seen=trace(c,parts,box,faces),alone=trace(c,parts,box,[]);
    eq([seen.hits,alone.clear],[alone.hits,alone.hits]);
    return {head:hits.length,...seen};
  });
}

export async function inspect(dir){
  const {record:visit,data:v}=record(dir),p=route('hush');
  eq([v.mode,v.commands,v.eye,size],['hush',p.commands,320,320]);
  const env=await engine(),{buildCreatures}=await import('../../src/creatures/standins.js');
  const actors=buildCreatures(map,rules),{stamp,faces}=await opaque(v);
  const marks=new Map(),observed=[];
  for(const shot of v.shots){
    const r=v.log[shot.index],k=r.game.steps;
    if(k!==7684&&r.game.phase!=='hidden')continue;
    eq([k,shot.label,r.actors[2].mode],[shot.step,'step-'+k,'patrol']);
    const [normal,missing,again]=await unpack(shot,x=>read(dir+'/'+x),size);
    assert(normal.equals(again));eq(normal.equals(missing),k!==7684);
    marks.set(k,{r,shot});
  }
  eq([...marks.keys()],[7684,8341,8342,8350,8359,8401,8641]);
  let game,last=0;
  function observe(){
    const s=game?.session,k=game?.body.state.steps;
    if(!s||k===last)return;
    eq(k,++last);
    const poses=a=>[0,1,2].map(i=>s.creature(i,a));
    const at=poses(1),t=at[2].heard;
    actors.step(at,t<0?null:[nav.x[t],nav.y[t]]);
    if(!marks.has(k))return;
    const {r,shot}=marks.get(k);
    eq([s.over,s.night.t,game.body.state.phase],[false,r.t,r.game.phase]);
    actors.place(poses(0));actors.group.updateMatrixWorld(true);
    const eyes=measure(r,shot,actors.rigs[2],faces);
    observed.push({k,room:r.actors[2].room,eyes});
  }
  function makeHands(o){
    assert(!game);game=o.game;const hands=env.api.makeHands(o);
    return {...hands,rest(...args){const x=hands.rest(...args);observe();return x;}};
  }
  actors.reset();
  const session=follow({...env,api:{...env.api,makeHands}},p.payload.rows);
  observe(); // The final body step has no following hand sample.
  const replay=compare(session,v);
  eq(observed.map(b=>b.k),[...marks.keys()]);
  // The positive control must be fully clear of this room's fixed
  // geometry. Each eye must also see a nonempty silhouette *before*
  // the wall test. Zero rays (e.g. a turn away) is not an obstruction.
  for(const {k,eyes} of observed)for(const e of eyes){
    assert(!e.outside&&e.hits>0);
    if(k===7684){
      eq(e.clear,e.hits);eq(e.blockers,{});
    }else{
      eq(e.clear,0);eq(e.blockers,{antiq_plaster:e.hits});
      assert(e.leastGap>0);
    }
  }
  return {visit,room:stamp,triangles:faces.length,decisions:replay.decisions,observed};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const result=await inspect(dir);
  for(const sample of result.observed)console.log('Rays',JSON.stringify(sample));
  console.log('Occlusion',JSON.stringify({...result,observed:hash(result.observed)}));
}
