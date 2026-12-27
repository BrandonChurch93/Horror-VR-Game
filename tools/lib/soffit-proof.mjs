// R778. Independent check, no calls into the contact solver. In the
// central band of D21 every plaster triangle projects to a segment in
// elevation. Project each translating crockery triangle's six endpoint
// vertices. Their convex hull is its *whole* sweep in that elevation.
// A strict gap in this deliberately conservative view proves separation
// in 3D. A touch still needs a witness on the actual two 3D triangles.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,epsilon=1e-10,cap=.01;
const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
const span=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function hull(points){
  function half(p){
    const h=[];
    for(const t of p){
      while(h.length>1&&cross(h.at(-2),h.at(-1),t)<=0)h.pop();
      h.push(t);
    }
    h.pop();return h;
  }
  points.sort((a,b)=>a.x-b.x||a.y-b.y);
  return [...half(points),...half(points.reverse())];
}
function gap(p,a,b){
  const dx=b.x-a.x,dy=b.y-a.y,u=dx*dx+dy*dy;
  if(!u)return span(a,p);
  const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/u));
  return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
}
function clearance(poly,a,b){
  let margin=cap,lo=0,hi=1;
  for(let j=0;j<poly.length;j++){
    const p=poly[j],q=poly[(j+1)%poly.length],w=span(p,q);
    if(!w)continue;
    margin=Math.min(margin,gap(a,p,q),gap(b,p,q),gap(p,a,b));
    const u=cross(p,q,a)/w,v=cross(p,q,b)/w;
    // Cut the fixed segment down to points strictly inside the hull.
    // A corner kiss is legal; passing through the face is not.
    if(u<=epsilon&&v<=epsilon)hi=-1;
    else if(u<=epsilon)lo=Math.max(lo,(epsilon-u)/(v-u));
    else if(v<=epsilon)hi=Math.min(hi,(u-epsilon)/(u-v));
    if(poly.length===2&&u*v<0&&cross(a,b,p)*cross(a,b,q)<0)
      assert.fail('projected edge cuts the plaster');
  }
  assert(poly.length===2||hi<=lo,'plaster passes through swept crockery');
  return margin;
}
function trace(shape){
  const lines=new Map();
  for(const f of shape.wall){
    const [a,b,c]=f.vertices;
    assert(f.norm.z===0);
    const u=span(a,b)>0?b:c;
    assert(span(a,u)>0&&Math.abs(cross(a,u,c))+Math.abs(cross(a,u,b))<1e-10);
    const key=[[a.x,a.y],[u.x,u.y]].sort().join(':');
    if(!lines.has(key))lines.set(key,{a,b:u,box:f.box,id:f.id});
  }
  return [...lines.values()];
}
export function proof(shape){
  const surface=trace(shape),{extent,faces}=shape;
  const record=[],touches=[];
  let best=cap,where;
  function segment(k,A,B,touch=false,display=false){
    const ax=Math.min(A.x,B.x),bx=Math.max(A.x,B.x);
    const ay=Math.min(A.y,B.y),by=Math.max(A.y,B.y);
    const az=Math.min(A.z,B.z),bz=Math.max(A.z,B.z);
    assert(az+extent.min.z>37.27&&bz+extent.max.z<37.72&&by+extent.max.y<2.6);
    const within=(q,r)=>q.min.x+ax<=r.max.x+cap&&q.max.x+bx>=r.min.x-cap&&
      q.min.y+ay<=r.max.y+cap&&q.max.y+by>=r.min.y-cap;
    const near=surface.filter(f=>within(extent,f.box));
    if(!near.length)return;
    let d=cap,owner=null;
    for(const f of faces){
      let poly;
      for(const g of near){
        if(!within(f.box,g.box))continue;
        poly??=hull(f.vertices.flatMap(v=>[v.clone().add(A),v.clone().add(B)]));
        const distance=clearance(poly,g.a,g.b);
        if(distance<d){d=distance;owner=[f.id,g.id];}
      }
    }
    if(touch){assert(d<epsilon);touches.push(k);}
    else assert(d>epsilon,'without impact: '+k+' '+d);
    if(!display&&d<best){best=d;where={k,owner};}
    record.push([k,display,touch,d,owner]);
  }
  function check(k,before,after,hit,drawBefore,drawAfter){
    if(hit){
      const contact=new Vector3(...hit.at);
      segment(k,before,contact,true);segment(k,contact,after,true);
      const a=faces.find(f=>f.id===hit.prop),b=shape.wall.find(f=>f.id===hit.wall);
      const pt=new Vector3(),witness=a.vertices.map(p=>p.clone().add(contact))
        .find(p=>b.tri.closestPointToPoint(p,pt).distanceTo(p)<epsilon);
      assert(witness,'a physical vertex must touch the actual plaster triangle');
      assert(before.distanceTo(contact)>epsilon&&after.distanceTo(contact)>epsilon);
      const n=b.norm,signed=p=>n.dot(p.clone().sub(b.vertices[0]));
      assert(signed(witness.clone().sub(contact).add(before))>epsilon);
      assert(signed(witness.clone().sub(contact).add(after))>epsilon);
      assert(signed(witness.clone().sub(contact).add(new Vector3(...hit.proposed)))<-epsilon);
      hit.point=witness.toArray();
    }else segment(k,before,after);
    // Also check the chord between the displayed Float32 poses. It
    // must not slice off a corner even if the physical bounce is clear.
    segment(k,drawBefore,drawAfter,false,true);
  }
  function report(event){
    eq(touches,event?[event.k,event.k]:[]);
    if(event)eq(where.k,event.k);
    else assert(best>epsilon&&best<cap);
    return {profile:hash(surface),lines:surface.length,nearest:where,
      gapMM:best<epsilon?0:best*1000,segments:record.length,trace:hash(record)};
  }
  return {check,report};
}
