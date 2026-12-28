// R813. What stood in each eye BEFORE transparent text, glass and
// the opening fade? Read the meshes after vr.frame. Do not run or
// redraw the game for a second eye. No lighting or hardware claims.
// node --max-old-space-size=3900 tools/firstbell-depth.mjs left reach fresh nine14
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../src/xr/numbers.js';
import {hash,sha} from './lib/listener-walk.mjs';
import {fixture} from './lib/postern-fixture.mjs';
import {distances} from './lib/parallax-depth.mjs';
import {size,id} from './crossfire-depth.mjs';
import {observe,fixtures,checks,delta,round} from './firstbell-run.mjs';

const {batches,ray}=await fixture('depth');
const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4();
// Logical mesh names never swap. 'hand: left' works, 'hand: right'
// holds the light. The *physical* sides are read from the setting.
export const features=['hand: left','hand: right','torch'];
const office=['office_floor','office_wood','office_plaster','office_metal','office_glow'];
const flat=list=>list.flatMap(q=>q.faces);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const material=n=>n==='copies: torch metal'?'torch':n||'other';
// Reuse the depth diagrams' material colours only at the display
// stage. Keep original cupboard, prop and room names for every ray.
const paint=k=>k===null?0:id[office.includes(k)?k.replace('office_','hall_'):k]??id.other;

function lenses(cameras){
  eq(cameras.length,2);
  const list=cameras.map((eye,j)=>{
    eq([eye.name,eye.viewport.toArray(),eye.near,eye.far,eye.layers.mask],
      [j?'right':'left',[size*j,0,size,size],.05,140,1]);
    return {view:eye.matrixWorld.toArray(),proj:eye.projectionMatrix.toArray().map(Math.fround)};
  });
  const [l,r]=list.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(Math.abs(l.distanceTo(r)-.063)<1e-6);return list;
}
// Record the actual vertices, not the root matrix or the analytical
// pointer. Cross-check the signed winding used for the raster below.
function shape(o,w,q,shown,index){
  const g=o.geometry,p=g.attributes.position,ix=g.index,light=index===2;
  eq([!!o.isSkinnedMesh,!!o.isInstancedMesh,p.count,ix.count,q.faces.length,Math.sign(w.determinant())],
    light?[false,true,1008,1512,504,1]:[true,false,1362,6480,2160,shown.mirror]);
  if(light){
    eq(o.count,1);
    // Float32 instance placement vs the beam sent to applyView and
    // the anchor measured inside the glove. Independent of the cache.
    const base=V().setFromMatrixPosition(w),beam=shown.beam;
    const front=V(0,0,-1).transformDirection(w);
    const lens=V(0,XR.torch.up,-XR.torch.ahead).applyMatrix4(w);
    const aim=V(...beam.aim).sub(V(...beam.pos)).normalize();
    const [y,x,z]=shown.torch.turn;
    const expected=M().makeRotationFromEuler(new T.Euler(x,y,z,'YXZ')).setPosition(...shown.torch.at);
    assert(expected.elements.every((e,i)=>Math.abs(Math.fround(e)-w.elements[i])<1e-7));
    assert(beam.on&&front.distanceTo(aim)<1e-6);
    assert(base.distanceTo(V(...shown.torch.at))<4e-6&&lens.distanceTo(V(...beam.pos))<4e-6);
    assert(delta(shown.seat,XR.torch.inHand)<1e-7);
  }else{
    assert(!o.frustumCulled);
    if(!index)assert(V().setFromMatrixPosition(w).distanceTo(V(...shown.work))<1e-7);
  }
  const xyz=new Float64Array(3*p.count),v=V();
  for(let i=0;i<p.count;i++)o.getVertexPosition(i,v).applyMatrix4(w).toArray(xyz,i*3);
  assert(xyz.every(Number.isFinite));
  const order=w.determinant()<0?[0,2,1]:[0,1,2];
  for(let i=0;i<ix.count;i++){
    const face=Math.floor(i/3),a=q.faces[face].tri[i%3],j=3*ix.getX(3*face+order[i%3]);
    if(a.x!==xyz[j]||a.y!==xyz[j+1]||a.z!==xyz[j+2])assert.fail('wrong face '+q.name+' '+face);
  }
  return sha(bytes(xyz));
}

function snapshot(c,r,batch,full){
  const {scene,cameras,state:s,game}=c,eyes=lenses(cameras),hands=[],world=[],pose=[];
  eq([s.hide.on,game.tablet.group.visible],[false,false]);
  const insert=(o,name,w,j)=>{
    if(!w.determinant())return;
    const q=batch(o,w,name,j),index=features.indexOf(name);
    if(index<0)world.push(q);
    else{
      assert(!hands[index]);hands[index]=q;
      pose[index]=shape(o,w,q,r.shown,index);
    }
  };
  const w=M();
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||o.isInstancedMesh&&!o.count)return;
    const name=material(o.name),m=o.material;
    if(!full&&!features.includes(name))return;
    if(!m.depthWrite){
      assert(!features.includes(name)&&m.transparent,name);
      return;
    }
    assert(!Array.isArray(m)&&m.depthTest&&m.depthFunc===T.LessEqualDepth&&!m.transparent&&
      m.opacity===1&&m.side===T.FrontSide&&!m.alphaTest&&!m.polygonOffset&&!m.displacementMap&&
      cameras.every(eye=>o.layers.test(eye.layers)),name);
    if(o.isInstancedMesh)for(let j=0;j<o.count;j++){
      o.getMatrixAt(j,w);insert(o,name,w.premultiply(o.matrixWorld),j);
    }
    else insert(o,name,o.matrixWorld,-1);
  });
  eq(hands.map(q=>q.name),features);
  if(full)for(const k of office)eq(world.filter(q=>q.name===k).length,1,k);
  return {hands,world,eyes,pose};
}
// Empty masks do not distinguish the glove below the lens from a
// glove behind the desk. Test all vertices without perspective divide.
function outside(faces,m){
  const a=Array(6).fill(-Infinity),p=new T.Vector4();
  for(const {tri} of faces)for(const v of tri){
    const {x,y,z,w}=p.set(v.x,v.y,v.z,1).applyMatrix4(m);
    a[0]=Math.max(a[0],w+x);a[1]=Math.max(a[1],w-x);
    a[2]=Math.max(a[2],w+y);a[3]=Math.max(a[3],w-y);
    a[4]=Math.max(a[4],w+z);a[5]=Math.max(a[5],w-z);
  }
  assert(a.every(Number.isFinite));
  return ['left','right','bottom','top','near','far'].filter((_,i)=>a[i]<-1e-6);
}
function surface({hands,world},lens){
  const m=M().fromArray(lens.proj).multiply(M().fromArray(lens.view).invert());
  const clip=new T.Frustum().setFromProjectionMatrix(m);
  const all=flat([...world,...hands]);
  const whole=distances(lens,all),{depth,owner,names}=whole;
  const room=distances(lens,flat(world.filter(o=>clip.intersectsBox(o.box))));
  const alone=hands.map(o=>distances(lens,o.faces));
  const mask=Buffer.alloc(size*size),fore=Buffer.alloc(mask.length),z=new Float64Array(mask.length);
  const count=[0,0,0],bounds=[null,null,null],rays=[],points=[[],[],[]];
  const scan=hands.map(o=>({coverage:0,blocked:{},outside:outside(o.faces,m)}));
  const tags=names.map(paint),part=names.map(k=>features.indexOf(k));
  for(let i=0;i<mask.length;i++){
    const k=names[owner[i]],j=part[owner[i]];
    let d=room.depth[i],win=room.names[room.owner[i]];
    for(let a=0;a<3;a++){
      const q=alone[a],v=scan[a];if(!q.owner[i])continue;
      if(q.depth[i]>d){d=q.depth[i];win=features[a];}
      v.coverage++;
      if(a!==j)v.blocked[k]=(v.blocked[k]??0)+1;
    }
    if(win!==k||d!==depth[i])assert.fail('layer disagreement at '+i);
    mask[i]=tags[owner[i]];
    if(j<0)continue;
    count[j]++;points[j].push(i);fore[i]=j+1;z[i]=depth[i];
    const x=i%size,y=Math.floor(i/size),b=bounds[j]??=[size,size,-1,-1];
    b[0]=Math.min(x,b[0]);b[1]=Math.min(y,b[1]);b[2]=Math.max(x,b[2]);b[3]=Math.max(y,b[3]);
  }
  for(const [j,v] of scan.entries()){
    const q=alone[j],name=features[j],hit=points[j];
    eq(v.coverage,count[j]+sum(v.blocked));if(v.outside.length)eq(v.coverage,0);
    if(v.coverage){
      const s=q.owner.findIndex(x=>x!==0);
      rays.push(['solo',...ray(lens,hands[j].faces,s,q.depth[s],name,size)]);
    }
    if(hit.length)for(const s of new Set([hit[0],hit[hit.length>>1],hit.at(-1)]))
      rays.push(['scene',...ray(lens,all,s,depth[s],name,size)]);
  }
  const out={count,bounds,scan,rays,feature:sha(fore),range:sha(bytes(z)),
    mask:sha(mask),depth:sha(bytes(depth))};
  return {mask,depth,out};
}
export const points=[...checks.slice(0,-1),'f19',checks.at(-1)];
export async function inspect(f,key,hand,mode,accept,marks=points){
  const batch=batches(),frames=[],shapes=[],wanted=new Set(marks);let rays=0;
  const run=await observe(f,key,hand,mode,(c,r)=>{
    const full=wanted.delete(r.mark),q=snapshot(c,r,batch,full);
    const pose={mark:r.mark,eyes:hash(q.eyes),mesh:q.pose};
    shapes.push(pose);
    if(!full)return;
    const data=q.eyes.map(l=>surface(q,l)),notes={...pose,step:r.k,advance:r.n,shade:r.shade,
      tip:round(delta(r.shown.end,r.target)*1000),marks:data.map(x=>x.out)};
    for(const m of notes.marks)rays+=m.rays.length;
    frames.push(notes);accept?.({notes,data});
  });
  eq([...wanted],[]);eq(frames.map(d=>d.mark),marks);eq(shapes.length,run.rows.length);
  return {run,shapes,frames,rays,stamp:hash([run.stamp,shapes,frames])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand='left',mode='reach',...keys]=process.argv.slice(2),f=await fixtures();
  for(const key of keys.length?keys:['fresh']){
    const p=await inspect(f,key,hand,mode,({notes:d})=>{
      console.log('Eye',key,d.mark,d.step,d.tip,JSON.stringify(d.marks.map(v=>[
        v.count,v.bounds,v.scan.map(t=>[t.coverage,t.outside,t.blocked]),v.mask.slice(0,7),v.depth.slice(0,7)])));
    });
    console.log('Pass',hand,mode,key,p.stamp,p.run.stamp,hash(p.shapes),p.rays);
  }
}
