// R590. A test of D20, not "the rule says lit so I must see a head".
// Work on the captured geometry only. A positive obstruction is useful
// even with a partial scene. An open line here means clear of these two
// rooms, not that the renderer lit the point or that a person saw it.
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Ray,FrontSide,BackSide,DoubleSide} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {map,rules,hash} from './listener-walk.mjs';
import {start,eye as n} from './locker-dash-route.mjs';
import {headBox} from './statue-return-pixels.mjs';

const eq=assert.deepEqual,v=a=>new Vector3(...a),matrix=a=>new Matrix4().fromArray(a);
const door=map.doors.find(d=>d.code==='D20'),height=map.door_h;
const a=door.y-door.w/2,b=door.y+door.w/2;
eq([door.a,door.b,door.wall,door.x,a,b,height],['office','sculpture','v',20,36.8,38.2,2.1]);
const range=xs=>[Math.min(...xs),Math.max(...xs)];
const bounds=pts=>['x','y','z'].map(d=>range(pts.map(p=>p[d])));
const plus=(o,k)=>{o[k]=(o[k]??0)+1;};
const fits=(p,m)=>p.toArray().every((x,i)=>x>=m.low[i]&&x<=m.high[i]);
const close=(x,y,t=1e-7)=>assert(Math.abs(x-y)<t,x+' versus '+y);
const name=i=>['body','neck','head','arms 0','hands 0','arms 1','hands 1','legs 0','legs 1'][i];

// Rebuild positions from the rest mesh and the measured skeleton. Do
// not trust a head bounding ball for a hit on the faceted bronze.
function statue(scan,m){
  const r=buildCreatures(map,rules).rigs[0],mesh=r.root.getObjectByName('the Statue, one mesh');
  const g=mesh.geometry,{position,skinIndex,skinWeight}=g.attributes;
  eq([scan.parts.length,scan.positions.length,scan.triangles.length,m.bones.length],[389,389,436,9]);
  eq(scan.triangles.flat(),Array.from(g.index.array));
  const xform=m.bones.map(([label,mat],i)=>{
    eq(label,name(i));return matrix(mat).multiply(mesh.skeleton.boneInverses[i]);
  });
  const at=v(m.pos),axis=v(m.aim).sub(at).normalize(),cos=Math.cos(m.angle);
  const counts=xform.map(()=>[0,0]);
  let maxError=0;
  const points=scan.positions.map((xyz,i)=>{
    const j=scan.parts[i];eq([skinIndex.getX(i),skinWeight.getX(i)],[j,1]);
    const p=new Vector3().fromBufferAttribute(position,i).applyMatrix4(xform[j]);
    maxError=Math.max(maxError,p.distanceTo(v(xyz)));
    const d=p.clone().sub(at),dist=d.length();
    counts[j][0]++;if(dist>=m.near&&dist<=m.reach&&d.dot(axis)>cos*dist)counts[j][1]++;
    return p;
  });
  close(maxError,0);eq(counts,m.counts);
  const faces=scan.triangles.map(([i,j,k],id)=>{
    const q=scan.parts[i];eq([scan.parts[j],scan.parts[k]],[q,q]);
    return {id,part:name(q),side:FrontSide,tri:[points[i],points[j],points[k]]};
  });
  const shape=r.shapes.find(p=>p.name==='head');
  eq([shape.at,shape.ball],[[0,0,0],[.13,.2,.15]]);
  const head=matrix(m.bones[2][1]).scale(v(shape.ball));
  const vertices=points.filter((_,i)=>scan.parts[i]===2);
  eq(vertices.length,221);assert(vertices.every(p=>fits(p,scan)));
  return {points,faces,maxError,counts,head,vertices,at,axis};
}

function architecture(scan){
  const faces=[],meshes=[];
  for(const s of scan.surfaces){
    assert(['office','sculpture'].includes(s.room)&&s.name.startsWith(s.room+'_'));
    assert([FrontSide,BackSide,DoubleSide].includes(s.side));
    const pts=s.verts.map(v),tag=s.room+'/'+s.name;
    assert(s.selected.length>0);
    const opaque=s.visible&&!s.transparent&&s.depthWrite&&s.depthTest&&s.colorWrite&&s.opacity===1&&!s.alphaTest;
    meshes.push([tag,s.selected.length,s.layers,opaque,s.cast]);
    if(!opaque)continue;
    let last=-1;
    for(const [id,i,j,k] of s.selected){
      assert(Number.isSafeInteger(id)&&id>last);last=id;
      const tri=[pts[i],pts[j],pts[k]];
      assert(tri.every(p=>p?.isVector3));
      faces.push({tag,id,tri,side:s.side,cast:s.cast,layers:s.layers});
    }
  }
  assert(faces.length>0,'no opaque architecture');
  return {faces,meshes};
}

// A ray is half-open at the target. Respect actual face winding on
// the eye path. The physical light-path test checks the opaque casting
// surfaces from either side, not the shadow-map bias or its filtering.
function first(ray,faces,far=Infinity,casters=false){
  const point=new Vector3();let hit=null;
  for(const f of faces){
    const [a,b,c]=f.tri,side=casters?DoubleSide:f.side;
    if(!(side===BackSide?ray.intersectTriangle(c,b,a,true,point):
        ray.intersectTriangle(a,b,c,side===FrontSide,point)))continue;
    const d=point.distanceTo(ray.origin);
    if(d<1e-7||d>=far-1e-7)continue;
    far=d;hit={f,d,point:point.clone()};
  }
  return hit;
}
function cell(ray){
  const t=(door.x-ray.origin.x)/ray.direction.x;
  assert(t>0);
  const p=ray.at(t,new Vector3()),inside=p.z>=a&&p.z<=b;
  const sector=inside?(p.y>height?'above opening':'in opening'):
    p.y>height?'above and to side':'beside opening';
  return {p,sector};
}
function survey(faces,casting=false){
  const byMesh={},sector={},all=[],hits=[],ids=new Set();
  const trace=(ray,d)=>{
    const h=first(ray,faces,d,casting),x=cell(ray);
    all.push(x.p);plus(sector,x.sector);
    if(!h)return;
    hits.push(h.point);plus(byMesh,h.f.tag);ids.add(h.f.tag+':'+h.f.id);return h;
  };
  const result=()=>({total:all.length,blocked:hits.length,open:all.length-hits.length,byMesh,sector,
    blockingFaces:[...ids].sort(),atDoor:all.length?bounds(all):null,atHit:hits.length?bounds(hits):null});
  return {trace,result};
}
function rayTo(o,p){return new Ray(o,p.clone().sub(o).normalize());}
function toHead(o,model,faces,casting){
  const s=survey(faces,casting);
  for(const p of model.vertices)s.trace(rayTo(o,p),p.distanceTo(o));
  return s.result();
}

// Re-project every pixel centre through the saved asymmetric lens.
// The public head mask uses a smooth ellipsoid. Intersect separately
// with the actual deformed triangles to keep the silhouette rim honest.
function lens(scan,e,model,scene,shot){
  const {projection,viewport,view,world,layers}=scan.eyes[e];
  eq(viewport,[n*e,0,n,n]);assert(layers&1);
  const cam=matrix(world),o=new Vector3().setFromMatrixPosition(cam);
  assert(fits(o,scan));
  const id=matrix(view).multiply(cam).elements;
  for(let i=0;i<16;i++)close(id[i],+(i%5===0));
  const un=cam.clone().multiply(matrix(projection).invert());
  const local=model.head.clone().invert(),org=o.clone().applyMatrix4(local),c=org.lengthSq()-1;
  assert(c>0);
  const worldPoint=new Vector3(),dir=new Vector3(),mask=[];
  const faces=scene.faces.filter(f=>f.layers&layers);
  const skin=model.faces.filter(f=>f.part==='head'),hull=survey(faces),mesh=survey(faces);
  assert(skin.length>0);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    worldPoint.set((2*x+1)/n-1,1-(2*y+1)/n,.5).applyMatrix4(un);
    dir.copy(worldPoint).applyMatrix4(local).sub(org);
    const d=dir.lengthSq(),b=-org.dot(dir),h=b*b-d*c;
    if(b<=0||h<0)continue;
    const pixel=y*n+x;mask.push(pixel);
    const ray=rayTo(o,worldPoint),dist=(b-Math.sqrt(h))/d*worldPoint.distanceTo(o);
    const point=ray.at(dist,new Vector3());
    assert(fits(point,scan));hull.trace(ray,dist);
    const hit=first(ray,skin);
    if(hit)mesh.trace(ray,hit.d);
  }
  const runs=shot.head[e],full=runs.flatMap(([i,k])=>Array.from({length:k},(_,j)=>i+j));
  eq(mask,full,'lens selection, eye '+e);eq(headBox(runs).count,mask.length);
  const centre=new Vector3().setFromMatrixPosition(model.head),ray=rayTo(o,centre);
  const mid=first(ray,faces,centre.distanceTo(o));
  return {eye:e,at:o.toArray(),mask:hash(mask),projection:hull.result(),skin:mesh.result(),
    corners:toHead(o,model,faces,false),centre:mid?[mid.f.tag,mid.f.id,mid.point.toArray(),mid.d]:null};
}
function beam(scan,model,scene,m){
  const {at,axis}=model,ray=new Ray(at,axis);
  assert(m.on&&fits(at,scan));
  const target=first(ray,model.faces,m.reach);
  assert(target&&target.d>=m.near&&fits(target.point,scan));
  const cast=scene.faces.filter(f=>f.cast&&(f.layers&1)),wall=first(ray,cast,target.d,true);
  const byPart={},clear=[];
  for(const [i,p] of model.points.entries()){
    const d=p.distanceTo(at),r=rayTo(at,p);
    if(!fits(p,scan)||d<m.near||d>m.reach||r.direction.dot(axis)<=Math.cos(m.angle))continue;
    const key=name(scan.parts[i]),q=byPart[key]??={sampled:0,open:0};
    q.sampled++;
    if(!first(r,cast,d,true)){q.open++;clear.push(p);}
  }
  return {at:at.toArray(),axis:axis.toArray(),atDoor:cell(ray).p.toArray(),part:target.f.part,
    wouldHit:[target.point.toArray(),target.d],before:wall?[wall.f.tag,wall.f.id,wall.point.toArray(),wall.d]:null,
    corners:toHead(at,model,cast,true),byPart,open:clear.length,openBounds:clear.length?bounds(clear):null};
}
export function doorway(r,shot){
  const {portal:q,meter:m}=r;
  assert(q&&!q.error,q?.error??'missing portal');
  eq([q.eyes.length,q.skipped,q.low,q.high],[2,[],[18,0,35.9],[25.7,3.35,37.8]]);
  eq([r.game.steps,shot.step,shot.subject,r.actors[0].id,r.actors[0].lit,r.actors[0].sees,r.torch.on],
    [start,start,0,'statue',true,true,true]);
  eq([m.pos,m.aim,m.on],[r.torch.pos,r.torch.aim,true]);
  const model=statue(q,m),scene=architecture(q),eyes=[0,1].map(e=>lens(q,e,model,scene,shot));
  const origins=eyes.map(e=>v(e.at)),mean=origins[0].clone().lerp(origins[1],.5);
  close(origins[0].distanceTo(origins[1]),r.head.eyesApart);
  close(mean.distanceTo(new Vector3(r.head.x,r.head.y,r.head.z)),0,1e-6);
  const torch=beam(q,model,scene,m);
  // Pin this particular opening, not a general rule about doorways.
  const plaster='office/office_plaster';
  for(const [i,e] of eyes.entries()){
    for(const sample of [e.projection,e.skin,e.corners]){
      eq(sample.byMesh,{[plaster]:sample.total});eq(sample.open,0);
    }
    eq([e.projection.total,e.skin.total,e.corners.total,e.centre[0]],[188-i,184-i,221,plaster]);
    eq(e.skin.sector,{'above opening':e.skin.total});assert(e.skin.atDoor[1][0]>height);
  }
  eq([torch.part,torch.before[0],torch.corners.byMesh,torch.byPart.head,torch.open],
    ['head',plaster,{[plaster]:221},{sampled:221,open:0},66]);
  assert(torch.atDoor[1]>height&&torch.before[3]<torch.wouldHit[1]&&torch.openBounds[1][1]<height);
  return {portal:hash(q),meshes:scene.meshes,faces:scene.faces.length,maxError:model.maxError,
    model:hash([q.positions,q.triangles,q.parts]),eyes,torch};
}
