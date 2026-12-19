// R454, before accepting any moving geometry. Frame matrices in metres.
// A clear distance to a camera is NOT a headset/face comfort certificate.
import assert from 'node:assert/strict';
import {BoxGeometry,Matrix4,Vector3} from 'three';
import {faces,contact} from './repair-grasp-geometry.mjs';
import {axis,turnAt,gripAt,points,mm,close} from './inset-record.mjs';

const eq=assert.deepEqual;
const origin=new Vector3(...axis),radius=p=>Math.hypot(p.x-origin.x,p.z-origin.z);
export function drawFaces(geo,world,name){
  const {vertices,indices}=geo;
  assert(vertices.length%3===0&&vertices.every(Number.isFinite));
  const m=new Matrix4().fromArray(world),v=new Vector3();
  const points=Array.from({length:vertices.length/3},(_,i)=>v.fromArray(vertices,i*3).applyMatrix4(m).toArray());
  return faces({name,points,index:indices??points.map((_,i)=>i)});
}
export function block([world,shown,...size],name){
  assert(shown);eq(size.length,3);
  const g=new BoxGeometry(...size);
  const v=drawFaces({vertices:Array.from(g.attributes.position.array),indices:Array.from(g.index.array)},world,name);
  g.dispose();return v;
}
export function gloveAt(skin,id,from){
  const mesh=skin.shapes[id],model=skin.models[mesh.id],pts=points(mesh);
  const local=pts.map(p=>p.map((v,j)=>v-from[j]));
  return f=>{
    const grip=gripAt(f);
    return faces({name:model.name,index:model.index,points:local.map(p=>p.map((v,j)=>v+grip[j]))});
  };
}
export function atAngle(parts){
  return f=>parts.flatMap(({geom,id,base})=>{
    const pose=turnAt(f).multiply(new Matrix4().fromArray(base)).toArray();
    return drawFaces(geom,pose,id);
  });
}
export function rim(faces){
  const r=Math.max(...faces.flatMap(t=>t.p.map(radius)));
  assert(r>0&&Number.isFinite(r));
  return r;
}
// Reverse triangle inequality in the horizontal plane. Every point of
// every triangle has radius <= the largest vertex radius by convexity.
// The certificate includes recessed fittings at their actual depths.
export function viewGap(surface,eye){
  const r=rim(surface(0)),v=new Vector3(...eye),bound=radius(v)-r,point=new Vector3();
  const steps=Array.from({length:17},(_,j)=>{
    const triangles=surface(j/16);
    assert(Math.abs(rim(triangles)-r)<1e-7);
    const nearest=Math.min(...triangles.map(t=>v.distanceTo(t.t.closestPointToPoint(v,point))));
    assert(nearest>=bound-1e-8);
    return mm(nearest);
  });
  return {eye,radius:r,lowerMm:bound*1000,stepsMm:steps};
}
export function gap(a,b){
  const {pairs,gapMm,witness,nearest}=contact(a,b);
  return {pairs,gapMm,witness,nearest};
}
// Two meshes in rigid horizontal rotation, or the same closed hand
// translated along its quarter-circle grip path. At an interval's
// midpoint the sum of the two maximum chord lengths bounds the total
// possible reduction in the surface gap to either end, inside included.
// Subdivide unresolved intervals. A strict piercing is a FAIL; touching
// or exhausting precision is inconclusive and can never give a PASS.
// This tests clearance of surfaces, not inside/outside classification.
export function sweep(first,second,radiusSum,linear=0){
  assert([linear,radiusSum].every(n=>Number.isFinite(n)&&n>=0)&&radiusSum+linear>0);
  const seen=new Map(),tried=[],limit=14;
  let lowerMm=Infinity,best=null;
  function sample(f){
    if(!seen.has(f)){
      const r={f,...gap(first(f),second(f))};
      if(!best||r.gapMm<best.gapMm||(r.pairs&&!best.pairs))best=r;
      seen.set(f,r);
    }
    return seen.get(f);
  }
  for(const f of [0,.25,.5,.75,1])sample(f);
  function interval(a,b,n){
    if(best.pairs)return false;
    const r=sample((a+b)/2);
    const slack=r.gapMm-2000*radiusSum*Math.sin((b-a)*Math.PI/8)-500*linear*(b-a)-1e-5;
    if(slack>0){
      lowerMm=Math.min(lowerMm,slack);
      tried.push([a,b]);return true;
    }
    if(r.pairs||n===limit||seen.size>=1025)return false;
    return interval(a,(a+b)/2,n+1)&&interval((a+b)/2,b,n+1);
  }
  const clear=interval(0,1,0);
  if(clear){
    let end=0;for(const [a,b] of tried){eq(a,end);end=b;}eq(end,1);
    assert(lowerMm>0&&!best.pairs);
  }
  return {outcome:clear?'separated':best.pairs?'pierced':'unresolved',lowerMm:clear?lowerMm:null,
    samples:seen.size,certifiedIntervals:tried.length,best};
}

export function geometryControls(){
  // A thin obstruction strictly between the five hand observations
  // would be invisible to an end-stop or quarter-stroke-only check.
  const transform=([x,y,z])=>new Matrix4().setPosition(x,y,z).toArray();
  const bar=f=>block([transform(gripAt(f)),true,.014,.05,.018],'moving');
  const cube=(f,rise)=>()=>{
    const p=gripAt(f);p[1]+=rise;
    return block([transform(p),true,.011,.035,.015],'fixture');
  };
  const wall=cube(.375,.014);
  for(const f of [0,.25,.5,.75,1])assert(gap(bar(f),wall()).gapMm>0);
  const fail=sweep(bar,wall,.25),ok=sweep(bar,cube(.375,.1),.25);
  eq(fail.outcome,'pierced');eq(fail.best.f,.375);eq(ok.outcome,'separated');
  close(fail.best.witness.point,gripAt(.375),.05);
  // The glove translates, but only the rigid leaf keeps every radius.
  const leaf=f=>block([turnAt(f).multiply(new Matrix4().makeTranslation(0,0,-.25)).toArray(),
    true,.014,.05,.018],'rotating');
  assert(viewGap(leaf,[.95,1.62,36.85]).lowerMm>0);
  const cursor=f=>block([transform([.12*f,0,0]),true,.01,.01,.01],'linear');
  const target=()=>block([transform([.045,.001,.002]),true,.008,.01,.01],'stationary');
  const slider=sweep(cursor,target,0,.12);
  eq(slider.outcome,'pierced');eq(slider.best.f,.375);
  return {hiddenCrossing:fail.best.f,linearCrossing:slider.best.f,clear:ok.lowerMm};
}
