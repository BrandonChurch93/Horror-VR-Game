// R767. Bound the complete tip, not just the upright and landed drawings.
// node tools/lib/pamphlet-clearance.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {sha,hash,map,nav,rules,hz} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
import {prepare} from './tins-route.mjs';
import {stand,pose,when,duration,pivot,slot} from './pamphlet-object.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),half=Math.PI/2;
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
export const mm=m=>Math.round(m*1e6)/1e3;
const box=b=>[b.min,b.max].map(p=>p.toArray().map(mm));
const gap=(a,b,axes=['x','y','z'])=>Math.hypot(...axes.map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
const bits=a=>sha(Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength));
export function shape(mesh){
  const {index:i,attributes:{position:p,normal:n,color:c},boundingBox:b}=mesh.geometry;
  eq([p.count,n.count,c.count,i.count/3,mesh.userData.parts.length],[25053,25053,25053,10514,404]);
  eq(box(b),[[-222,0,-145],[222,1143,145]]);
  const a=V(),u=V(),v=V(),buf=[p,n,c,i],pieces=new Set();
  for(const q of buf)assert(q.array.every(Number.isFinite));
  let start=0,first=0,min=Infinity;
  for(const part of mesh.userData.parts){
    eq([part.start,part.first,part.count%3],[start,first,0]);pieces.add(part.piece);
    const paint=new T.Color(part.tint).toArray().map(Math.fround);
    for(let j=start;j<part.end;j++){
      near(a.fromBufferAttribute(n,j).length(),1);
      assert(c.getX(j)===paint[0]&&c.getY(j)===paint[1]&&c.getZ(j)===paint[2]);
    }
    for(let j=first;j<first+part.count;j+=3){
      for(let k=j;k<j+3;k++)assert(i.getX(k)>=start&&i.getX(k)<part.end);
      a.fromBufferAttribute(p,i.getX(j));u.fromBufferAttribute(p,i.getX(j+1)).sub(a);
      v.fromBufferAttribute(p,i.getX(j+2)).sub(a);min=Math.min(min,.5*u.cross(v).length());
    }
    first+=part.count;start=part.end;
  }
  eq([start,first],[p.count,i.count]);assert(min>1e-12);
  eq([...pieces].filter(k=>k.startsWith('guide ')).length,9);
  return {vertices:start,triangles:first/3,min,parts:hash(mesh.userData.parts),bounds:box(b),buffers:buf.map(bits)};
}

// World position relative to the fixed east shoes, with A=pivot-x:
// X=-A cos(t)+y sin(t), Y=A sin(t)+y cos(t). Both coefficients
// of Y are nonnegative (up to float storage); dX/dt=Y, Z is fixed.
// Hence the end poses bound X, and the radius bounds the height.
export function envelope(mesh,home){
  const p=mesh.geometry.attributes.position,anchors=new Set(),ends=new Set(),start=new Set();
  const bounds=new T.Box3(),samples=[],v=V();let radius=0;
  for(const r of mesh.userData.parts)for(let j=r.start;j<r.end;j++){
    const A=pivot-p.getX(j),y=p.getY(j),z=p.getZ(j);
    assert(A>=-1e-8&&y>=0);radius=Math.max(radius,Math.hypot(A,y));
    if(y===0)start.add(r.piece);
    if(Math.abs(A)<1e-8){
      ends.add(r.piece);
      if(y===0)anchors.add(Math.sign(z));
    }
  }
  eq([[...start],[...ends],anchors.size],[['shoes'],['shoes','pad'],2]);
  for(const k of [0,duration]){
    pose(mesh,home,k);bounds.union(new T.Box3().setFromObject(mesh,true));
  }
  bounds.max.y=radius;bounds.expandByScalar(1e-7);
  function sample(k){
    const {angle}=pose(mesh,home,k),b=new T.Box3().setFromObject(mesh,true);
    assert(bounds.containsBox(b));near(b.min.y,0);
    for(const z of [-.143,.143]){
      v.set(pivot,0,z).applyMatrix4(mesh.matrixWorld);
      near(v.y,0);near(v.x,home.x+pivot);near(v.z,home.z+z);
    }
    return [angle,box(b)];
  }
  for(let j=0;j<=duration*4;j++)samples.push(sample(j/4));
  eq(samples[0][0],0);near(samples.at(-1)[0],half);
  assert(samples.slice(1).every(([a],i)=>a>samples[i][0]));
  for(const k of [0,13.5,33,20,9.25,221,0])eq(sample(k),samples[4*Math.min(k,duration)]);
  const q={b:{steps:16},session:{story:[{t:0,what:'N29',type:'bump'}]}};
  eq(when(q),null);q.session.story.push({t:.25,what:'N28',type:'bump'});eq(when(q,.5),.5);
  q.b.steps+=hz;q.session.story.push({t:1.25,what:'N28',type:'bump'});eq(when(q),hz);
  eq(sample(when(q)),samples.at(-1));q.session.story=[];eq(when(q),null);
  eq(sample(when(q)??0),samples[0]);
  return {bounds,arc:{extent:box(bounds),down:samples.at(-1),poses:samples.length,path:hash(samples)}};
}
export function room(pool,mesh){
  const home=pool.api.copyAt('N28').home;
  eq(pool.clatter.place[slot],{code:'N28',room:'lobby',rot:236,x:34.55,y:0,z:34.5});
  eq([pool.old.length,pool.old[0].count,pool.old[0].geometry.index.count,pool.index],[1,10,600,8]);
  eq([home.x,home.y,home.z,home.swing],[34.55,0,34.5,0]);near(home.rot,236*Math.PI/180);
  const model=shape(mesh),{bounds,arc}=envelope(mesh,home),tiles=[],solid={};
  pool.room.group.updateMatrixWorld(true);
  pool.room.group.traverse(m=>{
    if(!m.isMesh||!m.name.startsWith('lobby_'))return;
    assert(m.visible);
    for(const f of triangles(m,m.matrixWorld,m.name)){
      if(m===pool.floor){
        eq([f.box.min.y,f.box.max.y],[0,0]);
        if(f.box.intersectsBox(bounds))tiles.push(f.t);
      }else{
        const k=m.name,r=solid[k]??={count:0,min:Infinity};
        r.count++;r.min=Math.min(r.min,gap(bounds,f.box));
      }
    }
  });
  // A pair of triangles must fill one rectangle with a shared diagonal.
  eq(tiles.length,2);const panel=new T.Box3(),points=new Map(),twice=[];
  for(const t of tiles){
    near(t.getNormal(V()).y,1);
    for(const p of [t.a,t.b,t.c]){
      panel.expandByPoint(p);const k=p.toArray().join();points.set(k,(points.get(k)??0)+1);
    }
  }
  eq(points.size,4);
  for(const x of [panel.min.x,panel.max.x])for(const z of [panel.min.z,panel.max.z]){
    const n=points.get([x,0,z].join());assert(n===1||n===2);if(n===2)twice.push(V(x,0,z));
  }
  eq(twice.length,2);near(twice[0].distanceTo(twice[1]),panel.getSize(V()).length());
  near(tiles[0].getArea()+tiles[1].getArea(),panel.getSize(V()).x*panel.getSize(V()).z);
  const edge=Math.min(bounds.min.x-panel.min.x,panel.max.x-bounds.max.x,bounds.min.z-panel.min.z,panel.max.z-bounds.max.z);
  assert(edge>0);eq(Object.values(solid).reduce((v,f)=>v+f.count,0),5894);
  for(const f of Object.values(solid)){assert(f.min>0);f.min=mm(f.min);}
  const bench=map.furn.find(f=>f.id==='bench_l'),seat=new T.Box3(V(bench.x0,0,bench.y0),V(bench.x1,bench.h,bench.y1));
  const wood=mm(gap(bounds,seat));eq([solid.lobby_plaster.min,solid.lobby_wood.min,wood],[145.001,285.001,285]);
  const proof={model,arc,panel:box(panel),edge:mm(edge),solid,bench:wood,assets:hash(pool.assets)};
  return {home,bounds,proof};
}

// Rule contact is a separate circle, not the player's rendered hand.
// Include every swept 80 mm body square even between display samples.
export function lane(bounds){
  const R=rules.hand.body,S=nav.noise[27],rect=new T.Box3(),trail=[];
  eq([S.code,R],['N28',.04]);
  let x=map.start.x,z=map.start.y,tick=0,minimum=Infinity,nearest=Infinity,at=null;
  function each({b,body}){
    const {steps:k,x:u,z:v}=b,o=body.makers[27];eq(k,++tick);
    rect.min.set(Math.min(x,u)-R,0,Math.min(z,v)-R);
    rect.max.set(Math.max(x,u)+R,1,Math.max(z,v)+R);
    const space=gap(rect,bounds,['x','z']);assert(space>0,'body at '+k);
    minimum=Math.min(minimum,space);
    const d=Math.hypot(u-S.x,v-S.y);
    if(d<nearest){nearest=d;at=k;}
    if(d<=o.knock)trail.push(k);
    x=u;z=v;
  }
  return {each,report:()=>({steps:tick,gap:mm(minimum),nearest:mm(nearest),at,
    inside:trail.length,first:trail[0]??null,last:trail.at(-1)??null})};
}
// World boxes of each deformed glove and of the actual torch copy.
// Report conservative lower bounds at display samples, not between them.
export function hands(pool){
  const samples=[],min={},box3=new T.Box3(),point=V(),world=new T.Matrix4();
  function check(q){
    const k=q.b.steps,body=q.mesh.geometry.boundingBox.clone().applyMatrix4(q.mesh.matrixWorld);
    const row=[k];
    for(const o of [pool.hands.left.mesh,pool.hands.right.mesh,q.scene.getObjectByName('copies: torch metal')]){
      assert(o.visible&&o.material.visible);box3.makeEmpty();
      if(o.isSkinnedMesh){o.skeleton.update();world.copy(o.matrixWorld);}
      else{eq(o.count,1);o.getMatrixAt(0,world);world.premultiply(o.matrixWorld);}
      assert(world.determinant()!==0);
      const p=o.geometry.attributes.position;
      for(let j=0;j<p.count;j++){
        if(o.isSkinnedMesh)o.getVertexPosition(j,point);else point.fromBufferAttribute(p,j);
        box3.expandByPoint(point.applyMatrix4(world));
      }
      const d=gap(body,box3);assert(d>0,o.name+' box at '+k);
      if(!(o.name in min)||d<min[o.name][0])min[o.name]=[d,k];
      row.push(d);
    }
    samples.push(row);
  }
  function report(){
    assert(samples.length&&samples.every(([k],j)=>k===samples[0][0]+j));
    return {count:samples.length,first:samples[0][0],last:samples.at(-1)[0],path:hash(samples),
      min:Object.values(min).map(([d,k])=>[mm(d),k])};
  }
  return {check,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof}=room(await prepare('N29',true),stand());console.log('Rack',hash(proof),JSON.stringify(proof));
}
