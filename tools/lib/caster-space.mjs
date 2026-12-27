// Prove separation on the *drawn* chair, not by a ray through its
// centre or by pretending the hearing circle is a solid obstacle.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hash,map,rules} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
import {room,mm} from './swivel-clearance.mjs';
import {radius,sides} from './swivel-object.mjs';
import {west,north,pitch,chord,heading,square,travel,setPose} from './caster-roll.mjs';

const eq=assert.deepStrictEqual,R=rules.hand.body,epsilon=1e-7;
const V=(...p)=>new T.Vector3(...p),lowest=radius*(Math.cos(pitch/2)-1);
const gap=(a,b)=>Math.hypot(...['x','y','z'].map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
const extent=b=>[...b.min.toArray(),...b.max.toArray()].map(mm);
const normals=Array.from({length:32},(_,i)=>[Math.sin(i*Math.PI/16),Math.cos(i*Math.PI/16)]);
const same=(x,y)=>assert(Math.abs(x-y)<epsilon,x+' vs '+y);
eq([R,sides],[.04,24]);

// A linear projection reaches a vertex of the projected convex hull.
// Preserve every extremum, including the narrow bumper ribs.
function hull(m,{start=0,end=m.geometry.attributes.position.count}={}){
  const p=m.geometry.attributes.position,a=[];
  for(let j=start;j<end;j++)a.push([p.getX(j),p.getZ(j)]);
  a.sort(([x,z],[u,v])=>x-u||z-v);
  function side(list){
    const out=[];
    for(const [x,z] of list){
      while(out.length>1){
        const [u,v]=out.at(-2),[s,t]=out.at(-1);
        if((s-u)*(z-v)>(t-v)*(x-u))break;
        out.pop();
      }
      out.push([x,z]);
    }
    return out.slice(0,-1);
  }
  return [...side(a),...side(a.reverse())];
}
function at(points,yaw,u,v){
  const c=Math.cos(yaw),s=Math.sin(yaw),a=u*c-v*s,b=u*s+v*c;
  let high=-Infinity;
  for(const [x,z] of points)high=Math.max(high,a*x+b*z);
  return high;
}
function boundsOf(model,steering){
  const {feet,upper,wheels}=model;
  const rim=hull(upper),legs=hull(feet),reach=Math.max(...rim.map(([x,z])=>Math.hypot(x,z)));
  assert(feet.geometry.boundingBox.max.y<.36&&2*radius<.36&&reach<.5);
  for(const mesh of [feet,upper])assert(mesh.geometry.boundingBox.min.y+lowest>0);
  let width=0;
  const tyre=wheels[0].geometry.attributes.position;
  for(let j=0;j<tyre.count;j++){
    width=Math.max(width,Math.abs(tyre.getX(j)));
    assert(Math.hypot(tyre.getY(j),tyre.getZ(j))<=radius+1e-8);
  }
  for(const m of wheels){
    same(m.position.y,radius);assert(m.geometry===wheels[0].geometry);
    for(const x of [-width,width])for(const z of [-radius-1e-8,radius+1e-8])
      legs.push([m.position.x+x,m.position.z+z]);
  }
  const base=normals.map(([u,v])=>at(legs,heading,u,v));
  // For swivelling casters, include every orientation of the yokes
  // and every tyre rotation. The star itself does not swivel.
  if(steering)for(const m of wheels)for(const [i,[u,v]] of normals.entries()){
    const hub=at([[m.position.x,m.position.z]],heading,u,v);
    base[i]=Math.max(base[i],hub+steering.radius);
  }
  const memory=new Map();
  function lips(turn){
    if(!memory.has(turn))memory.set(turn,normals.map(([u,v])=>at(rim,turn-square,u,v)));
    return memory.get(turn);
  }
  function span(a,b){
    const l=lips(a),r=lips(b);
    // Linear interpolation of a rotated vertex underestimates its
    // outward excursion by at most r*dtheta^2/8. The star and the
    // enclosing tyre boxes only translate; do not add that twice.
    const pad=reach*(b-a)**2/8;
    return base.map((v,i)=>Math.max(v,Math.max(l[i],r[i])+pad));
  }
  return span;
}

// Sweep from one drawn pose to the next. Intrastep translation and
// yaw are linear, wheel angle follows polygonal roll. A separating
// plane must hold over the entire interval, or over both halves.
function sweep(span,a,b,level=0){
  const limit=span(a.turn,b.turn);
  const dir=a.dir??1;
  if(dir!==(b.dir??1))eq([a.distance,b.distance],[0,0]);
  const ax=a.x+dir*west*a.distance,az=a.z+north*a.distance;
  const bx=b.x+dir*west*b.distance,bz=b.z+north*b.distance;
  let best=-Infinity;
  for(const [i,[x,z]] of normals.entries()){
    const foot=R*(Math.abs(x)+Math.abs(z));
    best=Math.max(best,Math.min(ax*x+az*z,bx*x+bz*z)-foot-limit[i]);
  }
  if(best>=-epsilon)return best;
  if(level===10)assert.fail('Body at '+JSON.stringify([a,b,best]));
  const mid={k:(a.k+b.k)/2,dir};
  for(const f of ['x','z','distance','turn'])mid[f]=(a[f]+b[f])/2;
  return Math.min(sweep(span,a,mid,level+1),sweep(span,mid,b,level+1));
}

// Fully rotated tyre at every support change and between changes.
// A rolling wheel must put the same material point on the same floor
// point while that vertex is the support. Merely testing y misses slip.
function rollTest(model,home){
  const p=model.wheels[0].geometry.attributes.position;
  const v=V(),path=[];
  let worst=0,contacts=0;
  for(let i=0;i<=Math.round(4*travel/chord);i++){
    const d=i*chord/4,t=square*T.MathUtils.smootherstep(d,.04,.36);
    const {support,roll,lift}=setPose(model,home,d,t);
    const a=support*pitch;
    for(const w of model.wheels){
      let found=false,y=Infinity;
      for(let j=0;j<p.count;j++){
        v.fromBufferAttribute(p,j).applyMatrix4(w.matrixWorld);
        y=Math.min(y,v.y);
        if(Math.abs(p.getY(j)+radius*Math.cos(a))>1e-8||Math.abs(p.getZ(j)+radius*Math.sin(a))>1e-8)continue;
        const x=w.position.x+p.getX(j),z=w.position.z-support*chord;
        const err=Math.hypot(v.x-home.x-north*x-west*z,v.y,v.z-home.z+west*x-north*z);
        worst=Math.max(worst,err);found=true;
      }
      same(y,0);assert(found&&worst<1e-8);contacts++;
    }
    path.push([d,t,support,roll,lift]);
  }
  eq(contacts,5*path.length);
  return {poses:path.length,contacts,worst,path:hash(path)};
}

export function fit(pool,model,steering){
  const {home,floor,proof}=room(pool,model),span=boundsOf(model,steering);
  same(home.rot,2*Math.PI-square);
  const tyres=steering?steering.test(model,home):rollTest(model,home),bounds=new T.Box3();
  const high=model.upper.geometry.boundingBox.max.y;
  // Below .36 m all saddle angles are possible. Beyond it even a
  // silent push has squared the seat. Cover both entire angular ranges,
  // including any partial knock while the chair is coming back.
  const peak=T.MathUtils.degToRad(47);
  for(const [lo,hi,t] of [[0,.36,0],[.36,travel,square]]){
    for(let i=0;i<64;i++){
      const r=span(t+(peak-t)*i/64,t+(peak-t)*(i+1)/64);
      bounds.expandByPoint(V(home.x-hi*west-r[24],0,home.z-hi*north-r[16]));
      bounds.expandByPoint(V(home.x+(steering?hi:-lo)*west+r[8],high,home.z-lo*north+r[0]));
    }
  }
  bounds.expandByScalar(epsilon);
  // The two triangulated floor panels were checked by room(). Stay
  // inside them, then retest all nonfloor triangles with the new sweep.
  const [a,b]=proof.panels;
  const edge=Math.min(bounds.min.x-a[0][0]/1000,a[1][0]/1000-bounds.max.x,
    bounds.min.z-a[0][2]/1000,b[1][2]/1000-bounds.max.z);
  assert(edge>.000002);
  const desk=map.furn.find(p=>p.room==='office'&&p.id==='desk');
  const wood=gap(bounds,new T.Box3(V(desk.x0,0,desk.y0),V(desk.x1,desk.h,desk.y1)));
  assert(wood>0,JSON.stringify(extent(bounds)));
  let architecture=Infinity,n=0;
  pool.room.group.traverse(o=>{
    if(!o.isMesh||o===floor||!o.name.startsWith('office_'))return;
    for(const f of triangles(o,o.matrixWorld,o.name)){
      const d=gap(f.box,bounds);assert(d>0,o.name);architecture=Math.min(architecture,d);n++;
    }
  });
  assert(n>0);
  const result={bounds:extent(bounds),edge:mm(edge),desk:mm(wood),architecture:mm(architecture),
    triangles:n,tyres,stock:hash(proof)};
  return {span,bounds,home,floor,proof:result,driver:steering};
}

export function route(fit){
  let prior,minimum=Infinity,closest,peak=0,fast=0,returned,begin,end;
  const samples=[];
  return {
    add(v){
      if(prior)eq(v.k,prior.k+1);
      // If a step straddles the start of the square-seat zone, the
      // interpolation can still be a fraction shy of square at .36.
      // Verify that short bridge against all four room bounds directly.
      const a=prior??v,lo=Math.min(a.distance,v.distance),hi=Math.max(a.distance,v.distance);
      if(hi>.36&&Math.min(a.turn,v.turn)<square){
        const l=fit.span(a.turn,v.turn),{x,z}=fit.home;
        const east=v.dir===-1;
        assert(fit.bounds.containsPoint(V(x+(east?lo:-hi)*west-l[24],0,z-hi*north-l[16])));
        assert(fit.bounds.containsPoint(V(x+(east?hi:-lo)*west+l[8],0,z-lo*north+l[0])));
      }
      const d=sweep(fit.span,prior??v,v);
      if(d<minimum){minimum=d;closest=v.k;}
      if(v.distance>0){begin??=v.k;end=v.k;}
      if(prior?.distance>0&&v.distance===0)returned=v.k;
      fast=Math.max(fast,Math.abs(v.distance-(prior?.distance??0)));
      peak=Math.max(peak,v.distance);
      samples.push([v.k,v.x,v.z,v.pressed,v.distance,v.turn,v.age,d]);
      prior=v;
    },
    report:()=>({steps:samples.length,begin,end,returned,peak:mm(peak),largestStep:mm(fast),
      separation:mm(Math.max(0,minimum)),closest,path:hash(samples)})
  };
}

// Use the deformed gloves and actual instance transforms, including
// the carried ceramic. Broad boxes alone would count reaching over
// the cushion as contact with the top of the back.
function box(o){
  const m=new T.Matrix4(),b=new T.Box3(),v=V();
  assert(o.visible&&o.material.visible);
  if(o.isSkinnedMesh){o.skeleton.update();m.copy(o.matrixWorld);}
  else {eq(o.count,1);o.getMatrixAt(0,m);m.premultiply(o.matrixWorld);}
  assert(m.determinant()!==0);
  for(let j=0;j<o.geometry.attributes.position.count;j++){
    if(o.isSkinnedMesh)o.getVertexPosition(j,v);else v.fromBufferAttribute(o.geometry.attributes.position,j);
    b.expandByPoint(v.applyMatrix4(m));
  }
  return b;
}
function parts(m,matrix){
  const p=m.geometry.attributes.position,v=V();
  return m.userData.parts.map(row=>{
    const local=new T.Box3();
    for(let j=row.start;j<row.end;j++)local.expandByPoint(v.fromBufferAttribute(p,j).applyMatrix4(matrix));
    return local;
  });
}
// For a linear blend of drawn vertices, min of a box can only rise
// above the chord between its endpoint minima; max can only fall.
// Subdivide the six affine gap bounds if the separating axis changes.
// The saddle rotates rather than blending. Pad its horizontal chords
// by r*dtheta^2/8 and its vertical ones by the whole axle excursion.
function separate(A,B,C,D,pad,level=0){
  const gaps=[];
  for(const k of ['x','y','z']){
    const e=k==='y'?-lowest:pad;
    gaps.push([A.min[k]-C.max[k]-e,B.min[k]-D.max[k]-e],
      [C.min[k]-A.max[k]-e,D.min[k]-B.max[k]-e]);
  }
  function bound(list,n){
    const d=Math.max(...list.map(([a,b])=>Math.min(a,b)));
    if(d>epsilon||n===10)return d;
    return Math.min(bound(list.map(([a,b])=>[a,(a+b)/2]),n+1),
      bound(list.map(([a,b])=>[(a+b)/2,b]),n+1));
  }
  return bound(gaps,level);
}
export function grips(bounds){
  const samples=[],small={},at={},swept={},intervals={},near={};
  let prev;
  function see({scene,model,b,turn},mugs=false){
    const list=['hand: left','hand: right','copies: torch metal'];
    if(mugs)list.push('copies: mugs crock');
    const row=[b.steps],upper=model.upper;
    const cur={k:b.steps,turn,matrix:upper.matrixWorld.clone(),volumes:{}};
    const split=v=>v.parts??=parts(upper,v.matrix);
    for(const name of list){
      const volume=cur.volumes[name]=box(scene.getObjectByName(name));
      let d=gap(volume,bounds);
      if(!d){
        assert(volume.min.y>.36,'Inspect base as well at '+b.steps);
        d=Math.min(volume.min.y-.36,...split(cur).map(p=>gap(volume,p)));
        assert(d>epsilon,[b.steps,name,extent(volume),model.root.position.toArray()].join(' '));
      }
      if(d<(small[name]??Infinity)){small[name]=d;at[name]=b.steps;}
      let lower=null;
      if(prev){
        const A=prev.volumes[name],B=volume,hull=A.clone().union(B);
        let margin=gap(hull,bounds);
        if(!margin){
          // A missing intermediate sample must never become a pass.
          eq(b.steps,prev.k+1);
          const pad=.5*(cur.turn-prev.turn)**2/8,before=split(prev),now=split(cur);
          margin=Math.min(hull.min.y-.36,...now.map((p,i)=>separate(A,B,before[i],p,pad)));
        }
        assert(margin>epsilon,[prev.k,b.steps,name,margin].join(' '));
        if(margin<(swept[name]??Infinity)){swept[name]=margin;near[name]=b.steps;}
        intervals[name]=(intervals[name]??0)+1;lower=mm(margin);
      }
      row.push([...extent(volume),mm(d),lower]);
    }
    samples.push(row);prev=cur;
  }
  const toMM=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,mm(v)]));
  return {see,report:()=>({poses:samples.length,at,min:toMM(small),intervals,near,swept:toMM(swept),path:hash(samples)})};
}
