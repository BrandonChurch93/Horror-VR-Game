// R779, browser candidate. One upright N31 stack, open D21 only. No
// observer, player state, rule clock, node API, renderer or scene writes.
// Construct once from the loaded room and prop assets, not once per toss.
import {Box3,Matrix4,Triangle,Vector3} from 'three';

export const limits=Object.freeze({nodes:16384,pairs:1536,contacts:3});
export const response=Object.freeze({restitution:.1,friction:.35});
const V=(...x)=>new Vector3(...x);
const timeSlop=1e-10,edgeSlop=1e-10;

function collect(mesh,matrix,label,zone){
  const {index,attributes:{position:p}}=mesh.geometry,faces=[];
  const at=i=>V().fromBufferAttribute(p,index?index.getX(i):i).applyMatrix4(matrix);
  for(let i=0;i<(index?.count??p.count);i+=3){
    const a=at(i),b=at(i+1),c=at(i+2);
    const box=new Box3().setFromPoints([a,b,c]);
    if(zone&&!box.intersectsBox(zone))continue;
    const tri=new Triangle(a,b,c),normal=tri.getNormal(V());
    if(!normal.lengthSq()||zone&&!zone.intersectsTriangle(tri))continue;
    const points=[a,b,c];
    const edges=points.map((o,j)=>{
      const d=V().subVectors(points[(j+1)%3],o);
      return {o,d,inward:V().crossVectors(normal,d).normalize()};
    });
    faces.push({box,center:box.getCenter(V()),id:label+'#'+i/3,normal,points,edges});
  }
  return faces;
}

// Fixed balanced trees. Split by centroid rather than longest wall
// edge: the plaster triangles also include long runs above the opening.
function tree(faces){
  if(!faces.length)throw Error('Empty ceramic collision mesh');
  if(faces.length===1)return {box:faces[0].box,face:faces[0],size:1};
  const span=new Box3();
  for(const f of faces)span.expandByPoint(f.center);
  const s=span.getSize(V()),k=s.x>s.y&&s.x>s.z?'x':s.y>s.z?'y':'z';
  faces.sort((a,b)=>a.center[k]-b.center[k]);
  const m=faces.length>>1,l=tree(faces.slice(0,m)),r=tree(faces.slice(m));
  return {box:l.box.clone().union(r.box),l,r,size:faces.length};
}

// Exact feature sweep for a translation starting in free space. Either
// a vertex meets a face (in either order), or two edges meet. A minimum
// over *times*, not the first triangle in traversal order. A zero-time
// start or an exhausted budget must never become a claimed clear step.
function solver(moving,fixed){
  const delta=V(),start=V(),w=V(),n=V(),u=V(),p=V(),x=V(),hitN=V(),hitP=V();
  let work,t,part,other,feature;
  function remember(at,normal,point,a,b,kind){
    if(at>1||at< -timeSlop||at>=t-timeSlop)return;
    t=Math.max(0,at);part=a;other=b;feature=kind;
    hitN.copy(normal).normalize();
    if(hitN.dot(delta)>0)hitN.negate();
    hitP.copy(point);
  }
  function inside(face,q){
    for(let i=0;i<3;i++){
      const e=face.edges[i];
      if(x.subVectors(q,e.o).dot(e.inward)<-edgeSlop)return false;
    }
    return true;
  }
  function faces(a,b){
    const ab=delta.dot(b.normal),ba=delta.dot(a.normal);
    if(Math.abs(ab)>1e-13)for(let i=0;i<3;i++){
      p.addVectors(start,a.points[i]);
      const at=w.subVectors(b.points[0],p).dot(b.normal)/ab;
      if(at< -timeSlop||at>1||at>=t-timeSlop)continue;
      p.addScaledVector(delta,at);
      if(inside(b,p))remember(at,b.normal,p,a,b,'rim');
    }
    if(Math.abs(ba)>1e-13)for(let i=0;i<3;i++){
      p.subVectors(b.points[i],start);
      const at=w.subVectors(p,a.points[0]).dot(a.normal)/ba;
      if(at< -timeSlop||at>1||at>=t-timeSlop)continue;
      p.addScaledVector(delta,-at);
      if(inside(a,p))remember(at,a.normal,b.points[i],a,b,'corner');
    }
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const A=a.edges[i],B=b.edges[j];
      n.crossVectors(A.d,B.d);
      const l=n.lengthSq(),rate=n.dot(delta);
      if(l<1e-24||rate*rate<l*1e-26)continue;
      w.subVectors(B.o,A.o).sub(start);
      const at=n.dot(w)/rate;
      if(at< -timeSlop||at>1||at>=t-timeSlop)continue;
      w.addScaledVector(delta,-at);
      const s=u.crossVectors(w,B.d).dot(n)/l;
      if(s< -edgeSlop||s>1+edgeSlop)continue;
      const r=u.crossVectors(w,A.d).dot(n)/l;
      if(r< -edgeSlop||r>1+edgeSlop)continue;
      remember(at,n,p.copy(B.o).addScaledVector(B.d,r),a,b,'edges');
    }
  }
  // Intersect the three slab intervals before paying for triangle
  // features. Clamp to the best time found in earlier subtrees.
  const keys=['x','y','z'];
  function visit(a,b){
    if(work.refused)return;
    if(work.nodes===limits.nodes){work.refused='nodes';return;}
    work.nodes++;
    let lo=0,hi=Math.min(1,t);
    for(let i=0;i<3;i++){
      const k=keys[i],vel=delta[k];
      const l=b.box.min[k]-a.box.max[k]-start[k]-edgeSlop;
      const r=b.box.max[k]-a.box.min[k]-start[k]+edgeSlop;
      if(!vel){if(l>0||r<0)return;continue;}
      lo=Math.max(lo,(vel>0?l:r)/vel);
      hi=Math.min(hi,(vel>0?r:l)/vel);
      if(hi<lo)return;
    }
    if(a.face&&b.face){
      if(work.pairs===limits.pairs){work.refused='pairs';return;}
      work.pairs++;faces(a.face,b.face);
    }else if(b.face){visit(a.l,b);visit(a.r,b);}
    else{visit(a,b.l);visit(a,b.r);}
  }
  return (from,to,budget)=>{
    work=budget;start.copy(from);delta.subVectors(to,from);t=Infinity;
    visit(moving,fixed);
    if(work.refused||t===Infinity)return null;
    if(t<=timeSlop){work.refused='starting contact';return null;}
    return {t,normal:hitN.clone(),point:hitP.toArray(),feature,prop:part.id,
      wall:other.id,surface:other.normal.toArray()};
  };
}

export function createJamb({room,props,api},map){
  const door=map.doors.find(d=>d.code==='D21'),rec=api.copyAt('N31');
  if(door?.wall!=='v'||rec?.kind!=='mugs'||rec.turn[1]||rec.turn[2])
    throw Error('Expected vertical D21 and upright N31');
  const {x,y:z,w}=door,half=w/2+.45;
  // Include both low returns. The zero-height floor itself belongs to
  // the game's break step and is not a second source of impact sounds.
  const zone=new Box3(V(x-.35,1e-7,z-half),V(x+.35,map.door_h+.46,z+half));
  const model=props.copies.getObjectByName('copies: mugs crock');
  const turn=new Matrix4().makeRotationY(rec.turn[0]);
  turn.fromArray(Float32Array.from(turn.elements));
  const prop=tree(collect(model,turn,'N31')),wall=[];
  room.group.updateMatrixWorld(true);
  room.group.traverseVisible(o=>{
    if(!o.isMesh||!(/^(office|lobby)_/.test(o.name)))return;
    if(o.isInstancedMesh)throw Error('Expected static reveal');
    wall.push(...collect(o,o.matrixWorld,o.name,zone));
  });
  if(!['lobby','office'].every(id=>wall.some(f=>f.id.startsWith(id+'_'))))
    throw Error('Both sides of D21 required');
  const sweep=solver(prop,tree(wall)),min=prop.box.min,max=prop.box.max;
  const from=V(),v=V(),to=V(),test=V(),work={nodes:0,pairs:0,refused:null};
  // Null delegates to normal game physics. Refusal is distinct: do not
  // consume an unchecked step. In this trial any refusal fails the run.
  function advance(body,dt){
    work.nodes=work.pairs=0;work.refused=null;
    from.set(body.x,body.y,body.z);
    v.set(body.vx,body.vy,body.vz);
    to.copy(from).addScaledVector(v,dt);
    if(Math.min(from.x,to.x)+min.x>zone.max.x||Math.max(from.x,to.x)+max.x<zone.min.x||
       Math.min(from.y,to.y)+min.y<zone.min.y||Math.max(from.y,to.y)+max.y>zone.max.y||
       Math.min(from.z,to.z)+min.z<zone.min.z||Math.max(from.z,to.z)+max.z>zone.max.z)return null;
    let hits=null,remaining=dt;
    // A handle can glance off the bevel and hit the return in the
    // same tick. All sweeps, including the remainder, share one budget.
    for(let i=0;remaining>0;i++){
      // Start infinitesimally beyond the previous contact. Convert
      // the resulting time back to the original interval below.
      const skip=i?1e-7:0;
      const hit=sweep(test.copy(from).lerp(to,skip),to,work);
      if(work.refused)return {refused:work.refused};
      if(!hit)break;
      if(i===limits.contacts){work.refused='contacts';return {refused:work.refused};}
      hit.t=skip+(1-skip)*hit.t;
      const n=hit.normal,impact=from.clone().lerp(to,hit.t),vn=v.dot(n);
      const bounce=v.clone().addScaledVector(n,-vn),speed=bounce.length();
      const impulse=-(1+response.restitution)*vn;
      bounce.multiplyScalar(speed?Math.max(0,1-response.friction*impulse/speed):0)
        .addScaledVector(n,-response.restitution*vn);
      (hits??=[]).push({...hit,normal:n.toArray(),from:from.toArray(),v:v.toArray(),
        proposed:to.toArray(),at:impact.toArray(),bounce:bounce.toArray(),remaining});
      remaining*=1-hit.t;
      v.copy(bounce);from.copy(impact);to.copy(from).addScaledVector(v,remaining);
    }
    return hits?{hits,end:to.toArray(),velocity:v.toArray()}:null;
  }
  return {advance,work,triangles:[prop.size,wall.length]};
}
