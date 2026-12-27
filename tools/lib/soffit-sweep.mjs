// R778. Translation only for the upright N31 stack in the middle
// of D21. Use the bevels and cornices of both installed GLBs. Neither
// the player grid nor a guessed aperture is a ceramic collider.
import assert from 'node:assert/strict';
import {Box3,Matrix4,Triangle,Vector3} from 'three';
import {hash,map} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...x)=>new Vector3(...x);
const door=map.doors.find(d=>d.code==='D21');
eq([door.wall,door.x,door.y,door.w,map.door_h,map.wall],['v',26,37.5,1.4,2.1,.15]);
const zone=new Box3(V(door.x-.45,map.door_h-.07,door.y-.23),V(door.x+.45,map.door_h+.5,door.y+.22));
const difference=(a,b)=>a.clone().sub(b);
const cross=(a,b)=>V().crossVectors(a,b);

function triangle(vertices,id){
  const [a,b,c]=vertices,tri=new Triangle(a,b,c);
  const norm=tri.getNormal(V()),edges=[difference(b,a),difference(c,b),difference(a,c)];
  return {vertices,id,norm,edges,tri,box:new Box3().setFromPoints(vertices)};
}
function readMesh(mesh,transform,prefix,keep){
  const {index,attributes:{position:p}}=mesh.geometry;
  const pts=Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i).applyMatrix4(transform));
  const faces=[],at=i=>pts[index?index.getX(i):i];
  for(let i=0;i<(index?.count??p.count);i+=3){
    const f=triangle([at(i),at(i+1),at(i+2)],prefix+'#'+i/3);
    if(f.norm.lengthSq()&&(!keep||keep.intersectsTriangle(f.tri)))faces.push(f);
  }
  return {pts,faces};
}
export function build({room,props,api}){
  room.group.updateMatrixWorld(true);
  const wall=[];
  room.group.traverseVisible(o=>{
    if(!o.isMesh||!(/^(office|lobby)_/.test(o.name)))return;
    assert(!o.isInstancedMesh);
    wall.push(...readMesh(o,o.matrixWorld,o.name,zone).faces);
  });
  for(const label of ['lobby','office']){
    const side=wall.filter(f=>f.id.startsWith(label+'_'));
    eq(side.length,40);
    assert(side.some(f=>f.norm.y===-1&&Math.abs(f.box.min.y-map.door_h)<1e-6));
  }
  const o=props.copies.getObjectByName('copies: mugs crock'),rec=api.copyAt('N31');
  eq([o.count,rec.kind,rec.turn],[1,'mugs',[17*Math.PI/180,0,0]]);
  // Match the Float32 instance buffer, not a second yaw convention.
  const rot=new Matrix4().makeRotationY(rec.turn[0]);
  rot.fromArray(Float32Array.from(rot.elements));
  const {pts,faces}=readMesh(o,rot,'N31');
  const extent=new Box3().setFromPoints(pts),lintel=new Box3();
  wall.forEach(f=>lintel.union(f.box));
  eq([pts.length,o.geometry.index.count,extent.min.y],[1568,2352,0]);
  assert(Math.abs(extent.max.y-.3)<1e-6);
  const diagram={vertices:pts.length,faces:faces.length,wall:wall.length,turn:rec.turn[0],
    surface:hash(wall.map(f=>[f.id,f.vertices])),stack:hash(faces.map(f=>f.vertices))};
  return {wall,lintel,pts,faces,extent,rot,diagram};
}

// Continuous separating axes: for every axis the projected intervals
// move linearly. Intersect the *times* of overlap. Testing endpoint
// triangles alone misses a complete crossing between displayed steps.
function overlap(A,B,from,delta){
  let enter=-Infinity,leave=1,normal;
  function clip(n){
    if(n.lengthSq()<1e-24)return true;
    n.normalize();
    const [a,b,c]=A.vertices.map(v=>v.dot(n));
    const [x,y,z]=B.vertices.map(v=>v.dot(n));
    const offset=from.dot(n),rate=delta.dot(n);
    let low=Math.min(x,y,z)-Math.max(a,b,c)-offset;
    let high=Math.max(x,y,z)-Math.min(a,b,c)-offset;
    if(Math.abs(rate)<1e-14)return low<=1e-12&&high>=-1e-12;
    if(rate<0)[low,high]=[high,low];
    const t=low/rate;
    if(t>enter){enter=t;normal=rate<0?n:n.negate();}
    leave=Math.min(leave,high/rate);
    return leave+1e-11>=enter&&leave>=0;
  }
  if(!clip(B.norm.clone())||!clip(A.norm.clone()))return null;
  for(const e of A.edges)for(const f of B.edges)if(!clip(cross(e,f)))return null;
  // With parallel planes the edge pairs alone do not separate two
  // triangles lying in the same plane. Add their in-plane normals.
  if(cross(A.norm,B.norm).lengthSq()<1e-18){
    for(const e of [...A.edges,...B.edges])if(!clip(cross(e,A.norm)))return null;
  }
  return enter>=0&&enter<=1?{t:enter,normal}:null;
}
export function movingBox(box,from,to){
  return box.clone().translate(from).union(box.clone().translate(to));
}
export function sweep(shape,from,to){
  const broad=movingBox(shape.extent,from,to);
  if(!broad.intersectsBox(shape.lintel))return null;
  const fixed=shape.wall.filter(f=>broad.intersectsBox(f.box));
  if(!fixed.length)return null;
  // This experiment has no side jamb or ceiling response. Reject a
  // pose outside the measured band instead of claiming it is clear.
  assert(broad.min.z>zone.min.z&&broad.max.z<zone.max.z&&broad.max.y<zone.max.y);
  const delta=difference(to,from);
  let first=null;
  for(const a of shape.faces){
    const q=movingBox(a.box,from,to);
    for(const b of fixed){
      if(!q.intersectsBox(b.box))continue;
      const hit=overlap(a,b,from,delta);
      if(!hit||first&&hit.t>=first.t-1e-11)continue;
      first={...hit,prop:a.id,wall:b.id,surface:b.norm.clone()};
    }
  }
  return first;
}

// Trial parameters, NOT measured properties of ceramic. Unit mass,
// no spin or extra forces. A glancing underside strike must not cost
// the entire horizontal velocity. The installed floor rule still owns
// the one and only fracture and noise, even on a hard face strike.
export const response={restitution:.1,friction:.35};
export function resolve(shape,body,dt,k){
  const from=V(body.x,body.y,body.z),v=V(body.vx,body.vy,body.vz);
  const proposed=from.clone().addScaledVector(v,dt);
  const hit=sweep(shape,from,proposed);
  if(!hit)return null;
  const {normal:n,t,prop,wall,surface}=hit;
  const at=from.clone().lerp(proposed,t),incident=v.dot(n);
  assert(incident<0);
  const tangent=v.clone().addScaledVector(n,-incident),speed=tangent.length();
  const impulse=-(1+response.restitution)*incident;
  const slip=speed?Math.max(0,1-response.friction*impulse/speed):0;
  const bounce=tangent.multiplyScalar(slip).addScaledVector(n,-response.restitution*incident);
  assert(bounce.lengthSq()<v.lengthSq()&&bounce.dot(n)>0);
  const end=at.clone().addScaledVector(bounce,(1-t)*dt);
  // A second impact inside the residual fraction needs a substep
  // solver. These cases may not silently pass through a second face.
  const away=at.clone().lerp(end,1e-6);
  assert(!sweep(shape,away,end),'two contacts in one step');
  return {k,t,prop,wall,at:at.toArray(),surface:surface.toArray(),normal:n.toArray(),
    from:from.toArray(),v:v.toArray(),proposed:proposed.toArray(),bounce:bounce.toArray(),end:end.toArray()};
}
