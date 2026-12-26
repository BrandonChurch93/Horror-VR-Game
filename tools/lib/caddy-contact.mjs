// R746. Measure the actual skinned triangles in the carrier's frame,
// including both sides of the carton and the mirrored physical grip.
// An intersection is a pair of non-degenerate surfaces in contact.
// No intersection at the samples is NOT a continuous collision proof.
import assert from 'node:assert/strict';
import * as T from 'three';
import {contact} from './pass-room.mjs';

const V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4();
const eq=assert.deepStrictEqual,axes=['x','y','z'];

// Compare the old box and the new model against the *same* solid,
// independently of the carrier's support test below. The stock item is
// instanced (including the held copy). The glove uses posed vertices.
// Counts include seam duplicates. They are not volume percentages.
export function cartSamples(){
  const prism=new T.Box3(),mat=M(),v=V();
  const inside=(g,world)=>{
    let n=0;
    for(let j=0;j<g.geometry.attributes.position.count;j++){
      if(prism.containsPoint(g.getVertexPosition(j,v).applyMatrix4(world)))n++;
    }
    return n;
  };
  const item=[],glove=[];
  return {item,glove,observe({down,up,held,box,pool,b,i,trial}){
    const cart=down.visible?down.children.find(c=>c.isMesh):up;
    prism.setFromObject(cart,true).expandByScalar(-1e-6);
    const inHand=b.holding===i;
    const prop=trial?trial.mesh:inHand?held:box;
    if(trial)mat.copy(prop.matrixWorld);
    else{
      prop.getMatrixAt(inHand?0:i,mat);mat.premultiply(prop.matrixWorld);
    }
    assert(prop.visible&&mat.determinant()!==0);
    const g=pool.hands.left.mesh;
    g.skeleton.update();
    const n=inside(prop,mat),m=inside(g,g.matrixWorld);
    if(n)item.push([b.steps,n]);
    if(m)glove.push([b.steps,m]);
  }};
}

function tree(faces){
  const box=new T.Box3();
  for(const f of faces)box.union(f.box);
  if(faces.length<=9)return {box,faces};
  const r=box.getSize(V()),best=axes.reduce((a,b)=>r[a]>r[b]?a:b);
  const centre=({box:b})=>b.min[best]+b.max[best];
  faces.sort((a,b)=>centre(a)-centre(b));
  const j=faces.length>>1;
  return {box,l:tree(faces.slice(0,j)),r:tree(faces.slice(j))};
}
export function collider(mesh){
  const {attributes:{position:p},index}=mesh.geometry,faces=[];
  const points=Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i));
  const at=j=>points[index.getX(j)];
  let n=0;
  for(const {piece,first,count} of mesh.userData.parts){
    eq(first,n);n+=count;
    for(let j=first;j<n;j+=3){
      const tri=new T.Triangle(at(j),at(j+1),at(j+2));
      if(tri.getArea()>1e-14)faces.push({piece,tri,box:new T.Box3().setFromPoints([tri.a,tri.b,tri.c])});
    }
  }
  eq(n,index.count);
  const root=tree(faces);
  const v=V(),t=new T.Triangle(),bb=new T.Box3(),posed=[];
  function glove(g,inverse){
    assert(g.isSkinnedMesh&&g.visible);
    eq(g.name,'hand: left');
    const {index:i,attributes:{position:p}}=g.geometry;
    const mat=M().multiplyMatrices(inverse,g.matrixWorld);
    g.skeleton.update();
    const envelope=new T.Box3();
    for(let j=0;j<p.count;j++){
      const w=g.getVertexPosition(j,posed[j]??=V()).applyMatrix4(mat);
      envelope.expandByPoint(w);
    }
    const touches={},finger=new Set();
    function test(node,f){
      if(!bb.intersectsBox(node.box))return;
      if(node.faces){
        for(const {piece,box,tri} of node.faces){
          if(!bb.intersectsBox(box)||!contact(t,tri))continue;
          (touches[piece]??=new Set()).add(f);finger.add(f);
        }
      }else{test(node.l,f);test(node.r,f);}
    }
    if(root.box.intersectsBox(envelope)){
      for(let j=0;j<i.count;j+=3){
        t.set(posed[i.getX(j)],posed[i.getX(j+1)],posed[i.getX(j+2)]);
        bb.setFromPoints([t.a,t.b,t.c]);
        if(root.box.intersectsBox(bb)&&t.getArea()>1e-14)test(root,j/3);
      }
    }
    return {hits:finger.size,parts:Object.fromEntries(Object.entries(touches).map(([k,q])=>[k,q.size]))};
  }
  // Inspect the actual cart prisms, not a guessed shelf height. Each
  // has four vertical sides and a flat top with a missing underside.
  const bars=new Map();
  function support(q){
    const cart=q.down.visible?q.down.children.find(m=>m.isMesh):q.up;
    assert(cart?.isMesh);
    if(!bars.has(cart)){
      const {attributes:{position:p},index}=cart.geometry;
      eq([p.count,index.count],[20,30]);
      const a=Array.from({length:p.count},(_,j)=>V().fromBufferAttribute(p,j).applyMatrix4(cart.matrixWorld));
      const b=new T.Box3().setFromPoints(a);
      for(const p of a)for(const k of axes)assert(p[k]===b.min[k]||p[k]===b.max[k]);
      bars.set(cart,{b,m:cart.matrixWorld.clone()});
    }
    const {m,b}=bars.get(cart);assert(m.equals(cart.matrixWorld));
    const world=q.trial.mesh.matrixWorld;
    // A separating axis gives a lower bound for the distance between
    // the carrier and the solid cart. A negative bound needs inspection.
    let floor=Infinity,lo=Infinity,hi=-Infinity,near=Infinity,far=-Infinity;
    for(const p of points){
      v.copy(p).applyMatrix4(world);
      floor=Math.min(floor,v.y);
      lo=Math.min(lo,v.x);hi=Math.max(hi,v.x);
      near=Math.min(near,v.z);far=Math.max(far,v.z);
    }
    const gap=Math.max(floor-b.max.y,lo-b.max.x,b.min.x-hi,near-b.max.z,b.min.z-far);
    let inside=0;
    if(gap< -1e-6){
      const inner=b.clone().expandByScalar(-1e-6);
      for(const p of points)if(inner.containsPoint(v.copy(p).applyMatrix4(world)))inside++;
    }
    return {floor,top:b.max.y,cart:gap,inside};
  }
  return {support,glove,nonzero:faces.length};
}
