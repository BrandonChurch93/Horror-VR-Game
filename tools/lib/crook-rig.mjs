// R737. A blocking test for the two interrupted Staff locker pulls.
// Pose a second copy of the chasing Lamplighter, not the running game.
// X east, Z south, metres. The three neck links and all 12 meshes
// retain their original dimensions. Never read or steer a camera.
import assert from 'node:assert/strict';
import {Vector3,Quaternion,Matrix4,Box3,Group} from 'three';
import {map,hz,rules} from './listener-walk.mjs';
import {parts} from './tambour-scene.mjs';

const eq=assert.deepStrictEqual,V=(...args)=>new Vector3(...args),Q=()=>new Quaternion();
const up=V(0,1,0),h6=map.hides.find(h=>h.code==='H6');
const {x:X,ey:outside}=h6,C=rules.stage.catch;
eq([X,outside,hz,C.clear,C.weaveHeadset],[49.2,1.45,60,.11,.006]);
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=(p,a,b)=>(p=clamp((p-a)/(b-a)),p*p*(3-2*p));
const mix=(a,b,k)=>a+(b-a)*k;
const at=o=>o.getWorldPosition(V()),rotation=o=>o.getWorldQuaternion(Q());
const unit=(x,y,z)=>V(x,y,z).normalize();
const local=(o,q)=>o.quaternion.copy(rotation(o.parent).invert().multiply(q));
const from=(o,dir,axis=up)=>{
  const r=rotation(o);
  return Q().setFromUnitVectors(axis.clone().applyQuaternion(r),dir).multiply(r);
};
// The face looks along +Y of link 3; +Z is the top of the skull.
function face(f){
  const right=f.clone().cross(up).normalize(),top=right.clone().cross(f);
  return Q().setFromRotationMatrix(new Matrix4().makeBasis(right,f,top));
}
function copy(source){
  const links=new Map(),meshes=[];
  function visit(o,parent){
    const node=new Group();
    node.rotation.order=o.rotation.order;
    node.position.copy(o.position);node.quaternion.copy(o.quaternion);node.scale.copy(o.scale);
    if(parent)parent.add(node);
    if(o.isMesh||o.geometry){node.geometry=o.geometry;meshes.push(node);}
    links.set(o,node);
    for(const ch of o.children)visit(ch,node);
    return node;
  }
  const root=visit(source.root);root.updateMatrixWorld(true);
  const a={root,meshes};
  for(const k of ['body','neck','n2','n3','head','jaw','maw','lean','stalk'])a[k]=links.get(source[k]);
  for(const k of ['arms','legs'])a[k]=source[k].map(o=>links.get(o));
  eq([meshes.length,a.head===meshes[3],a.stalk.children[1]===meshes[7]],[parts.length,true,true]);
  for(const k of ['root','body','neck','n2','n3','lean','stalk','maw','jaw'])eq(a[k].scale.toArray(),[1,1,1]);
  return a;
}
// Work directly from the original index and vertex buffers, without
// recomputing a primitive or changing its topology or winding.
function batch(mesh,j){
  const world=mesh.matrixWorld.clone(),g=mesh.geometry,ix=g.index,p=g.attributes.position;
  assert(world.determinant()>0&&ix&&ix.count%3===0);
  const points=Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i).applyMatrix4(world));
  const name=parts[j],faces=[];
  for(let i=0;i<ix.count;i+=3)faces.push({name,tri:[points[ix.getX(i)],points[ix.getX(i+1)],points[ix.getX(i+2)]]});
  return {world,name,faces,box:new Box3().setFromPoints(points),g};
}
function floor(r,settle){
  r.root.updateMatrixWorld(true);
  const feet=r.meshes.slice(-2).map((m,i)=>batch(m,i+10).box.min.y);
  const low=Math.min(...feet);
  // Until the catch, correct only actual floor penetration. On the
  // run-in land on the lower foot, not on the origin of a rotated box.
  const lift=low<0?-low:-low*settle;
  if(lift){r.root.position.y+=lift;r.root.updateMatrixWorld(true);}
  return lift;
}
const pos=r=>[r.root,r.neck,r.n2,r.n3,r.head,r.stalk.children[1]].map(o=>at(o).toArray());
const lens=r=>[r.n2.position.length(),r.n3.position.length(),r.head.position.length(),r.stalk.children[1].position.length()];
function snapshot(r,lift){
  const points=pos(r),actor=r.meshes.map(batch);
  const dir=up.clone().applyQuaternion(rotation(r.n3));
  const jaw=actor[4],mouth=actor[5];
  eq([jaw.name,mouth.name],['jaw','maw']);
  return {actor,points,dir,lift};
}

// End the chase at its measured speed, rather than using the first
// already-turned pose of the stock catch. The ONLY guard observation
// is the interrupted entry depth at contact. All subsequent movement
// is in the room, including the shake and the final head turn.
export function crook(version='C'){
  assert(['A','B','C'].includes(version));
  const wide=version!=='A',square=version==='C';
  let prev,last,depth,signature;
  function walk(source,k){
    const r=copy(source),lift=floor(r,0);
    if(k===-2)prev=at(r.n3);
    if(k===-1){
      assert(!lift&&prev);
      last=r;
      signature=lens(r);
      eq(signature.slice(0,3),[.3,.3,.1]);
    }
    return snapshot(r,lift);
  }
  function hit(source,k,z){
    assert(last&&k>=0&&k<=85);
    if(k===0&&depth===undefined)depth=clamp(1-(outside-z)/.375);
    assert(Number.isFinite(depth));
    const a=last,r=copy(a),t=k/hz,p=k+1;
    const cross=ease(p,2,17),turn=ease(p,11,25),run=ease(p,0,21);
    const shake=C.weaveHeadset*turn;
    const chase=at(a.n3),start=chase.clone().sub(prev);
    const u=clamp(p/21);
    const tip=V(mix(chase.x,X-.297,ease(p,0,12))+.156*turn+shake*Math.sin(31*t),
      0,mix(chase.z,.742+.34*depth,run)+start.z*p*(1-u)**2+shake*Math.cos(22*t));
    tip.x+=start.x*p*(1-clamp(p/12))**2;
    // B: keep the upper joint just outside the left eye's clearance
    // until the jaw is beyond the shoulder. Feed the lower link into
    // the opening diagonally rather than planting an arm on the post.
    // C: keep the upper joint east of the corner as the jaw goes
    // by. Square up the shoulders and feed a little more of the
    // lower link forward. The chest stays on the aisle side.
    if(wide)tip.x-=(square?.017:.032)*ease(p,4,12)*(1-ease(p,14,20));
    // Continue the alternating legs. The shoulders turn across the
    // stride, followed by the two full-length bends of the neck.
    const yaw=Math.atan2(Math.sin(a.root.rotation.y),Math.cos(a.root.rotation.y));
    r.root.rotation.y=mix(yaw,square?-.26:wide?-.68:-1.09,cross)+shake*Math.sin(13*t);
    r.body.rotation.x=mix(a.body.rotation.x,square?-.175:wide?-.19:-.275,cross)+shake*Math.sin(18*t);
    r.body.position.y=mix(a.body.position.y,.867,cross)+shake*Math.sin(25*t);
    for(const [j,leg] of r.legs.entries()){
      const swing=a.legs[j].rotation.x*Math.cos(.36*p)+(j?1:-1)*.46*Math.sin(.36*p);
      leg.rotation.x=mix(swing,j?-.075:.064,ease(p,5,19));
      r.arms[j].rotation.x=mix(a.arms[j].rotation.x,j?.21:-.30,cross)+.07*Math.sin(16*t+j)*cross;
    }
    const v1=square?unit(.098,.183-.04*depth,-.25-.02*depth):
      wide?unit(.106,.203-.04*depth,-.222-.02*depth):unit(-.009,.224-.042*depth,-.20-.039*depth);
    const v2=wide?unit(-.064+.153*turn,.14-.047*depth,-.26-.015*depth):
      unit(-.064+.165*turn,.132-.047*depth,-.247-.015*depth);
    local(r.neck,rotation(a.neck).slerp(from(a.neck,v1),cross));
    local(r.n2,rotation(a.n2).slerp(from(a.n2,v2),cross));
    // Carry the face past the left shoulder, then turn it back into
    // the opening. No multiplication of the actor's scale at impact.
    // The jaw opens forward, not back through the upper link.
    const f=face(square?unit(.75+.035*Math.sin(14*t),.27+.29*depth,.76-.09*depth):
      unit(.45+.035*Math.sin(14*t),.22+.32*depth,.88-.11*depth));
    const corner=face(wide?unit(.61,.06,-.8):unit(.8,.06,-.58));
    local(r.n3,rotation(a.n3).slerp(corner,ease(p,3,16)).slerp(f,ease(p,14,26)));
    const d=unit(.94+.11*Math.cos(12*t),.92+.08*Math.sin(13*t),-.98);
    const lampDir=a.stalk.children[1].position.clone().normalize();
    const old=rotation(a.stalk),aim=from(a.stalk,d,lampDir);
    const stalk=wide?old.slerp(from(a.stalk,unit(.12,-.08,-1),lampDir),ease(p,4,13))
      .slerp(aim,ease(p,13,21)):old.slerp(aim,ease(p,4,19));
    local(r.stalk,stalk);
    // Use the live jaw and dark mouth action in full. Never borrow
    // the stock catch's scale adjustments for eye clearance.
    for(const key of ['jaw','maw']){
      const dst=r[key],src=source[key];
      dst.quaternion.copy(src.quaternion);
      const b=src.children[0],m=dst.children[0];
      m.position.copy(b.position);m.scale.copy(b.scale);m.quaternion.copy(b.quaternion);
    }
    const shift=tip.sub(at(r.n3));
    r.root.position.x+=shift.x;r.root.position.z+=shift.z;
    const lift=floor(r,ease(p,0,3));
    eq(lens(r),signature);
    const data=snapshot(r,lift);
    for(const [j,m] of data.actor.entries()){
      if([4,5].includes(j))continue;
      const old=a.meshes[j];eq(m.g,old.geometry);
      assert(Math.abs(m.world.determinant()-old.matrixWorld.determinant())<1e-10);
    }
    return data;
  }
  return {walk,hit};
}
