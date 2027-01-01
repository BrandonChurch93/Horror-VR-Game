// R786. Where is the installed, skinned glove relative to the geometry
// at this sample? Test triangles against the actual solids. Cylinder
// rims are the faceted polygons the game would draw, not circles.
import assert from 'node:assert/strict';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {flashlightGeometry} from '../../src/world/flashlight.js';
import {pivot,radius,proud,width,high,rise,stroke,target,rail,crack,extension,forward} from './stile-pull.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a),W=XR.way;
const lampIndices=flashlightGeometry().index.count;
export const mm=x=>Math.round(x*1e6)/1000+0;
export const near=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
const cube=new T.Box3(V(-.5,-.5,-.5),V(.5,.5,.5));
const planes=new WeakMap();
function outside(g){
  if(planes.has(g))return planes.get(g);
  const {radiusTop,radiusBottom,height,radialSegments:n,openEnded,thetaLength}=g.parameters;
  eq([g.type,radiusTop,radiusBottom,height,openEnded,thetaLength],
    ['CylinderGeometry',.5,.5,1,false,Math.PI*2]);
  const rim=i=>V().fromBufferAttribute(g.attributes.position,i);
  const all=[new T.Plane(V(0,1,0),-.5),new T.Plane(V(0,-1,0),-.5)];
  for(let i=0;i<n;i++){
    const a=rim(i),b=rim(i+1),edge=b.sub(a);
    eq(a.y,.5);
    const normal=V(-edge.z,0,edge.x).normalize();
    assert(normal.dot(a)>0);
    all.push(new T.Plane().setFromNormalAndCoplanarPoint(normal,a));
  }
  planes.set(g,all);return all;
}

// Clip one triangle against the convex shell. A triangle slicing the
// bar with all its vertices outside still counts. Tangency counts.
function crosses(t,all){
  let p=[t.a,t.b,t.c];
  for(const plane of all){
    const next=[];
    let a=p.at(-1),d=plane.distanceToPoint(a);
    for(const b of p){
      const e=plane.distanceToPoint(b);
      if((d>0)!==(e>0))next.push(a.clone().lerp(b,d/(d-e)));
      if(e<=0)next.push(b);
      a=b;d=e;
    }
    if(!next.length)return false;
    p=next;
  }
  return true;
}
function visible(m){
  for(let a=m;a;a=a.parent)assert(a.visible,m.name+' parent hidden');
  assert(m.material.visible&&Math.abs(m.matrixWorld.determinant())>1e-13,m.name);
}
export function testMesh(mesh){
  visible(mesh);
  const {attributes:{position},index}=mesh.geometry;
  const mat=mesh.matrixWorld.clone();
  if(mesh.isSkinnedMesh)mesh.skeleton.update();
  else{
    eq([mesh.name,mesh.isInstancedMesh,mesh.count,index.count],['copies: torch metal',true,1,lampIndices]);
    const instance=new T.Matrix4();
    mesh.getMatrixAt(0,instance);mat.multiply(instance);
    // Three stores the instance transform as 32-bit floats. Check its
    // actual position and orientation against hands.state as well.
    eq(mesh.instanceMatrix.array.constructor,Float32Array);
    assert(Math.abs(mat.determinant()-1)<5e-7);
  }
  const vertices=Array.from({length:position.count},(_,i)=>mesh.getVertexPosition(i,V()).applyMatrix4(mat));
  const area=new T.Box3().setFromPoints(vertices),tri=new T.Triangle();
  function hits(o){
    visible(o);
    const mat=o.matrixWorld;
    if(!area.intersectsBox(cube.clone().applyMatrix4(mat)))return 0;
    const inv=mat.clone().invert(),v=vertices.map(p=>p.clone().applyMatrix4(inv));
    const clip=o.geometry.type==='BoxGeometry'?null:outside(o.geometry);
    let n=0;
    for(let i=0;i<index.count;i+=3){
      tri.set(v[index.getX(i)],v[index.getX(i+1)],v[index.getX(i+2)]);
      if(cube.intersectsTriangle(tri)&&(!clip||crosses(tri,clip)))n++;
    }
    return n;
  }
  return {vertices,area,hits};
}

// A positive value is a witness that a vertex is inside the solid,
// not just touching its surface. Transform the planes into metres first.
// It is not the maximum overlap of two continuous surfaces.
function witness(vertices,edge){
  const faces=outside(edge.geometry).map(p=>p.clone().applyMatrix4(edge.matrixWorld));
  const centre=edge.getWorldPosition(V());
  const limit=edge.scale.lengthSq()/4;
  let depth=0;
  for(const p of vertices){
    if(p.distanceToSquared(centre)>limit)continue;
    let m=Infinity;
    for(const f of faces){
      m=Math.min(m,-f.distanceToPoint(p));
      if(m<=depth)break;
    }
    if(m>depth)depth=m;
  }
  return mm(depth);
}

export function survey(q,raised=true,long=false){
  const {scene,hand,b,state,way}=q,{cur,bar}=way.state();
  const edge=scene.getObjectByName('way edge'),leaf=scene.getObjectByName('way panel');
  const glove=scene.getObjectByName('hand: left');
  eq(Math.sign(glove.matrixWorld.determinant()),hand==='left'?1:-1);
  const handle=V(...bar);eq(bar,cur.handle);
  near(handle.distanceTo(edge.getWorldPosition(V())),0);
  near(V(...state.hand).distanceTo(V(...b.hand)),0);
  const {vertices,area,hits}=testMesh(glove);
  const plate=hits(leaf),rod=hits(edge),parts={};
  const gap=mm(handle.distanceTo(V(...state.hand)));
  const out={k:b.steps,d:mm(cur.d),gap,rod,plate,parts};
  if(raised){
    const oak=scene.getObjectByName('H23 fittings'),slide=scene.getObjectByName('H23 carriage');
    eq(oak.visible,true);eq(slide.parent,oak);eq(cur.rest,long?forward:target);
    out.inside=witness(vertices,edge);
    if(out.inside>0)assert(rod>0);
    eq(edge.scale.toArray(),[W.bar.thick,W.bar.long,W.bar.thick]);
    eq(leaf.scale.toArray(),[width,high,W.leaf.thick]);
    const r=slide.position.x,a=leaf.rotation.y,nose=slide.getObjectByName('H23 nose');
    const sleeve=slide.getObjectByName('H23 sleeve');
    if(nose){
      near(a,crack*cur.d/W.pull);near(nose.position.z,2*sleeve.position.z);
      assert(r>=rail[0]&&r<=rail[1]);
      out.draw=mm(-nose.position.z);out.overlap=mm(.103+sleeve.position.z);
      assert(out.overlap>=13);
    }else assert(r>=radius-1e-9&&r<=radius+stroke+1e-9);
    near(leaf.localToWorld(V(-.5,0,0)).distanceTo(V(pivot[0],rise,pivot[2])),0);
    near(oak.rotation.y,a);near(edge.rotation.y,a);
    near((nose??slide).localToWorld(V(0,0,-proud-(long?extension:0))).distanceTo(handle),0);
    const inverse=oak.matrixWorld.clone().invert();
    let z=-Infinity;
    for(const v of vertices)z=Math.max(z,v.clone().applyMatrix4(inverse).z);
    const byName=new Map();
    oak.traverse(o=>{
      if(!o.isMesh)return;
      const name=o.name.slice(4),n=hits(o);
      if(n)parts[name]=(parts[name]||0)+n;
      const group=byName.get(name)??[];group.push(o);byName.set(name,group);
    });
    for(const name of ['post','shoe','plate','collar','slot'])eq(byName.get(name).length,nose?1:2);
    for(const o of byName.get('post')){
      const p=o.localToWorld(V(0,.5,0));
      near(p.x,handle.x);near(p.z,handle.z);near(Math.abs(p.y-handle.y),.105);
    }
    out.front=mm(-z-W.leaf.thick/2);
    out.span=[mm(area.min.y-handle.y),mm(area.max.y-handle.y)];
    out.angle=+T.MathUtils.radToDeg(a).toFixed(4);out.slide=mm(r-radius);
  }
  // The logical right hand always carries the lamp, including after
  // the physical sticks and lamp have been assigned different sides.
  for(const [key,name] of [['free','hand: right'],['torch','copies: torch metal']]){
    const mesh=scene.getObjectByName(name),g=testMesh(mesh),parts={};
    if(key==='torch'){
      const {at,turn:[y,x,z]}=state.torch;
      const pose=new T.Matrix4().compose(V(...at),new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ')),V(1,1,1));
      const actual=new T.Matrix4();mesh.getMatrixAt(0,actual);actual.premultiply(mesh.matrixWorld);
      actual.elements.forEach((v,i)=>assert(v===Math.fround(pose.elements[i]),i+': '+v+' vs '+pose.elements[i]));
    }
    if(raised)scene.getObjectByName('H23 fittings').traverse(o=>{
      if(!o.isMesh)return;
      const n=g.hits(o),id=o.name.slice(4);
      if(n)parts[id]=(parts[id]||0)+n;
    });
    const world=leaf.matrixWorld.clone().invert();
    let top=-Infinity;
    for(const v of g.vertices)top=Math.max(top,v.clone().applyMatrix4(world).z);
    out[key]={rod:g.hits(edge),plate:g.hits(leaf),parts,front:mm((-top-.5)*W.leaf.thick)};
  }
  return out;
}
