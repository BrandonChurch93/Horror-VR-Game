// QA 12. Read the shapes that actually ship in the rough player. A skin,
// a bone or the bounding sphere that Three culls against is not a face.
import assert from 'node:assert/strict';
import {Matrix4,Quaternion,Vector3,FrontSide} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {cast,map,rules,hz,hash} from './catch-routes.mjs';

export const round=x=>{
  assert(Number.isFinite(x));
  return +x.toFixed(6)||0; // avoid negative zero through JSON
};
const point=(v,m)=>v.clone().applyMatrix4(m);
const centre=o=>new Vector3().setFromMatrixPosition(o.matrixWorld);
const one=new Vector3(1,1,1);
const eq=assert.deepEqual;
const transform=o=>[...o.position,...o.quaternion,...o.scale];

// Only this exact assembly. A new model must supply a new part map rather
// than inferring, e.g., the presence of eyes from two unnamed spheres.
export function actor(i){
  return actorOf(buildCreatures,i);
}
// Paired tests use the rig factory from the same build as each photograph.
export function actorOf(make,i){
  const c=make(map,rules),r=c.rigs[i],nodes=[],parts=[],meshIds=new Map();
  c.reset();
  r.root.traverse(o=>nodes.push(o));
  const ids=nodes.map(o=>[o.type,o.name,nodes.indexOf(o.parent),o.geometry?.type??null]);
  eq(r.root.name,cast[i]);
  const names=[null,['body','lower neck','upper neck','head','jaw','stalk','bulb',
    'arm 0','arm 1','leg 0','leg 1'],['body','head','jaw','ear 0','ear 1',
    'front 0','front 1','rear 0','rear 1']][i];
  const meshes=nodes.filter(o=>o.isMesh);
  if(i===1&&r.maw){
    // Night 194: the dark interior and the lower jaw are different
    // surfaces. Verify the hinge and both children by identity.
    eq(r.maw.parent,r.n3);eq(r.jaw.parent,r.n3);
    eq(r.maw.children.length,1);eq(r.jaw.children.length,1);
    const slot=meshes.indexOf(r.maw.children[0]);assert(slot>0);
    names.splice(slot,0,'maw');
    eq(meshes[names.indexOf('jaw')],r.jaw.children[0]);
  }
  eq(meshes.length,names?.length??1);
  for(const [k,m] of meshes.entries()){
    const g=m.geometry,{position,skinWeight,skinIndex,part}=g.attributes;
    assert(g.index&&m.material.visible&&m.visible&&m.material.side===FrontSide&&
      !m.material.transparent&&!m.material.map&&!m.material.normalMap&&!m.material.displacementMap);
    eq(Boolean(m.isSkinnedMesh),i===0);
    const labels=[],byName=new Map();
    for(let j=0;j<position.count;j++){
      let name=names?.[k],color=m.material.color,kind=g.type;
      if(!i){
        eq(skinWeight.getX(j),1);
        const bone=m.skeleton.bones[skinIndex.getX(j)];
        name=bone.name;
        const shape=r.shapes.find(s=>s.on===bone);
        assert(shape&&[0,1].includes(part.getZ(j)));
        color=(part.getZ(j)?r.metal:r.cloth)[0].color;
        kind=shape.ball?'SphereGeometry':'BoxGeometry';
      }
      if(!byName.has(name)){
        byName.set(name,parts.length);
        parts.push({name,kind,color:color.getHexString(),mesh:m,vertices:[],tri:[]});
      }
      const id=byName.get(name);
      eq(parts[id].color,color.getHexString());labels.push(id);
      parts[id].vertices.push(j);
    }
    meshIds.set(m,labels);
    for(let j=0;j<g.index.count;j+=3){
      const [a,b,c]=g.index.array.subarray(j,j+3);
      eq(labels[a],labels[b]);eq(labels[b],labels[c]);parts[labels[a]].tri.push([a,b,c]);
    }
  }
  const piece=name=>parts.find(p=>p.name===name);
  eq(parts.length,[8,r.maw?12:11,9][i]);eq(new Set(parts.map(p=>p.name)).size,parts.length);
  eq(piece('head').kind,'SphereGeometry');eq(piece('head').vertices.length,221);
  if(!i)eq(parts.map(p=>p.name),r.shapes.map(s=>s.name));
  if(i===1){
    const j=piece('jaw').mesh;
    assert(j.parent===r.n3||j.parent===r.jaw&&r.jaw.parent===r.n3);
    eq(piece('head').mesh.parent,r.n3);
    eq(piece('bulb').mesh.parent,r.stalk);
  }
  if(i===2)eq(piece('jaw').mesh.parent,r.jaw);
  function update(){
    // SkinnedMesh updates its bind inverse here. The root can move AND
    // enlarge in a catch. Never reuse an inverse from the previous pose.
    c.group.updateMatrixWorld(true);
    for(const m of meshes)for(let v=m;v;v=v.parent)assert(v.visible);
  }
  function at(t){
    eq(t.length,nodes.length);
    nodes.forEach((o,k)=>{
      const a=t[k];eq(a.length,10);assert(a.every(Number.isFinite));
      o.position.fromArray(a);o.quaternion.fromArray(a,3);o.scale.fromArray(a,7);
      assert(Math.abs(o.quaternion.length()-1)<1e-7);
    });
    update();
  }
  const take=()=>nodes.map(transform);
  // Fixed velocity and no sound target are laboratory inputs only. The
  // pursuit and lunge in the other test come from real, saved nights.
  function idle(){
    const a=cast.map(()=>({awake:true,mode:'patrol',lit:false,x:0,z:0,vx:0,vz:0}));
    const out=[];
    for(let j=0;j<2*hz;j++){
      c.step(a,null);c.place(a);update();out.push(take());
    }
    return out;
  }
  function space(frame){
    if(frame==='world')return new Matrix4();
    const inv=r.root.matrixWorld.clone().invert();
    if(frame==='root')return inv;
    // The arched neck puts the Lamplighter's local +Y out in front
    // and +Z up. Let both rig revisions share this profile frame.
    if(frame==='face'){
      eq(i,1);
      return new Matrix4().makeRotationX(-Math.PI/2).multiply(space('head'));
    }
    // Remove overall loom in root space. Remove translation and rotation
    // of the head, NOT the head's three different ellipsoid radii.
    eq(frame,'head');
    const t=inv.clone().multiply(r.head.matrixWorld),p=new Vector3(),q=new Quaternion();
    t.decompose(p,q,new Vector3());
    return new Matrix4().compose(p,q,one).invert().multiply(inv);
  }
  function geometry(frame='world',pick=parts){
    const transform=space(frame),cache=new Map();
    return pick.map(p=>{
      const m=p.mesh;
      if(!cache.has(m)){
        const matrix=transform.clone().multiply(m.matrixWorld);
        cache.set(m,Array.from({length:m.geometry.attributes.position.count},
          (_,j)=>m.getVertexPosition(j,new Vector3()).applyMatrix4(matrix)));
      }
      const pts=cache.get(m);
      return {...p,pts,values:p.vertices.map(j=>pts[j])};
    });
  }
  return {i,r,ids,parts,piece,meshes,meshIds,at,take,idle,space,geometry};
}

// Lowest head surface directly over each probe. Interpolate the actual
// triangulation in X,Z instead of assuming an analytical uncut ellipsoid.
function underside({pts,tri},p){
  let bottom=Infinity,top=-Infinity;
  for(const [i,j,k] of tri){
    const a=pts[i],b=pts[j],c=pts[k];
    const bx=b.x-a.x,bz=b.z-a.z,cx=c.x-a.x,cz=c.z-a.z;
    const d=bx*cz-bz*cx;
    if(Math.abs(d)<1e-13)continue;
    const x=p.x-a.x,z=p.z-a.z,u=(x*cz-z*cx)/d,v=(bx*z-bz*x)/d;
    if(Math.min(u,v,1-u-v)<-1e-8)continue;
    const y=a.y+u*(b.y-a.y)+v*(c.y-a.y);
    bottom=Math.min(bottom,y);top=Math.max(top,y);
  }
  if(!Number.isFinite(bottom))return null; // no head over this point
  assert(p.y<top);
  return round(bottom-p.y);
}

export function jaw(a){
  const hinged=Boolean(a.r.maw),frame=hinged?'face':'head';
  const [head,block]=a.geometry(frame,[a.piece('head'),a.piece('jaw')]);
  const {height,depth}=block.mesh.geometry.parameters;
  const m=a.space(frame).multiply(block.mesh.matrixWorld);
  // Front/middle/back refer to the box's own upper face even if it tilts.
  const probes=[-1,0,1].map(k=>(hinged?new Vector3(0,-k*height/2,depth/2):
    new Vector3(0,height/2,k*depth/2)).applyMatrix4(m));
  const dir=probes[0].clone().sub(probes[2]);
  const points=block.values.map(p=>p.toArray().map(round));
  return {tilt:round(Math.atan2(dir.y,-dir.z)*180/Math.PI),shape:hash(points),
    clearance:probes.map(p=>underside(head,p)),tip:probes[0].toArray().map(round),
    head:hash(head.values.map(p=>p.toArray().map(round)))};
}

// The distal rectangle of each bronze block, not a hypothetical fingertip.
// Cross-check a joint-based measurement with all four distinct skinned
// corners of the far end. Positive forward is toward local -Z.
export function hands(a,eye){
  const toRoot=a.space('root'),inWorld=a.r.root.matrixWorld;
  const inEye=new Vector3().fromArray(eye),head=centre(a.r.head);
  const towards=new Vector3(0,0,-1).transformDirection(inWorld);
  const direction=inEye.clone().sub(centre(a.r.root)).setY(0).normalize();
  const axis=towards.dot(direction);
  const tips=a.r.arms.map((arm,k)=>{
    const name='hands '+k,s=a.r.shapes.find(s=>s.name===name);
    const shoulder=centre(arm),base=point(shoulder,toRoot);
    const local=new Vector3(...s.at);local.y-=s.box[1]/2;
    const tip=point(local,s.on.matrixWorld);
    const [block]=a.geometry('world',[a.piece(name)]),distinct=new Map();
    const inv=s.on.matrixWorld.clone().invert();
    for(const v of block.values){
      const u=point(v,inv);
      if(Math.abs(u.y-local.y)<1e-6)distinct.set(u.toArray().map(round).join(','),v);
    }
    eq(distinct.size,4);
    const ends=[...distinct.values()];
    const mid=ends.reduce((p,v)=>p.add(v),new Vector3()).divideScalar(4);
    assert(mid.distanceTo(tip)<1e-6);
    const forward=base.z-point(mid,toRoot).z;
    const along=mid.clone().sub(shoulder).dot(towards);
    assert(Math.abs(along-forward*a.r.root.scale.x)<1e-6);
    return {forward:round(forward),world:round(along),
      toPlayer:round(mid.clone().sub(shoulder).dot(direction)),
      closestCorner:round(Math.max(...ends.map(p=>base.z-point(p,toRoot).z))),
      vsHead:round(point(head,toRoot).z-point(mid,toRoot).z),
      shoulderDistance:round(shoulder.distanceTo(inEye)),endDistance:round(mid.distanceTo(inEye))};
  });
  return {scale:round(a.r.root.scale.x),alignment:round(axis),tips};
}
