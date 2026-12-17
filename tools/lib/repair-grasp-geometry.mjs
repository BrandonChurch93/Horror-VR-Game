// R430: measure the surface seen in the game. A strict crossing needs a
// witness, not just intersecting bounds. A nonzero gap is a surface distance,
// not a test of containment, pressure, controller clearance or playability.
import assert from 'node:assert/strict';
import {Box3,Matrix4,PerspectiveCamera,Ray,Triangle,Vector3} from 'three';

const xyz=['x','y','z'],unit=x=>Math.max(0,Math.min(1,x));
const v=a=>new Vector3().fromArray(a),mat=a=>new Matrix4().fromArray(a);
export function faces({points,index,name,face,influence}){
  const vs=points.map(v),out=[];
  assert(vs.length&&vs.every(p=>xyz.every(k=>Number.isFinite(p[k]))));
  assert(index.length&&index.length%3===0&&index.every(i=>Number.isInteger(i)&&vs[i]));
  if(face)assert.equal(face.length,index.length/3);
  if(influence)assert.equal(influence.length,index.length/3);
  for(let i=0;i<index.length;i+=3){
    const p=index.slice(i,i+3).map(k=>vs[k]),t=new Triangle(...p);
    out.push({p,t,name,n:face?face[i/3]:i/3,influence:influence?.[i/3],
      box:new Box3().setFromPoints(p),normal:t.getNormal(new Vector3())});
  }
  return out;
}

const d=new Vector3(),point=new Vector3(),bary=new Vector3();
// Independently intersect an edge with the plane, then require all three
// weights inside. Also flag non-strict hits so they cannot yield false gaps.
function pierce(a,b){
  const normal=b.normal;
  if(!normal.lengthSq())return;
  let grazed=false;
  for(let i=0;i<3;i++){
    const p=a.p[i],q=a.p[(i+1)%3];
    const first=d.subVectors(p,b.t.a).dot(normal),last=d.subVectors(q,b.t.a).dot(normal);
    if(first*last>0||first===last)continue;
    const f=first/(first-last);
    point.lerpVectors(p,q,f);
    if(!b.t.getBarycoord(point,bary)||!xyz.every(k=>bary[k]>=-1e-10))continue;
    grazed=true;
    if(Math.min(f,1-f,bary.x,bary.y,bary.z)<=1e-6||Math.min(Math.abs(first),Math.abs(last))<=1e-10)continue;
    const verify=new Vector3().addScaledVector(b.t.a,bary.x)
      .addScaledVector(b.t.b,bary.y).addScaledVector(b.t.c,bary.z);
    assert(first*last<0&&point.distanceTo(verify)<1e-8);
    return {edge:i,f,weights:bary.toArray(),point:point.toArray(),ends:[first,last]};
  }
  return grazed?null:undefined;
}
const u=new Vector3(),w=new Vector3(),z=new Vector3();
// Squared distance between two closed segments, including when the nearest
// points are both inside edges. A collapsed edge is a vertex.
function segment(a,b,c,e){
  u.subVectors(b,a);w.subVectors(e,c);z.subVectors(a,c);
  const A=u.lengthSq(),B=u.dot(w),C=w.lengthSq(),D=u.dot(z),E=w.dot(z),det=A*C-B*B;
  let f=det>0?unit((B*E-C*D)/det):0,g=C>0?(B*f+E)/C:0;
  if(!C||g<0){g=0;f=A?unit(-D/A):0;}
  else if(g>1){g=1;f=A?unit((B-D)/A):0;}
  return z.addScaledVector(u,f).addScaledVector(w,-g).lengthSq();
}
const sep=(a,b,c,e)=>Math.max(0,a-e,c-b);
function lower(a,b){
  const x=sep(a.min.x,a.max.x,b.min.x,b.max.x),y=sep(a.min.y,a.max.y,b.min.y,b.max.y),
    z=sep(a.min.z,a.max.z,b.min.z,b.max.z);
  return x*x+y*y+z*z;
}
function feature(a,b){
  let best=Infinity;
  for(let i=0;i<3;i++){
    if(b.normal.lengthSq())best=Math.min(best,a.p[i].distanceToSquared(b.t.closestPointToPoint(a.p[i],point)));
    if(a.normal.lengthSq())best=Math.min(best,b.p[i].distanceToSquared(a.t.closestPointToPoint(b.p[i],point)));
    for(let j=0;j<3;j++)best=Math.min(best,segment(a.p[i],a.p[(i+1)%3],b.p[j],b.p[(j+1)%3]));
  }
  return best;
}
export function contact(hand,solid){
  let pairs=0,best=Infinity,witness=null,nearest=null;
  const byMesh=new Map(),byHand=new Map();
  for(const a of hand)for(const b of solid){
    const l=lower(a.box,b.box);
    if(l>best)continue;
    if(!l){
      const x=pierce(a,b),y=x?undefined:pierce(b,a);
      if(x!==undefined||y!==undefined)best=0;
      if(x||y){
        pairs++;byMesh.set(b.name,(byMesh.get(b.name)??0)+1);
        if(a.influence)byHand.set(a.influence,(byHand.get(a.influence)??0)+1);
        witness??={glove:a.n,influence:a.influence,mesh:b.name,face:b.n,from:x?'glove':'other',...(x??y)};
      }
    }
    if(best===0)continue;
    const distance=feature(a,b);
    assert(distance>=l-1e-12);
    if(distance<best){best=distance;nearest={glove:a.n,mesh:b.name,face:b.n};}
  }
  assert(Number.isFinite(best)&&!!witness===(pairs>0));
  if(hand[0].influence)assert.equal([...byHand.values()].reduce((a,b)=>a+b,0),pairs);
  return {pairs,byMesh:Object.fromEntries(byMesh),byHand:Object.fromEntries(byHand),
    gapMm:1000*Math.sqrt(best),witness,nearest:best>0?nearest:null};
}

// Two-sided triangle order through the captured eyes. This ignores shaders,
// alpha, MSAA, scene outside the local neighbourhood, lens and headset optics.
export function sight(eye,hand,target,nearby){
  const [,,width,height]=eye.viewport,view=mat(eye.view),clip=mat(eye.projection).multiply(view);
  const origin=new Vector3().setFromMatrixPosition(view.clone().invert()),unclip=clip.clone().invert();
  const ray=new Ray(origin),hit=new Vector3(),rect=new Box3();
  for(const {p} of target)for(const vert of p){
    const a=vert.clone().applyMatrix4(clip);
    assert(xyz.every(k=>Math.abs(a[k])<1),'part outside the recorded eye');
    rect.expandByPoint(new Vector3((1+a.x)*width/2,(1+a.y)*height/2,0));
  }
  // Whole mesh bounds, then individual triangle boxes, then exact depth.
  const group=fs=>({fs,box:fs.reduce((box,f)=>box.union(f.box),new Box3())});
  const [h,t,s]=[hand,target,nearby].map(group);
  function first({fs,box}){
    if(!ray.intersectsBox(box))return Infinity;
    let min=Infinity;
    for(const f of fs)if(ray.intersectsBox(f.box)&&ray.intersectTriangle(...f.p,false,hit))
      min=Math.min(min,origin.distanceTo(hit));
    return min;
  }
  let samples=0,gloveFirst=0,localFirst=0,either=0,ties=0;
  for(let x=Math.floor(rect.min.x);x<rect.max.x;x++)for(let y=Math.floor(rect.min.y);y<rect.max.y;y++){
    ray.direction.set((x+.5)*2/width-1,(y+.5)*2/height-1,0).applyMatrix4(unclip).sub(origin).normalize();
    const a=first(t);if(!Number.isFinite(a))continue;
    const g=first(h),r=first(s);
    samples++;
    if(g<a-1e-7)gloveFirst++;
    if(r<a-1e-7)localFirst++;
    if(Math.min(g,r)<a-1e-7)either++;
    if(Math.abs(g-a)<=1e-7||Math.abs(r-a)<=1e-7)ties++;
  }
  assert(samples>0);
  return {samples,gloveFirst,localFirst,either,ties,
    rect:[rect.min.x,height-rect.max.y,rect.max.x,height-rect.min.y]};
}

export function controls(){
  const tri=points=>faces({points,index:[0,1,2],name:'control'});
  const plane=h=>tri([[-1,-1,h],[1,-1,h],[0,1,h]]);
  const crossing=tri([[0,0,-1],[0,0,1],[2,0,0]]),a=plane(0);
  assert.equal(contact(crossing,a).pairs,1);assert.equal(contact(a,crossing).pairs,1);
  for(const b of [a,tri([[0,0,0],[0,0,1],[1,0,1]])]){
    const r=contact(a,b);assert.equal(r.pairs,0);assert.equal(r.gapMm,0);
  }
  assert.equal(contact(a,plane(.25)).gapMm,250);
  const left=tri([[-1,0,0],[1,0,0],[0,-1,-1]]),right=tri([[0,-1,.5],[0,1,.5],[0,0,2]]);
  assert.equal(contact(left,right).gapMm,500);assert.equal(contact(right,left).gapMm,500);
  const cam=new PerspectiveCamera(90,1,.1,10),eye={view:cam.matrixWorldInverse.toArray(),
    projection:cam.projectionMatrix.toArray(),viewport:[0,0,48,48]};
  const before=sight(eye,plane(-1.5),plane(-2),plane(-3)),after=sight(eye,plane(-3),plane(-2),plane(-1.5));
  assert(before.samples===before.gloveFirst&&!before.localFirst&&after.samples===before.samples);
  assert(after.localFirst===after.samples&&!after.gloveFirst&&after.either===after.samples);
  console.log('Controls: both crossing orders; tip, coplanar, separated, skew edges both ways; glove vs room depths.');
}
