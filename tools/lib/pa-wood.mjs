// QA 7 / J9. Match the live triangle sample to the actual binary sent by
// the server. A projected signal is not evidence until it is also in RGB.
import q from 'node:assert/strict';
import {Vector3,Matrix4,Ray} from 'three';
import {sha,digest} from './locker-night.mjs';

const eq=q.deepEqual;
const identity=new Matrix4().toArray(),id='sculpture_oak';
export const box=[[-.5,1.6],[.8,2.3],[36.1,37.7]];
export const courtSHA='c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837';

// Deliberately specific to this (uncompressed, static, indexed) court.
// Fail closed for a new model, moved node or interleaved buffer.
export function oak(pkg,room){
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
  eq([verts.count,idx.count],[1624,2436]);
  function point(i){
    const k=b.readUInt16LE(idx.at+i*2);q(k<verts.count);
    const v=[0,4,8].map(j=>b.readFloatLE(verts.at+k*12+j));
    q(v.every(Number.isFinite));return v;
  }
  const vertices=[],triangles=[];
  for(let i=0;i<idx.count;i+=3){
    const t=[i,i+1,i+2].map(point);
    if(box.some(([lo,hi],a)=>Math.min(...t.map(v=>v[a]))>hi||Math.max(...t.map(v=>v[a]))<lo))continue;
    vertices.push(...t.flat());triangles.push(t.map(v=>new Vector3(...v)));
  }
  eq(triangles.length,326);
  return {triangles,geometry:[{id,geom:{vertices,indices:null},source:idx.count/3}]};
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

// Ray from the room towards the wood at the back face of the mark.
// Test corners as well as interior points. A sample, not a solid proof
// for a different door pose. The future moving leaf needs a fresh mount.
export function support(matrix,triangles){
  const m=new Matrix4().fromArray(matrix),ray=new Ray(),at=new Vector3();
  const gaps=[];
  for(let y=-2;y<=2;y++)for(let x=-4;x<=4;x++){
    const back=new Vector3(x/8,y/4,-.5).applyMatrix4(m);
    ray.origin.copy(back);ray.origin.x+=.05;ray.direction.set(-1,0,0);
    let nearest=-Infinity;
    for(const t of triangles){
      if(ray.intersectTriangle(...t,true,at))nearest=Math.max(nearest,at.x);
    }
    q(Number.isFinite(nearest),'no solid oak behind lens');
    gaps.push(back.x-nearest);
  }
  const min=Math.min(...gaps),max=Math.max(...gaps);
  q(min>=-1e-6&&max<=.00201&&max-min<.00001,'mark not flush with one board: '+[min,max]);
  return {samples:gaps.length,min,max};
}
