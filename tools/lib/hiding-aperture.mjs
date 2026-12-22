// R594. Why can a visible figure have no strong head pixels? Compare
// its projected head in the first-view recordings with the XR shell and
// with front-facing room triangles before the smooth head. This is a partial
// geometry test, not an assertion about perception or a depth buffer.
// node tools/lib/hiding-aperture.mjs MATRIX_DIR ...
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Ray,Vector3 as V,Box3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {load} from './cover-audit.mjs';
import {prior,card} from './locker-gap-live.mjs';
import {restoreCells} from './cover-view.mjs';
import {driver} from './van-xr-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,db=f=>JSON.parse(read(f)),n=800;
const map=db('data/map.json'),rooms=db('data/rooms.json');
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,x+' vs '+y);
const d=Math.PI/180;
const statue=buildCreatures(map,db('config/rules.json'));
const add=(a,k)=>a[k]=(a[k]??0)+1;
const cache=new Map();

// The observations below only use the centre-facing front window. Check
// that every ray reaches that plane first, including the van's second
// pane. Use the unrounded head orientation and observed eye separation.
export function aperture(w,h,e,size=n){
  const far=XR.hide.far,L=w.look*d,a=h.yaw*d,offset=(e-.5)*h.eyesApart;
  eq([h.pitch,h.roll,w.on,w.byBand],[0,0,true,true]);
  near(Math.cos(L-a),1);near(Math.sin(L-a),0);
  near(h.x,w.place[0]);near(h.y,w.place[1]);near(h.z,w.place[2]);
  near(h.x-w.at[0],far*Math.sin(L));near(h.z-w.at[2],far*Math.cos(L));
  near(h.y,w.at[1]);near(w.left+w.right,w.wide);near(w.over+w.under,w.tall);
  assert(Math.abs(offset)+far<w.room&&far<3);
  const S=Math.sin(a),C=Math.cos(a);
  const origin=new V(h.x+C*offset,h.y,h.z-S*offset);
  function point(i,dir){
    const u=(2*(i%size)+1)/size-1,v=1-(2*Math.floor(i/size)+1)/size;
    if(dir)dir.set(C*u-S,v,-S*u-C).normalize();
    const x=offset+far*u,y=far*v;
    const side=x<0?'left':'right',k=y<0?'under':'over';
    const dx=Math.abs(x)-w[side],dy=Math.abs(y)-w[k];
    return dx>=w.soft[side]||dy>=w.soft[k]?2:dx>0||dy>0?1:0;
  }
  return {origin,point};
}
// G.stand() faces the sleeping figure at the player without advancing
// the clock. Its pose is the rest rig, not a frame of the chase.
function headShape(s){
  const [x,z]=s.at,[a,,b]=s.hide.place;
  statue.face(0,a-x,b-z);statue.place([{x,z,awake:true,up:0}]);
  const rig=statue.rigs[0],q=rig.shapes.find(v=>v.name==='head');
  eq(q.on,rig.head);eq(q.at,[0,0,0]);rig.head.updateWorldMatrix(true,false);
  const world=rig.head.matrixWorld.clone().scale(new V(...q.ball));
  const centre=new V().setFromMatrixPosition(world);
  return {local:world.invert(),centre,radius:Math.max(...q.ball)};
}
async function local(room,w,v,target){
  const f=rooms[room];
  eq(v.requests.filter(r=>r.key===f.file).map(r=>[r.hash,r.n,r.status]),[[f.sha256,f.bytes,200]]);
  if(!cache.has(room)){
    const b=read('public/'+f.file);eq([sha(b),b.length],[f.sha256,f.bytes]);
    const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
    scene.updateMatrixWorld(true);cache.set(room,scene);
  }
  const faces=[],box=new Box3().setFromPoints([new V(...w.place),target.centre]).expandByScalar(target.radius+.05);
  cache.get(room).traverse(m=>{
    if(!m.isMesh)return;
    assert(m.name.startsWith(room+'_'));
    const part=m.name.slice(room.length+1);
    // Exclude all glass, lighting and switchable parts, even when
    // visible. Any hit then comes from the solid, fixed room only.
    if(part.includes('__')||['case','glass','sky','glow','led'].includes(part))return;
    const g=m.geometry,p=g.attributes.position;
    const verts=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));
    const at=i=>verts[g.index?g.index.getX(i):i];
    for(let i=0;i<(g.index?.count??p.count);i+=3){
      const tri=[at(i),at(i+1),at(i+2)],bb=new Box3().setFromPoints(tri);
      if(box.intersectsBox(bb))faces.push({name:m.name,tri,bb});
    }
  });
  return faces;
}
function inspect(s,e,images,faces,target){
  const {point,origin}=aperture(s.hide,s.frames[0].head,e);
  const ray=new Ray(origin),hit=new V(),head=[0,0,0],depth=[0,0,0],change=[0,0,0],strong=[0,0,0];
  const orig=origin.clone().applyMatrix4(target.local),dir=new V(),c0=orig.lengthSq()-1;
  const geom={};
  function distanceToHead(){
    dir.copy(ray.direction).add(origin).applyMatrix4(target.local).sub(orig);
    const b=-orig.dot(dir),a=dir.lengthSq(),h=b*b-a*c0;
    assert(b>0&&h>=0,'recorded head ray misses the reconstructed volume at '+s.label);
    return (b-Math.sqrt(h))/a;
  }
  let rows=[n,-1],distance=[Infinity,0],nearest={},clear=0,checked=0,unblockedDepth=0,first=-1;
  for(const [start,length] of s.head[e]){
    assert(start>first&&length>0&&start+length<=n*n);first=start+length-1;
    for(let i=start;i<start+length;i++){
      const x=i%n,y=Math.floor(i/n),at=3*((y*2+e)*n+x);
      rows=[Math.min(rows[0],y),Math.max(rows[1],y)];
      const zone=point(i,ray.direction);head[zone]++;
      const [a,b,c]=images;
      const diff=(r,q)=>Math.abs(r[at]+r[at+1]+r[at+2]-q[at]-q[at+1]-q[at+2]);
      const test=diff(c,b)>9;
      depth[zone]+=test;strong[zone]+=diff(a,b)>9;
      change[zone]+=a[at]!==b[at]||a[at+1]!==b[at+1]||a[at+2]!==b[at+2];
      if(!faces||zone===2)continue;
      checked++;let dist=distanceToHead(),what;
      for(const f of faces){
        if(!ray.intersectsBox(f.bb)||!ray.intersectTriangle(...f.tri,true,hit))continue;
        const t=origin.distanceTo(hit);
        if(t>.05&&t<dist){dist=t;what=f.name;}
      }
      if(!what){clear++;unblockedDepth+=test;continue;}
      add(nearest,what);distance=[Math.min(distance[0],dist),Math.max(distance[1],dist)];
      ray.at(dist,hit);
      const span=geom[what]??=[Infinity,-Infinity];
      span[0]=Math.min(span[0],hit.y);span[1]=Math.max(span[1],hit.y);
    }
  }
  const sum=a=>a.reduce((s,v)=>s+v,0),signal=s.eyes[e];
  eq([sum(change),sum(strong),sum(depth)],[signal.inside,signal.headStrong,signal.depthHead]);
  if(faces)eq(checked,clear+sum(Object.values(nearest)));
  return {eye:signal.grid.eye,rows,head,change,strong,depth,...(!faces?{}:
    {checked,clear,unblockedDepth,nearest,geom,range:distance[1]?distance:null})};
}
export async function trace(dirs){
  const records=[],inputs=[];
  for(const dir of dirs){
    const {v,visit,part}=load(dir);
    eq([v.summary,v.iwer,v.version,v.card,v.config.eye,v.stop],[prior,driver,'159.0.8154.6',card,n,null]);inputs.push(visit);
    for(const s of v.views){
      const code=map.hides[s.hide.i].code,room=map.hides[s.hide.i].room;
      eq([s.label,s.frames[0].look,s.frames[3].image.rgb],['h'+(s.hide.i+1)+'-open-view','game',s.frames[0].image.rgb]);
      const p=part(s.label+'.cells.gz');eq(sha(p),s.packed);
      const raw=gunzipSync(p,{maxOutputLength:148*n*n/8});eq(sha(raw),s.cells);
      const images=restoreCells(raw,n);
      const weak=s.eyes.some(a=>!a.headStrong);
      const range=Math.hypot(s.at[0]-s.hide.place[0],s.at[1]-s.hide.place[2]);
      const target=headShape(s);
      if(weak)assert(range>2.5);
      const faces=weak?await local(room,s.hide,v,target):null;
      const eyes=s.head.map((_,e)=>inspect(s,e,images,faces,target));
      records.push({code,room,hand:v.config.hand,weak,eyes,head:hash(s.head)});
    }
  }
  records.sort((a,b)=>a.code.localeCompare(b.code,'en',{numeric:true})||a.hand.localeCompare(b.hand,'en'));
  eq(records.length,46);eq(inputs.length,8);
  for(const [i,h] of map.hides.entries()){
    const [a,b]=records.slice(i*2,i*2+2);
    eq([a.code,a.hand,b.code,b.hand,a.head],[h.code,'left',h.code,'right',b.head]);
    eq(a.eyes.map(o=>o.head),b.eyes.map(o=>o.head));
  }
  return {records,digest:hash([inputs.sort(),records])};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {records,digest}=await trace(process.argv.slice(2));
  for(const item of records.filter(v=>v.weak||v.code==='H22'))console.log('Head',JSON.stringify(item));
  console.log('Projected heads',records.length*2,'weak',records.filter(v=>v.weak).length*2);
  console.log('Apertures',digest);
}
