// R705. Work from the indexed locker and the actual two grips. All
// contact intervals are sampled at 1/4 of a rule tick, not video.
// DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1 node tools/lib/pintle-solid.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {hz,hash,sha,rules} from './listener-walk.mjs';
import {open} from './faceout-window.mjs';
import {motion,trackOf,surfaces} from './faceout-track.mjs';
import {gloves,handsAt} from './pintle-hands.mjs';
import {divide,sweepAngle} from './pintle-leaf.mjs';
import {bow,pulled} from './pintle-bow.mjs';
import {triangles,contact} from './pass-room.mjs';
import {nearest} from './gable-track.mjs';
import {runs} from './gable-shell.mjs';
import {round} from './creature-geometry.mjs';

const eq=assert.deepStrictEqual,V=(...q)=>new T.Vector3(...q),I=new T.Matrix4();
const XYZ=t=>[t.a,t.b,t.c],box=a=>a.reduce((b,f)=>b.union(f.box),new T.Box3());
const identity=a=>hash(a.map(f=>XYZ(f.t).map(v=>v.toArray())));
const bound=(t,name)=>({t,name,box:new T.Box3().setFromPoints(XYZ(t))});
const mm=b=>[b.min,b.max].map(v=>v.toArray().map(x=>Math.round(1000*x)));
const pairs=a=>Object.entries(a).map(([name,f])=>({name,f,box:box(f)}));
function closure(fs){
  // Coincidence is exact in the float32 GLB coordinates. Do not use a
  // millimetre grid, where a slit could disappear in the rounding.
  const e=new Map(),verts=new Set(),connected=fs.map(()=>new Set());
  let volume=0;
  const base=fs[0].t.a;
  for(const [i,{t}] of fs.entries()){
    assert(t.getArea()>0);
    const q=XYZ(t).map(v=>v.toArray().join(','));
    const [a,b,c]=XYZ(t).map(v=>v.clone().sub(base));
    volume+=a.dot(b.cross(c))/6;
    for(let j=0;j<3;j++){
      const a=q[j],b=q[(j+1)%3],key=a<b?a+' '+b:b+' '+a;
      verts.add(a);
      if(!e.has(key))e.set(key,[]);
      e.get(key).push([a<b?1:-1,i]);
    }
  }
  for(const [edge,used] of e){
    assert(used.length===2&&used[0][0]+used[1][0]===0,edge+' '+JSON.stringify(used));
    const i=used[0][1],j=used[1][1];
    connected[i].add(j);connected[j].add(i);
  }
  const seen=new Set([0]);
  for(const k of seen)for(const j of connected[k])seen.add(j);
  eq(seen.size,fs.length);eq(verts.size-e.size+fs.length,2);assert(volume>0);
  return {faces:fs.length,edges:e.size,vertices:verts.size,litres:round(volume*1000)};
}
export async function office(path,alreadyPulled=false){
  const b=read('public/rooms/office.glb');
  eq(sha(b),'5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b');
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(b).buffer,'');
  scene.updateMatrixWorld(true);
  // Match loadRooms, not just the raw GLB. Even an identity transform
  // re-normalises normals and both texture sets have an inverted V.
  // Keep all five recorded buffers in the comparison, before and after.
  for(const name of ['office_metal','office_plaster']){
    const src=scene.getObjectByName(name);
    eq(src.matrixWorld.toArray(),I.toArray());
    const geo=src.geometry.clone().applyMatrix4(src.matrixWorld);
    for(const key of ['uv','uv1']){
      const uv=geo.getAttribute(key);
      for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
      uv.needsUpdate=true;
    }
    src.geometry=geo;
  }
  const metal=scene.getObjectByName('office_metal'),start=metal.geometry;
  eq(metal.matrixWorld.toArray(),I.toArray());
  const old=triangles(metal,I),d=divide(T,metal),base=triangles(d.leaf,I,'door');
  const closed=closure(base);
  const all=new Set([...d.stays,...d.moving,918,919]);
  eq([all.size,Math.min(...all),Math.max(...all)],[1452,0,1451]);
  d.fit();const fixed=triangles(metal,I,'frame').slice(0,d.sizes[0]);
  const keep=fixed.filter((_,i)=>i!==918-d.moving.filter(j=>j<918).length&&
    i!==919-d.moving.filter(j=>j<918).length);
  eq(identity(keep),identity(d.stays.map(j=>old[j])));
  const toes=[918,919].map(j=>old[j]);
  const area=fs=>fs.reduce((a,f)=>a+f.t.getArea(),0);
  const flat=fs=>fs.filter(f=>f.box.min.y===Math.fround(.10)&&f.box.max.y===Math.fround(.10)&&
    f.box.min.x>=Math.fround(20.94)&&f.box.max.x<=Math.fround(21.46));
  eq([flat(fixed).length,flat(base).length],[2,2]);
  assert(Math.abs(area(flat(fixed))+area(flat(base))-area(toes))<1e-10);
  const {plaster}=await surfaces(path);
  const frame=fixed.filter(f=>f.box.min.x>=Math.fround(20.30)&&f.box.max.x<=Math.fround(22.10)&&
    f.box.min.z>=Math.fround(39.15)&&f.box.max.z<=Math.fround(39.85)&&f.box.max.y<=Math.fround(1.9));
  eq(frame.length,930);
  const wall=plaster.map(t=>bound(t,'plaster'));
  const metadata={original:old.length,retained:d.stays.length,transferred:d.moving.length,
    foot:toes.length,partition:d.sizes,closed,bounds:mm(box(base)),fixed:identity(keep),leaf:identity(base),
    plaster:identity(wall),frame:identity(frame)};
  const angle=k=>alreadyPulled?pulled(k/hz,XR):sweepAngle(k/hz,XR.dark.cut);
  const turn=theta=>{
    const m=d.swing(theta);
    assert(d.axis.clone().applyMatrix4(m).distanceTo(d.axis)<1e-10);
    return triangles(d.leaf,m,'door');
  };
  return {metadata,angle,posed:k=>turn(angle(k)),turn,d,base,fixed,frame,wall,finish(){
    d.release();eq(metal.geometry,start);eq(identity(triangles(metal,I)),identity(old));
  }};
}
function cross(a,b){
  // Keep the actual intersecting pair, not a broad-phase box overlap.
  if(!a.box.intersectsBox(b.box))return null;
  const small=a.f.filter(o=>o.box.intersectsBox(b.box));
  const large=b.f.filter(o=>o.box.intersectsBox(a.box));
  for(const x of small)for(const y of large){
    if(!x.box.intersectsBox(y.box)||!x.box.intersectsTriangle(y.t))continue;
    if(contact(x.t,y.t))return [a.f.indexOf(x),b.f.indexOf(y)];
  }
  return null;
}
function impacts(parts,surfaces){
  const hits=[];
  for(const a of parts)for(const b of surfaces){
    const q=cross(a,b);
    if(q)hits.push([a.name,b.name,...q]);
  }
  return hits;
}
const minEye=(f,lenses)=>lenses.map(v=>{
  let d=Infinity;const p=V();
  for(const {t} of f)if(t.getArea())d=Math.min(d,t.closestPointToPoint(v,p).distanceTo(v));
  return round(d);
});
function compact(rows){
  const by=new Map(),first={};
  for(const {k,hits} of rows)for(const [a,b,i,j] of hits){
    const name=a+' / '+b;
    if(!by.has(name)){by.set(name,[]);first[name]=[k,i,j];}
    by.get(name).push(k);
  }
  return {hits:Object.fromEntries([...by].map(([name,x])=>[name,runs(x)])),first};
}
export const forHands=r=>[r.rig,r.hand,r.fit.inRig,r.fit.rightAt,r.fit.lowest,r.fit.curls,
  r.controls.left.rot,r.controls.right.rot,r.light,r.gloves,r.fit.rest,r.fit.leftShown,r.fit.rightShown];
export async function guard(data,path,lab){
  const pool=await gloves(),pre=data.observations.find(o=>o.s.step===39540).r,r=path.taps[0].r;
  eq([pre.game.phase,pre.veil.dark,r.game.phase],['entering',1,'hidden']);
  for(const o of path.taps)eq(forHands(o.r),forHands(r));
  const before=pairs(handsAt(pre,pool)),now=pairs(handsAt(r,pool));
  const scene=pairs({frame:lab.fixed,plaster:lab.wall}),prior=impacts(before,[...scene,...pairs({door:lab.base})]);
  const still=impacts(now,scene),frames=[];
  for(let i=0;i<=4*hz*XR.dark.cut;i++){
    const k=i/4,door=lab.posed(k),leaf=pairs({door}),degrees=round(lab.angle(k)*180/Math.PI);
    const hits=[...impacts(now,leaf),...impacts(leaf,scene)];
    frames.push({k,degrees,hits,nearest:minEye(door,path.lenses)});
  }
  eq(frames.at(-1).degrees,104);
  // Distinguish the zero-to-pull-arc preflight (guard still turned
  // inward under black) from the recorded outward-facing catch.
  const prefix=[];
  if(lab.angle(0))for(let i=0;i<=32;i++){
    const theta=lab.angle(0)*i/32,door=lab.turn(theta),leaf=pairs({door});
    prefix.push({k:i/4,degrees:round(theta*180/Math.PI),
      hits:[...impacts(before,leaf),...impacts(leaf,scene)],nearest:minEye(door,path.lenses)});
  }
  const limits=path.lenses.map((_,i)=>Math.min(...frames.map(f=>f.nearest[i])));
  const bounds=Object.fromEntries(now.map(({name,f,box})=>[name,[f.length,mm(box)]]));
  const report={prior,still,bounds,start:frames[0].degrees,swing:frames.length,limits,...compact(frames),
    prefix:{poses:prefix.length,...compact(prefix)},hash:hash({prefix,frames})};
  return {report,now,frames,scene,before,prefix};
}
export function fold(raw){
  const {a,trace}=raw;
  const frames=raw.frames.map(q=>{
    a.at(q.pose);
    bow(T,a.r,trace.from,+q.u.toFixed(3),rules.stage.catch);
    const pose=a.take();a.at(pose);
    const head=a.r.head.matrixWorld.clone(),matrix=head.toArray(),centre=matrix.slice(12,15);
    const ball=a.r.shapes.find(s=>s.name==='head').ball;
    const inverse=head.multiply(new T.Matrix4().makeScale(...ball)).invert();
    return {...q,pose,centre,matrix,inverse};
  });
  for(const [i,q] of frames.entries()){
    if(i&&q.lit&&frames[i-1].lit)eq(q.pose,frames[i-1].pose,'movement in a flash');
    eq(q.pose[0].slice(7),[1,1,1]);
  }
  return {a,frames,trace:{...trace,bow:hash(frames.map(q=>q.pose))}};
}
function skin(g){
  return pairs(Object.fromEntries(g.map(({name,pts,tri})=>[name,tri.map(([i,j,k])=>
    bound(new T.Triangle(pts[i],pts[j],pts[k]),name)).filter(f=>f.t.getArea()>0)])));
}
// The moving leaf is only installed on the caught step, already pulled.
// For the earlier angle range do not invent extra controller or pursuit
// packets. Test the same sweep with each initial pose held stationary.
export function beforePull(original,trial,lab,guard){
  const limit=lab.angle(0),n=guard.prefix.length-1;
  assert(limit>0);eq(n,32);
  const poses=[original,trial].map(({a,frames})=>{
    const [start]=frames;eq(start.k,0);
    a.at(start.pose);return skin(a.geometry());
  });
  const samples=guard.prefix.map(({k,degrees},i)=>{
    const theta=limit*i/n,leaf=pairs({door:lab.turn(theta)});
    eq(degrees,round(theta*180/Math.PI));
    const hits=poses.map(body=>impacts(body,leaf));
    return {k,degrees,hits};
  });
  const check=i=>compact(samples.map(({k,hits})=>({k,hits:hits[i]})));
  return {count:samples.length,original:check(0),trial:check(1),hash:hash(samples)};
}
export function solid(raw,path,lab,guard){
  const {a,frames}=raw,rows=[],best=path.lenses.map(()=>[Infinity]);
  for(const q of frames){
    a.at(q.pose);
    const g=a.geometry(),d=nearest(g,path.lenses),door=lab.posed(q.k);
    const body=skin(g);
    const hits=impacts(body,[...guard.scene,...pairs({door}),...guard.now]);
    const cheek=impacts(body.filter(o=>o.name.startsWith('hands')),body.filter(o=>o.name==='head'));
    const gaps=path.lenses.map((_,e)=>{
      const v=d.map(t=>t[e]),min=Math.min(...v),part=g[v.indexOf(min)].name;
      if(min<best[e][0])best[e]=[min,q.k,part];
      return min;
    });
    const head=body.find(o=>o.name==='head').box;
    rows.push({k:q.k,hits,gaps,head:mm(head),cheek,minY:round(Math.min(...body.map(o=>o.box.min.y))),
      top:round(Math.max(...body.map(o=>o.box.max.y)))});
  }
  eq(rows.length,337);
  const forward=rows.filter(o=>o.head[1][2]>39164);
  const report={poses:rows.length,best,clear:best.every(([v])=>v>=rules.stage.catch.clear),
    through:runs(forward.map(q=>q.k)),minY:Math.min(...rows.map(r=>r.minY)),maxY:Math.max(...rows.map(r=>r.top)),
    cheek:compact(rows.map(q=>({k:q.k,hits:q.cheek}))).hits,...compact(rows),hash:hash(rows)};
  return {rows,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const folded=process.argv[2]==='bow';
  const data=await open('latched'),path=trackOf(data),lab=await office(path,folded);
  console.log('Door',JSON.stringify(lab.metadata));
  const hands=await guard(data,path,lab);
  console.log('Hands',JSON.stringify(hands.report));
  const raw=await motion(),q=solid(folded?fold(raw):raw,path,lab,hands);
  console.log(folded?'Bow':'Original lunge',JSON.stringify(q.report));
  for(const row of q.rows)if(path.times.includes(row.k))console.log('Mark',JSON.stringify(row));
  lab.finish();
}
