// R642. Measure the loaded transforms against the submitted GLB. Two
// discrete poses, not a simulated arc: movement across the switch is not
// rendered. All distances here are metres, and apply only to these inputs.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Euler,Quaternion,Box3,Triangle,Ray} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rules,map,sha,hash,hz} from './listener-walk.mjs';
import {rack as digest} from './rack-build.mjs';
const eq=assert.deepStrictEqual,vec=(...p)=>new Vector3(...p);
const near=(a,b,e=1e-6)=>assert(Math.abs(a-b)<e,`${a} vs ${b}`);
const gap=(a,b)=>Math.hypot(...['x','y','z'].map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
const readBox=box=>new Box3(...box.map(a=>vec(...a)));
async function load(root,path,expected){
  const b=read(join(root,'public',path));eq(sha(b),expected);
  const doc=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
  const source=[];doc.scene.updateMatrixWorld(true);
  doc.scene.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry.clone().applyMatrix4(o.matrixWorld),p=g.attributes.position;
    eq(g.index.count%3,0);
    source.push({name:o.name,index:g.index.array,points:Array.from({length:p.count},(_,i)=>vec().fromBufferAttribute(p,i))});
  });
  return source;
}
function mesh(src,m=new Matrix4()){
  const box=new Box3(),faces=[];
  for(const {name,points,index} of src){
    const world=points.map(p=>p.clone().applyMatrix4(m));
    for(let j=0;j<index.length;j+=3){
      const v=[world[index[j]],world[index[j+1]],world[index[j+2]]];
      const b=new Box3().setFromPoints(v);box.union(b);
      faces.push({name,v,b});
    }
  }
  return {m:m.toArray(),box,faces};
}
export function matrix(rolled,stock=false){
  const pos=vec(10.7,rolled?(stock?.139:.16):0,24.3);
  const rot=new Quaternion().setFromEuler(new Euler(0,(stock?345:273)*Math.PI/180,rolled?Math.PI/2:0,'YXZ'));
  return new Matrix4().fromArray(new Matrix4().compose(pos,rot,vec(1,1,1)).toArray().map(Math.fround));
}
// Horizontal distance to a projected triangle, both edge and interior.
function axis(x,z,v){
  let min=Infinity,l=Infinity,r=-Infinity;
  for(let i=0;i<3;i++){
    const a=v[i],b=v[(i+1)%3],u=b.x-a.x,w=b.z-a.z,p=x-a.x,q=z-a.z;
    const f=Math.min(1,Math.max(0,(p*u+q*w)/(u*u+w*w||1))),a2=u*q-w*p;
    min=Math.min(min,Math.hypot(p-f*u,q-f*w));l=Math.min(l,a2);r=Math.max(r,a2);
  }
  return l>0||r<0?0:min;
}
// During this sprint x increases with z fixed. Clip each face at eye
// height and at the two ends of a run. A z crossing in the resulting
// convex polygon proves a centreline hit; a larger gap than the radius
// excludes overlap in that strip. The end caps are tested separately.
function clip(poly,coord,bound,sign){
  const out=[];
  for(let j=0;j<poly.length;j++){
    const a=poly[j],b=poly[(j+1)%poly.length],d=sign*(a[coord]-bound),f=sign*(b[coord]-bound);
    if(d>=0)out.push(a);
    if((d<0&&f>0)||(f<0&&d>0))out.push(a.clone().lerp(b,d/(d-f)));
  }
  return out;
}
function strip(table,down,x0,x1,z){
  const result={};
  for(const {name,v} of table[+down].faces){
    const below=clip(v,'y',rules.hand.eye,-1);if(!below.length)continue;
    const p=clip(clip(below,'x',x0,1),'x',x1,-1);
    const gap=p.length?Math.max(0,Math.min(...p.map(v=>v.z))-z,z-Math.max(...p.map(v=>v.z))):Infinity;
    const cap=Math.min(...[x0,x1].flatMap(x=>below.slice(1,-1).map((b,i)=>axis(x,z,[below[0],b,below[i+2]]))));
    result[name]=Math.min(result[name]??Infinity,gap,cap);
  }
  assert(Object.values(result).every(Number.isFinite));
  return {down,x0,x1,z,result,margin:Math.min(...Object.values(result))-rules.hand.body};
}

// Tighten a zero box bound before declaring any actual intersection.
// A positive triangle-box gap by itself is already a conservative proof.
function roomTest({box,faces},museum){
  const floor=museum.faces.filter(f=>f.name==='armour_floor'),blocks=museum.faces.filter(f=>f.name!=='armour_floor');
  eq(floor.length,40);assert(floor.every(f=>f.b.min.y===0&&f.b.max.y===0));
  const foot=faces.flatMap(f=>f.v).filter(v=>Math.abs(v.y)<1e-6);
  near(box.min.y,0);assert(foot.length);
  for(const point of foot){
    const p=point.clone();p.y=0;
    assert(floor.some(f=>new Triangle(...f.v).closestPointToPoint(p,vec()).distanceTo(p)<1e-6),'foot beyond floor');
  }
  const bounds={};
  for(const f of blocks){
    if(gap(box,f.b)>=(bounds[f.name]??Infinity))continue;
    for(const t of faces){
      const d=gap(t.b,f.b);if(d>=(bounds[f.name]??Infinity))continue;
      bounds[f.name]=d;
    }
  }
  return {bounds,footVertices:new Set(foot.map(v=>v.toArray().join(','))).size,box,roomFaces:blocks.length};
}
export async function geometry(root){
  const {rack}=JSON.parse(read(join(root,'data/props.json')));
  const R=map.noise[14];eq([R.code,R.kind,R.reach,R.x,R.y],['N15','clang','wing',10.7,24.3]);
  eq([rack.sha256,rack.place,rack.box],[digest,[{code:'N15',room:'armour',rot:273,x:R.x,y:0,z:R.y}],[[-.16,0,-.32],[.16,2.22,.32]]]);
  const model=await load(root,rack.file,digest);
  const hall=mesh(await load(root,'rooms/armour.glb','9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c'));
  const table=[false,true].map(d=>mesh(model,matrix(d)));
  eq(table.map(q=>q.faces.length),[564,564]);
  const rooms=table.map(a=>roomTest(a,hall));
  console.log('Floor and room',JSON.stringify(rooms));
  for(const r of rooms)assert(Object.values(r.bounds).every(d=>d>0),'room requires a closer test');
  return {table,rooms,seal:hash(rooms)};
}
export function pose(row,trial,down){
  const {k,item,copy,parts}=row;
  eq([item.code,item.as,item.canThrow,item.drawn,item.tall,item.kind,item.knock],
    ['N15','copy',false,down?'fallen':'standing',trial?2.22:.3632,'clang',rules.hand.bump]);
  eq([copy.code,copy.kind,copy.shown,copy.n,copy.room],['N15',trial?'rack':'clang',true,0,'armour']);
  const ang=(trial?273:345)*Math.PI/180;
  near(copy.home.rot,ang);eq([copy.home.x,copy.home.z,copy.home.swing],[10.7,24.3,0]);
  eq(copy.at,[10.7,down?(trial?.16:.139):0,24.3]);near(copy.turn[0],ang);
  eq(copy.turn.slice(1),[0,down?Math.PI/2:0]);
  eq(parts.map(p=>p.slice(0,3)),trial?[['metal',1,372],['turned',1,84],['wood',1,108]]:[['metal',6,624]]);
  const expected=matrix(down,!trial).toArray();
  for(const [,,,values] of parts){
    eq(values.length,16);
    values.forEach((v,i)=>near(v,expected[i],1e-7));
  }
  return [k,copy.at,copy.turn,parts[0][3]];
}
export function sweep(table,v,p){
  const pass=v.log.filter(q=>q.k>=2430&&q.k<=2490);
  eq(pass.length,61);eq(rules.player.run,4);
  const z=p.hit?24.7:24.8;
  for(const [i,r] of pass.entries()){
    eq(r.k,2430+i);
    const b=r.now;
    near(b.at[0],8.5+i*rules.player.run/hz);near(b.at[1],z);
    if(i>0)eq(b.pace,'run');
    eq(b.held,-1);eq(Object.keys(b.tools).sort(),['left','right','torch','world']);
    pose(b,true,p.hit&&r.k>2460);
    for(const key of ['left','right','torch']){
      const a=readBox(b.tools[key]);assert(!a.isEmpty());assert(a.getSize(vec()).length()<.6,key);
    }
    eq(b.tools.world.length,16);assert(b.tools.world.every(Number.isFinite));
  }
  // Include the transition in both closed segments, overbounding the
  // actual sample set. Never infer a headset clearance between pictures.
  const spans=p.hit?[[0,30,0],[30,60,1]]:[[0,60,0]];
  const results=spans.map(([first,last,down])=>{
    const sub=pass.slice(first,last+1),from=sub[0].now.at[0],to=sub.at(-1).now.at[0];
    const track=strip(table,!!down,from,to,z),distances={};
    for(const key of ['left','right','torch']){
      const swept=new Box3();
      for(const {now} of sub)swept.union(readBox(now.tools[key]));
      const gapMin=Math.min(...table[down].faces.map(f=>gap(f.b,swept)));
      distances[key]=gapMin;
    }
    assert(track.margin>0,'guard overlap');
    return {down:!!down,steps:[first+2430,last+2430],body:track.margin,distances};
  });
  const sample=pass.map(r=>[r.k,r.now.at,r.now.parts,r.now.tools]);
  return {results,seal:hash(sample)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,...rest]=process.argv.slice(2);eq(rest,[]);
  const {seal}=await geometry(root);
  console.log('Checked',seal);
}
