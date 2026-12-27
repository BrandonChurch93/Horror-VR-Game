// R787. Test surfaces, not the box of the whole fall. Index ranges in
// the merged meshes name the piece that actually crosses the guard.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hash,rules,hz} from './listener-walk.mjs';
import {position,settle} from './treadle-bin.mjs';
import {mm} from './stile-contact.mjs';

const eq=assert.deepStrictEqual,V=(...v)=>new T.Vector3(...v);
export const r=rules.hand.body,epsilon=1e-8,sub=4;
eq([r,rules.hand.eye,hz,settle],[.04,1.62,60,48]);
export const extent=b=>[b.min,b.max].map(v=>v.toArray().map(mm));
export const gap=(a,b)=>Math.hypot(...['x','y','z'].map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
export const walking=(x,z)=>new T.Box3(V(x-r,0,z-r),V(x+r,rules.hand.eye,z+r));
export const pose=m=>hash(m.meshes.map(o=>o.matrixWorld.toArray()));
const guard=new T.Box3(),tri=new T.Triangle(),vertex=V();

// Pack a snapshot of the real Float32 mesh at its real world matrix.
// Bounding boxes reject work only. A positive needs a triangle witness.
export function surface(o,mat,part){
  const g=o.geometry,ix=g.index,p=g.getAttribute('position');
  assert(ix&&p&&o.visible&&o.material.visible);
  const xyz=new Float64Array(p.count*3),box=new T.Box3(),pieces=[];
  const desc=o.userData.parts??[{piece:part,start:0,end:p.count,first:0,count:ix.count}];
  let first=0,start=0;
  for(const d of desc){
    const a=new T.Box3(),end=d.first+d.count;
    eq(d.start,start);eq(d.first,first);eq(d.count%3,0);
    for(let i=start;i<d.end;i++){
      vertex.fromBufferAttribute(p,i).applyMatrix4(mat).toArray(xyz,i*3);a.expandByPoint(vertex);
    }
    if(!safety.has(o)){
      for(let j=first;j<end;j++)assert(ix.getX(j)>=start&&ix.getX(j)<d.end);
    }
    pieces.push({piece:d.piece,first,end,box:a});box.union(a);first=end;start=d.end;
  }
  eq([first,start],[ix.count,p.count]);safety.add(o);
  function hits(square){
    if(!square.intersectsBox(box))return null;
    for(const f of pieces)if(square.intersectsBox(f.box)){
      for(let j=f.first;j<f.end;j+=3){
        tri.a.fromArray(xyz,3*ix.getX(j));
        tri.b.fromArray(xyz,3*ix.getX(j+1));
        tri.c.fromArray(xyz,3*ix.getX(j+2));
        if(square.intersectsTriangle(tri))return [part,f.piece,j/3];
      }
    }
    return null;
  }
  return {part,box,hits,faces:ix.count/3};
}
const safety=new WeakSet();
export function touch(form,square){
  guard.copy(square).expandByScalar(epsilon);
  return form.objects.map(s=>s.hits(guard)).filter(Boolean);
}
export function survey(model,home){
  const forms=[],limits=new T.Box3(),sweep=new T.Box3(),track=[];
  const names=['drum','lid','pedal',...(model.extra??[])];
  eq(names.length,model.meshes.length);
  for(let j=0;j<=settle*sub;j++){
    const age=j/sub,angles=position(model,home,age);
    const objects=model.meshes.map((o,i)=>surface(o,o.matrixWorld,names[i]));
    const box=new T.Box3(),high=new T.Box3();
    for(const s of objects){
      box.union(s.box);if(s.part!=='plate')high.union(s.box);
    }
    const matrices=pose(model);assert(box.min.y>=-epsilon);
    sweep.union(high);limits.union(box);
    track.push([j,matrices,angles,objects.map(s=>[s.part,s.faces,extent(s.box)])]);
    forms.push({box,high,objects,matrices});
  }
  position(model,home,null);eq(pose(model),forms[0].matrices);
  const form=age=>forms[Math.min(settle,age??0)*sub];
  return {model,home,form,limits,sweep,proof:{poses:forms.length,path:hash(track),
    bounds:extent(limits),raised:extent(sweep),faces:forms[0].objects.map(o=>o.faces)}};
}

// Between controller samples only the guard centre is interpolated. The
// lid, tread and bin use the authored angular curves, not linear matrices.
// The stock pail changes in a single step. Do not invent a fall for it.
export function trace(g){
  let last=null,min=Infinity,at=null,jobs=0;
  const path=[],hits={},whole={},inside=[];
  function step(k,x,z,age){
    const current=g.form(age);assert(current);
    const pad=walking(x,z);
    if(last)eq(last.k+1,k);
    let now;
    for(let i=last?1:sub;i<=sub;i++){
      const u=i/sub,t=k-1+u,a=age===null?null:Math.max(0,age-1+u);
      const v=i===sub?pad:walking(last.x+(x-last.x)*u,last.z+(z-last.z)*u);
      const f=g.form(a),contacts=touch(f,v);
      jobs++;path.push([t,a,contacts]);
      const d=gap(v,f.high);
      if(d<min){min=d;at=t;}
      for(const [part,piece,index] of contacts){
        const line=hits[part]??={first:t,last:t,n:0,moving:0,witness:[piece,index]};
        line.last=t;line.n++;if(a>0&&a<settle)line.moving++;
        if(i===sub)(whole[part]??=[]).push(k);
      }
      if(i===sub)now=contacts;
    }
    last={x,z,k};
    if(now.some(([part])=>part!=='plate'))inside.push(k);
    return {pad,current,now};
  }
  function result(){
    const ranges=Object.fromEntries(Object.entries(whole).map(([part,list])=>{
      const r=[];
      for(const k of list)if(r.length&&r.at(-1)[1]===k-1)r.at(-1)[1]=k;
      else r.push([k,k]);
      return [part,r];
    }));
    return {samples:jobs,near:mm(min),at,solid:inside.length,hits,ranges,path:hash(path)};
  }
  return {step,result};
}
