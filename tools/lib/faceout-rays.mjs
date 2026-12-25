// R704. Does a clear line in the renderer also clear the physical door?
// One sample per pixel centre in each lens. Evaluate both the exact face
// culling used by the office and two-sided obstruction by the same steel.
import assert from 'node:assert/strict';
import {Box3,Matrix4,Vector3,Ray,FrontSide,BackSide,DoubleSide} from 'three';
import {hash} from './listener-walk.mjs';
import {confirm} from './faceout-track.mjs';
const eq=assert.deepStrictEqual,n=640,V=(...a)=>new Vector3(...a);
const M=a=>new Matrix4().fromArray(a);

// Partition only for speed. Never replace a finite triangle with its box.
// Each leaf tests the faces on both sides and records which side was hit.
function tree(faces){
  const box=new Box3().setFromPoints(faces.flatMap(t=>[t.a,t.b,t.c]));
  if(faces.length<=8)return {box,faces};
  const extent=box.getSize(V()).toArray(),axis=extent.indexOf(Math.max(...extent));
  const mid=Math.floor(faces.length/2),at=t=>t.a.getComponent(axis)+t.b.getComponent(axis)+t.c.getComponent(axis);
  const order=faces.slice().sort((a,b)=>at(a)-at(b));
  return {box,low:tree(order.slice(0,mid)),high:tree(order.slice(mid))};
}
const nearer=(depth,key,z)=>{if(z<depth[key])depth[key]=z;};
function shade(ray,point,{box,faces,low,high},side,depth){
  if(!ray.intersectsBox(box))return;
  if(!faces){
    shade(ray,point,low,side,depth);
    shade(ray,point,high,side,depth);
    return;
  }
  for(const t of faces){
    if(!ray.intersectTriangle(t.a,t.b,t.c,false,point))continue;
    const z=ray.origin.z-point.z;
    nearer(depth,0,z);
    const front=ray.direction.dot(t.getNormal(point))<0;
    if(side===DoubleSide||front===(side===FrontSide))nearer(depth,1,z);
  }
}
const sum=(rgb,i)=>rgb[i]+rgb[i+1]+rgb[i+2];
export function lens(eye,e,groups,wall){
  eq(eye.vp,[n*e,0,n,n]);
  const o=V().setFromMatrixPosition(M(eye.view)),unproject=M(eye.view).multiply(M(eye.proj).invert());
  const ray=new Ray(o,V()),d=ray.direction,point=V(),v=V(),local=V();
  const surfaces=Object.entries(groups).map(([name,faces])=>{
    const side=wall[name==='plaster'?'plaster':'steel'].side;
    assert([FrontSide,BackSide,DoubleSide].includes(side));
    return {name,side,faces,tree:tree(faces),solid:new Float64Array(n*n),drawn:new Float64Array(n*n)};
  });
  eq(surfaces.map(a=>a.name),['front','case','plaster']);
  let checked=0;
  function cache(k){
    for(const s of surfaces){
      const depth=[Infinity,Infinity];
      shade(ray,point,s.tree,s.side,depth);
      if(checked%4096===0){
        const byHand=[Infinity,Infinity];
        for(const {a,b,c} of s.faces){
          if(ray.intersectTriangle(a,b,c,false,point))nearer(byHand,0,o.z-point.z);
          if(s.side===BackSide?ray.intersectTriangle(c,b,a,true,point):
            ray.intersectTriangle(a,b,c,s.side!==DoubleSide,point))nearer(byHand,1,o.z-point.z);
        }
        for(const i of [0,1])assert(depth[i]===byHand[i]||Math.abs(depth[i]-byHand[i])<1e-9);
      }
      [s.solid[k],s.drawn[k]]=depth;
    }
    checked++;
  }
  return (frame,spans,{live,pursuer})=>{
    const inv=frame.inverse;
    local.copy(o).applyMatrix4(inv);
    const outside=local.lengthSq()-1;
    assert(outside>0);
    let count=0,open=0,rendered=0,through=0,strong=0,coveredStrong=0;
    const solid=[0,0,0],drawn=[0,0,0];
    for(const [first,len] of spans)for(let k=first;k<first+len;k++){
      d.set(2*(k%n+.5)/n-1,1-2*(Math.floor(k/n)+.5)/n,.5).applyMatrix4(unproject).sub(o);
      assert(d.z<0);d.divideScalar(-d.z);
      if(!surfaces[0].solid[k])cache(k);
      // Solve first contact with the same analytic head ellipsoid as
      // the projection. A check at the head centre would overcount.
      v.addVectors(o,d).applyMatrix4(inv).sub(local);
      const b=-local.dot(v),a=v.lengthSq(),disc=b*b-a*outside;
      assert(b>0&&disc>=0);
      const dist=outside/(b+Math.sqrt(disc));
      let clear=true,visible=true;
      for(let j=0;j<surfaces.length;j++){
        const surface=surfaces[j];
        if(surface.solid[k]<dist){clear=false;solid[j]++;}
        if(surface.drawn[k]<dist){visible=false;drawn[j]++;}
      }
      const off=3*(k+(Math.floor(k/n)+e)*n);
      const changed=Math.abs(sum(live,off)-sum(pursuer,off))>9;
      // These are model changes *within* the head footprint, not
      // a claim that each overlapping fragment belongs to the face.
      strong+=+changed;
      coveredStrong+=+(changed&&!clear&&visible);
      count++;open+=+clear;rendered+=+visible;through+=+(!clear&&visible);
    }
    eq(through,rendered-open);
    return {count,open,rendered,through,solid,drawn,strong,coveredStrong};
  };
}
export function both(path,motion,groups,film,print=false){
  const {taps,times,eyes,wall}=path,readers=eyes.map((a,e)=>lens(a,e,groups,wall));
  const lines=taps.map((o,i)=>{
    const age=times[i],q=motion.frames[age*4];eq(q.k,age);eq(film[i].age,age);
    const grid=readers.map((read,e)=>{
      const spans=confirm(o,q,e),r=read(q,spans,o.b),expected=film[i].actor.eyes[e];
      eq([r.count,r.strong],[expected.projected,expected.headStrong]);
      return r;
    });
    if(print)console.log('Ray',JSON.stringify([age,...grid]));
    return grid;
  });
  const first=Object.fromEntries(['count','open','rendered','through','strong','coveredStrong'].map(key=>
    [key,[0,1].map(e=>times[lines.findIndex(g=>g[e][key]>0)]??-1)]));
  const totals=Object.fromEntries(Object.keys(first).map(key=>
    [key,[0,1].map(e=>lines.reduce((n,g)=>n+g[e][key],0))]));
  const summary={first,totals,stamp:hash({times,lines})};
  if(print)console.log('Sight',JSON.stringify(summary));
  return {lines,summary};
}
