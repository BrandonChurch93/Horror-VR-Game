// R742. Pack once, reconstruct as browser-safe buffers, then compare
// the vertices actually submitted by the detached prop to the separate
// contact study. The recipe and geometry never go into the installed game.
// node tools/lib/shackle-mesh.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {V,begin,stop,span,mm,phase} from './shackle-contact.mjs';
import {fall,catches,place} from './shackle-model.mjs';
import {makeChain,finishes} from './shackle-object.mjs';

const eq=assert.deepStrictEqual,names=['metal','plates','pins'];
const pos=m=>V().setFromMatrixPosition(m);
const serial=o=>hash(o.group.children.map(m=>m.matrixWorld.toArray()));

function pack(faces,origin){
  const xyz=[],col=[],ix=[],label=[],map=new Map();
  for(const {tri,part,name} of faces){
    assert(Object.hasOwn(finishes,name));label.push({part,name});
    for(const p of tri){
      if(!map.has(p))map.set(p,new Map());
      const bucket=map.get(p);
      if(!bucket.has(name)){
        bucket.set(name,xyz.length/3);
        const v=p.clone().sub(origin).toArray().map(Math.fround);
        xyz.push(...v);
        col.push(...new T.Color(finishes[name]).toArray().map(Math.fround));
      }
      ix.push(bucket.get(name));
    }
  }
  return {data:{xyz,col,ix},label};
}
export function recipe({study,exit}){
  const initial=pos(fall(0)),final=pos(fall(1));
  const iron=place(study.parts,0),pins=catches(exit.doors,0,false);
  const p=pos(pins[0].frame).lerp(pos(pins[1].frame),.5);
  // Shared pin pivot is the front face of the collars. The cylinder
  // scales towards it axially, never sideways or through the door.
  p.z=Math.min(...pins[0].p.slice(0,pins[0].split).map(v=>v.z));
  const sets=[iron.flatMap(x=>x.faces),[],[]];
  for(const o of pins){
    const bases=new Set(o.p.slice(0,o.split));
    for(const face of o.faces){
      const plate=bases.has(face.tri[0]);
      assert(face.tri.every(v=>bases.has(v)===plate));
      sets[plate?1:2].push(face);
    }
  }
  const data={origin:initial.toArray(),door:p.toArray(),seat:final.y,travel:initial.z-final.z,
    begin,end:stop,withdraw:12,stroke:141/142};
  const tags={};
  for(const [i,k] of names.entries()){
    const mesh=pack(sets[i],i?p:initial);data[k]=mesh.data;tags[k]=mesh.label;
  }
  return {data,tags};
}
export function object(prepared){
  const {data,tags}=recipe(prepared),json=JSON.stringify(data),rig=makeChain(JSON.parse(json));
  const draws=[],order=[];
  for(const name of names){
    const o=rig[name],g=o.geometry,{position:p,normal:n,color:c}=g.attributes;
    eq([o.isMesh,o.visible,o.material.vertexColors,o.material.side,g.index.count],
      [true,true,true,T.FrontSide,3*tags[name].length]);
    eq([n.count,c.count,g.index.array.BYTES_PER_ELEMENT],[p.count,p.count,2]);
    for(let j=0;j<p.count;j++){
      const a=V().fromBufferAttribute(n,j);
      assert(Math.abs(a.length()-1)<1e-5,'bad normal '+name+' '+j);
    }
    draws.push([name,p.count,g.index.count/3]);
    order.push(...tags[name]);
  }
  const summary={draws,triangles:order.length,bytes:Buffer.byteLength(json),mesh:hash(data),order:hash(order)};
  eq(draws[0][2],prepared.study.details.faces);
  // Front-face winding and vertex correspondence are retained by index,
  // not reconstructed with a second independent tessellation.
  function read(){
    const out=[];
    for(const name of names){
      const o=rig[name],g=o.geometry,indices=g.index.array;
      const positions=Array.from({length:g.attributes.position.count},(_,j)=>o.getVertexPosition(j,V()).applyMatrix4(o.matrixWorld));
      for(const [j,t] of tags[name].entries()){
        out.push({...t,tri:[positions[indices[3*j]],positions[indices[3*j+1]],positions[indices[3*j+2]]]});
      }
    }
    return out;
  }
  function check(age,win,pieces,pins){
    rig.pose(age,win);const seen=read(),cursor=new Map();
    let worst=0;
    for(const x of [...pieces,...pins])cursor.set(x.k,{faces:x.faces,n:0});
    for(const {part,name,tri} of seen){
      const a=cursor.get(part),original=a.faces[a.n++];
      assert(original.part===part&&original.name===name);
      for(let i=0;i<3;i++)worst=Math.max(worst,tri[i].distanceTo(original.tri[i]));
    }
    for(const a of cursor.values())eq(a.n,a.faces.length);
    assert(worst<1e-7,'mesh drift '+worst);
    return {seen,worst,pose:serial(rig)};
  }
  return {rig,summary,read,check};
}
export function inspect(prepared){
  const {rig,summary,check}=object(prepared),{study,exit}=prepared;
  const events=[],first=serial(rig),states=new Set();
  let worst=0;
  // Half steps cover interpolated seeks in addition to every whole
  // step; the latter half deliberately traverses the timeline backwards.
  for(const won of [true,false]){
    for(let i=0;i<=span*2;i++){
      const age=won?i/2:span-i/2;
      const q=check(age,won,place(study.parts,phase(age,won)),catches(exit.doors,age,won));
      if(!won||age<=begin-12)eq(q.pose,first);
      if(won)states.add(q.pose);
      events.push([age,won,q.pose]);worst=Math.max(worst,q.worst);
    }
  }
  let settled;
  for(const age of [147,97,0,51,99,147,389,51,147]){
    rig.pose(age,true);const state=serial(rig);eq(state,events[age*2>span*2?span*2:age*2][2]);
    if(age>=stop){settled??=state;eq(state,settled);}
    rig.pose(age,true);eq(serial(rig),state);
  }
  assert(settled&&settled!==first);rig.pose(0,false);eq(serial(rig),first);
  const disposed=[];
  for(const mesh of rig.group.children)mesh.geometry.addEventListener('dispose',()=>disposed.push(mesh.name));
  rig.metal.material.addEventListener('dispose',()=>disposed.push('material'));
  rig.dispose();eq(disposed,[...names,'material']);
  return {...summary,checks:events.length,states:states.size,maxDriftMicrometres:+(worst*1e6).toFixed(6),
    first,settled,sweep:hash(events),disposed};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {prepare}=await import('./shackle-run.mjs');
  const result=inspect(await prepare());console.log('Prop',hash(result),JSON.stringify(result));
}
