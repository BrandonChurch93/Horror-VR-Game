// R597. Measure the skinned hand and the submitted cup at the SAME sample.
// A positive face crossing fails. No crossing is NOT a pass: require a point
// on the palm or a digit close to the outward surface, not inside the cup.
// node tools/lib/rim-surface.mjs LEFT RIGHT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3,Triangle,Box3,Ray} from 'three';
import {inspectModel,contacts} from './office-model.mjs';
import {load} from './cover-audit.mjs';
import {requests,instance} from './office-compare.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepEqual,vec=()=>new Vector3();
const um=p=>p.toArray().map(x=>Math.round(x*1e6)+0);
const round=x=>+x.toFixed(6);
export const toleranceMM=.1;
export const oldLevel=[
  'cfd69ffd0ee4bce0b85dc8d665b0c5e431710172fe4b21d316b9d8e0d3063e20',
  '90fbab6970794cb8175cf77f29c0a5e3e92a339608c4acfee5ca49881e71d41e'
];
// Weld only the *rest* seam vertices for anatomical region labels. Confirm
// the component by its skin weights; the cuff and the palm share a bone.
function names({points,indices,j}){
  const bytes=read('public/hands/left.glb');
  eq(sha(bytes),'df1b0b4257cdc85e49c1aa2b15a4e63511630ead7bc57f1ff872c21d67cbd8f9');
  const id=points.map(p=>um(p).join(',')),adj=new Map(id.map(k=>[k,new Set()]));
  for(let i=0;i<indices.length;i+=3){
    const tri=indices.slice(i,i+3).map(v=>id[v]);
    for(const a of tri)for(const b of tri)adj.get(a).add(b);
  }
  const offset=(k,type)=>{
    const a=j.accessors[j.meshes[0].primitives[0].attributes[k]],v=j.bufferViews[a.bufferView];
    eq([a.count,a.type,a.componentType,v.byteStride],[id.length,'VEC4',type,undefined]);
    return 28+bytes.readUInt32LE(12)+(a.byteOffset||0)+(v.byteOffset||0);
  };
  const joints=offset('JOINTS_0',5121),weights=offset('WEIGHTS_0',5126);
  const bone=j.skins[0].joints.map(n=>j.nodes[n].name.replace(/[123]$/,''));
  const byPoint=new Map(),sizes={};
  for(const key of adj.keys()){
    if(byPoint.has(key))continue;
    const stack=[key],component=new Set(),digits=new Set();
    while(stack.length){
      const a=stack.pop();if(component.has(a))continue;
      component.add(a);stack.push(...adj.get(a));
    }
    for(const [i,k] of id.entries())if(component.has(k)){
      for(let a=0;a<4;a++)if(bytes.readFloatLE(weights+4*(i*4+a))>0)
        digits.add(bone[bytes[joints+i*4+a]]);
    }
    digits.delete('hand');assert(digits.size<=1);
    const high=Math.max(...[...component].map(s=>Number(s.split(',')[2])));
    const label=[...digits][0]??(high===54000?'palm':high===116000?'cuff':'unknown');
    assert(!Object.hasOwn(sizes,label));sizes[label]=component.size;
    for(const a of component)byPoint.set(a,label);
  }
  eq(sizes,{palm:122,cuff:122,thumb:170,index:170,middle:170,ring:170,little:170});
  return id.map(k=>byPoint.get(k));
}
const n=vec(),v=vec(),r=vec(),ray=new Ray();
function area({t,body,box}){
  if(!body)return 'handle';
  t.getNormal(n);t.getMidpoint(v);v.y=0;
  // The crest shared by the two bevels counts via the outward bevel.
  // Don't accept the opposite side of the lip or an inside surface.
  if(n.dot(v)<=0)return null;
  return box.min.y>.2979&&n.y>0?'rim':'wall';
}
export function surface(){
  const m=inspectModel(),label=names(m.glove);
  const mugs=m.mugs.map(t=>({...t,area:area(t)}));
  eq(mugs.filter(t=>t.area==='rim').length,24);
  return {...m,mugs,label};
}
function crosses(a,b){
  for(let i=0;i<3;i++){
    ray.origin.copy(a[i]);v.subVectors(a[(i+1)%3],a[i]);
    const length=v.length();ray.direction.copy(v).normalize();
    if(!ray.intersectTriangle(...b,false,r))continue;
    const d=r.distanceTo(ray.origin);
    if(d>1e-7&&d<length-1e-7)return true;
  }
  return false;
}
// For disjoint triangles the minimum is vertex/face (including its
// boundary), or an interior edge/edge pair. Parallel edges with overlapping
// projections are already covered by a projected endpoint.
const u=vec(),w=vec(),ab=vec(),pa=vec(),pb=vec();
function closest(a,b,offer){
  for(const p of a.coords)offer(p,b.t.closestPointToPoint(p,v));
  for(const p of b.coords)offer(a.t.closestPointToPoint(p,v),p);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const p=a.coords[i],q=b.coords[j];
    u.subVectors(a.coords[(i+1)%3],p);w.subVectors(b.coords[(j+1)%3],q);ab.subVectors(p,q);
    const x=u.dot(u),y=u.dot(w),z=w.dot(w),d=u.dot(ab),e=w.dot(ab);
    const den=x*z-y*y;if(den<1e-14*x*z)continue;
    const s=(y*e-z*d)/den,t=(x*e-y*d)/den;
    if(s>0&&s<1&&t>0&&t<1)offer(pa.copy(p).addScaledVector(u,s),pb.copy(q).addScaledVector(w,t));
  }
}
export function measure(model,g){
  const {glove,jar,mugs,label}=model,{points,scale}=g;
  eq([g.mesh,points.length],['hand: left',3*glove.points.length]);
  assert([1e5,1e6].includes(scale)&&points.every(Number.isSafeInteger));
  const vertices=glove.points.map((_,i)=>vec().fromArray(points,i*3).divideScalar(scale));
  const nearby=new Box3().setFromPoints(vertices).expandByScalar(.003);
  const parts=mugs.filter(t=>t.box.intersectsBox(nearby));
  const body=new Set(),handle=new Set(),byPart={},best={};
  const t=new Triangle(),box=new Box3(),idx=glove.indices;
  let owner,region,pair;
  function offer(a,b){
    const sq=a.distanceToSquared(b);
    if(sq>9e-6||sq>=(best[region]??Infinity))return;
    best[region]=sq;
    byPart[region]={part:region,area:owner.area,mm:round(Math.sqrt(sq)*1000),
      gloveFace:pair,cupFace:owner.index,gloveUM:um(a),cupUM:um(b)};
  }
  for(let i=0;i<idx.length;i+=3){
    const ids=[idx[i],idx[i+1],idx[i+2]],coords=ids.map(k=>vertices[k]);
    t.set(...coords);if(t.getArea()<1e-12)continue;
    box.setFromPoints(coords).expandByScalar(.003);
    region=label[ids[0]];pair=i/3;
    assert(ids.every(k=>label[k]===region));
    for(const o of parts){
      if(!box.intersectsBox(o.box))continue;
      if(crosses(coords,o.coords)||crosses(o.coords,coords))(o.body?body:handle).add(pair);
      if(region==='cuff'||!o.area)continue;
      owner=o;closest({coords,t},o,offer);
    }
  }
  const near=Object.values(byPart).sort((a,b)=>a.mm-b.mm||a.gloveFace-b.gloveFace);
  const touch=near.filter(p=>p.mm<=toleranceMM);
  const crossing=body.size+handle.size>0;
  const status=crossing?'crosses':touch.length?'close':'clear';
  return {status,cup:body.size,handle:handle.size,nearest:near[0]??null,touch:crossing?[]:touch};
}
export function baseline(dirs){
  const model=surface(),rows=[];
  for(const [i,dir] of dirs.entries()){
    const {v,visit}=load(dir);eq(visit,oldLevel[i]);requests(v,false);
    const poses=v.visits.flatMap(a=>a.log.filter(f=>f.pad.visual.glove));eq(poses.length,10);
    for(const f of poses){
      instance(f);const {glove:g}=f.pad.visual;
      const prev=contacts(g,model),measured=measure(model,g);
      eq([measured.cup,measured.handle,measured.status],[prev.cup,prev.handle,'crosses']);
      const raised=measure(model,{...g,points:g.points.map((x,j)=>j%3===1?x+4000:x)});
      eq(raised.status,'clear'); // Negative control: releasing into empty air isn't contact.
      rows.push({hand:g.hand,step:f.step,...prev,airMM:raised.nearest?.mm??'>3'});
    }
  }
  eq(rows.length,20);
  console.log('Level controls',JSON.stringify(rows));console.log('Controls verified',hash(rows));
  return rows;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)baseline(process.argv.slice(2));
