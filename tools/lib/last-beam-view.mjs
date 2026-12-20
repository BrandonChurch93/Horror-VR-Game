// R478. Recover the view from the camera actually used for the game.
// A rules distance is not a screen distance. Even a draw call by itself
// says nothing about whether geometry is in frame, occluded or legible.
import assert from 'node:assert/strict';
import {Matrix4,Vector4,Euler} from 'three';
import {size} from './locker-night.mjs';

const eq=assert.deepEqual,deg=180/Math.PI;
const round=x=>+x.toFixed(6);
const matrix=a=>{
  assert(a.length===16&&a.every(Number.isFinite));
  return new Matrix4().fromArray(a);
};
function close(a,b,tol=1e-9){
  assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<tol,a+' != '+b);
}
function match(a,b,tol){
  eq(a.length,b.length);
  a.forEach((v,i)=>close(v,b[i],tol));
}
export function inWindow(dom,label){
  eq([dom?.text,dom?.visible],[label,true]);
  const [x,y,u,v]=dom.rect;
  assert(x>=0&&y>=0&&x<u&&y<v&&u<=size.width&&v<=size.height);
}
export function project(f,r,hand){
  const {rig,traces}=r,v=f.view;
  const camera=matrix(v.view),projection=matrix(v.projection);
  const {near,far}=v;
  assert(near>0&&far>near);
  const height=near*Math.tan(hand.fov/2/deg),width=height*size.width/size.height;
  match(projection.elements,new Matrix4().makePerspective(-width,width,height,-height,near,far).elements);
  match(camera.clone().invert().elements.slice(12,15),v.eye);
  if(f.phase==='night'){
    // Zero interpolation reads the prior position, but the new look.
    const t=traces[f.body-1],b=traces[f.body-2];
    eq([t[0],t[6],t[7],t[8],f.screen.black],[f.body,'free',f.torch,false,0]);
    match(v.eye,[b[1],b[3],b[2]]);
    const local=new Matrix4().makeRotationFromEuler(new Euler(t[5],t[4],0,'YXZ')).setPosition(...v.eye);
    match(camera.elements,local.invert().elements);
  }
  const names=['left','right','bottom','top','near','far'];
  const dots=new Vector4(),n=rig.parts.length;
  eq([v.matrices.length,v.calls.length],[n,n]);
  assert(v.calls.every(x=>Number.isInteger(x)&&x>=0));
  const parts=rig.parts.map((part,i)=>{
    const a=part.vertices,m=camera.clone().multiply(matrix(v.matrices[i]));
    assert(a.length>0&&a.length%3===0&&a.every(Number.isFinite));
    // If a clipping plane excludes every vertex, it excludes every
    // triangle too. Do not infer the converse from just the vertices.
    const plane=names.map(()=>-Infinity);
    let inside=0,min=Infinity,max=-Infinity;
    for(let j=0;j<a.length;j+=3){
      dots.set(a[j],a[j+1],a[j+2],1).applyMatrix4(m);
      min=Math.min(min,-dots.z);max=Math.max(max,-dots.z);
      const {x,y,z,w}=dots.applyMatrix4(projection);
      const signed=[w+x,w-x,w+y,w-y,w+z,w-z];
      if(Math.min(...signed)>=0)inside++;
      for(let k=0;k<6;k++)plane[k]=Math.max(plane[k],signed[k]);
    }
    const {x,y,z}=dots.set(0,0,0,1).applyMatrix4(m);
    const pixel=dots.applyMatrix4(projection);
    return {i,calls:v.calls[i],clip:names.filter((_,k)=>plane[k]<-1e-6),inside,count:a.length/3,
      depth:[round(min),round(max)],bearing:round(Math.atan2(x,-z)*deg),range:round(Math.hypot(x,z)),
      xy:-z>=near?[round((1+pixel.x/pixel.w)*size.width/2),round((1-pixel.y/pixel.w)*size.height/2)]:null};
  });
  const sum=k=>parts.reduce((s,p)=>s+p[k],0);
  return {name:f.name,t:f.t,body:f.body,shown:v.shown,calls:sum('calls'),inside:sum('inside'),
    count:sum('count'),excluded:parts.every(o=>o.clip.length>0),
    behind:parts.every(o=>o.depth[1]<0),head:parts[rig.head],bulb:parts[rig.bulb]};
}

// Independent assembly of the links on their rail, using dimensions
// from the earlier QA 1 proof. The marker cannot prove that they fell.
export function chain(frame,age,{map,rules}){
  const p=frame.links;
  const door=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const interval=rules.stage.dawn.doors*60;
  const e=Math.min(1,Math.max(0,(age/interval-.3)/.4))**2;
  const y=1.15-e*1.1,x=(door[0]+door[2])/2,z=door[3]-map.wall-.06;
  eq([p.group,p.visible,p.m.length],[true,true,160]);
  match(p.at,[x,y,z]);close(p.rx,1.3*e);
  const rail=new Matrix4().makeRotationX(1.3*e).setPosition(x,y,z);
  for(let i=0;i<10;i++){
    const lock=i===9;
    const local=new Matrix4().makeRotationZ(lock?0:.6*(i%2))
      .setPosition(lock?0:.17*(i-4),lock?-.3:-.18*Math.sin(i*Math.PI/8),0);
    const scale=new Matrix4().makeScale(.16,lock?.2:.07,lock?.09:.07);
    const world=rail.clone().multiply(local).multiply(scale);
    match(p.m.slice(i*16,i*16+16),world.elements.map(Math.fround),1e-6);
  }
  return [age,round(y),round(p.m[157]),round(p.rx)];
}
