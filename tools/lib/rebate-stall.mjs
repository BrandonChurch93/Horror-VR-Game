// R789. Removable H23 door, made from the loaded Restrooms asset.
// For the interrupted Listener entry ONLY. No writes to the game scene,
// the map, the player's view, the XR hand panel or the archived mesh.
import assert from 'node:assert/strict';
import * as T from 'three';
import {map,hash,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {V,batch,bounds,xyz} from './scuttle-scene.mjs';

const eq=assert.deepStrictEqual,box=map.furn.find(o=>o.id==='stalls');
const {x0,x1,y0,y1,h}=box,mid=(x0+x1)/2,half=(x1-x0)/6;
const [west,east,front,back,top]=[mid-half,mid+half,y0,y1,h].map(Math.fround);
const ranges=[[118,125],[130,135],[140,147],[302,311]];
export const tag='middle stall front',board='H23 backing';
export const liners=['west','east','rear','top'].map(s=>'H23 '+s);
export const shut='rest_wood',last=Math.round(hz*XR.dark.cut)-1;
eq([x0,x1,y0,y1,h,hz,last],[34.6,38.4,38.4,39.85,2.1,60,17]);
const epsilon=1e-5;
const part=p=>Math.abs(p.x-mid)<=.36+epsilon&&p.y>=.15-epsilon&&p.y<=1.95+epsilon&&
  p.z>=y0-epsilon&&p.z<=y0+.028+epsilon;
const expect=ranges.flatMap(([lo,hi])=>Array.from({length:hi-lo+1},(_,j)=>lo+j));

// Split by position first and require the exact source indices too.
// Keep all UV sets, normals, the latch detail and source winding.
function select(mesh){
  const g=mesh.geometry,indices=[],move=[],stay=[];
  eq([mesh.name,mesh.isMesh,g.index.count,g.groups,mesh.material.side],[shut,true,966,[],T.FrontSide]);
  assert(mesh.matrixWorld.equals(new T.Matrix4()));
  for(let i=0;i<g.index.count;i+=3){
    const ids=[0,1,2].map(j=>g.index.getX(i+j));
    if(ids.every(j=>part(mesh.getVertexPosition(j,V())))){
      indices.push(i/3);move.push(...ids);
    }else stay.push(...ids);
  }
  eq(indices,expect);eq([move.length,stay.length],[96,870]);
  const cut=(name,ix)=>{
    const reduced=new T.BufferGeometry();
    for(const [k,a] of Object.entries(g.attributes)){
      const b=new T.BufferAttribute(new a.array.constructor(ix.length*a.itemSize),a.itemSize,a.normalized);
      ix.forEach((v,i)=>b.copyAt(i,a,v));reduced.setAttribute(k,b);
    }
    reduced.setIndex(ix.map((_,i)=>i));reduced.computeBoundingBox();
    const m=new T.Mesh(reduced,mesh.material);m.name=name;
    return m;
  };
  return {indices,leaf:cut(tag,move),fixed:cut(shut,stay)};
}

// Indexed, front-facing quads. The room floor is already present. The
// two side partitions run between the existing posts and the rear wall.
function panels(name,mat,faces){
  const g=new T.BufferGeometry(),points=[],indices=[];
  for(const [origin,u,v] of faces){
    const n=points.length/3;
    for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]])
      points.push(...origin.map((p,j)=>p+a*u[j]+b*v[j]));
    indices.push(n,n+1,n+2,n,n+2,n+3);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setIndex(indices);g.computeVertexNormals();
  const m=new T.Mesh(g,mat);m.name=name;return m;
}
function lining(mat){
  const width=[east-west,0,0],depth=[0,0,back-front],height=[0,top,0];
  return [[[west,0,front],height,depth],[[east,0,front],depth,height],
    [[west,0,back],height,width],[[west,top,front],width,depth]]
    .map((face,j)=>panels(liners[j],mat,[face]));
}
function backOf(leaf,mat){
  const {min:a,max:b}=leaf.geometry.boundingBox;
  const width=[b.x-a.x,0,0],depth=[0,0,b.z-a.z],height=[0,b.y-a.y,0];
  // The bottom return is in the original 32 triangles. Do not double it.
  return panels(board,mat,[[[a.x,a.y,b.z],width,height],[[a.x,a.y,a.z],depth,height],
    [[b.x,a.y,a.z],height,depth],[[a.x,b.y,a.z],depth,width]]);
}
export function swing(age){
  const u=T.MathUtils.clamp(age/last,0,1);
  return Math.PI/2*u*u*(3-2*u);
}
export function interrupted({phase,b,game}){
  if(phase!=='caught'||b.phase!=='entering'||game.body.hides[b.hidden]?.code!=='H23')return false;
  const c=game.caught();
  return c.who==='listener'&&!c.black;
}

// This is a real Three hierarchy, but deliberately kept off the live
// graph. The depth reader swaps just one indexed wood mesh for it.
export function build(mesh){
  const {indices,leaf,fixed}=select(mesh),root=new T.Group(),pivot=new T.Group();
  const mat=new T.MeshStandardMaterial({color:mesh.material.color,roughness:.88});
  const inner=lining(mat),rear=backOf(leaf,mat),a=leaf.geometry.boundingBox.min;
  const axis=V(a.x,0,a.z);pivot.position.copy(axis);
  for(const m of [leaf,rear]){m.position.copy(axis).negate();pivot.add(m);}
  root.name='H23 interrupted entry';root.add(fixed,pivot,...inner);
  function set(angle){
    assert(Number.isFinite(angle)&&angle>=0&&angle<=Math.PI/2);
    pivot.rotation.y=-angle;root.updateMatrixWorld(true);
  }
  set(0);
  function dispose(){
    assert(!root.parent);root.traverse(o=>{if(o.isMesh)o.geometry.dispose();});mat.dispose();
  }
  return {root,indices,axis,fixed,leaf,rear,inner,set,dispose};
}
const take=(cache,m)=>cache(m,m.matrixWorld,m.name,-1);
export function fit(q,mesh,cache){
  const model=build(mesh),{indices,leaf,fixed,inner,rear,axis}=model;
  const wood=q.world.filter(o=>o.name===shut);eq(wood.length,1);
  const [shell]=wood;assert(shell.g===mesh.geometry);
  const still=take(cache,fixed),panel=take(cache,leaf),walls=inner.map(m=>take(cache,m));
  eq(bounds(panel),[[36.139999,.15,38.400002],[36.860001,1.95,38.428001]]);
  const labeled=shell.faces.map((f,i)=>indices.includes(i)?{...f,name:tag}:f);
  eq(still.faces,labeled.filter(f=>f.name===shut));eq(panel.faces,labeled.filter(f=>f.name===tag));
  const original={...shell,faces:labeled},selection=hash([indices,panel.faces]);
  const all=walls.flatMap(w=>w.faces);
  const inside=V(mid,1.62,39.1);
  // Check from inside, with back-face culling. Including the side and
  // roof rays prevents an empty room outside the crop passing as a bay.
  const probe=[[ -1,0,0 ],[1,0,0],[0,0,1],[0,1,0]].map((v,i)=>{
    const r=new T.Ray(inside,V(...v)),hits=[];
    for(const f of all){
      const p=r.intersectTriangle(...f.tri,true,V());
      if(p)hits.push([f.name,xyz(p)]);
    }
    eq(hits.length,1);eq(hits[0][0],liners[i]);return hits[0];
  });
  const evidence={selection,probe,axis:xyz(axis),faces:[still,panel,take(cache,rear),...walls].map(w=>[w.name,w.faces.length])};
  function compare(raw,ctx){
    assert(raw.world.includes(shell));
    const swap=pieces=>({...raw,world:raw.world.flatMap(p=>p===shell?pieces:[p])});
    const before=swap([original]),active=interrupted(ctx);
    if(!active){
      model.set(0);
      return {active,before,after:before,angle:0,still,panel,door:[panel],walls:[]};
    }
    const angle=swing(ctx.age);model.set(angle);
    const door=[take(cache,leaf),take(cache,rear)],after=swap([still,...door,...walls]);
    // Every vertex, including the shallow latch relief, follows one
    // rigid arc. Use a separate x,z evaluation to check the rotation.
    const c=Math.cos(angle),s=Math.sin(angle);
    for(const [i,f] of panel.faces.entries())for(const [j,p] of f.tri.entries()){
      const x=p.x-axis.x,z=p.z-axis.z,w=door[0].faces[i].tri[j];
      assert(V(axis.x+c*x-s*z,p.y,axis.z+s*x+c*z).distanceTo(w)<1e-10);
    }
    for(const w of door)for(const f of w.faces)for(const p of f.tri)
      assert(p.x>west&&p.x<east&&p.z>=front-1e-9&&p.z<back&&p.y>=0&&p.y<top);
    eq(after.lenses,before.lenses);assert(after.actor===before.actor);
    return {active,before,after,angle,still,panel,door,walls};
  }
  return {model,evidence,compare};
}

// Ignore zero-area triangles left by collapsed builder quads. They
// have no raster area and must not count as structural obstacles.
export function solid(o){
  const faces=o.faces.filter(({tri:[a,b,c]})=>V().crossVectors(V().subVectors(b,a),V().subVectors(c,a)).lengthSq()>1e-20);
  return faces.length===o.faces.length?o:batch(o.name,faces);
}
