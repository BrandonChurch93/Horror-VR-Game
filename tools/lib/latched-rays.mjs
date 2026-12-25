// R703. Rebuild the Statue from the controller replay. The emulated
// headset supplies the lenses, real head centre and projected ray runs,
// not a mesh transform. Compare all three before testing any wall.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Ray,FrontSide,BackSide,DoubleSide} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {hz,rules,map,nav,hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {projection} from './diorama-eyes.mjs';
import {progress} from './catch-poses.mjs';
import {hit} from './latched-live.mjs';
import {program} from './latched-run.mjs';
import {planes} from './latched-wall.mjs';

const eq=assert.deepStrictEqual,n=640,C=rules.stage.catch;
const V=(...a)=>new Vector3(...a),M=a=>new Matrix4().fromArray(a);
const round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<2e-8,a+' vs '+b);
const file='public/rooms/office.glb';
const target='5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b';
const ids={steel:{a:[1096,1097],b:[]},plaster:{
  a:[...Array.from({length:8},(_,i)=>48+i),...Array.from({length:20},(_,i)=>486+i)],b:[64,65]}};

export async function motion(){
  const p=program(),{api}=await engine(),cast=buildCreatures(map,rules);
  cast.reset();
  let game,at,steps=0;
  const ref=await leaveGallery({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(a){
      f.frame(a);
      if(game)return;
      game=o.game;
      const b=game.body.state,s=game.session,step=s.step;
      eq(b.steps,0);
      s.step=()=>{
        step();eq(b.steps,++steps);
        at=[0,1,2].map(i=>s.creature(i,1));
        const j=at[2].heard;
        cast.step(at,j<0?null:[nav.x[j],nav.y[j]],b.phase==='free'?[b.x,b.eye,b.z]:null);
      };
    }};
  }},{...p,commands:hash(p.rows)});
  const {root,head,shapes}=cast.rigs[0],b=game.body.state,pose=cast.contactPose();
  eq([steps,ref.summary.body,b.phase,b.hidden,b.x,b.z,pose],
    [hit,'d90861dd0543309a238d49f6f677450949dd79aec4bbb1aa2a9b58a7ee115ad5','hidden',21,21.2,39.5,null]);
  const shape=shapes.find(q=>q.on===head),radii=shape.ball;
  eq([shape.at,radii],[[0,0,0],[.13,.2,.15]]);
  const flat=game.body.view(0,steps/hz).pos,from=[at[0].x,at[0].z],cm=from.map(x=>+x.toFixed(2));
  const angle=([x,z])=>Math.atan2(flat[0]-x,flat[2]-z);
  // The rule and lunge keep the unrounded origin. Only the XR turn
  // uses the public, centimetre-rounded report of where it started.
  const yaw=angle(cm),inverse=new Matrix4().makeRotationY(yaw).setPosition(...flat).invert();
  const frames=[];
  for(let age=0;age<=(C.turn+C.face)*hz;age++){
    const t=age/hz,{u,lit,shake}=progress(0,t);
    if(age)cast.step(at.map((q,j)=>({...q,vx:0,vz:0,...(j?{}:{lit})})),null);
    cast.place(at);
    cast.lunge(0,from,flat,angle(from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn),pose);
    const w=Math.min(1,t/C.turn),d=-Math.PI-yaw;
    const look=yaw+Math.atan2(Math.sin(d),Math.cos(d))*w;
    const xr=new Matrix4().makeRotationY(look).setPosition(b.x,rules.hand.eye,b.z);
    root.updateMatrix();
    xr.multiply(inverse).multiply(root.matrix).decompose(root.position,root.quaternion,V());
    cast.group.updateMatrixWorld(true);
    const matrix=head.matrixWorld.toArray(),centre=matrix.slice(12,15);
    const skin=M(matrix).multiply(new Matrix4().makeScale(...radii));
    const halfZ=Math.hypot(...[2,6,10].map(j=>skin.elements[j]));
    frames.push({age,look,lit,u,cm,matrix,centre,inverse:skin.invert(),
      z:[centre[2]-halfZ,centre[2]+halfZ].map(round)});
  }
  eq([frames.length,cm],[85,[22.95,37.86]]);
  return {frames,trace:{from,cm,flat,steps,body:ref.summary.body,poses:hash(frames.map(q=>q.matrix))}};
}

// Use the GLB for vertex and index data, and the actual game for
// material side and depth flags. Do not infer culling from the GLB.
export async function office(wall){
  const bin=readFileSync(file);eq(sha(bin),target);
  const {scene}=await new GLTFLoader().parseAsync(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.length),'');
  scene.updateMatrixWorld(true);
  const faces={back:[],inner:[],outer:[]};
  for(const [name,mesh] of [['plaster','office_plaster'],['steel','office_metal']]){
    const o=scene.getObjectByName(mesh),g=o.geometry,q=wall[name];
    eq([q.transparent,q.depthWrite,q.depthTest],[false,true,true]);
    assert([FrontSide,BackSide,DoubleSide].includes(q.side));
    eq(q.world,o.matrixWorld.toArray());eq(planes(g,name==='steel',assert),ids[name]);
    eq({a:q.a,b:q.b},ids[name]);
    for(const key of ['a','b'])for(const index of q[key]){
      const points=[0,1,2].map(j=>V().fromBufferAttribute(g.attributes.position,g.index.getX(3*index+j)).applyMatrix4(M(q.world)));
      assert(points.every(p=>Math.round(p.z*1000)===(key==='a'?39850:40150)));
      if(q.side===BackSide)points.reverse();
      faces[name==='steel'?'back':key==='a'?'inner':'outer'].push({points,index,cull:q.side!==DoubleSide});
    }
  }
  eq(Object.values(faces).map(a=>a.length),[2,28,2]);
  return faces;
}

// One ray per pixel centre. Store distance in units of z. Cache only
// after proving that every tick used exactly the same lens and pose.
export function lens(eye,faces){
  const o=V().setFromMatrixPosition(M(eye.view)),unproject=M(eye.view).multiply(M(eye.proj).invert());
  const depth=Object.values(faces).map(()=>new Float64Array(n*n));
  const ray=new Ray(o,V()),p=V(),d=ray.direction,local=V(),v=V();
  const keys=Object.keys(faces);
  const cross=group=>{
    let z=Infinity;
    for(const {points:[a,b,c],cull} of group){
      if(ray.intersectTriangle(a,b,c,cull,p))z=Math.min(z,p.z-o.z);
    }
    return z;
  };
  return function measure(frame,spans){
    const inv=frame.inverse;
    local.copy(o).applyMatrix4(inv);
    const outside=local.lengthSq()-1;
    assert(outside>0);
    const blocked=[0,0,0];
    let count=0,clear=0;
    for(const [first,len] of spans)for(let k=first;k<first+len;k++){
      d.set(2*(k%n+.5)/n-1,1-2*(Math.floor(k/n)+.5)/n,.5).applyMatrix4(unproject).sub(o);
      assert(d.z>0);d.divideScalar(d.z);
      // Inverse full bone plus local ellipsoid. Compare first contact
      // with each occluder, not with the centre of a growing head.
      v.addVectors(o,d).applyMatrix4(inv).sub(local);
      const b=-local.dot(v),a=v.lengthSq(),disc=b*b-a*outside;
      assert(b>0&&disc>=0);
      const t=outside/(b+Math.sqrt(disc));
      let visible=true;
      for(let j=0;j<keys.length;j++){
        const z=depth[j][k]||=cross(faces[keys[j]]);
        if(z<t){blocked[j]++;visible=false;}
      }
      clear+=+visible;count++;
    }
    return {count,clear,blocked};
  };
}

export function verifyPose({s,r},frame,e,measure){
  const {age,cm,lit,u,look,centre,matrix}=frame;
  eq([r.catch.steps,r.catch.shown,r.caught.from,r.caught.beam,r.caught.k,r.catch.aim.pitch,r.head.pitch],
    [age,true,cm,lit,+u.toFixed(3),0,0]);
  near(r.head.yaw,-180);near(Math.cos(r.catch.aim.yaw),Math.cos(look));near(Math.sin(r.catch.aim.yaw),Math.sin(look));
  eq(r.catch.head,r.catch.aim.head);centre.forEach((v,i)=>near(v,r.catch.head[i]));
  const spans=projection(matrix,s.draw.eyes[e],e);
  eq(hash(spans),hash(s.head[e]),'head footprint '+age+' '+e);
  return measure(frame,spans);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {trace,frames}=await motion();
  console.log('Rig',JSON.stringify(trace));
  for(const age of [0,6,9,12,17,27,38,42,72,84]){
    const {centre,z}=frames[age];console.log('Pose',age,centre.map(round),z);
  }
}
