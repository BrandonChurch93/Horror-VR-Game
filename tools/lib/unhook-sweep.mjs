// R750. Inspect poses between two draws, without feeding them to the
// controller, game, sound queue or release guide. These are samples
// of linear travel, slerped rotations and interpolated finger inputs,
// NOT a continuous collision proof or a claim about XR reprojection.
import assert from 'node:assert/strict';
import * as T from 'three';

const V=()=>new T.Vector3(),Q=()=>new T.Quaternion(),M=()=>new T.Matrix4();
const mix=T.MathUtils.lerp;
function split(world){
  const p=V(),q=Q(),scale=V();
  world.decompose(p,q,scale);
  return {p,q,scale};
}
export function sample(q){
  const g=q.pool.hands.left;
  return {s:q.b.steps,hand:split(g.group.matrixWorld),curl:{...g.state},item:split(q.trial.mesh.matrixWorld)};
}

export function sweep(q,faces,a,b,n=8){
  const g=q.pool.hands.left,child=g.group;
  assert(Number.isInteger(n)&&n>1&&b.s===a.s+1);
  const saved={p:child.position.clone(),q:child.quaternion.clone(),scale:child.scale.clone(),...g.state};
  const toLocal=M().copy(child.parent.matrixWorld).invert();
  const local=M(),carrier=M(),p=V(),turn=Q(),world=M(),contacts=[];
  for(const part of ['hand','item'])assert(a[part].scale.distanceTo(b[part].scale)<1e-8);
  const between=(x,y,t,m)=>m.compose(p.lerpVectors(x.p,y.p,t),turn.slerpQuaternions(x.q,y.q,t),x.scale);
  const apply=(index,rest,thumb)=>{
    g.curl(index,rest,thumb);
    child.updateMatrixWorld(true);g.mesh.skeleton.update();
  };
  try{
    for(let j=1;j<n;j++){
      const t=j/n;
      const curl=k=>mix(a.curl[k],b.curl[k],t);
      between(a.hand,b.hand,t,world);
      local.multiplyMatrices(toLocal,world).decompose(child.position,child.quaternion,child.scale);
      apply(curl('index'),curl('rest'),curl('thumb'));
      for(const [k,x] of child.matrixWorld.elements.entries())assert(Math.abs(x-world.elements[k])<1e-7);
      const result=faces.glove(g.mesh,between(a.item,b.item,t,carrier).invert());
      if(result.hits)contacts.push([a.s,j,n,result]);
    }
  }finally{
    child.position.copy(saved.p);child.quaternion.copy(saved.q);child.scale.copy(saved.scale);
    apply(saved.index,saved.rest,saved.thumb);
  }
  assert.deepEqual(sample(q),b);
  return {count:n-1,contacts};
}
