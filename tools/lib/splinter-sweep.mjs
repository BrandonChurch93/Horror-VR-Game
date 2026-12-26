// R711: check the packed model, not its list of piece centres. This is
// a sampled geometric test, not a general-purpose rigid body solver.
// node tools/lib/splinter-sweep.mjs out/work/<candidate>
import ok from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Vector3,Triangle,Ray} from 'three';
import {rig,decode} from './splinter-check.mjs';
import {room,x,z} from './vessel-raster.mjs';
import {pullPlan} from './amphora-inputs.mjs';
import {rules,hz,map,hash} from './listener-walk.mjs';
const eq=ok.deepStrictEqual,mm=v=>+(v*1000).toFixed(4);
const height=map.noise.find(n=>n.code==='N22').on,gravity=rules.hand.gravity;
const origin=new Vector3(),hit=new Vector3(),ray=new Ray();
const projected=v=>new Vector3(v.x-x,0,v.z-z);

// Refit a fixed tree of triangles on every pose. Count transverse
// edge/face crossings in both directions, not shared edges at t = 0.
function tree(tris){
  const box=new Box3();
  if(tris.length===1)return {box,tri:tris[0]};
  const centres=tris.map(t=>t.getMidpoint(new Vector3()));
  const d=box.setFromPoints(centres).getSize(new Vector3());
  const k=d.x>d.z?(d.x>d.y?'x':'y'):(d.z>d.y?'z':'y');
  const sorted=centres.map((p,i)=>[p[k],tris[i]]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
  const split=sorted.length>>1;
  return {box,left:tree(sorted.slice(0,split)),right:tree(sorted.slice(split))};
}
function refit({box,tri,left,right}){
  if(tri)return box.makeEmpty().expandByPoint(tri.a).expandByPoint(tri.b).expandByPoint(tri.c);
  return box.copy(refit(left)).union(refit(right));
}
function cut(a,b,t){
  ray.origin.copy(a);ray.direction.subVectors(b,a);
  if(!ray.intersectTriangle(t.a,t.b,t.c,false,hit))return false;
  return hit.distanceToSquared(a)<ray.direction.lengthSq()*(1-1e-9)&&hit.distanceToSquared(a)>1e-20;
}
function pierced(t,q){return cut(t.a,t.b,q)||cut(t.b,t.c,q)||cut(t.c,t.a,q);}
function crosses(a,b){
  if(!a.box.intersectsBox(b.box))return false;
  if(a.tri&&b.tri)return pierced(a.tri,b.tri)||pierced(b.tri,a.tri);
  if(!a.tri&&!b.tri)return crosses(a.left,b.left)||crosses(a.right,b.left)||
    crosses(a.left,b.right)||crosses(a.right,b.right);
  return a.tri?crosses(a,b.left)||crosses(a,b.right):crosses(a.left,b)||crosses(a.right,b);
}

// A bound on every other triangle of the static room. For a vertical
// face the horizontal projection is a segment, not a filled triangle.
function distance(t){
  const {a,b,c}=t;
  if(t.getArea()>1e-14&&t.containsPoint(origin))return 0;
  let best=Infinity;
  for(const [p,q] of [[a,b],[b,c],[c,a]]){
    const v=q.clone().sub(p),f=Math.max(0,Math.min(1,-p.dot(v)/(v.lengthSq()||1)));
    best=Math.min(best,p.clone().addScaledVector(v,f).length());
  }
  return best;
}
export async function surrounds(){
  eq(room.sha256,'167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6');
  const scene=await decode('.',room);
  let oak=0,other=0,stone=Infinity,tiles=0,wide=0,top=0,overhead=Infinity,high=0;
  scene.traverse(m=>{
    if(!m.isMesh)return;
    const g=m.geometry,a=g.attributes.position,idx=g.index;
    const v=Array.from({length:a.count},(_,i)=>new Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld));
    for(let j=0;j<idx.count;j+=3){
      const pts=[0,1,2].map(i=>v[idx.getX(j+i)]),flat=pts.map(projected);
      if(m.name==='antiq_floor'){
        ok(pts.every(p=>Math.abs(p.y)<1e-6));tiles++;continue;
      }
      if(m.name==='antiq_wood'&&flat.every(p=>p.length()<.19)){
        oak++;wide=Math.max(wide,...flat.map(p=>p.length()));
        top=Math.max(top,...pts.map(p=>p.y));continue;
      }
      // A ceiling above the break overlaps the footprint. It must
      // separate vertically; test a sloping face by its LOWEST point.
      const low=Math.min(...pts.map(p=>p.y));
      if(low>1.6){high++;overhead=Math.min(overhead,low);continue;}
      other++;stone=Math.min(stone,distance(new Triangle(...flat)));
    }
  });
  eq([oak,tiles,Math.round(wide*1000),Math.round(top*1000)],[216,40,180,900]);
  ok(stone>.989&&wide<.18001&&Math.abs(height-top)<1e-6);
  ok(high>0&&Number.isFinite(overhead));
  return {oak,tiles,other,stone,top,wide,high,overhead};
}
// Envelope of both complete indicated approaches, between the previous
// and current body steps. The logged play trace also checks the positions
// the engine produces. This does not test a different player turning back.
function corridor(id){
  const p=pullPlan(id),[clip,exit]=p.legs.slice(3,5);
  eq([clip.inside[0],clip.last,exit.first],[11528,11555,11556]);
  const start=clip.inside[0];
  return t=>{
    const k=start+hz*t,l=k<=clip.last?clip:exit;
    ok(k>=l.first-1&&k<=l.last);
    const a=(k-l.first+1)/(l.last-l.first+1);
    return l.from.map((v,i)=>v+a*(l.to[i]-v));
  };
}
const walk=corridor('slow'),run=corridor('fast');
export function at(t,id){return (id==='slow'?walk:run)(t);}
function clearance(b,p,q){
  const [u,v]=p,[a,c]=q;
  return Math.max(b.min.x-Math.max(u,a),Math.min(u,a)-b.max.x,
    b.min.z-Math.max(v,c),Math.min(v,c)-b.max.z)-rules.hand.body;
}
const entry=()=>[Infinity];
const least=(r,g,t,name)=>{if(g<r[0])r.splice(0,3,g,t,name);};
const print=([v,t,name])=>[mm(v),mm(t),name];
export function sweep(s,h=600){
  const {pieces,solids,mat,api}=s;
  const parts=pieces.map(p=>{
    api.timing(p,height,gravity);
    const {verts,tris}=solids.get(p.name),pts=verts.map(a=>a.clone());
    const root=tree(tris.map(t=>new Triangle(...t.map(i=>pts[i]))));
    return {root,p,pts,verts};
  });
  const touches={},contacts=[],stand=entry(),floor=entry(),walking=entry(),sprinting=entry();
  let radius=0,maxY=0,pairs=0;
  const times=new Set(Array.from({length:h+1},(_,i)=>i/h));
  for(const p of pieces)for(const t of [p.delay,p.hit,p.hit+p.hop,p.stop])times.add(t);
  const centre=new Vector3();
  for(const t of [...times].sort((a,b)=>a-b)){
    const prev=t-1/hz,body=[walk(prev),walk(t),run(prev),run(t)];
    for(const {root,p,pts,verts} of parts){
      const m=api.sample(p,t,height,gravity);
      ok(Math.abs(m.determinant()-1)<1e-8);
      for(let j=0;j<pts.length;j++){
        const q=pts[j].copy(verts[j]).applyMatrix4(m);
        q.set(Math.fround(q.x),Math.fround(q.y),Math.fround(q.z)).applyMatrix4(mat);
        radius=Math.max(radius,Math.hypot(q.x-x,q.z-z));
      }
      const box=refit(root);
      maxY=Math.max(maxY,box.max.y);
      least(floor,box.min.y,t,p.name);
      least(walking,clearance(box,body[0],body[1]),t,p.name);
      least(sprinting,clearance(box,body[2],body[3]),t,p.name);
      // A single radial separating plane for the entire solid whenever
      // any part is below the tabletop. Include the wider oak foot.
      if(box.min.y<height-1e-6){
        box.getCenter(centre);const d=Math.hypot(centre.x-x,centre.z-z);
        const a=(centre.x-x)/d,b=(centre.z-z)/d;
        for(const q of pts)least(stand,(q.x-x)*a+(q.z-z)*b-.18001,t,p.name);
      }
      if(t===1){
        const support=pts.filter(q=>q.y<1e-6);
        contacts.push([p.name,mm(p.hit),mm(p.stop),support.length,mm(box.max.y)]);
      }
    }
    for(let i=0;i<parts.length;i++)for(let j=0;j<i;j++){
      if(!t)continue;
      pairs++;
      const a=parts[i],b=parts[j];
      if(!crosses(a.root,b.root))continue;
      const key=b.p.name+':'+a.p.name;
      const r=touches[key]??=[mm(t),0,0];r[1]=mm(t);r[2]++;
    }
  }
  return {rate:h,poses:times.size,pairs,stand:print(stand),floor:print(floor),walking:print(walking),
    sprinting:print(sprinting),radius:mm(radius),maxY:mm(maxY),contacts,touches};
}
export async function audit(root){
  const s=await rig(root),arch=await surrounds(),a=sweep(s);
  console.log('Room',JSON.stringify(arch));
  console.log('Clearances',JSON.stringify(a));
  ok(a.floor[0]>=-.001&&a.stand[0]>0&&a.walking[0]>0&&a.sprinting[0]>0&&a.radius<mm(arch.stone));
  ok(a.maxY<mm(arch.overhead));
  ok(a.contacts.every(([n,hit,stop,count])=>hit<stop&&stop<1000&&count>=3));
  for(const [key,[first,last]] of Object.entries(a.touches)){
    ok(key.startsWith('ear_')&&first<2&&last<40,key+' '+last);
  }
  console.log('Sweep',hash({arch,a}));return {arch,a};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await audit(process.argv[2]);
