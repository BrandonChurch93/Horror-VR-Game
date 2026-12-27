// R751. A single cached tree from the original carrier would test
// empty air where the rubber *used* to be. Build two rigid trees in
// the rest frame and change the inverse on every intermediate sample.
import assert from 'node:assert/strict';
import * as T from 'three';
import {collider} from './caddy-contact.mjs';
import {sample,sweep} from './unhook-sweep.mjs';
import {bore,stroke} from './drawbar-copy.mjs';

const eq=assert.deepStrictEqual,M=()=>new T.Matrix4(),V=()=>new T.Vector3();
const moved=(d,inv)=>M().makeTranslation(0,-d,0).multiply(inv);
const touching=(a,b)=>({hits:a.hits+b.hits,parts:{...a.parts,...b.parts}});

// Remap *both* indices and vertices. The old cart test examines
// every vertex, even those not referenced by a triangle.
function rigid(parts){
  const p=[],index=[],ranges=[];
  for(const [mesh,use] of parts){
    const {attributes:{position:P},index:I}=mesh.geometry;
    for(const r of mesh.userData.parts){
      if(!use(r.piece))continue;
      const first=index.length,start=p.length/3;
      for(let j=r.start;j<r.end;j++)p.push(P.getX(j),P.getY(j),P.getZ(j));
      for(let j=r.first;j<r.first+r.count;j++){
        const k=I.getX(j);assert(k>=r.start&&k<r.end);
        index.push(k-r.start+start);
      }
      ranges.push({...r,start,end:p.length/3,first});
    }
  }
  const obj={geometry:{attributes:{position:new T.Float32BufferAttribute(p,3)},
    index:new T.Uint32BufferAttribute(index,1)},userData:{parts:ranges}};
  return {tree:collider(obj),triangles:index.length/3,vertices:p.length/3};
}

export function measure(q){
  const {mesh,rod,state}=q.trial;
  assert(rod?.isMesh&&rod.parent===mesh&&!rod.visible&&!state.riser);
  const fixed=rigid([[mesh,k=>k!=='grip']]);
  const moving=rigid([[mesh,k=>k==='grip'],[rod,()=>true]]);
  const g=mesh.geometry,p=g.attributes.position,home=p.array.slice();
  const coverage=[fixed.triangles,moving.triangles];
  eq(coverage[0]+coverage[1],(g.index.count+rod.geometry.index.count)/3);
  eq(fixed.vertices+moving.vertices,p.count+rod.geometry.attributes.position.count);
  const travel=new Uint8Array(p.count);
  for(const r of mesh.userData.parts)if(r.piece==='grip')travel.fill(1,r.start,r.end);
  const hit=(hand,inv,d)=>touching(fixed.tree.glove(hand,inv),moving.tree.glove(hand,moved(d,inv)));
  function draw(q,full=false){
    const {b}=q,hand=q.pool.hands.left.mesh;
    const d=state.riser?.d??0,rev=mesh.matrixWorld.clone().invert();
    eq([rod.position.y,rod.visible],[d,d>0]);
    eq(rod.matrixWorld.toArray(),M().multiplyMatrices(mesh.matrixWorld,M().makeTranslation(0,d,0)).toArray());
    assert(d>=0&&d<=stroke&&bore.top-(bore.heel+d)>=bore.lap-1e-8);
    const a=fixed.tree.support(q);
    const c=moving.tree.support({...q,trial:{mesh:rod}});
    for(const e of [a,c])assert(!e.inside&&e.cart>=-1e-6&&e.floor>=-1e-6,'cart '+b.steps);
    assert(Math.abs(a.floor-q.o.y)<2e-6&&c.floor>=a.floor);
    const result=hit(hand,rev,d);
    if(full){
      // Check each coordinate against the ACTUAL draw, then build a
      // fresh independent whole-carrier tree at the displayed height.
      for(let i=0;i<p.count;i++){
        eq(p.getX(i),home[3*i]);eq(p.getZ(i),home[3*i+2]);
        eq(p.getY(i),Math.fround(home[3*i+1]+travel[i]*d));
      }
      const fresh=collider(mesh),inside=collider(rod);
      eq(result,touching(fresh.glove(hand,rev),inside.glove(hand,rod.matrixWorld.clone().invert())));
      eq(fresh.support(q).floor,a.floor);
      const v=V();
      for(let i=0;i<p.count;i++){
        v.fromBufferAttribute(p,i);
        assert(g.boundingBox.containsPoint(v)&&v.distanceTo(g.boundingSphere.center)<=g.boundingSphere.radius+1e-7);
      }
    }
    return {pose:sample(q),d,contact:result,deck:a.floor};
  }
  function between(q,a,b,n){
    let count=0;
    const r=sweep(q,{glove(hand,inv){
      return hit(hand,inv,T.MathUtils.lerp(a.d,b.d,++count/n));
    }},a.pose,b.pose,n);
    eq([count,r.count],[n-1,n-1]);
    return r;
  }
  // Positive controls: shift ONLY the test tree toward the palm.
  // No controller or displayed vertex is changed. A rigid cache at
  // rest must miss the lifted rubber; the translated test must hit it.
  function witness(q){
    const g=q.pool.hands.left,rev=mesh.matrixWorld.clone().invert();
    const wrist=g.group.getWorldPosition(V()).applyMatrix4(rev);
    const inv=M().makeTranslation(-wrist.x,0,-wrist.z).multiply(rev);
    const d=state.riser.d;
    assert(d>.20);
    const stale=hit(g.mesh,inv,0),actual=hit(g.mesh,inv,d);
    eq(stale.hits,0);assert(actual.parts.grip>0);
    const post=hit(g.mesh,M().makeTranslation(0,-.110,0).multiply(inv),d);
    assert(post.parts.piston>0);
    return {stale,actual,post};
  }
  return {draw,between,witness,coverage};
}
