// R546. Measure the exported triangles, not Blender's recipe or the lamp map.
// Run in the checkout with both the room and its folded record, with the
// original tree available in Git. No browser, new lights or camera overrides.
// node tools/lib/storage-seam-geometry.mjs [out/work/NEW.json]
// node tools/lib/storage-seam-geometry.mjs boards out/work/NEW.json
// node tools/lib/storage-seam-geometry.mjs aperture out/work/NEW.json OLD_EASE [NEW_EASE]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {Box3,Matrix4,Ray,Triangle,Vector3 as V} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,old='45adddf105b1fa1a037d0211114463d0f7a7c04b';
const git=(...a)=>execFileSync('git',a,{maxBuffer:12e6});
const before=f=>git('show',old+':'+f),json=(fn,f)=>JSON.parse(fn(f));
const model='data/rooms/storage.json',rooms='data/rooms.json',map='data/map.json';
const edge=[28.4,1.05,2.30],bar=[.035,.24,.035],eps=1e-5;
const near=(x,y)=>assert(Math.abs(x-y)<eps,x+' != '+y);
const key=p=>p.toArray().join(',');
const corners=t=>[t.a,t.b,t.c];
// Keep winding and repeated faces. A bake can renumber vertices, change UV1
// charts and rotate the starting vertex, but it cannot reverse an old face.
const id=t=>{
  const a=corners(t).map(key);
  return a.map((_,i)=>[...a.slice(i),...a.slice(0,i)].join(';')).sort()[0];
};
async function load(fn){
  const r=json(fn,model);
  eq(json(fn,rooms).storage,r);
  const bytes=rec=>{
    const b=fn('public/'+(rec.file??rec.one));
    eq([b.length,sha(b)],[rec.bytes,rec.sha256]);return b;
  };
  for(const bake of [r.air,r.light]){eq(bake.room_sha256,r.sha256);bytes(bake);}
  const b=bytes(r);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  const meshes=new Map();
  scene.traverse(m=>{
    if(!m.isMesh)return;
    eq(m.matrixWorld.toArray(),new Matrix4().toArray());
    const g=m.geometry,tri=[],p=g.attributes.position;
    const vertex=i=>new V().fromBufferAttribute(p,g.index?g.index.getX(i):i);
    const n=g.index?.count??p.count;eq(n%3,0);
    for(let i=0;i<n;i+=3)tri.push(new Triangle(vertex(i),vertex(i+1),vertex(i+2)));
    assert(!meshes.has(m.name));meshes.set(m.name,tri);
  });
  eq([...meshes.keys()].sort(),r.parts.map(x=>'storage_'+x).sort());
  return {r,meshes};
}

function difference(a,b){
  const left=new Map(),extra=[];
  for(const t of a){const k=id(t);left.set(k,(left.get(k)??0)+1);}
  for(const t of b){
    const k=id(t),n=left.get(k);
    if(!n)extra.push(t);else if(n===1)left.delete(k);else left.set(k,n-1);
  }
  eq(left.size,0,'old triangle lost, changed or reversed');return extra;
}
function crosses(t,u){
  const vertices=corners(t),v=new V(),d=new V();
  for(let i=0;i<3;i++){
    const a=vertices[i],length=d.subVectors(vertices[(i+1)%3],a).length();
    if(!length)continue;
    const hit=new Ray(a,d.normalize()).intersectTriangle(u.a,u.b,u.c,false,v);
    if(hit&&a.distanceTo(hit)<=length+eps)return true;
  }
  return false;
}
function connected(ts){
  // Also handles a tail sewn through a band without a common vertex.
  const parts=[];
  for(const t of ts){
    const join=parts.filter(group=>group.some(u=>corners(t).some(v=>corners(u).some(w=>v.equals(w)))||
      crosses(t,u)||crosses(u,t)));
    for(const part of join)parts.splice(parts.indexOf(part),1);
    parts.push([t,...join.flat()]);
  }
  return parts.map(p=>p.length);
}
function contacts(stand,ts,f){
  // Select the original closed 16-sided torso on each specified map circle.
  const side=stand.filter(t=>corners(t).every(v=>v.y<=1.76+eps&&
    Math.abs(Math.hypot(v.x-f.cx,v.z-f.cy)-f.r)<eps));
  eq(side.length,64);
  const hits=ts.filter(t=>side.some(u=>crosses(t,u)||crosses(u,t)));
  assert(hits.length,f.id+' detached');return hits.length;
}
// Reproduce only the H4 instances in things.js. Clamp the triangle against
// all six faces of each oriented box, not the enclosing world-axis bounds.
function barriers(h,cloth){
  eq(sha(read('src/game/things.js')),'6fbb5087b590b2ed1a6ec4de20128af4aeecd6624feb8ac05860f7793e163439');
  eq([h.kind,h.posture,h.x,h.y,h.ex,h.ey],['among','stand',28.4,1.5,28.4,2.75]);
  const frame=new Matrix4().makeRotationY(Math.PI).setPosition(h.ex,0,h.ey-.5),tall=1.9;
  function box(x,y,tilt,width,height,depth){
    const m=frame.clone().multiply(new Matrix4().makeRotationZ(tilt).setPosition(x,y,0));
    const inv=m.clone().invert(),half=new V(width,height,depth).multiplyScalar(.5);
    const clip=(a,key,sign)=>{
      const out=[];
      for(const [i,v] of a.entries()){
        const w=a[(i+1)%a.length],dv=sign*v[key]-half[key],dw=sign*w[key]-half[key];
        if(dv<=0)out.push(v);
        if((dv>0)!==(dw>0))out.push(v.clone().lerp(w,dv/(dv-dw)));
      }
      return out;
    };
    let count=0;const range=new Box3();
    for(const t of cloth){
      let poly=corners(t).map(v=>v.clone().applyMatrix4(inv));
      for(const k of ['x','y','z'])for(const s of [-1,1])poly=clip(poly,k,s);
      if(poly.length>=3){count++;for(const p of poly)range.expandByPoint(p.applyMatrix4(m));}
    }
    return {count,bounds:count?[range.min.toArray(),range.max.toArray()]:null};
  }
  const posts=[-.4,.4].map(x=>box(x,tall/2,0,.06,tall,.06));
  const lintel=box(0,tall,0,.86,.06,.06);
  const planks=[[.3,.22],[.55,-.18],[.8,.12]].map(([y,a])=>box(0,tall*y,a,1,.14,.05));
  const plankFront=frame.elements[14]+.025,crease=front(cloth,edge[0],tall*.55);
  eq(posts.map(p=>p.count),[0,0]);eq(lintel.count,0);
  return {frame:frame.elements[14],posts,lintel,planks,plankFront,crease,abovePlank:crease-plankFront,
     gripClearance:edge[2]-bar[2]/2-plankFront};
}
function front(ts,x,y){
  const ray=new Ray(new V(x,y,2.75),new V(0,0,-1));
  const hits=ts.map(t=>ray.intersectTriangle(t.a,t.b,t.c,false,new V())).filter(Boolean);
  return hits.length?Math.max(...hits.map(p=>p.z)):null;
}
function stable(r){
  const {air,light,own_things,bytes,sha256,...body}=r;
  const dimensions=({bytes,sha256,room_sha256,...x})=>x;
  return {body,air:dimensions(air),light:dimensions(light),rest:own_things.filter(x=>x.code!=='H4')};
}
const a=await load(before),b=await load(read),world=json(read,map);
eq(stable(a.r),stable(b.r));
eq(a.r.sha256,'c3f31d4edf7b93c977514d43734badffe5b82b11554f127938a9ca5643d58db0');
for(const path of [map,'data/sight.u8','config/showcase.json','config/rules.json','src/xr/way.js']){
  assert(read(path).equals(before(path)),path);
}
const from=json(before,rooms),to=json(read,rooms);eq({...from,storage:b.r},to);
const reference=process.argv[2]==='reference';
const counts={};let sheet;
for(const [name,original] of a.meshes){
  const now=b.meshes.get(name),extra=difference(original,now);
  if(name==='storage_plaster')sheet=extra;else eq(extra.length,0);
  counts[name]={before:original.length,after:now.length};
}
if(reference){
  eq(sheet.length,0);eq(a.r,b.r);
  for(const f of world.furn.filter(o=>['sheeted3','sheeted4'].includes(o.id))){
    const probe=[new Triangle(new V(f.cx,1,f.cy),new V(f.cx,1.2,f.cy+.6),new V(f.cx+.01,1,f.cy+.6))];
    eq(contacts(a.meshes.get('storage_plaster'),probe,f),1);
  }
  console.log('REFERENCE ONLY',JSON.stringify(counts));
}else{
  eq(b.r.own_things.filter(o=>o.code==='H4'),[{code:'H4',grip:edge}]);
  assert(sheet.length>0);const components=connected(sheet);eq(components,[sheet.length]);
  const box=new Box3().setFromPoints(sheet.flatMap(corners));
  const back=edge[2]-bar[2]/2,depths=[];
  for(let i=0;i<=24;i++){
    const y=edge[1]+bar[1]*(i/24-.5),z=front(sheet,edge[0],y);
    assert(z!==null,'no support at '+y);near(z,back);depths.push(z);
  }
  const support={};
  for(const key of ['sheeted3','sheeted4']){
    support[key]=contacts(a.meshes.get('storage_plaster'),sheet,world.furn.find(x=>x.id===key));
  }
  const spot=world.hides.find(h=>h.code==='H4');
  eq([spot.x,spot.y,spot.ex,spot.ey],[28.4,1.5,28.4,2.75]);
  assert(box.min.x>27&&box.max.x<29.65&&box.min.y>0&&box.min.z>1.4&&box.max.z<edge[2]);
  const heights=[1.48,1.62,1.70],widths=[-.032,0,.032];
  for(const y of heights)for(const dx of widths)eq(front(sheet,edge[0]+dx,y),null);
  const report={old,source:a.r.sha256,room:b.r.sha256,counts,geometry:digest(sheet.map(id).sort()),
    components,support,box:[box.min.toArray(),box.max.toArray()],edge,bar,back,
    samples:depths.length,largestGap:Math.max(...depths.map(d=>Math.abs(back-d))),
    approach:[28.35,2.75],reach:Math.hypot(edge[0]-28.35,edge[2]-2.75),
    clearAlongCentre:{heights,widths},lamps:b.r.lamps.length};
  const raw=JSON.stringify(report)+'\n';
  if(process.argv[2]==='boards'){
    const file=resolve(process.argv[3]);eq(dirname(file),realpathSync('out/work'));assert(file.endsWith('.json'));
    const b=JSON.stringify({geometry:report.geometry,...barriers(spot,sheet)})+'\n';
    writeFileSync(file,b,{flag:'wx',flush:true});eq(read(file,'utf8'),b);console.log('BOARDS',sha(b),b.trim());
  }else if(process.argv[2]==='aperture'){
    const {aperture}=await import('./storage-seam-aperture.mjs');
    await aperture(sheet,report,...process.argv.slice(3));
  }else if(process.argv[2]){
    const file=resolve(process.argv[2]);eq(dirname(file),realpathSync('out/work'));assert(file.endsWith('.json'));
    writeFileSync(file,raw,{flag:'wx',flush:true});eq(read(file,'utf8'),raw);
  }
  console.log('GEOMETRY',JSON.stringify(report),sha(raw));
}
