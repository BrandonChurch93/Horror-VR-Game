// R754. The actual Workshop booth has no extra aperture. Measure its
// central band and the order-998 handle separately from the opaque
// scene. Soft borders, light, text, transparent glass and fades are
// outside this test. No replacement front and no x-ray actor pass.
import assert from 'node:assert/strict';
import * as T from 'three';
import {sha,hash,map} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {id} from './riser-depth.mjs';
import {tools,paint} from './scuttle-scene.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a),eye=640;
const inside='way edge inside',close=(a,b)=>assert(a.distanceTo(b)<.000002);
function centre({hide:{mesh:m,state:s},scene,b}){
  eq(s.on,b.phase==='hidden');eq(m.visible,s.on);
  if(!s.on)return null;
  assert(s.look===0); // atan2 can return -0 at due north
  eq([s.i,s.aimed,s.byBand,s.side,s.corner,s.place,s.at],
    [4,false,true,null,null,[31.3,1.62,8.9],[31.3,1.62,8.4]]);
  assert(m===scene.getObjectByName('xr hide'));
  eq([m.renderOrder,m.material.depthWrite,m.material.depthTest],[997,false,false]);
  const g=m.geometry,ix=Array.from(g.index.array.slice(72,78));
  eq(ix,[14,15,20,15,21,20]);
  const v=ix.map(i=>{
    assert(Math.abs(g.attributes.color.getW(i)-s.dim)<1e-6);
    return m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
  });
  for(const [j,x,y] of [[0,-s.left,-s.under],[1,s.right,-s.under],[2,-s.left,s.over],[4,s.right,s.over]])
    close(v[j],V(...s.at).add(V(x,y,0)));
  const tri=[v.slice(0,3),v.slice(3)];
  return [...tri,...tri.map(t=>t.slice().reverse())].map(tri=>({name:'pane',tri}));
}
// R757 also uses these lenses and the two overlay passes at H20.
// Its shell and first hidden step come from that visit, not H5.
export function capture(f,q,cache,opening=centre,enteredAt=4291){
  const pos=V().fromArray(q.row.head),head=new T.Quaternion().fromArray(q.row.head,3);
  const cameras=['left','right'].map((name,i)=>{
    const lens=new T.PerspectiveCamera(90,1,.05,140);
    lens.name=name;lens.viewport=new T.Vector4(i*eye,0,eye,eye);
    lens.position.set(i?.0315:-.0315,0,0).applyQuaternion(head).add(pos).applyMatrix4(q.rig.matrixWorld);
    lens.quaternion.multiplyQuaternions(q.rig.quaternion,head);
    lens.updateMatrixWorld(true);return lens;
  });
  const pane=opening(q),grip=[];
  // R738's aperture reader is specific to the Service cupboard. Give
  // its opaque pass exactly the opaque meshes, then supply the real
  // triangles and the current edge, without changing the live scene.
  const scene={traverseVisible(fn){q.scene.traverseVisible(m=>{
    if(m.name!==inside)return fn(m);
    const a=m.material;
    assert(pane&&m.isMesh&&!m.isInstancedMesh&&a.visible);
    eq([m.renderOrder,a.transparent,a.opacity,a.depthTest,a.depthWrite,a.side],[998,true,1,false,false,T.FrontSide]);
    close(V().setFromMatrixPosition(m.matrixWorld),V(...q.way.state().inner));
    grip.push(cache(m,m.matrixWorld,inside,-1));
  });}};
  const raw=f.snapshot({scene,cameras,rig:q.actors.rigs[2],state:{hide:{on:false},way:{inner:false}}},cache);
  eq(grip.length,+!!q.way.state().inner);
  // At the exact step of entry hide.frame already has a spot. The
  // hand target is not calculated until the next input sample.
  const arrival=q.b.steps===enteredAt;
  if(arrival)eq([q.b.phase,q.way.state().cur],['hidden',null]);
  eq(grip.length,+(!!pane&&!arrival));
  return {...raw,pane,grip};
}

// Give the leaf, pull and latch their own inks ONLY at samples where
// the full scene and this piece have exactly the same nearest surface.
// This also accounts for the wrist hiding the hardware from either eye.
const colors={leaf:[162,106,74],pull:[222,174,100],latch:[245,165,64]};
function hardware(q,e,data,pixels,n){
  const keep={leaf:0,pull:0,latch:0},alone={...keep},hidden={...keep};
  const query=[];
  for(const a of q.world){
    const k=a.name.startsWith('window_latch__')?'latch':
      a.name.startsWith('window_leaf__iron__')?'pull':a.name.startsWith('window_leaf__')?'leaf':null;
    if(k)for(const f of a.faces)query.push({...f,name:k});
  }
  eq([...new Set(query.map(f=>f.name))].sort(),['latch','leaf','pull']);
  const test=distances(q.lenses[e],query,null,n);
  for(let i=0;i<test.owner.length;i++){
    const k=test.names[test.owner[i]];if(!k)continue;
    alone[k]++;
    const j=data.mask[i];
    if(j===id['hand: left']||j===id['hand: right'])hidden[k]++;
    if(j!==id.other||data.depth[i]!==test.depth[i])continue;
    keep[k]++;
    if(pixels)for(let c=0;c<3;c++)pixels[i*3+c]=Math.min(255,Math.round(pixels[i*3+c]*colors[k][c]/[84,101,123][c]));
  }
  for(const k of Object.keys(keep))assert(keep[k]+hidden[k]<=alone[k]);
  return {keep,alone,hidden};
}

// The booth is skinned on the outside only. In the diagnostic with
// the band omitted, check whether the rays to the exposed head would
// actually go through the hanging strips, or through solid side panels.
// This is a geometry question only. Never use the result to draw an eye.
function shellCrossings(shot,e,scan,n){
  const b=map.furn.find(p=>p.id==='spray_booth'),epsilon=.00001;
  const mesh=shot.world.find(o=>o.name==='workshop_metal');
  const faces=mesh.faces.filter(f=>f.tri.every(p=>p.x>=b.x0-epsilon&&p.x<=b.x1+epsilon&&
    p.z>=b.y0-epsilon&&p.z<=b.y1+epsilon&&p.y>=-epsilon&&p.y<=b.h+epsilon));
  assert(faces.length>0);
  const cam=new T.Matrix4().fromArray(shot.lenses[e].view),origin=V().setFromMatrixPosition(cam);
  const ray=new T.Ray(origin),point=V(),found=[],counts={};
  const span=new T.Box3();
  for(let i=0;i<n*n;i++){
    if(scan.mask[i]!==id.head)continue;
    const dx=(2*(i%n)+1)/n-1,dy=1-(2*Math.floor(i/n)+1)/n;
    ray.direction.set(dx,dy,-1);const range=ray.direction.length()/scan.depth[i];
    ray.direction.transformDirection(cam);
    let limit=range,where=null;
    for(const {tri} of faces){
      if(!ray.intersectTriangle(...tri,false,point))continue;
      const d=origin.distanceTo(point);if(d>=limit)continue;
      limit=d;where=point.clone();
      assert(!ray.intersectTriangle(...tri,true,point));
    }
    // Distinguish the 12 mm pressed relief on the east side from
    // the strip faces, which sit within 14 mm of the north edge.
    const label=!where?'clear':where.z<=b.y0+.014+epsilon?'front':
      where.x>=b.x1-.012-epsilon?'east':'other';
    counts[label]=(counts[label]??0)+1;
    if(where)span.expandByPoint(where);
    found.push([i,label,limit,range]);
  }
  eq(found.length,scan.out.count.head??0);
  return {counts,proof:hash(found),faces:faces.length,bounds:span.isEmpty()?null:
    [span.min,span.max].map(v=>v.toArray().map(x=>+x.toFixed(5)))};
}

export async function boothEyes(){
  const f=await tools(),{eyePixels,together,palette}=await paint();
  eq(palette.other,'54657b');
  function frame(q,cache,n=eye,omitBand=false){
    const live=capture(f,q,cache),draw=n===eye;
    // A comparison reading, not a second playthrough. Keep the metal,
    // controller, hide location, actor, lenses and opacity test intact.
    if(omitBand)assert(live.pane&&q.b.phase==='hidden');
    const shot=omitBand?{...live,pane:null}:live;
    const eyes=[0,1].map(i=>f.readEye(shot,i,n));
    const pixels=draw?eyes.map(eyePixels):[null,null];
    const marks=eyes.map(({out},i)=>({
      ...out,hardware:hardware(shot,i,eyes[i],pixels[i],n)
    }));
    if(omitBand)for(const [i,scan] of eyes.entries())marks[i].shell=shellCrossings(shot,i,scan,n);
    const {b,session}=q;
    const notes={step:b.steps,time:session.night.t,phase:b.phase,mode:session.night.C[2].mode,
      guard:[b.x,b.z],head:q.row.head,lenses:shot.lenses,pose:hash(shot.actor.map(a=>a.world.elements)),
      band:live.pane?hash(live.pane):null,omitBand,marks};
    if(draw)for(const [i,x] of eyes.entries())eq(sha(x.mask),marks[i].mask);
    return {notes,pixels:draw?together(...pixels):null};
  }
  return {frame,batches:f.batches};
}
