// R744. The interrupted H10 pull only. Room coordinates, not a camera
// animation. Make the turn LOW, before trying to stand in the opening.
// All distances are metres and p is in 60 Hz steps from the last stride.
import assert from 'node:assert/strict';
import {Quaternion,Euler,Box3} from 'three';
import {rules,hz} from './listener-walk.mjs';
import {V,M,parts,mid,front,xyz} from './scuttle-scene.mjs';

const eq=assert.deepStrictEqual,pi=Math.PI;
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=u=>u*u*(3-2*u),ease=(p,a,b)=>smooth(clamp((p-a)/(b-a)));
const down=V(0,-1,0),axis=V(0,1,0);
const quat=(y=0,x=0,z=0)=>new Quaternion().setFromEuler(new Euler(x,y,z,'YXZ'));
const world=o=>o.getWorldQuaternion(new Quaternion());
const at=o=>o.getWorldPosition(V());
const set=(o,q)=>o.quaternion.copy(world(o.parent).invert().multiply(q));
function pose(a){
  const links=new Map(),mesh=[];
  const root=a.root.clone(true);
  function walk(x,y){
    links.set(x,y);
    if(x.isMesh){eq(x.geometry,y.geometry);mesh.push(y);}
    for(const [i,q] of x.children.entries())walk(q,y.children[i]);
  }
  walk(a.root,root);
  const r={root,mesh};eq(mesh.length,9);
  for(const k of ['body','neck','jaw','head'])r[k]=links.get(a[k]);
  for(const k of ['ears','legs'])r[k]=a[k].map(q=>links.get(q));
  eq(r.head,mesh[1]);eq(r.root.scale.toArray(),[1,1,1]);
  root.updateMatrixWorld(true);return r;
}
function skin(m,name,mat=m.matrixWorld){
  const world=mat.clone(),g=m.geometry,ix=g.index;
  const points=Array.from({length:g.attributes.position.count},(_,i)=>m.getVertexPosition(i,V()).applyMatrix4(world));
  assert(world.determinant()>0&&ix&&ix.count%3===0);
  const faces=[];
  for(let j=0;j<ix.count;j+=3)faces.push({name,tri:[0,1,2].map(n=>points[ix.getX(j+n)])});
  return {name,g,world,faces,box:new Box3().setFromPoints(points)};
}
const Hermite=(a,b,va,vb,n,u)=>mix(a,b,smooth(u))+n*u*(1-u)*((1-u)*va-u*vb);
const sec=(a,b,p)=>clamp((p-a)/(b-a));
const C=rules.stage.catch;
eq([C.reach,C.clear,C.weaveHeadset,hz],[.45,.11,.006,60]);
const angle=-1.072;
const along=V(1,0,0).applyAxisAngle(axis,angle);
const normal=V(0,0,1).applyAxisAngle(axis,angle);
// The corner of the post, not the corner of the cabinet. The line
// through the narrow gap runs from west and north to east and south.
const gate=V(mid-.37,0,front-.155).addScaledVector(normal,-.215);
const A=gate.clone().addScaledVector(along,-.55),B=gate.clone().addScaledVector(along,.32);
const bend=1.31;
export const opening=t=>1.405*ease(t+1,0,9);
const leg=.56;
// A trial knee in each straight hind leg. Each half uses the existing
// section, with its own transform, never shorter than half the leg.
// Put the ankle on the floor and solve the hinge, rather than dragging
// the feet underground as the torso rises. At -1 use the original mesh.
function fold(o,base,name,p,i){
  const s=i===2?-1:1,a=at(o),b=a.clone().addScaledVector(
    down.clone().applyQuaternion(world(base)),leg);
  const stick=ease(p,0,4);
  b.y=mix(Math.max(.052,b.y),Math.max(.052,a.y-leg),stick);
  for(const k of ['x','z'])b[k]=mix(b[k],a[k],stick);
  const sweep=i===3?ease(p,14.2,16.9):ease(p,15,19);
  const out=V(s,0,0).applyAxisAngle(axis,mix(angle,s*pi/2,sweep));
  const mesh=o.children[0],half=[],q0=world(base),old=down.clone().applyQuaternion(q0);
  const align=(v,w)=>q0.clone().premultiply(new Quaternion().setFromUnitVectors(old,w.clone().sub(v).normalize()));
  function hinge(){
    const u=b.clone().sub(a),d=u.length();u.normalize();
    assert(d>0&&d<=leg+1e-9);
    const side=out.clone().addScaledVector(u,-u.dot(out)).normalize();
    return a.clone().lerp(b,.5).addScaledVector(side,Math.sqrt(Math.max(0,(leg*leg-d*d)/4)));
  }
  // The centre of the ankle is not the lowest corner of a tilted foot.
  // Solve for the height of the square end, then check the actual skin.
  if(p>3){
    const {width,depth}=mesh.geometry.parameters;
    let lo=Math.max(.0005,a.y-leg),hi=.052;
    const start=b.y;
    for(let j=0;j<18;j++){
      b.y=(lo+hi)/2;
      const q=align(hinge(),b);
      const tail=Math.abs(V(width/2,0,0).applyQuaternion(q).y)+Math.abs(V(0,0,depth/2).applyQuaternion(q).y);
      if(b.y-tail<.0005)lo=b.y;else hi=b.y;
    }
    b.y=mix(start,hi,ease(p,3,4));
  }
  const knee=hinge();
  for(const [v,w] of [[a,knee],[knee,b]]){
    assert(Math.abs(v.distanceTo(w)-leg*.5)<1e-8);
    const mat=M().compose(v.clone().lerp(w,.5),align(v,w),V(1,.5,1));
    half.push(skin(mesh,name,mat));
  }
  const [hi,lo]=half;
  return {...hi,faces:hi.faces.concat(lo.faces),box:hi.box.clone().union(lo.box),
    lower:lo.world,joints:[a,knee,b].map(xyz)};
}
export function scuttle(source,version='C'){
  assert(['B','C'].includes(version));
  const initial=pose(source),start=at(initial.body),stride=V(.082,-.002,-.004);
  assert(Math.abs(start.x-47.148323)<1e-5&&Math.abs(start.z-11.456239)<1e-5);
  const last=initial.mesh.map((m,i)=>skin(m,parts[i]));
  const legLength=initial.legs.map(o=>o.children[0].geometry.parameters.height);
  eq(legLength,[leg,leg,leg,leg]);
  return (t,jaw)=>{
    if(t===-1)return {actor:last,skull:at(initial.head),angle:0};
    const p=t+1,u=p/hz,s=p-1;
    const r=pose(initial),turn=ease(p,16,22),rise=ease(p,16.5,23),reach=ease(p,19,26);
    const cut=ease(p,0,9),tuck=ease(p,0,8.5);
    const rotation=quat(angle,pi/2).slerp(quat(0,bend),turn);
    const stance=world(initial.body).slerp(rotation,cut);
    r.root.rotation.set(0,0,0);r.root.position.set(0,0,0);
    r.body.quaternion.copy(stance);
    const target=V(mid-.013+C.weaveHeadset*Math.sin(s*7.3/hz),0,front+.312+.012*Math.cos(13*u));
    const centre=V();
    const v=along.clone().multiplyScalar(.145);
    for(const k of ['x','z']){
      if(p<10)centre[k]=Hermite(start[k],A[k],stride[k],v[k],10,p/10);
      else if(p<=16)centre[k]=A[k]+(p-10)*v[k];
      else if(p<21)centre[k]=Hermite(B[k],k==='x'?mid-.013:front+.318,v[k],0,5,(p-16)/5);
      else centre[k]=k==='x'?mid-.013:front+.318;
      centre[k]=mix(centre[k],target[k],reach);
    }
    centre.addScaledVector(normal,-.017*ease(p,6,10)*(1-ease(p,16,18)));
    centre.y=mix(mix(start.y,.49,cut),.4*Math.sin(bend)+.559,rise);
    r.body.position.copy(centre);
    const look=ease(p,15.7,20.8),snap=ease(p,19,25);
    const yaw=mix(angle-pi/2,0,look);
    const nod=mix(mix(.04,1.07,ease(p,15.7,18.7)),.34+.06*Math.sin(u*15),snap);
    const cock=.098*Math.sin(u*20)*snap;
    set(r.neck,world(initial.neck).slerp(quat(yaw,nod,cock),tuck));
    const gape=ease(p,17,24);
    r.jaw.rotation.x=mix(initial.jaw.rotation.x,jaw,gape);
    r.jaw.position.z-=.055*gape;
    // C: draw the closed lip up by its own thickness while the chin
    // passes the shoulder. Release it just before the actual gape.
    if(version==='C'){
      const height=r.jaw.children[0].geometry.parameters.height;
      r.jaw.position.y+=height*ease(p,3,4.7)*(1-ease(p,16.1,17));
    }
    for(const [i,e] of r.ears.entries()){
      // Fold the near ear back and the far ear down along the cheek.
      // They unfold in opposite directions only once past the torch.
      if(i===1&&version==='C'&&p<8.5){
        // Move in skull space. Shortest-path world interpolation sweeps
        // across the mouth, into the shoulder and through a foreleg.
        // Fold the flap over the outside of the cheek, not through it.
        const u=ease(p,3,8.5);
        const fold=quat(0,(pi-.04)*u,-.16*Math.sin(pi*u));
        e.quaternion.copy(initial.ears[i].quaternion).slerp(fold,ease(p,0,3));
        continue;
      }
      const sign=i?1:-1,up=ease(p,19,23+i);
      const straighten=ease(p,14.4+i*.4,17.6+i*.2);
      const tilt=mix(mix(i?-pi:1.45,0,straighten),.31+.17*Math.sin(23*u+i*2.1),up);
      const flare=up*(-sign*.43+.085*Math.cos(17*u+i));
      const swivel=mix(angle-pi/2,0,ease(p,17.4,21.7));
      set(e,world(initial.ears[i]).slerp(quat(swivel,tilt,flare),tuck));
    }
    for(let i=0;i<2;i++){
      const reach=ease(p,19+i,26+i),side=i?1:-1;
      const rotation=quat(mix(angle,0,turn),reach*(.76+.08*Math.sin(u*19+i)),side*reach*.095);
      set(r.legs[i],world(initial.legs[i]).slerp(rotation,cut));
    }
    r.root.updateMatrixWorld(true);
    const actor=r.mesh.map((m,j)=>j<7?skin(m,parts[j]):
      fold(r.legs[j-5],initial.legs[j-5],parts[j],p,j-5));
    for(const [i,o] of actor.entries()){
      assert(o.g===last[i].g);
      const size=o.world.determinant()+(o.lower?.determinant()??0);
      assert(Math.abs(size-last[i].world.determinant())<1e-9);
    }
    const skull=at(r.head);
    return {actor,angle:opening(t),skull,centre,face:V(0,0,-1).applyQuaternion(world(r.neck))};
  };
}
