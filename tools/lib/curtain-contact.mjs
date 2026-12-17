// Read, never pose, the actual skinned glove and the two solids that it might
// touch. Invoked as an init script by the lead's headset check. There is no
// renderer hook, render substitution, extra scene update, or code in the game.
import {Box3,Matrix4,Vector3,Vector4} from 'three';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

// The recipe counts distinct positions in Blender. At UV seams glTF may
// include several vertices at one position. Verify both counts, as well as
// the exact index order, using the same packed mesh the browser receives.
export function gloveLayout(bytes,record){
  assert.equal(bytes.length,record.bytes);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),record.sha256);
  const uint=i=>bytes.readUInt32LE(i);
  assert.equal(bytes.toString('ascii',0,4),'glTF');
  assert.equal(uint(4),2);assert.equal(uint(8),bytes.length);
  assert.equal(bytes.toString('ascii',16,20),'JSON');
  const end=20+uint(12),g=JSON.parse(bytes.toString('utf8',20,end));
  assert.equal(bytes.toString('ascii',end+4,end+7),'BIN');
  assert.equal(end+8+uint(end),bytes.length);
  assert.equal(g.meshes.length,1);assert.equal(g.meshes[0].primitives.length,1);
  const p=g.meshes[0].primitives[0];assert.equal(p.mode??4,4);
  const array=(k,type,component,size,read)=>{
    const a=g.accessors[k],b=g.bufferViews[a.bufferView],stride=b.byteStride??size;
    assert(a.type===type&&a.componentType===component&&!a.sparse&&b.buffer===0&&stride>=size);
    assert((a.byteOffset??0)+(a.count-1)*stride+size<=b.byteLength);
    const start=end+8+(b.byteOffset??0)+(a.byteOffset??0);
    return Array.from({length:a.count},(_,i)=>read(start+i*stride));
  };
  const v=array(p.attributes.POSITION,'VEC3',5126,12,i=>[0,4,8].map(j=>bytes.readFloatLE(i+j)).join(','));
  const indices=array(p.indices,'SCALAR',5123,2,i=>bytes.readUInt16LE(i));
  assert.equal(new Set(v).size,record.points);
  assert.equal(indices.length,3*record.triangles);
  assert.equal(new Set(indices).size,v.length);
  assert(indices.every(i=>i<v.length));
  return {vertices:v.length,points:record.points,triangles:record.triangles,indices};
}

export function watchContact(){
  const seen=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',ev=>{
    if(ev.detail?.isScene||ev.detail?.isWebGLRenderer)seen.add(ev.detail);
  });
  window.__curtainContact=(slot,absent)=>{
    const list=[...seen],present=list.filter(o=>o.isWebGLRenderer&&o.xr.isPresenting);
    const meshes=new Set();
    for(const scene of list.filter(o=>o.isScene))scene.traverseVisible(o=>{
      if(o.isMesh&&o.material?.visible!==false)meshes.add(o);
    });
    // Swapping the torch mirrors the working left model. Do not use the
    // anatomical name of the controller to select the mesh.
    const one=fn=>[...meshes].filter(fn);
    const hands=one(o=>o.isSkinnedMesh&&o.userData.hand==='left');
    const bars=one(o=>o.name==='way edge'),boxes=one(o=>o.isInstancedMesh&&o.name==='night things: boxes');
    const counts=[present.length,hands.length,bars.length,boxes.length];
    if(present.length!==1||hands.length!==1||bars.length!==Number(!absent)||boxes.length!==1)
      return {counts,error:'XR renderer, visible working glove, exterior bar or instance list not unique'};
    const hand=hands[0],bar=bars[0],box=boxes[0],world=box.matrixWorld.clone();
    box.getMatrixAt(slot,world);world.premultiply(box.matrixWorld);
    const vertices=o=>Array.from({length:o.geometry.attributes.position.count},(_,i)=>
      o.getVertexPosition(i,o.position.clone()).applyMatrix4(o.matrixWorld).toArray());
    const cameras=present[0].xr.getCamera().cameras.map(c=>({
      viewport:c.viewport.toArray(),view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),
      glove:c.layers.test(hand.layers),bar:!!bar&&c.layers.test(bar.layers),curtain:c.layers.test(box.layers)
    }));
    return {counts,cameras,slot,hand:vertices(hand),indices:Array.from(hand.geometry.index.array),
      origin:hand.position.clone().setFromMatrixPosition(hand.matrixWorld).toArray(),
      mirrored:hand.matrixWorld.determinant()<0,
      bar:bar?vertices(bar):[],barWorld:bar?.matrixWorld.toArray(),clothWorld:world.toArray(),
      box:Array.from(box.geometry.attributes.position.array)};
  };
}

// The two solids are axis-aligned BoxGeometry instances. Report a bracket,
// not a centre distance masquerading as a surface distance. A positive lower
// bound proves a miss. Touching AABBs alone do not count as contact.
export function measureContact(raw,absent=false){
  assert(!raw.error,raw.error+' '+JSON.stringify(raw.counts));
  const {indices,cameras}=raw;
  assert.equal(cameras.length,2);
  assert(indices.length>0&&indices.length%3===0);
  const points=raw.hand.map(a=>new Vector3(...a)),hand=new Box3().setFromPoints(points);
  const mat=a=>new Matrix4().fromArray(a),xyz=b=>[b.min.toArray(),b.max.toArray()];
  const axis=['x','y','z'];
  const gap=(a,b,k)=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k]);
  const summary={vertices:points.length,points:new Set(raw.hand.map(v=>v.join(','))).size,
    triangles:indices.length/3,mirrored:raw.mirrored,origin:raw.origin,
    glove:xyz(hand),counts:raw.counts,slot:raw.slot};
  assert(points.every(p=>p.toArray().every(Number.isFinite))&&indices.every(k=>Number.isInteger(k)&&!!points[k]));
  assert(cameras.every(c=>c.glove&&c.curtain&&c.bar===!absent));
  if(absent){
    assert(raw.bar.length===0&&[0,1,2,4,5,6,8,9,10].every(i=>raw.clothWorld[i]===0));
    return summary;
  }
  const solid=(v,m)=>{
    assert([1,2,4,6,8,9].every(i=>Math.abs(m[i])<1e-9),'solid not axis aligned');
    const b=new Box3().setFromPoints(v);
    assert(!b.isEmpty()&&v.length>=8&&new Set(v.map(p=>p.toArray().join(','))).size===8);
    assert(v.every(p=>axis.every(k=>p[k]===b.min[k]||p[k]===b.max[k])),'not box corners');
    let hits=0;
    for(let i=0;i<indices.length;i+=3){
      if(b.intersectsTriangle({a:points[indices[i]],b:points[indices[i+1]],c:points[indices[i+2]]}))hits++;
    }
    const lower=Math.hypot(...axis.map(k=>gap(hand,b,k)));
    const upper=hits?0:Math.min(...points.map(v=>b.distanceToPoint(v)));
    assert(lower<=upper+1e-10&&Number.isFinite(upper));
    return {bounds:xyz(b),centre:b.getCenter(new Vector3()).toArray(),hits,lower,upper};
  };
  const bar=raw.bar.map(a=>new Vector3(...a));
  const curtain=[];
  for(let i=0;i<raw.box.length;i+=3)curtain.push(new Vector3().fromArray(raw.box,i).applyMatrix4(mat(raw.clothWorld)));
  summary.bar=solid(bar,raw.barWorld);summary.cloth=solid(curtain,raw.clothWorld);
  summary.eyes=cameras.map(({viewport,projection,view})=>{
    const clip=mat(projection).multiply(mat(view));
    const rect=verts=>{
      const positions=verts.map(p=>{
        const v=new Vector4(p.x,p.y,p.z,1).applyMatrix4(clip);
        assert(v.w>0&&Math.abs(v.z)<=v.w,'clipped depth');
        return new Vector3((v.x/v.w+1)*viewport[2]/2,(1-v.y/v.w)*viewport[3]/2,0);
      });
      return new Box3().setFromPoints(positions);
    };
    const a=rect(points),b=rect(bar);
    const allIn=[a,b].every(q=>q.min.x>=0&&q.min.y>=0&&q.max.x<=viewport[2]&&q.max.y<=viewport[3]);
    return {viewport,glove:xyz(a),grip:xyz(b),allIn,xGap:gap(a,b,'x'),yGap:gap(a,b,'y')};
  });
  return summary;
}
