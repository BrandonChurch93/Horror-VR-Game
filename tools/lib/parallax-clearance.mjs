// R664. Looking past a roof edge and walking through a slab are different
// defects. Test for actual penetration without a camera, using only the
// exported room and the skinning matrices of the installed game. No
// threshold for human perception. Do not run on the catch animation.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Box3,Ray,Triangle,Vector3 as V} from 'three';
import {pathToFileURL} from 'node:url';
import {map,hash,sha,hz} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {fixed,reconstruct} from './parallax-depth.mjs';
import {clocks,managed} from './parallax-live.mjs';
import {split} from './daybreak-route.mjs';
const eq=assert.deepStrictEqual,w='out/work/',read=fs.readFileSync;
const roof=map.furn.find(a=>a.room==='antiq'&&a.id==='tomb_roof');
const round=v=>+v.toFixed(6),tol=1e-7;
// Strictly straddle a face, not just an infinite plane or bounding box.
// Exclude coplanar, tangent and shared-edge contacts. A witness is
// sufficient to prove clipping. Its absence alone is not a clearance pass.
function cross(a,b,t){
  const n=t.getNormal(new V()),da=n.dot(a.clone().sub(t.a)),db=n.dot(b.clone().sub(t.a));
  if(Math.min(da,db)>=-tol||Math.max(da,db)<=tol)return null;
  const at=a.clone().lerp(b,da/(da-db)),bc=t.getBarycoord(at,new V());
  if(!bc||Math.min(bc.x,bc.y,bc.z)<=tol)return null;
  const dir=b.clone().sub(a).normalize();
  for(const [o,d] of [[a,dir],[b,dir.clone().negate()]]){
    const r=new Ray(o,d).intersectTriangle(t.a,t.b,t.c,false,new V());
    assert(r&&r.distanceTo(at)<1e-8);
  }
  return at;
}
function segments(tris){
  const seen=new Map(),out=[];
  for(const {tri} of tris)for(let i=0;i<3;i++){
    const a=tri[i],b=tri[(i+1)%3];
    if(!seen.has(a))seen.set(a,new Set());
    if(seen.get(b)?.has(a)||seen.get(a).has(b))continue;
    seen.get(a).add(b);out.push([a,b]);
  }
  return out;
}
function roofMesh(room){
  const faces=room.faces.filter(f=>f.name===roof.id);
  const all=faces.flatMap(f=>f.tri),box=new Box3().setFromPoints(all);
  const ys=[box.min.y,box.max.y];eq(round(ys[0]),roof.h);
  assert(ys[1]>ys[0]);
  const panels=faces.map(({tri})=>{
    const t=new Triangle(...tri),bounds=new Box3().setFromPoints(tri);
    const level=ys.findIndex(y=>tri.every(a=>Math.abs(a.y-y)<tol));
    return {t,bounds,side:level<0?'rim':level?'top':'underside'};
  });
  for(const side of ['top','underside','rim'])assert(panels.some(f=>f.side===side));
  return {panels,box,ys:ys.map(round)};
}
export function witness(solid,pose){
  const heads=pose.faces.filter(f=>f.name==='head');
  const bb=new Box3().setFromPoints(heads.flatMap(f=>f.tri)),hits={};
  if(!bb.intersectsBox(solid.box))return hits;
  const edges=segments(heads);
  for(const [j,f] of solid.panels.entries()){
    if(hits[f.side]||!bb.intersectsBox(f.bounds))continue;
    for(const [i,[a,b]] of edges.entries()){
      const p=cross(a,b,f.t);
      if(!p)continue;
      hits[f.side]={edge:i,face:j,at:p.toArray().map(round)};
      break;
    }
  }
  return hits;
}
function spans(rows,accept){
  const out=[];
  for(const {k,hits} of rows){
    if(!accept(hits))continue;
    const last=out.at(-1);
    if(last&&last[1]===k-1)last[1]=k;else out.push([k,k]);
  }
  return out;
}
// Use the actual two lower surfaces, not the height of the whole box.
// A downward triangle has positive winding in (x,z). Trim the skinned
// triangle to its vertical prism, interpolating y too. The greatest y on
// the remaining polygon is at a vertex, even for a vertical sleeve or a
// triangle only crossing the rim. Count tangency as no positive clearance.
function overhead(tri,{a,b,c}){
  let poly=tri;
  for(const [p,q] of [[a,b],[b,c],[c,a]]){
    const d=r=>(q.x-p.x)*(r.z-p.z)-(q.z-p.z)*(r.x-p.x);
    const out=[];
    let v=poly.at(-1),s=d(v);
    for(const u of poly){
      const t=d(u);
      if((s<0)!==(t<0))out.push(v.clone().lerp(u,s/(s-t)));
      if(t>=0)out.push(u);
      v=u;s=t;
    }
    if(!out.length)return null;
    poly=out;
  }
  return a.y-Math.max(...poly.map(v=>v.y));
}
function ceilings(solid){
  const area=new Map(),panels=[];
  for(const f of solid.panels){
    const {min,max}=f.bounds;
    assert(f.t.getArea()>0);
    if(min.y!==max.y){
      assert(min.x===max.x||min.z===max.z);
      continue;
    }
    // Coplanarity above is exact; use the normal for winding only.
    if(f.t.getNormal(new V()).y>0)continue;
    const h=f.t.a.y;
    area.set(h,(area.get(h)??0)+f.t.getArea());panels.push(f);
  }
  const {min,max}=solid.box;
  eq(area.size,2);assert(area.has(min.y));
  const total=[...area.values()].reduce((x,y)=>x+y,0);
  assert(Math.abs(total-(max.x-min.x)*(max.z-min.z))<tol);
  return panels;
}
function gaps(panels,pose){
  const out={};
  for(const {name,tri} of pose.faces){
    if(!(name in out))out[name]=null;
    const box=new Box3().setFromPoints(tri);
    for(const {bounds:{min,max},t} of panels){
      if(box.min.x>max.x||box.max.x<min.x||box.min.z>max.z||box.max.z<min.z)continue;
      const gap=overhead(tri,t);
      if(gap!==null&&(out[name]===null||gap<out[name]))out[name]=gap;
    }
  }
  eq(Object.keys(out).length,8);
  return out;
}
function profile(rows){
  const parts={};
  for(const key of Object.keys(rows[0].hits)){
    const below=rows.filter(r=>r.hits[key]!==null);
    const worst=below.reduce((a,r)=>!a||r.hits[key]<a.hits[key]?r:a,null);
    parts[key]={under:below.length,least:worst?round(worst.hits[key]):null,at:worst?.k??null,
      unsafe:spans(rows,h=>h[key]!==null&&h[key]<=tol)};
  }
  return {parts,rootPath:hash(rows.map(({k,foot})=>[k,foot])),proof:hash(rows)};
}
// An animation change is allowed. Moving the feet off the path or
// replacing the room isn't. These are the R663 step/xyz tuples, not
// hashes of the bones which need to move to get under the roof.
const pathsBefore={
  hold:'a0923ce53886722acdda6cd59169859720366f8ff1a9266d3e09cbbb76db0acc',
  sneak:'f4c2e841f2c74a65197107d7562ac6619bb9cc909176f504d23ecbefaa5033cb',
  tomb:'63c71706f4e3eb68c8c5f89d2176ef8ba6c2c4580862558063f44d9cbe63dc72',
  near:'1997af488e70c0027931698af6693411db2a5199ded9d933fc55857b4125e11c'
};
export function unchangedPath({room,hz,fit}){
  eq(room,'167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6');
  eq(hz,60);
  eq(Object.fromEntries(Object.entries(fit).map(([m,v])=>[m,v.rootPath])),pathsBefore,'altered approach');
}
function selfTest(){
  const f=new Triangle(new V(0,0,0),new V(1,0,0),new V(0,0,1));
  const hit=(x,z,y=-1)=>cross(new V(x,y,z),new V(x,1,z),f);
  eq(hit(.25,.5).toArray(),[.25,0,.5]);
  eq([hit(.75,.75),hit(.5,.5),hit(.25,.25,0),hit(.25,.25,.2),
      cross(f.a,f.b,f)],[null,null,null,null,null]);
  eq(spans([0,1,2,3,5].map(k=>({k,hits:k!==2})),Boolean),[[0,1],[3,3],[5,5]]);
  // All vertices outside, but the plane rises through the footprint.
  const wide=[new V(-1,-1,-1),new V(3,3,-1),new V(-1,-1,3)];
  eq(overhead(wide,f),-1);
  eq(overhead(wide.map(v=>v.clone().addScalar(4)),f),null);
  eq(overhead([f.a,f.b,new V(0,-1,0)],f),0);
  eq(overhead([new V(.2,-1,.2),new V(.2,-2,.2),new V(.2,-3,.2)],f),1);
}
// With no recording, all bounds and sample steps come from the inputs.
// Keep this path usable on a proposed fix, with no old clipping required.
async function scan(recording,measure=false){
  selfTest();
  const {api}=await engine(),room=await fixed({recording}),solid=roofMesh(room);
  const panels=measure?ceilings(solid):null,fit={};
  const original=recording?read(w+'depth511.json'):null,ref=recording?JSON.parse(original):null,paths={};
  if(recording)eq([room.stamp,ref.input],[ref.room,sha(read(w+'pixels511.json'))]);
  for(const [m,[hunt,end]] of Object.entries(clocks)){
    const chosen=managed(m).marks.filter(k=>k>split&&k<end);
    const capture=new Map(ref?.views.filter(q=>q.m===m).map(q=>[q.k,q]));
    if(recording)eq([...capture.keys()],chosen);
    const begin=chosen[0];
    assert(begin<=hunt&&chosen.at(-1)===end-1);
    const poses=await reconstruct(api,m,new Set(Array.from({length:end-begin},(_,i)=>begin+i)));
    const rows=[],allParts=[];
    for(const [k,a] of poses){
      const hits=witness(solid,a),frame=capture.get(k);
      if(frame)eq([a.pose,a.centre.map(round),a.heights],[frame.pose,frame.centre,frame.heights]);
      rows.push({k,hits,pose:a.pose});
      if(measure){
        const roomLeft=gaps(panels,a);
        if(hits.underside)assert(roomLeft.head!==null&&roomLeft.head<0);
        allParts.push({k,hits:roomLeft,pose:a.pose,foot:a.foot});
      }
    }
    const active=rows.filter(r=>r.k>hunt),both=h=>!!(h.top&&h.underside),any=h=>Object.keys(h).length>0;
    const summary={begin,hunt,last:end-1,all:rows.length,steps:active.length,
      any:spans(rows,any),through:spans(rows,both),chasing:active.filter(r=>both(r.hits)).length,
      samples:rows.filter(r=>chosen.includes(r.k)).map(r=>[r.k,r.hits])};
    eq([rows.length,active.length,summary.samples.length],[end-begin,end-hunt-1,chosen.length]);
    console.log('Crossings',m,JSON.stringify({...summary,samples:undefined}),hash(rows));
    paths[m]={...summary,proof:hash(rows)};
    if(measure)fit[m]=profile(allParts);
  }
  const report={room:room.stamp,levels:solid.ys,faces:solid.panels.length,hz,paths};
  if(measure){
    if(recording)eq({depth:sha(original),...report},JSON.parse(read(w+'clearance511.json')));
    return {room:room.stamp,hz,fit};
  }
  if(!recording)return report;
  const at=(m,k)=>paths[m].samples.find(p=>p[0]===k)[1];
  assert(at('hold',42016).underside&&at('hold',42016).top);
  assert(at('tomb',41911).underside&&at('tomb',41911).top);
  eq([at('hold',42061),paths.sneak.any,paths.near.any],[{},[],[]]);
  return {depth:sha(original),...report};
}
if(process.argv[1]&&fs.existsSync(process.argv[1])&&pathToFileURL(fs.realpathSync(process.argv[1])).href===import.meta.url){
  const [op='replay',...args]=process.argv.slice(2);eq(args,[]);
  if(['profile','bound','require-clear'].includes(op)){
    const result=await scan(op==='bound',true);
    console.log('Vertical clearance',JSON.stringify(result));
    unchangedPath(result);
    if(op==='require-clear')for(const [m,{parts}] of Object.entries(result.fit)){
      for(const [name,part] of Object.entries(parts))eq(part.unsafe,[],m+' '+name+' at '+part.at);
    }
  }else{
    assert(['replay','scan','write','read'].includes(op));
    const doc=await scan(op!=='replay'),b=Buffer.from(JSON.stringify(doc)+'\n'),file=w+'clearance511.json';
    if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
    if(op==='write'||op==='read')assert(b.equals(read(file)));
    if(op==='replay')console.log('Geometry only',JSON.stringify(doc));
    else console.log('Roof evidence',sha(b),b.length);
  }
}
