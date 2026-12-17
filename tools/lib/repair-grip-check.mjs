// Check the skin against the key/latch itself, never just its interaction radius.
// node tools/lib/repair-grip-check.mjs SCAN_DIR [PHOTO_DIR] [--before] [--controls]
// Both directories come from repair-hand-live.mjs; the first needs --surfaces.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {Box3,Matrix4,PerspectiveCamera,Ray,Triangle,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {gloveLayout} from './curtain-contact.mjs';

const args=process.argv.slice(2),controls=args.at(-1)==='--controls';
if(controls)args.pop();
const before=args.at(-1)==='--before';if(before)args.pop();
const [folder,photos]=args;
assert(folder&&args.length<=2&&(!before||!photos));
const hash=b=>createHash('sha256').update(b).digest('hex');
const json=p=>JSON.parse(read(p)),V=a=>new Vector3().fromArray(a),M=a=>new Matrix4().fromArray(a);
const report=json(folder+'/report.json'),other=photos&&json(photos+'/report.json');
const hands=json('data/hands.json'),props=json('data/props.json'),rooms=json('data/rooms.json');
const skin=gloveLayout(read('public/'+hands.left.file),hands.left);
const keys=['open','rest','retake','knob-mid','knob-end','done'];
const xyz=['x','y','z'];
const bound=t=>new Box3().setFromPoints([t.a,t.b,t.c]);
function triangles(o){
  const p=o.points.map(V),ts=[];
  assert(o.points.length&&p.every(v=>xyz.every(k=>Number.isFinite(v[k]))));
  assert(o.index.length&&o.index.length%3===0&&o.index.every(k=>Number.isInteger(k)&&p[k]));
  for(let i=0;i<o.index.length;i+=3){
    const t=new Triangle(...o.index.slice(i,i+3).map(k=>p[k]));
    ts.push({t,box:bound(t),i:i/3});
  }
  return ts;
}
// Count only a segment going THROUGH the interior of a triangle. Coplanar
// faces, touching edges, shared vertices and grazing ends are not evidence.
const ray=new Ray(),hit=new Vector3(),bary=new Vector3();
function cross(a,b){
  const points=[a.a,a.b,a.c],e=1e-6;
  for(let i=0;i<3;i++){
    const p=points[i],q=points[(i+1)%3],n=p.distanceTo(q);
    if(!n)continue;
    ray.origin.copy(p);ray.direction.subVectors(q,p).normalize();
    if(!ray.intersectTriangle(b.a,b.b,b.c,false,hit))continue;
    const f=p.distanceTo(hit)/n;
    if(f<=e||f>=1-e||!b.getBarycoord(hit,bary)||!xyz.every(k=>bary[k]>e))continue;
    // Independently check that the edge ends are on opposite sides and
    // re-create the witness from the plane and the segment.
    const normal=b.getNormal(new Vector3());
    const s=p.clone().sub(b.a).dot(normal),t=q.clone().sub(b.a).dot(normal);
    if(!(s*t<0&&Math.min(Math.abs(s),Math.abs(t))>1e-10))continue;
    const other=p.clone().lerp(q,s/(s-t));
    assert(other.distanceTo(hit)<1e-8&&b.containsPoint(other));
    return {point:hit.toArray(),edge:i,ends:[s,t],faceWeights:bary.toArray()};
  }
}
function checkGeometry(hand,target){
  let pairs=0,lower=Infinity,upper=Infinity,witness=null;
  const distance=(boxA,boxB)=>Math.hypot(...xyz.map(k=>
    Math.max(0,boxA.min[k]-boxB.max[k],boxB.min[k]-boxA.max[k])));
  const scratch=new Vector3();
  for(const a of hand)for(const b of target){
    const bound=distance(a.box,b.box);lower=Math.min(lower,bound);
    if(bound>upper)continue;
    if(!bound){
      const edge=cross(a.t,b.t),other=edge?null:cross(b.t,a.t);
      if(edge||other){
        pairs++;upper=0;
        witness??={glove:a.i,prop:b.i,from:edge?'glove':'prop',...(edge??other)};
        continue;
      }
    }
    // Not the exact closest distance: the closest vertex to a triangle is
    // an upper bound. The true closest pair may be two edge interiors.
    if(!upper||bound>=upper)continue;
    for(const [t,u] of [[a.t,b.t],[b.t,a.t]])for(const point of [t.a,t.b,t.c])
      upper=Math.min(upper,point.distanceTo(u.closestPointToPoint(point,scratch)));
  }
  assert(upper>=lower-1e-8&&Number.isFinite(upper));
  return {pairs,witness,lowerMm:1000*lower,upperMm:1000*upper};
}
// Two-sided geometry only. Project through actual eye pixel centres. Ignore
// materials, other geometry, post and MSAA; these are NOT captured pixel colours.
function coverage(eye,hand,target){
  const [,,w,h]=eye.viewport;
  assert(eye.includesBoth&&w>0&&h>0);
  const view=M(eye.view),projection=M(eye.projection),clip=projection.multiply(view);
  const origin=new Vector3().setFromMatrixPosition(view.clone().invert()),unclip=clip.clone().invert();
  const projected=target.flatMap(({t})=>[t.a,t.b,t.c].map(p=>{
    const a=p.clone().applyMatrix4(clip);
    assert(xyz.every(k=>Math.abs(a[k])<1),'cropped target');
    return new Vector3((1+a.x)*w/2,(1+a.y)*h/2,0);
  }));
  const rect=new Box3().setFromPoints(projected);
  const first=ts=>{
    let d=Infinity;
    for(const {t} of ts)if(ray.intersectTriangle(t.a,t.b,t.c,false,hit))d=Math.min(d,hit.distanceTo(origin));
    return d;
  };
  let samples=0,nearer=0,ties=0;
  ray.origin.copy(origin);
  for(let x=Math.floor(rect.min.x);x<rect.max.x;x++)for(let y=Math.floor(rect.min.y);y<rect.max.y;y++){
    ray.direction.set((x+.5)*2/w-1,(y+.5)*2/h-1,0).applyMatrix4(unclip).sub(origin).normalize();
    const d=first(target);if(!Number.isFinite(d))continue;
    samples++;
    const g=first(hand);
    if(g<d-1e-7)nearer++;
    if(Math.abs(d-g)<=1e-7)ties++;
  }
  return {samples,nearer,ties};
}
if(controls){
  const face=p=>triangles({points:p,index:[0,1,2]});
  const flat=face([[-1,-1,0],[1,-1,0],[0,1,0]]);
  const sharp=face([[0,0,1],[0,0,-1],[3,1,1]]);
  assert.equal(checkGeometry(flat,sharp).pairs,1);
  assert.equal(checkGeometry(sharp,flat).pairs,1);
  assert.equal(checkGeometry(flat,flat).pairs,0);
  const plane=z=>face([[-1,-1,z],[1,-1,z],[0,1,z]]);
  assert.equal(checkGeometry(flat,plane(1)).lowerMm,1000);
  assert.equal(checkGeometry(flat,face([[0,0,0],[0,0,1],[1,0,1]])).pairs,0);
  const c=new PerspectiveCamera(90,1,.1,10);
  const eye={viewport:[0,0,64,64],view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),includesBoth:true};
  const a=coverage(eye,plane(-1.5),plane(-2)),b=coverage(eye,plane(-3),plane(-2));
  assert(a.samples>0&&a.nearer===a.samples&&b.samples===a.samples&&!b.nearer);
  console.log('Geometry controls: crossing in each order, coplanar, separated, tip-only, nearer, farther.');
}
async function reference(id){
  const prop=props[id],buf=read('public/'+prop.file);
  assert.equal(buf.length,prop.bytes);assert.equal(hash(buf),prop.sha256);
  const raw=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'');
  const meshes=[];
  raw.scene.updateMatrixWorld(true);
  raw.scene.traverse(o=>{if(o.isMesh)meshes.push(o);});
  assert.equal(meshes.length,1);
  const mesh=meshes[0],g=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
  return {name:mesh.name,index:Array.from(g.index.array),positions:g.attributes.position};
}
for(const r of [report,other].filter(Boolean)){
  assert.deepEqual(r.errors,[]);assert.deepEqual(r.network,[]);
  assert.equal(r.start.hand,'left');assert.equal(r.start.trigger,'right');
  assert.equal(r.per,3);assert.equal(r.hz,60);assert.equal(r.seed,1);
  assert.equal(r.iwer,'2.9.2');assert.equal(r.start.views,2);
  assert.equal(r.checks.length,10);
  if(!before){assert.equal(r.pass,true);assert(r.checks.every(c=>c.ok));continue;}
  // Negative timing control only. Retain both failures for each old repair.
  // Never accept the old reading as a valid release, or let a different
  // error (missing hands, lost work etc.) stand in for that regression.
  assert.equal(r.rev,'ac43bfc2727841fb4ae84d0de4a0d69542e8fb21');
  assert.equal(r.tree,'9d6ee0c147ffce5126d640ac897b15074a43afe7');
  assert.equal(r.pass,false);
  for(const code of ['J7','J8']){
    const job=r.jobs[code],turn=job.move[1],at=k=>job.trace.find(t=>t.image===k);
    const [first,open,rest,grip,end]=['handle-end','open','rest','retake','done'].map(at);
    assert.deepEqual(r.checks.filter(c=>c.code===code&&!c.ok).map(c=>c.what),[
      'no hand movement, ownership, work or early turn','fresh second grip and full remaining time'
    ]);
    assert.equal(first.worked,job.first);assert.equal(open.step-first.step,r.per);
    const off=job.trace.filter(t=>t.step>=open.step&&t.step<=rest.step);
    assert.equal(off.length,1+2*r.hz/r.per);assert.equal(rest.t-open.t,2);
    for(const [i,row] of off.entries()){
      assert.equal(row.step,open.step+i*r.per);assert.equal(row.worked,job.first);
      assert(!row.squeeze&&!row.use&&row.fixedAt<0&&!row.held.some(Boolean));
      assert(V(row.grip).distanceTo(V(open.grip))<1e-6);
    }
    const share=job.first/job.secs;
    const angle=turn.from+(job.first/(job.secs-r.dt)-share)/(1-share)*(turn.to-turn.from);
    assert(angle>turn.from&&angle<turn.to);
    assert(Math.abs(rest.v[1]-angle)<1e-6&&Math.abs(grip.v[1]-angle)<1e-6);
    assert(grip.held[1]&&grip.squeeze&&grip.worked===job.first);
    assert(Math.abs(V(grip.grip).distanceTo(V(grip.room[1]))-.03)<1e-6);
    assert.equal(end.fixedAt-grip.t,job.secs-job.first);
    assert(end.worked===job.secs&&!end.held.some(Boolean)&&end.v[1]===turn.to);
    console.log('REPRODUCED old timing failure only:',code,'degrees past start:',angle-turn.from,
      'remaining:',end.fixedAt-grip.t);
  }
}
if(other)for(const k of ['rev','tree','bundle','version','asset','dt','head','iwer'])assert.equal(report[k],other[k]);
const results=[];
for(const [code,id] of [['J7','case_key'],['J8','window_latch']]){
  const part=await reference(id),job=report.jobs[code],s=job.scans;
  const placements=props[id].place.filter(a=>a.code===code);
  assert.equal(placements.length,1);
  const home=placements[0],item=rooms[home.room].own_things.filter(a=>a.code===code);
  assert.equal(item.length,1);assert.deepEqual(job.move,item[0].move);
  const turn=job.move[1],rad=Math.PI/180;
  assert.equal(turn.kind,'turn');assert.equal(turn.axis,'z');
  const placement=new Matrix4().makeRotationY(home.rot*rad).setPosition(home.x,home.y,home.z);
  // The recorded grip is for the part already turned to "from", not
  // the unturned GLB. A world transform includes the whole present turn.
  const local=V(turn.grip).applyMatrix4(new Matrix4().makeRotationZ(-turn.from*rad));
  const [lo,hi]=props[id].box.map(V);
  assert(new Box3(lo,hi).containsPoint(local),'grip outside the original part');
  if(controls&&turn.from!==0)assert(!new Box3(lo,hi).containsPoint(V(turn.grip)));
  const archive=read(folder+'/'+s.name);
  assert.equal(hash(archive),s.hash);assert.equal(archive.length,s.bytes);
  const scans=JSON.parse(gunzipSync(archive));
  assert.deepEqual(Object.keys(scans),keys);assert.deepEqual(s.keys,keys);
  assert.equal(job.move[1].body,id);
  for(const [r,dir] of [[report,folder],[other,photos]])if(r)for(const f of r.jobs[code].frames){
    assert.equal(hash(read(dir+'/'+f.name)),f.hash);
  }
  for(const key of keys){
    const scan=scans[key],row=job.trace.find(t=>t.image===key);
    const {glove,target,eyes}=scan;
    assert.equal(scan.name,id+'@'+code);
    assert.equal(row.serial,scan.serial);assert.equal(row.step,scan.step);
    assert.deepEqual(row.eyes,eyes.map(a=>a.viewport.slice(2)));
    assert.equal(eyes.length,2);assert.notDeepEqual(eyes[0].view,eyes[1].view);
    assert.equal(row.held[1],['retake','knob-mid'].includes(key));
    if(other){
      const compare=other.jobs[code].trace.find(t=>t.image===key);
      for(const k of ['worked','squeeze','held','bodies','v','grip','xr','room','rig','progress','gloveShown'])
        assert.deepEqual(row[k],compare[k],code+' '+key+' '+k+' between sizes');
    }
    assert.equal(glove.name,'hand: left');assert.equal(glove.points.length,skin.vertices);
    assert.deepEqual(glove.index,skin.indices);
    assert.equal(target.name,part.name);assert.deepEqual(target.index,part.index);
    assert.equal(target.points.length,part.positions.count);
    assert.deepEqual(scan.parent,target.matrix);
    const world=M(scan.parent),point=local.clone().applyMatrix4(world);
    const expected=placement.clone().multiply(new Matrix4().makeRotationZ(row.v[1]*rad));
    assert(world.elements.every((n,i)=>Math.abs(n-expected.elements[i])<1e-8));
    const byChange=V(turn.grip).applyAxisAngle(new Vector3(0,0,1),(row.v[1]-turn.from)*rad)
      .applyMatrix4(placement);
    assert(byChange.distanceTo(point)<1e-8);
    if(controls&&turn.from!==0)assert(V(turn.grip).applyMatrix4(world).distanceTo(V(row.room[1]))>1e-7);
    assert(point.distanceTo(V(row.room[1]))<1e-7);
    assert(new Vector3().setFromMatrixPosition(M(glove.matrix)).distanceTo(V(row.grip))<.0001);
    target.points.forEach((p,i)=>{
      const v=new Vector3().fromBufferAttribute(part.positions,i).applyMatrix4(world);
      assert(v.distanceTo(V(p))<1e-8);
    });
    const hand=triangles(glove),piece=triangles(target);
    const geometry=checkGeometry(hand,piece),counts=eyes.map(eye=>coverage(eye,hand,piece));
    const record={code,key,serial:row.serial,step:row.step,held:row.held[1],angle:row.v[1],
      centreMm:point.distanceTo(V(row.grip))*1000,geometry,counts};
    console.log('sample',JSON.stringify(record));
    results.push({code,key,held:record.held,centreMm:+record.centreMm.toFixed(3),
      pairs:geometry.pairs,lower:+geometry.lowerMm.toFixed(3),upper:+geometry.upperMm.toFixed(3),
      rays:counts.map(r=>r.nearer+'/'+r.samples).join(' ')});
  }
}
console.table(results);
console.log('Compared',results.length,'poses. Pairs = strict surface crossings, not depth. Zero alone does not prove a gap.');
console.log('Rays = glove first / target rays, ignoring everything else; not visibility on a physical headset.');
