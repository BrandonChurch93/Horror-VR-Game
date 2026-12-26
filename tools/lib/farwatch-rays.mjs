// R709. A projected head does not imply a visible head. Count intersections
// with the mathematical ellipsoid, then with the *drawn* triangles. Use the
// closest opaque surface, not the rules' navigation or sight grid.
import assert from 'node:assert/strict';
import {Box3,Matrix4,Vector3,Ray} from 'three';
import {hash,map} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,n=640,V=()=>new Vector3(),M=a=>new Matrix4().fromArray(a);
const post=map.furn.find(o=>o.id==='settee_post'),seat=map.furn.find(o=>o.id==='settee');
const round=x=>+x.toFixed(6);
const increment=(o,key)=>{o[key]=(o[key]??0)+1;};

// Bounds accelerate the test; only an intersection with a finite triangle
// can win. Use the mesh's true depth, not the centre of the figure.
export function tree(faces){
  assert(faces.length);
  const box=new Box3();
  for(const f of faces)box.union(f.box);
  if(faces.length<=8)return {box,faces};
  const size=box.getSize(V()).toArray(),axis=size.indexOf(Math.max(...size));
  const pos=f=>f.box.min.getComponent(axis)+f.box.max.getComponent(axis);
  const split=faces.length>>1,list=faces.slice().sort((a,b)=>pos(a)-pos(b));
  return {box,left:tree(list.slice(0,split)),right:tree(list.slice(split))};
}
function first(ray,point,branch,near,hit){
  if(!ray.intersectsBox(branch.box))return;
  if(!branch.faces){
    first(ray,point,branch.left,near,hit);first(ray,point,branch.right,near,hit);return;
  }
  for(const {t:{a,b,c},name} of branch.faces){
    if(!ray.intersectTriangle(a,b,c,true,point))continue;
    const z=point.distanceTo(ray.origin);
    if(z>=near&&z<hit.z){hit.z=z;hit.at=point.toArray();hit.name=name;}
  }
}
export function label({name,at:[x,y,z]}){
  if(name==='lobby_plaster'&&Math.hypot(x-post.cx,z-post.cy)<=post.r+1e-5&&y<=post.h+1e-5)
    return y>1.75?'urn':'pedestal'; // pipeline/blender/rooms/lobby.py LINE
  if(name.startsWith('lobby_')&&Math.hypot(x-seat.cx,z-seat.cy)<=seat.r+1e-5&&y<=seat.h+1e-5)return 'seat';
  if(name.startsWith('mammoth__'))return 'skeleton';
  return name;
}
export function lens(eye,side,room){
  eq(eye.vp,[n*side,0,n,n]);assert(side===0||side===1);
  for(const a of [eye.view,eye.proj])assert(a.length===16&&a.every(Number.isFinite)&&M(a).determinant()!==0);
  const from=M(eye.view),project=M(eye.proj).multiply(from.clone().invert()),unproject=project.clone().invert();
  const origin=V().setFromMatrixPosition(from),ray=new Ray(origin,V()),point=V(),cache=new Map();
  function through(k){
    const x=2*(k%n+.5)/n-1,y=1-2*(Math.floor(k/n)+.5)/n;
    const d=ray.direction.set(x,y,-1).applyMatrix4(unproject).sub(origin);
    const near=d.length();d.normalize();return near;
  }
  function blocker(k){
    if(cache.has(k))return cache.get(k);
    const hit={z:Infinity};first(ray,point,room,through(k),hit);
    if(hit.at)hit.part=label(hit);
    cache.set(k,hit);return hit;
  }
  // Full-grid projection in the scaled head's own frame. A Listener's
  // head is already a unit sphere with nonuniform scale in matrixWorld.
  function ball(head){
    const inv=M(head).invert(),o=origin.clone().applyMatrix4(inv);
    const toLocal=inv.multiply(unproject),outside=o.lengthSq()-1;
    const runs=[],hits=new Map(),v=V();
    assert(outside>0);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      v.set(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(toLocal).sub(o);
      const b=-o.dot(v),a=v.lengthSq(),disc=b*b-a*outside;
      if(b<=0||disc<0)continue;
      const k=y*n+x,run=runs.at(-1);
      if(run&&run[0]+run[1]===k)run[1]++;else runs.push([k,1]);
      const contact=v.multiplyScalar(outside/(b+Math.sqrt(disc))).add(o).applyMatrix4(M(head));
      hits.set(k,contact.distanceTo(origin));
    }
    return {runs,hits};
  }
  // Bin each posed triangle into its screen rectangle. Do not accept a
  // partially clipped mesh as evidence of a whole on-screen silhouette.
  function mesh(faces){
    const projected=new Map(),hits=new Map(),heads=new Map(),bounds=new Box3();
    function screen(p){
      if(!projected.has(p)){
        const q=p.clone().applyMatrix4(project);
        assert(q.toArray().every(Number.isFinite)&&q.z>-1&&q.z<1,'depth clip');
        q.set((1+q.x)*n/2,(1-q.y)*n/2,q.z);bounds.expandByPoint(q);projected.set(p,q);
      }
      return projected.get(p);
    }
    for(const {name,t:{a,b,c}} of faces){
      const l=screen(a),m=screen(b),r=screen(c);
      const lo=(a,b,c)=>Math.max(0,Math.ceil(Math.min(a,b,c)-.5));
      const hi=(a,b,c)=>Math.min(n-1,Math.floor(Math.max(a,b,c)-.5));
      const x0=lo(l.x,m.x,r.x),x1=hi(l.x,m.x,r.x),y0=lo(l.y,m.y,r.y),y1=hi(l.y,m.y,r.y);
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const k=y*n+x;through(k);
        if(!ray.intersectTriangle(a,b,c,true,point))continue;
        const z=point.distanceTo(origin);
        if(name==='head'&&(!heads.has(k)||z<heads.get(k)))heads.set(k,z);
        if(!hits.has(k)||z<hits.get(k).z)hits.set(k,{name,z});
      }
    }
    const {min:l,max:h}=bounds,whole=l.x>=0&&l.y>=0&&h.x<=n&&h.y<=n;
    return {hits,heads,whole,rect:[l.x,l.y,h.x,h.y].map(round)};
  }
  function trace(frame,{s,r,b},record){
    const {k,matrices,faces,at}=frame;
    eq([k,record.k,record.age,s.draw.eyes[side]],[s.step,s.step,0,eye]);
    eq(r.figures[2],{name:'listener',shown:true,at:at.map(x=>+x.toFixed(2))});
    const {runs,hits:analytic}=ball(matrices.head);
    eq(hash(runs),hash(s.head[side]),'moving head at '+k+', eye '+side);
    const {hits,heads,whole,rect}=mesh(faces);
    const shape=new Map(),mask=new Map(),changed=new Map(),obstacles={},exposed={},below={};
    let inside=0,strong=0,headStrong=0,coveredRGB=0,missingRGB=0,outsideRGB=0;
    const photo=record.actor.eyes[side];
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=y*n+x,i=3*(k+(y+side)*n);
      const dr=b.live[i]-b.pursuer[i],dg=b.live[i+1]-b.pursuer[i+1],db=b.live[i+2]-b.pursuer[i+2];
      if(!dr&&!dg&&!db)continue;
      const delta=Math.abs(dr+dg+db);
      changed.set(k,delta);strong+=+(delta>9);headStrong+=+(delta>9&&analytic.has(k));
      outsideRGB+=+!hits.has(k);
    }
    eq([analytic.size,changed.size,strong,headStrong],[photo.projected,photo.changed,photo.strong,photo.headStrong]);
    const ranges={};
    const depth=(name,z)=>{const a=ranges[name]??=[Infinity,0];a[0]=Math.min(a[0],z);a[1]=Math.max(a[1],z);};
    for(const [i,t] of analytic){
      const wall=blocker(i);
      if(wall.z<t){increment(below,wall.part);depth(wall.part,wall.z);}else inside++;
    }
    let clearHead=0,frontHead=0;
    for(const [i,z] of heads){
      assert(analytic.has(i));clearHead+=+(blocker(i).z>=z);
    }
    for(const [i,{name,z}] of hits){
      const wall=blocker(i);depth('listener',z);shape.set(i,name);
      if(wall.z<z){
        mask.set(i,wall.part);increment(obstacles,wall.part);depth(wall.part,wall.z);
        coveredRGB+=+changed.has(i);
      }else{
        increment(exposed,name);missingRGB+=+!changed.has(i);frontHead+=+(name==='head');
      }
    }
    for(const key of Object.keys(ranges))ranges[key]=ranges[key].map(round);
    const result={whole,rect,projected:analytic.size,open:inside,below,head:heads.size,clearHead,frontHead,
      total:hits.size,clear:hits.size-mask.size,obstacles,exposed,ranges,
      rgb:changed.size,strong,headStrong,coveredRGB,missingRGB,outsideRGB,blocks:photo.blocks,
      delta:photo.delta,pass:photo.clears};
    eq(result.rgb,result.clear-missingRGB+coveredRGB+outsideRGB);
    return {result,shape,mask,changed,analytic,heads,hits,blocker};
  }
  return {trace,blocker,ball,mesh,cache};
}
