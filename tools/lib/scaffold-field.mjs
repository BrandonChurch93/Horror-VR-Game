// R601. A headset can turn away from the fixed front of H13.
// Intersect the actual game shell, not a view rectangle carried by the head.
// Independently check the local cloth in front of the projected head.
// node tools/lib/scaffold-field.mjs CROSS_DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {makeHide} from '../../src/xr/hide.js';
import {makeBody} from '../../src/game/body.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {map,nav,world,rules,hash,sha} from './listener-walk.mjs';
import {opacity} from './van-xr-pane.mjs';
import {bucket} from './van-xr-motion.mjs';
import {camera} from './amphora-sight.mjs';
import {load} from './passage-live.mjs';
import {room,original} from './slat-live.mjs';
import {grid} from './slat-check.mjs';

const eq=assert.deepStrictEqual,n=640;
const cast=new T.Raycaster(),uv=new T.Vector2(),point=new T.Vector3();
const spot=map.hides[12],windowSpec=rules.stage.hide;
eq([spot.code,spot.kind,spot.obj,windowSpec.byKind,windowSpec.dim],['H13','soft','scaffold',false,.25]);
const sum=xs=>xs.reduce((a,b)=>a+b,0);

// Same lower bound as R600. The walking neck could point straight down.
// For a positive-y ray, any front face below this bound is in front of
// the head. Don't claim a miss means the rest of the room is clear.
function patrolFloor(){
  const rig=buildCreatures(map,rules).rigs[0],head=rig.shapes.find(s=>s.name==='head');
  eq(head.on,rig.head);eq([head.at,head.ball],[[0,0,0],[.13,.2,.15]]);
  const floor=rig.body.position.y+rig.neck.position.y*Math.cos(.08)*Math.cos(.03)
    -rig.head.position.length()-Math.max(...head.ball);
  assert(Math.abs(floor-2.1159702629892934)<1e-9);
  return floor;
}

// Group consecutive faces to avoid testing every single triangle at every pixel.
export async function fixed(v){
  const data=read('public/'+room),floor=patrolFloor();
  eq([v.eye,v.query.seed,sha(data),v.requests.filter(r=>r.key===room).map(r=>[r.hash,r.status,r.n])],
    [n,24,original,[[original,200,data.length]]]);
  const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'');
  scene.updateMatrixWorld(true);
  const f=map.furn.find(o=>o.id===spot.obj),A=new T.Vector3(f.x0,0,f.y0),B=new T.Vector3(f.x1,floor,f.y1);
  const bound=new T.Box3(A,B).expandByScalar(.03),batches=[];
  scene.traverse(o=>{
    if(!o.isMesh||!/^sculpture_(cloth|boards|steel)$/.test(o.name))return;
    const g=o.geometry,part=o.name.slice(10),p=g.attributes.position;
    const pts=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld));
    const at=i=>pts[g.index?g.index.getX(i):i];
    let group;
    for(let i=0;i<(g.index?.count??p.count);i+=3){
      const tri=[at(i),at(i+1),at(i+2)],bb=new T.Box3().setFromPoints(tri);
      if(!bb.intersectsBox(bound))continue;
      if(!group||group.list.length===32){
        group={part,box:new T.Box3(),list:[]};batches.push(group);
      }
      group.box.union(bb);group.list.push({tri,bb});
    }
  });
  eq(sum(batches.map(g=>g.list.length)),10668);
  const shell=makeHide({scene:new T.Scene(),view:()=>({...windowSpec,fov:rules.hand.fov})});
  // The body translates the map's look point to lx/lz. A plain
  // map record here would aim the front at the exit instead.
  const free=new Uint8Array(read('data/free.u8'));
  const h=makeBody({map,rules,nav,free,sight:world.sight}).hides[12];
  eq([h.code,h.lx,h.lz],['H13',...spot.look]);
  shell.frame({spot:h,eye:rules.hand.eye});
  shell.mesh.updateMatrixWorld(true);
  eq([shell.mesh.material.depthTest,shell.mesh.visible,shell.state.side],[false,true,null]);
  const {look,...state}=shell.state;
  const classify=ray=>{
    assert(ray.direction.y>0&&ray.origin.y<floor);
    let max=(floor-ray.origin.y)/ray.direction.y,part=null;
    for(const group of batches){
      if(!ray.intersectsBox(group.box))continue;
      for(const face of group.list){
        if(!ray.intersectsBox(face.bb)||!ray.intersectTriangle(...face.tri,true,point))continue;
        const d=ray.origin.distanceTo(point);
        if(d>.05&&d<max){max=d;part=group.part;}
      }
    }
    return part;
  };
  return {state,look,shell,classify};
}

export async function field(v,dir,s,env){
  const r=v.log[s.index],{shell,state,look,classify}=env;
  const {look:face,...rest}=r.hide;eq(rest,state);assert(Math.abs(face*Math.PI/180-look)<1e-9);
  eq([r.phase,r.game.phase,r.player.hidden,r.actors[0].mode,r.actors[0].awake,r.actors[0].lit,
      r.figures[0].shown,r.torch.on,r.tabletState,r.veil.dark,r.veil.cut,r.catch,r.views],
    ['night','hidden','H13','patrol',true,false,true,false,false,0,0,null,2]);
  assert(r.figures[0].at[1]>=0);eq(s.frames.map(f=>f.mask),[false,true,false]);
  const {rgb:[a,b],primary,shifts}=await grid(dir,s,n);
  const eyes=[0,1].map(e=>{
    const cam=camera(r,e),from=cam.position.toArray(),zones=[0,0,0],high=[0,0,0],hits=[{},{},{}];
    let prev=-1;
    for(const [start,len] of s.head[e]){
      assert(len>0&&start>prev&&start+len<=n*n);prev=start+len-1;
      for(let i=start;i<start+len;i++){
        const x=i%n,y=Math.floor(i/n),k=3*((2*y+e)*n+x);
        cast.setFromCamera(uv.set(2*(x+.5)/n-1,1-2*(y+.5)/n),cam);
        const ray=cast.ray,alpha=opacity(shell.mesh,from,ray.at(10,point).toArray());
        const j=['pane','edge','black'].indexOf(bucket(alpha));assert(j>=0);zones[j]++;
        const d=Math.abs(a[k]+a[k+1]+a[k+2]-b[k]-b[k+1]-b[k+2]);
        high[j]+=+(d>9);
        const part=classify(ray)??'unknown';
        hits[j][part]=(hits[j][part]??0)+1;
      }
    }
    eq(hits.map(t=>sum(Object.values(t))),zones);
    const p=primary[e];
    return {projected:sum(zones),zones,high,hits,blocks:p.changed,mean:p.meanDifference,
      pass:p.clears,alignments:shifts[e].originsClearing};
  });
  return {t:r.t,step:s.step,yaw:r.head.yaw,face,eyes,both:eyes.every(o=>o.pass)};
}

// Reproduce R600 at the first three marks using a different projection,
// triangle enumeration and the game shell's actual interpolated alpha.
export async function forward(dir){
  const {v,visit,plan}=load(dir,'cross');
  eq(visit,'923d72c9ea9a4e90d741d4a0f73f1b31474bd5c50242db69874f10a92fc2179e');
  const env=await fixed(v),shots=v.shots.filter(s=>s.step>=plan.labels.patrol);
  eq(shots.length,11);
  const results=[];
  for(const s of shots.slice(0,3))results.push(await field(v,dir,s,env));
  eq(results.map(r=>[r.t,r.eyes.map(e=>[e.zones[0],e.hits[0].cloth,e.high[0]])]),
    [[57,[[274,266,3],[273,273,0]]],[58,[[399,399,0],[398,398,0]]],[59,[[664,664,0],[644,644,0]]]]);
  for(const r of results)for(const e of r.eyes)eq(e.zones.slice(1),[0,0]);
  for(const s of shots.slice(3))eq(s.head,[[],[]]);
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...more]=process.argv.slice(2);eq(more,[]);
  const rows=await forward(dir);
  console.log('Centre aperture',JSON.stringify(rows),hash(rows));
}
