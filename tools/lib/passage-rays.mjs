// R600. Lines to the moving head, not a second figure posed at the
// position of a grid node. Use the two ACTUAL per-eye XR head masks.
// node tools/lib/passage-rays.mjs MODE DIR [MODE DIR ...]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Ray,Vector3 as V,Box3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {map,rules,sha,hash} from './listener-walk.mjs';
import {aperture} from './hiding-aperture.mjs';
import {load} from './passage-live.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {reading,packets} from './passage-check.mjs';
import {card} from './locker-gap-live.mjs';
import {skipBoard10} from './board10-skip.mjs';
import {slat} from './board9-slat.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180,epsilon=1e-6;
const near=(x,y)=>assert(Math.abs(x-y)<epsilon,x+' vs '+y);
const add=(a,k)=>a[k]=(a[k]??0)+1,sum=a=>a.reduce((s,x)=>s+x,0);
const room=JSON.parse(read('data/rooms.json')).sculpture;
const crate=map.furn.find(f=>f.id==='crate_statue');
const cache=new Map();

// standins.js step(): walking mixes idle and stride with m in [0,1].
// The torso pitches by at most .08 and rolls by at most .03 in patrol.
// Take the entire neck length DOWN, regardless of its actual rotation,
// and the largest head radius below that. A rising ray hit below this
// height is necessarily BEFORE the moving head. Never use the assumption
// for a hunt, a rearing Statue, a catch or a different rig.
function lowerBound(){
  const rig=buildCreatures(map,rules).rigs[0];
  const head=rig.shapes.find(s=>s.name==='head'),hip=rig.body.position.y,torso=rig.neck.position.y;
  eq(head.on,rig.head);eq(head.at,[0,0,0]);eq(head.ball,[.13,.2,.15]);
  near(hip,1.455);near(torso,1.105);near(rig.head.position.length(),.24);
  const floor=hip+torso*Math.cos(.08)*Math.cos(.03)-rig.head.position.length()-Math.max(...head.ball);
  assert(floor>2.11);return floor;
}
const floor=lowerBound();

// Only fixed boards, cloth and steel local to this hiding place.
// Reject a different GLB. A miss is UNKNOWN, not proof of a clear line.
async function local(v,h,trial){
  const {file,sha256,bytes}=room;
  eq(sha256,'c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837');
  eq(v.requests.filter(o=>o.key===file).map(o=>[o.hash,o.n,o.status]),[[sha256,bytes,200]]);
  if(trial)eq(h.code,'H14');
  const id=trial==='slat'?'H14:slat':trial?'H14:omit10':h.code;
  if(cache.has(id))return cache.get(id);
  const base=read('public/'+file);eq([sha(base),base.length],[sha256,bytes]);
  // Only the ray target can change. These are the original, registered
  // head projections, not the pixels of a new drawing or a new visit.
  const option=trial==='slat'?slat(base):null;
  const b=option?option.bytes:trial?skipBoard10(base).bytes:base;
  eq(sha(base),sha256);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  const f=map.furn.find(f=>f.id===h.obj);eq(f.room,'sculpture');
  const box=new Box3(new V(f.x0,0,f.y0),new V(f.x1,floor,f.y1)).expandByScalar(.03);
  const faces=[],parts=new Set();
  scene.traverse(m=>{
    if(!m.isMesh||!/^sculpture_(boards|cloth|steel)$/.test(m.name))return;
    const part=m.name.slice('sculpture_'.length);parts.add(part);
    const g=m.geometry,p=g.attributes.position;
    const points=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));
    const at=i=>points[g.index?g.index.getX(i):i];
    for(let i=0;i<(g.index?.count??p.count);i+=3){
      const tri=[at(i),at(i+1),at(i+2)],bb=new Box3().setFromPoints(tri);
      // The moved triangles cannot be assigned by the old board heights.
      // Use their checked indices; never relabel the boards of the installed room.
      const label=!option||part!=='boards'?part:
        option.report.board9.triangles.includes(i/3)?'slat':
        option.report.crossrail.triangles.includes(i/3)?'rail':part;
      if(box.intersectsBox(bb))faces.push({part:label,tri,bb});
    }
  });
  eq([...parts].sort(),['boards','cloth','steel']);assert(faces.length);
  cache.set(id,faces);return faces;
}

// The front window is anchored to the hiding place, not the HMD.
// Intersect that same plane from the two translated eye centres. Check
// against R594 on every centred ray; no yaw, pitch or FOV substitution.
function pane(w,h,e,n){
  eq([h.pitch,h.roll,w.side,w.on,w.byBand],[0,0,null,true,true]);
  const a=w.look*rad,S=Math.sin(a),C=Math.cos(a),off=(e-.5)*h.eyesApart;
  near(Math.cos(h.yaw*rad-a),1);near(Math.sin(h.yaw*rad-a),0);
  const [x,y,z]=w.place;
  near(x-w.at[0],XR.hide.far*S);near(z-w.at[2],XR.hide.far*C);near(y,w.at[1]);
  const origin=new V(h.x+C*off,h.y,h.z-S*off);
  const side=(origin.x-x)*C-(origin.z-z)*S;
  const far=XR.hide.far+(origin.x-x)*S+(origin.z-z)*C;
  assert(far>.05&&Math.abs(side)+far<w.room&&Math.abs(h.y-y)+far<3);
  const centred=Math.hypot(h.x-x,h.y-y,h.z-z)<epsilon;
  const ref=centred?aperture(w,h,e,n):null,check=new V();
  if(ref)near(ref.origin.distanceTo(origin),0);
  return {origin,point(i,d){
    const u=(2*(i%n)+1)/n-1,v=1-(2*Math.floor(i/n)+1)/n;
    d.set(C*u-S,v,-S*u-C).normalize();
    const across=side+far*u,up=h.y-y+far*v;
    const k=across<0?'left':'right',l=up<0?'under':'over';
    const dx=Math.abs(across)-w[k],dy=Math.abs(up)-w[l];
    const zone=dx>=w.soft[k]||dy>=w.soft[l]?2:dx>0||dy>0?1:0;
    if(ref){eq(zone,ref.point(i,check));near(d.distanceTo(check),0);}
    return zone;
  }};
}

// Blender room.py crate(): 19 north planks, 23 mm gaps and a
// separate external rail. Identify only the planks, not a nearby
// batten at the same height or a board running down a side wall.
function name(part,q){
  const {x0,x1,y0,h}=crate,lo=.09,cl=.022,t=.02,gap=.023;
  if(part!=='boards'||q.z<y0+cl-epsilon||q.z>y0+cl+t+epsilon||
     q.x<x0+cl+t||q.x>x1-cl-t)return part;
  const bh=(h-cl-t-lo-18*gap)/19;
  const j=Math.floor((q.y-lo+epsilon)/(bh+gap));
  if(j<0||j>18||q.y-lo-j*(bh+gap)>bh+epsilon)return part;
  assert(![6,7,8].includes(j));return 'north'+j;
}

function measure(r,s,e,n,signal,frames,faces){
  const p=pane(r.hide,r.head,e,n),ray=new Ray(p.origin),hit=new V(),a=frames[0],b=frames[1];
  const zone=[0,0,0],strong=[0,0,0],fixed={},masked={},bounds={},unknown=[0,0,0];
  let prev=-1,inside=0,overlap=0;
  for(const [start,length] of s.head[e]){
    assert(start>prev&&length>0&&start+length<=n*n);prev=start+length-1;
    for(let i=start;i<start+length;i++){
      const k=p.point(i,ray.direction);zone[k]++;
      const at=3*((2*Math.floor(i/n)+e)*n+i%n);
      const dr=a[at]-b[at],dg=a[at+1]-b[at+1],db=a[at+2]-b[at+2];
      const high=Math.abs(dr+dg+db)>9;
      inside+=+(!!(dr||dg||db));strong[k]+=+high;
      assert(ray.direction.y>0&&p.origin.y<floor);
      let near=(floor-p.origin.y)/ray.direction.y,part;
      for(const face of faces){
        if(!ray.intersectsBox(face.bb)||!ray.intersectTriangle(...face.tri,true,hit))continue;
        const d=hit.distanceTo(p.origin);
        if(d>.05&&d<near){near=d;part=face.part;}
      }
      if(!part){unknown[k]++;continue;}
      ray.at(near,hit);assert(hit.y<floor+epsilon);
      const key=name(part,hit);
      add(k===2?masked:fixed,key);overlap+=+high;
      const span=bounds[key]??=[Infinity,-Infinity];
      span[0]=Math.min(hit.y,span[0]);span[1]=Math.max(hit.y,span[1]);
    }
  }
  eq([sum(zone),inside,sum(strong)],[signal.projected,signal.inside,signal.headStrong]);
  eq([sum(Object.values(fixed))+unknown[0]+unknown[1],sum(Object.values(masked))+unknown[2]],
     [zone[0]+zone[1],zone[2]]);
  return {zone,strong,fixed,masked,unknown,overlap,bounds};
}
export async function trace(mode,dir,trial=false){
  assert([false,true,'slat'].includes(trial));
  const {v,plan,visit}=load(dir,mode);packets(v,plan);eq(v.card,card);eq(v.eye,640);
  const photos=await examine(v,dir,'statue'),view=reading(v,plan,photos);
  const h=map.hides[v.log.at(-1).hide.i];assert(['H13','H14'].includes(h.code));
  const faces=await local(v,h,trial),rows=[];
  for(const q of view.rows){
    const s=v.shots.find(o=>o.step===q.step),r=v.log[s.index];
    eq([r.actors[0].mode,r.actors[0].awake,r.actors[0].lit,r.catch,r.figures[0].shown],
      ['patrol',true,false,null,true],s.label);
    assert(r.figures[0].at[1]>=0);
    const pixels=await unpack(s,f=>read(join(dir,f)),v.eye);
    const evidence=photos.find(o=>o.step===s.step).eyes;
    const eyes=evidence.map((o,e)=>measure(r,s,e,v.eye,o,pixels,faces));
    rows.push({step:s.step,t:r.t,eyes,head:hash(s.head)});
  }
  return {mode,visit,room:room.sha256,floor,code:h.code,faces:faces.length,rows,
    ...(trial==='slat'?{comparison:'geometry only: north board 10 absent and board 9 and rail narrowed; original RGB only'}:
      trial?{comparison:'geometry only: north board 10 absent; all RGB is from the installed room'}:{})};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length&&args.length%2===0);
  const records=[];
  while(args.length){
    const q=await trace(...args.splice(0,2));records.push(q);
    for(const r of q.rows)console.log('Sightline',q.mode,JSON.stringify(r));
    console.log('Projection',q.mode,q.rows.length,q.faces,q.floor,hash(q));
  }
  console.log('Verified sightlines',hash(records));
}
