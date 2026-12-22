// R596: test the exported triangles, not just the recipe. Run from the
// candidate checkout with the parent game in Git: node tools/lib/office-model.mjs
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {Vector3,Ray,Box3,Triangle} from 'three';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepEqual,previous='17746868d24a2a05cd4ab08765e1429b439e9e01';
const file=f=>read('public/'+f);
// An intersection at the origin can round to -0. Distinguish directions
// by the normal, not by the sign bit of a zero-height intersection.
const um=x=>Math.round(x*1e6)+0;
const vertex=p=>p.toArray().map(um).join(',');
// The Blender files have a single primitive in local coordinates.
function mesh(bytes){
  const u=i=>bytes.readUInt32LE(i);
  eq([u(0),u(4),u(8),u(16)],[0x46546c67,2,bytes.length,0x4e4f534a]);
  const p=u(12)+20,j=JSON.parse(bytes.toString('utf8',20,p));
  eq([u(p+4),u(p)+p+8,j.meshes.length,j.meshes[0].primitives.length],[0x004e4942,bytes.length,1,1]);
  const m=j.meshes[0].primitives[0];
  function get(k,type,n,step){
    const a=j.accessors[k],v=j.bufferViews[a.bufferView],offset=(v.byteOffset??0)+(a.byteOffset??0);
    eq([a.type,a.componentType,v.byteStride,v.buffer,a.sparse],[type,n,undefined,0,undefined]);
    assert(offset+a.count*step<=u(p));
    return [a.count,p+8+offset];
  }
  const [nv,start]=get(m.attributes.POSITION,'VEC3',5126,12),[ni,ipos]=get(m.indices,'SCALAR',5123,2);
  eq(ni%3,0);eq(m.mode??4,4);
  const points=Array.from({length:nv},(_,i)=>new Vector3(...[0,4,8].map(k=>bytes.readFloatLE(start+i*12+k))));
  const indices=Array.from({length:ni},(_,i)=>bytes.readUInt16LE(ipos+i*2));
  assert(indices.every(i=>i<nv)&&points.every(q=>Number.isFinite(q.length())));
  return {points,indices,j,name:j.meshes[0].name};
}
function faces(obj,positions=obj.points){
  eq(obj.points.length,positions.length);
  const triangles=[];
  for(let i=0;i<obj.indices.length;i+=3){
    const coords=obj.indices.slice(i,i+3).map(k=>positions[k]),t=new Triangle(...coords);
    // The axis of a spun quad collapses two corners to the same point.
    if(t.getArea()<1e-12)continue;
    triangles.push({coords,t,box:new Box3().setFromPoints(coords),index:i/3});
  }
  return triangles;
}
const point=new Vector3();
function floors(rows){
  const traverse=(x,z)=>{
    const ray=new Ray(new Vector3(x,.35,z),new Vector3(0,-1,0)),touch=[];
    for(const {coords,t} of rows){
      if(ray.intersectTriangle(...coords,false,point))touch.push([um(point.y),Math.sign(t.getNormal(new Vector3()).y)]);
    }
    return touch.sort((a,b)=>a[0]-b[0]);
  };
  const expected=[0,65000,130000,195000].flatMap(y=>[[y,-1],[y+12000,1]]);
  // Both faces of each base, with opposite winding, seen on 36 distinct
  // vertical rays. Avoid the centre vertex and radial edges.
  for(let n=0;n<12;n++)for(const d of [.004,.026,.045]){
    const a=(n+.314)*Math.PI/6;
    eq(traverse(d*Math.cos(a),d*Math.sin(a)),expected,'missing mug base');
  }
  return expected.map(([y])=>y/1000);
}
function components(rows){
  const edges=new Map(),links=new Map();
  const ends=(a,b)=>[a,b].sort().join('/');
  for(const {coords} of rows){
    const keys=coords.map(vertex);
    for(let n=0;n<3;n++){
      const a=keys[n],b=keys[(n+1)%3],e=ends(a,b);
      if(!edges.has(e))edges.set(e,[]);
      edges.get(e).push(a===b?0:a<b?1:-1);
      for(const [i,j] of [[a,b],[b,a]]){
        if(!links.has(i))links.set(i,new Set());
        links.get(i).add(j);
      }
    }
  }
  const seen=new Set(),parts=[];
  for(const start of links.keys()){
    if(seen.has(start))continue;
    const stack=[start],corners=[],open=[];
    while(stack.length){
      const a=stack.pop();
      if(seen.has(a))continue;
      seen.add(a);corners.push(a.split(',').map(Number));
      for(const b of links.get(a)){
        const uses=edges.get(ends(a,b));
        if(a<b){
          if(uses.length===1)open.push([a,b]);
          else eq(uses.sort(),[-1,1],'edge not paired or winding reversed');
        }
        if(!seen.has(b))stack.push(b);
      }
    }
    const lo=Math.min(...corners.map(p=>p[1])),hi=Math.max(...corners.map(p=>p[1]));
    const points=new Set(corners.map(c=>c.join(',')));
    const triangles=rows.filter(t=>points.has(vertex(t.coords[0])));
    parts.push({lo,hi,n:corners.length,open,triangles});
  }
  const cups=parts.filter(p=>p.hi-p.lo>100000).sort((a,b)=>a.lo-b.lo);
  const bars=parts.filter(p=>p.hi-p.lo===50000);
  const arms=parts.filter(p=>p.open.length);
  eq([parts.length,cups.length,bars.length,arms.length],[16,4,4,8]);
  for(const [i,c] of cups.entries()){
    eq([c.lo,c.hi,c.open.length],[65000*i,65000*i+105000,0]);
    eq(new Set(c.triangles.flatMap(t=>t.coords.filter(p=>um(p.y)===c.hi).map(vertex))).size,12);
    for(const t of c.triangles)t.body=true;
  }
  for(const b of bars)eq(b.open.length,0);
  // Uncapped arms enter the cup and the solid vertical grip. Check ends
  // against the other parts, not with the arm itself counted as a wall.
  const closed=[...cups,...bars],inside=(p,part)=>{
    const ray=new Ray(p,new Vector3(.327,.451,.794).normalize());
    return part.triangles.filter(t=>ray.intersectTriangle(...t.coords,false,point)).length%2===1;
  };
  let tested=0;
  for(const arm of arms){
    eq(arm.open.length,12);
    const owners=new Set();
    for(const pair of arm.open){
      const [a,b]=pair.map(k=>new Vector3(...k.split(',').map(v=>v/1e6)));
      for(const f of [0,.25,.5,.75]){
        const p=a.clone().lerp(b,f),owner=closed.filter(t=>inside(p,t));
        eq(owner.length,1,'arm end exposed');owners.add(owner[0]);tested++;
      }
    }
    eq([owners.size,cups.filter(p=>owners.has(p)).length,bars.filter(p=>owners.has(p)).length],[2,1,1]);
  }
  return {cups:cups.length,bars:bars.length,arms:arms.length,tested};
}
export function inspectModel(){
  const prior=JSON.parse(execFileSync('git',['show',previous+':data/props.json']));
  const current=JSON.parse(read('data/props.json'));
  const {mugs,...rest}=current,office=prior.shatter.place.pop();
  eq(rest,prior);eq(rest.shatter.place.length,8);
  eq([mugs.box,mugs.place,mugs.recipe,mugs.parts,mugs.pieces,mugs.stand_ins,mugs.copies,mugs.night],
     [rest.shatter.box,[office],rest.shatter.recipe,['mugs__crock'],['mugs'],[],true,true]);
  eq(office,{code:'N31',x:25.1,y:.9,z:39.5,rot:17,room:'office'});
  const owners=code=>Object.keys(current).filter(k=>current[k].place?.some(p=>p.code===code));
  eq(owners('N31'),['mugs']);eq(owners('N31/broken'),['shatter_broken']);
  eq(JSON.parse(read('data/map.json')).noise.filter(q=>q.code==='N31'),
     [{code:'N31',room:'office',x:25.1,y:39.5,name:'Mugs on the shelf',kind:'shatter',reach:'room',throw:'mugs'}]);
  const check=['clatter','shatter','clang','leaf','radio','bell','torch','shatter_broken','bust_broken','mugs'];
  for(const k of check){
    const m=current[k],b=file(m.file);
    eq([m.file,m.bytes,m.sha256],['props/'+k+'.glb',b.length,sha(b)],k);
  }
  const model=mesh(file(mugs.file)),jar=mesh(file(rest.shatter.file)),rows=faces(model);
  eq([model.name,model.j.nodes.length,model.j.nodes[0].mesh],['mugs__mugs__crock',1,0]);
  for(const key of ['matrix','rotation','translation','scale'])eq(model.j.nodes[0][key],undefined);
  const box=new Box3().setFromPoints(model.points);
  eq([box.min,box.max].map(p=>p.toArray().map(um)),mugs.box.map(p=>p.map(um)));
  eq(model.indices.length,6*mugs.quads);
  const summary={gltf:mugs.sha256,bytes:mugs.bytes,triangles:model.indices.length/3,vertices:model.points.length,
    nonzero:rows.length,box:mugs.box,levels:floors(rows),...components(rows)};
  console.log('Model checked',JSON.stringify(summary),hash(summary));
  return {summary,mugs:rows,jar:faces(jar),glove:mesh(file('hands/left.glb'))};
}
// Positive intersections only: these counts do not prove a perfect fit
// when zero. Exclude zero-area faces, tangencies and endpoint touches.
export function contacts(sample,model){
  const {scale,points,mesh:label}=sample;
  eq([label,scale,points.length],['hand: left',100000,model.glove.points.length*3]);
  const hand=faces(model.glove,model.glove.points.map((_,i)=>new Vector3(...points.slice(i*3,i*3+3)).divideScalar(scale)));
  const ray=new Ray(),delta=new Vector3();
  function crosses(a,b){
    for(let i=0;i<3;i++){
      ray.origin.copy(a[i]);delta.subVectors(a[(i+1)%3],a[i]);
      ray.direction.copy(delta).normalize();
      if(!ray.intersectTriangle(...b,false,point))continue;
      const d=point.distanceTo(ray.origin);
      if(d>1e-7&&d<delta.length()-1e-7)return true;
    }
    return false;
  }
  const hits={jar:new Set(),cup:new Set(),handle:new Set()};
  for(const [id,object] of [['jar',model.jar],['mugs',model.mugs]]){
    for(const h of hand)for(const o of object){
      if(!o.box.intersectsBox(h.box))continue;
      if(crosses(h.coords,o.coords)||crosses(o.coords,h.coords))
        hits[id==='jar'?id:o.body?'cup':'handle'].add(h.index);
    }
  }
  return Object.fromEntries(Object.entries(hits).map(([k,v])=>[k,v.size]));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)inspectModel();
