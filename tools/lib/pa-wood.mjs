// QA 7 / J9. Match the live triangle sample to the actual binary sent by
// the server. A projected signal is not evidence until it is also in RGB.
import q from 'node:assert/strict';
import {Vector3,Matrix4,Ray,Box3,Triangle} from 'three';
import {sha,digest} from './locker-night.mjs';

const eq=q.deepEqual;
const identity=new Matrix4().toArray(),id='sculpture_oak';
export const box=[[-.5,1.6],[.8,2.3],[36.1,37.7]];
export const courtSHA='c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837';

// Deliberately specific to this (uncompressed, static, indexed) court.
// Fail closed for a new model, moved node or interleaved buffer.
function sample(pkg,room,id,counts,expected,scope=box){
  const {b,hash}=pkg.files.get(room.file);
  eq([room.file,b.length,room.bytes,hash,sha(b),room.sha256],
    ['rooms/sculpture.glb',1950924,1950924,courtSHA,courtSHA,courtSHA]);
  q(b.equals(pkg.site.read('public/'+room.file)));
  const u=i=>b.readUInt32LE(i);
  eq([b.toString('ascii',0,4),u(4),u(8),u(16)],['glTF',2,b.length,0x4e4f534a]);
  const offset=20+u(12),bin=offset+8;
  const doc=JSON.parse(b.toString('utf8',20,offset));
  eq([u(offset)+bin,u(offset+4),doc.buffers.length,doc.extensionsUsed],[b.length,0x004e4942,1,undefined]);
  const node=doc.nodes.findIndex(n=>n.name===id);
  q(node>=0&&doc.scenes[doc.scene].nodes.includes(node));
  const {mesh}=doc.nodes[node];eq(doc.nodes[node],{mesh,name:id});
  const m=doc.meshes[mesh],p=m.primitives[0];
  eq([m.name,m.primitives.length,p.mode??4],[id,1,4]);
  function accessor(ix,componentType,type,width){
    const a=doc.accessors[ix],v=doc.bufferViews[a.bufferView];
    eq([a.type,a.componentType,v.buffer,v.byteStride??width,a.sparse,a.normalized??false],
      [type,componentType,0,width,undefined,false]);
    const size=a.count*width,at=bin+(v.byteOffset??0)+(a.byteOffset??0);
    q(at>=bin&&at+size<=b.length&&(a.byteOffset??0)+size<=v.byteLength);
    return {at,count:a.count};
  }
  const verts=accessor(p.attributes.POSITION,5126,'VEC3',12);
  const idx=accessor(p.indices,5123,'SCALAR',2);
  eq([verts.count,idx.count],counts);
  function point(i){
    const k=b.readUInt16LE(idx.at+i*2);q(k<verts.count);
    const v=[0,4,8].map(j=>b.readFloatLE(verts.at+k*12+j));
    q(v.every(Number.isFinite));return v;
  }
  const vertices=[],triangles=[];
  for(let i=0;i<idx.count;i+=3){
    const t=[i,i+1,i+2].map(point);
    if(scope.some(([lo,hi],a)=>Math.min(...t.map(v=>v[a]))>hi||Math.max(...t.map(v=>v[a]))<lo))continue;
    vertices.push(...t.flat());triangles.push(t.map(v=>new Vector3(...v)));
  }
  if(scope===box)eq(triangles.length,expected);
  return {triangles,geometry:[{id,geom:{vertices,indices:null},source:idx.count/3}]};
}
export const oak=(pkg,room)=>sample(pkg,room,id,[1624,2436],326);
export function wall(pkg,room){
  const result=sample(pkg,room,'sculpture_wall',[60,90],2);
  // The two west-facing-room triangles span the whole mount and are
  // not part of the cupboard mesh. Fail if any corner of the wall moves.
  const a=[.15,6,30.15],b=[.15,6,39.85],c=[.15,0,39.85],d=[.15,0,30.15];
  eq(result.geometry[0].geom.vertices,[a,b,c,a,c,d].flat().map(Math.fround));
  return result;
}

// Separately check the volume of the wall lamp against every static
// part of the shipped room, not just the two meshes used for support.
// Include 5 mm around the sides and 50 mm out from the wall. The
// plaster can touch the back, so check that contact independently of
// the box beginning 0.1 mm in front. This is not a glove or body test.
export function fixture(pkg,room,bounds){
  const b=pkg.files.get(room.file).b,doc=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
  eq([doc.scenes.length,doc.scene,doc.nodes.length,doc.meshes.length],[1,0,17,17]);
  const ids=doc.scenes[0].nodes.map(i=>doc.nodes[i].name);
  eq([ids.length,new Set(ids).size],[17,17]);
  const [[x0,x1],[y0,y1],[z0,z1]]=bounds;
  q(Math.abs(x0-.15)<1e-6&&Math.abs(x1-x0-.012)<1e-6);
  const scope=[[x0-.001,x0+.05],[y0-.005,y1+.005],[z0-.005,z1+.005]];
  const envelope=new Box3(...[0,1].map(i=>new Vector3(...scope.map(s=>s[i]))));
  const front=envelope.clone();front.min.x=x0+.0001;
  const backing=[],inside=[];
  let checked=0;
  for(const id of ids){
    const m=doc.meshes[doc.nodes.find(v=>v.name===id).mesh],p=m.primitives[0];
    const counts=[p.attributes.POSITION,p.indices].map(i=>doc.accessors[i].count);
    eq(counts[1]%3,0);eq(p.targets,undefined);checked+=counts[1]/3;
    for(const vertices of sample(pkg,room,id,counts,null,scope).triangles){
      const t=new Triangle(...vertices);
      if(envelope.intersectsTriangle(t))backing.push(id);
      if(front.intersectsTriangle(t))inside.push(id);
    }
  }
  eq([...new Set(backing)],['sculpture_wall']);
  eq(inside,[]);
  return {meshes:ids.length,checked,scope,backing,inside};
}

export function verifyWood(a,reference){
  const {span,geometry,oak}=a.history;
  eq(span,box);eq(oak,identity);eq(digest(geometry),digest(reference.geometry));
  const within=p=>q(span.every(([lo,hi],i)=>p[i]>=lo&&p[i]<=hi),'ray endpoint outside sample');
  const corners=[];
  for(const {state:{piece,views}} of a.frames){
    eq(piece.wood,[{id,world:identity,side:0}]);
    for(const view of views)within(view.world.slice(12,15));
    // An axis-aligned box is convex. Every ray between the recorded eye
    // and a point of the transformed mark lies in it if both ends do.
    for(const mark of piece.marks){
      const matrix=new Matrix4().fromArray(mark.matrix);
      for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5]){
        const p=new Vector3(x,y,z).applyMatrix4(matrix).toArray();within(p);corners.push(p);
      }
    }
  }
  return {source:geometry[0].source,kept:reference.triangles.length,
    sampled:digest(geometry),endpoints:corners.length,cornerHash:digest(corners)};
}

// Classify every triangle in the small inspected volume by the limits
// of the planks in the room recipe. There is a 3 mm gap above the door.
// Keep the top, sides and floor in the static set. This is a calculation
// on the indexed file, not a cut in the room or a picture of an open door.
export function partition(triangles){
  // A face on the bottom plank shares x=.41 with the back of the
  // movable frame. Keep entire connected parts, not individual faces.
  const touching=new Map(),remaining=new Set(triangles),parts=[];
  const key=p=>p.toArray().join(',');
  for(const t of triangles)for(const p of t){
    const k=key(p);
    if(!touching.has(k))touching.set(k,[]);
    touching.get(k).push(t);
  }
  for(const t of triangles){
    if(!remaining.delete(t))continue;
    const part=[t];
    for(const face of part)for(const p of face)for(const u of touching.get(key(p))){
      if(remaining.delete(u))part.push(u);
    }
    parts.push(part);
  }
  const take=(n,...limits)=>{
    const match=parts.filter(a=>a.length===n&&['x','y','z'].every((axis,i)=>{
      const v=a.flat().map(p=>p[axis]);
      return Math.abs(Math.min(...v)-limits[2*i])<1e-5&&Math.abs(Math.max(...v)-limits[2*i+1])<1e-5;
    }));
    eq(match.length,1,'missing or duplicate board '+limits);
    parts.splice(parts.indexOf(match[0]),1);return match[0];
  };
  const frame=take(136,.41,.43,1.163,1.937,36.603,37.197);
  const panel=take(102,.41,.421,1.233,1.867,36.663,37.137);
  const cap=take(34,.15,.455,1.94,1.965,36.585,37.215);
  const left=take(22,.15,.41,1.16,1.94,36.6,36.622),right=take(22,.15,.41,1.16,1.94,37.178,37.2);
  const floor=take(10,.15,.41,1.16,1.182,36.622,37.178);
  eq(parts.length,0);eq(remaining.size,0);
  return {leaf:[...frame,...panel],fixed:[...cap,...left,...right,...floor],cap};
}

// Send a ray from the room toward the back face of the mark at each
// corner and on a uniform grid. Keep misses in the denominator.
export function contacts(matrix,triangles,offset=.05){
  const m=new Matrix4().fromArray(matrix),ray=new Ray(),at=new Vector3();
  q(Math.abs(m.elements[9])<1e-8&&Math.abs(m.elements[10])<1e-8&&m.elements[8]>0,'expected east-facing mount');
  const gaps=[];
  for(let y=-2;y<=2;y++)for(let x=-4;x<=4;x++){
    const back=new Vector3(x/8,y/4,-.5).applyMatrix4(m);
    ray.origin.copy(back);ray.origin.x+=offset;ray.direction.set(-1,0,0);
    let nearest=-Infinity;
    for(const t of triangles){
      if(ray.intersectTriangle(...t,true,at))nearest=Math.max(nearest,at.x);
    }
    gaps.push(Number.isFinite(nearest)?back.x-nearest:null);
  }
  return gaps;
}
export function support(matrix,triangles){
  const gaps=contacts(matrix,triangles);
  q(gaps.every(Number.isFinite),'no solid backing behind lens');
  const min=Math.min(...gaps),max=Math.max(...gaps);
  q(min>=-1e-6&&max<=.00201&&max-min<.00001,'mark not flush with one board: '+[min,max]);
  return {samples:gaps.length,min,max};
}

// Check the loaded room, not just a copy of its Blender recipe. On this
// build the mark faces east. Along a line normal to the wall the first
// support must be the plaster, with or without the old door's boards.
export function plaster(history,matrix,room,wood){
  const live=history.wall;
  eq(live,{geometry:room.geometry,world:identity,side:0});
  const {leaf,fixed}=partition(wood.triangles);
  const backing=support(matrix,room.triangles);
  const fromRoom=1.5-matrix[12];
  q(fromRoom>0&&fromRoom<1.5);
  const prior=contacts(matrix,room.triangles,fromRoom);
  eq(contacts(matrix,[...room.triangles,...fixed,...leaf],fromRoom),prior);
  eq(contacts(matrix,[...room.triangles,...fixed],fromRoom),prior);
  eq(contacts(matrix,wood.triangles,fromRoom),Array(45).fill(null));
  q(prior.every(d=>Number.isFinite(d)&&Math.abs(d)<.000001));
  // Test the entire box against each plank, not just the 45 samples.
  const m=new Matrix4().fromArray(matrix),corners=[];
  for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5]){
    corners.push(new Vector3(x,y,z).applyMatrix4(m).toArray());
  }
  const bounds=[0,1,2].map(i=>[Math.min(...corners.map(p=>p[i])),Math.max(...corners.map(p=>p[i]))]);
  const separation=tris=>Math.min(...tris.map(t=>Math.max(...bounds.map(([a,b],j)=>{
    const v=t.map(p=>p.getComponent(j));
    return Math.max(a-Math.max(...v),Math.min(...v)-b);
  }))));
  const door=separation(leaf),carcass=separation(fixed);
  q(door>0&&carcass>0,'mark overlaps oak');
  return {support:'sculpture_wall',hash:digest(live.geometry),bounds,door,carcass,
    original:prior.length,noLeaf:prior.length,oak:0,backing};
}
