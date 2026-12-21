// R542. Is the missing Listener actually behind something? Reproduce
// both eye masks, then ask what lies in front of the animated meshes.
// node tools/lib/storage-turn-rack.mjs NEW.json TURN_REPORT TURN_DIR
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,statfsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {openSession} from '../../src/game/session.js';
import {sha,map,rules,sim,nav} from './listener-walk.mjs';
import {open,pixels} from './storage-cover-check.mjs';
import {walls} from './cupboard-sight.mjs';
import {span,pieces} from './van-xr-motion.mjs';
import {size} from './xr-cover-field.mjs';

const eq=assert.deepEqual,n=640,rad=T.MathUtils.degToRad;
const steps=[7860,7875,7882,7890];
function eye(head,index){
  const c=new T.PerspectiveCamera(90,1,.05,140);
  assert(Math.abs(head.eyesApart-.063)<1e-6);
  c.position.copy(head);c.rotation.set(rad(head.pitch),rad(head.yaw),rad(head.roll),'YXZ');
  c.translateX((index-.5)*head.eyesApart);c.updateMatrixWorld(true);
  return c;
}
function projection(c,m,runs){
  const inv=m.matrixWorld.clone().invert(),lens=inv.clone().multiply(c.matrixWorld).multiply(c.projectionMatrixInverse);
  const o=c.position.clone().applyMatrix4(inv),d=new T.Vector3(),hits=[],k=o.lengthSq()-1;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    d.set(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(lens).sub(o);
    const b=o.dot(d);
    if(b<0&&b*b>=d.lengthSq()*k)hits.push(y*n+x);
  }
  const stored=runs.flatMap(([start,len])=>Array.from({length:len},(_,i)=>start+i));
  eq(hits.length,stored.length,'analytic head area');
  for(let i=0;i<hits.length;i++)eq(hits[i],stored[i],'analytic head at '+i);
  return hits.length;
}
function obstruction(c,rig,faces,rack){
  const targets=pieces(rig),objects=[...targets.keys()],box=new T.Box3().setFromObject(rig.root,true);
  const bounds=new T.Box3(),region=box.clone().expandByPoint(c.position).expandByScalar(1e-6);
  const possible=faces.filter(f=>f.box.intersectsBox(region));
  const ray=new T.Raycaster(),uv=new T.Vector2(),q=new T.Vector3(),nearest=new T.Vector3();
  const forward=c.getWorldDirection(new T.Vector3());
  // span bounds vertices on a 320 grid. Use both children of each
  // cell, casting new rays at 640, not replicating any 320 result.
  eq(n,2*size);
  const [x0,x1,y0,y1]=span(box,c);
  const blockers={};let silhouette=0,clear=0,head=0,clearHead=0,closest=null;
  for(let y=2*y0;y<2*(y1+1);y++)for(let x=2*x0;x<2*(x1+1);x++){
    ray.setFromCamera(uv.set(2*(x+.5)/n-1,1-2*(y+.5)/n),c);
    const target=ray.intersectObjects(objects,false)[0];
    if(!target)continue;
    const isHead=target.object===rig.head;
    const r=ray.ray,scale=r.direction.dot(forward);
    assert(target.distance*scale>c.near&&target.distance*scale<c.far);
    silhouette++;head+=+isHead;
    let before=target.distance-1e-6,key=null;
    for(const f of possible){
      if(!r.intersectsBox(f.box)||!r.intersectTriangle(f.a,f.b,f.c,true,q))continue;
      const t=q.distanceTo(r.origin);
      if(t*scale>c.near&&t<before){key=f.name;before=t;nearest.copy(q);}
    }
    if(key){
      if(key==='storage_metal'&&rack.containsPoint(nearest))key+=':rack_n3';
      bounds.expandByPoint(nearest);blockers[key]=(blockers[key]??0)+1;
      closest=Math.min(closest??Infinity,target.distance-before);
    }else{clear++;clearHead+=+isHead;}
  }
  eq(silhouette,clear+Object.values(blockers).reduce((a,b)=>a+b,0));
  const extent=bounds.isEmpty()?null:[bounds.min.toArray(),bounds.max.toArray()];
  return {silhouette,clear,head,clearHead,blockers,extent,closest};
}
async function test(report,dir){
  const {v,id}=open(dir),audit=JSON.parse(read(report)),r=audit.results[2];
  eq([r.id,v.completed,v.lookBack,v.plan.who,v.plan.seed],[id,true,true,2,666]);
  const {files,faces}=await walls(),ref=JSON.parse(read('data/rooms.json')).storage;
  const sha256='c3f31d4edf7b93c977514d43734badffe5b82b11554f127938a9ca5643d58db0';
  eq(files.storage.sha,sha256);
  eq(v.requests.filter(r=>r.key===ref.file).map(r=>[r.hash,r.n,r.status]),[[sha256,ref.bytes,200]]);
  const wall=faces.filter(f=>f.name.startsWith('storage_'));
  eq(wall.length,files.storage.faces);
  const f=map.furn.find(f=>f.room==='storage'&&f.id==='rack_n3');
  eq([f.kind,f.x0,f.x1,f.y0,f.y1,f.h],['rack',25.4,26.2,1.4,3.6,2.4]);
  const rack=new T.Box3(new T.Vector3(f.x0,0,f.y0),new T.Vector3(f.x1,f.h,f.y1)).expandByScalar(.00001);
  const rows=v.history.rules,state={crouch:false};let cursor=0;
  const body={state,start(){},step(){},human(){
    const r=rows[cursor++];[state.x,state.z]=r.pos;return structuredClone(r.input);
  }};
  const s=openSession({sim,nav,map,rules,seed:v.plan.seed,body,source:{read(){}}});
  const actors=buildCreatures(map,rules),rig=actors.rigs[2],observed=[];
  actors.reset();
  for(let k=1;k<=steps.at(-1);k++){
    s.step();
    if(k%v.plan.period===1)eq([s.night.t,s.night.posOf(s.night.C[2])],[rows[cursor-1].t,rows[cursor-1].at]);
    const poses=a=>[0,1,2].map(i=>s.creature(i,a));
    const at=poses(1),t=at[2].heard;actors.step(at,t<0?null:[nav.x[t],nav.y[t]]);
    if(!steps.includes(k))continue;
    actors.place(poses(0));actors.group.updateMatrixWorld(true);
    const shot=v.shots.find(o=>o.step===k),a=v.history.packets[shot.index],m=r.frames.find(f=>f.step===k);
    eq([a.clock,a.drawn.shown,a.drawn.at,a.prompt,s.over],[k,true,rig.root.position.toArray().map(x=>+x.toFixed(2)),null,false]);
    const [all,off,again]=await pixels(dir,shot);
    assert(all.equals(again));
    const eyes=[0,1].map(i=>{
      const c=eye(a.head,i),projected=projection(c,rig.head,shot.headPixels[i]);
      const counts=obstruction(c,rig,wall,rack);
      eq(projected,m.view.eyes[i].projected);
      assert(projected&&counts.head&&counts.silhouette);
      return {projected,...counts,changed:m.pixels[i],headChanged:m.view.eyes[i].head};
    });
    const item={k,at:a.drawn.at,identicalWithoutActor:all.equals(off),eyes};observed.push(item);
    console.log('RAYS',JSON.stringify(item));
  }
  eq(observed.map(a=>a.k),steps);
  for(const item of observed)for(const a of item.eyes){
    const blank=item.k===7875;
    eq(item.identicalWithoutActor,blank);
    eq([a.clear===0,a.clearHead===0,a.changed===0,a.headChanged===0],[blank,blank,blank,blank]);
    if(blank)eq(a.blockers,{'storage_metal:rack_n3':a.silhouette});
    if(item.k===7882)assert(a.clearHead<a.head);
  }
  return {id,report:sha(read(report)),room:files.storage,updates:cursor,observed};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dest,report,dir]=process.argv.slice(2);eq(dirname(resolve(dest)),resolve('out/work'));
  const bytes=Buffer.from(JSON.stringify(await test(report,dir))+'\n'),st=statfsSync('.');
  assert(st.bavail*st.bsize-bytes.length>2101248*1024);
  writeFileSync(dest,bytes,{flag:'wx',flush:true});assert(read(dest).equals(bytes));
  console.log('RACK',sha(bytes));
}
