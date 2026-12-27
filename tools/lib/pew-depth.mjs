// R757. Confessional in Paintings. Measure the central pane actually
// drawn at H20, the room, the gloves and the order-998 exit handle.
// No X-ray, glass, text, lighting, catch camera or fade. The border
// reading is a generous upper bound, never part of the colour plates.
import assert from 'node:assert/strict';
import * as T from 'three';
import {sha,hash,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tools,paint,V} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {id} from './riser-depth.mjs';

const eq=assert.deepStrictEqual,eye=640;
const near=(a,b)=>assert(a.distanceTo(b)<2e-6);
function opening({b,scene,hide:{mesh:m,state:s}}){
  eq([s.on,m.visible],[b.phase==='hidden',b.phase==='hidden']);
  if(!s.on)return null;
  eq([s.i,s.aimed,s.byBand,s.side,s.corner,s.look,s.place,s.at],
    [19,false,true,null,null,Math.PI/2,[59.2,1.62,32.2],[58.7,1.62,32.2]]);
  assert(m===scene.getObjectByName('xr hide')&&s.dim<1);
  eq([m.renderOrder,m.material.depthWrite,m.material.depthTest,m.material.side],
    [997,false,false,T.DoubleSide]);
  const g=m.geometry,ix=Array.from(g.index.array.slice(72,78));
  eq(ix,[14,15,20,15,21,20]);
  const v=ix.map(i=>{
    assert(Math.abs(g.attributes.color.getW(i)-s.dim)<1e-6);
    return m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
  });
  // A person facing west has north to their right. Check in world
  // space independently of the rotation used to position the mesh.
  for(const [j,x,y] of [[0,-s.left,-s.under],[1,s.right,-s.under],[2,-s.left,s.over],[4,s.right,s.over]])
    near(v[j],V(...s.at).add(V(0,y,-x)));
  const tri=[v.slice(0,3),v.slice(3)];
  return [...tri,...tri.map(t=>t.slice().reverse())].map(tri=>({name:'pane',tri}));
}
export const dimensions=m=>[m.through,m.count.head??0,m.count.ear0??0,m.count.ear1??0,m.count.jaw??0];
// Count the whole of every front triangle that has at least one vertex
// less than fully black. This includes samples exactly on the black
// boundary. Zero here rules out even the soft edge at this resolution.
function border({hide:{mesh:m,state:s}}){
  const g=m.geometry,layer=[];
  eq([s.on,s.dim],[true,.25]);
  for(let i=0;i<150;i+=3){
    const ix=Array.from(g.index.array.slice(i,i+3));
    assert(ix.every(x=>x<36));
    if(ix.every(x=>g.attributes.color.getW(x)===1))continue;
    const tri=ix.map(x=>m.getVertexPosition(x,V()).applyMatrix4(m.matrixWorld));
    layer.push({name:'pane',tri},{name:'pane',tri:tri.slice().reverse()});
  }
  eq(layer.length,32);
  const ys=layer.flatMap(f=>f.tri.map(v=>v.y));
  assert(Math.abs(Math.min(...ys)-(s.at[1]-s.under-s.soft.under))<2e-6);
  return layer;
}
const actor=j=>j>=id.body&&j<=id.rear1;
const surface=m=>Object.entries(m.gripOver).reduce((v,[k,n])=>v+(actor(id[k])?n:0),0);
export async function galleryEyes(){
  const f=await tools(),{eyePixels,together}=await paint();
  function shot(q,cache){
    const {b,tablet,session}=q;
    assert(!session.over&&!b.tablet&&!tablet.group.visible);
    assert(b.steps>6512&&['free','hidden'].includes(b.phase));
    if(b.phase==='hidden'){
      const k=session.night.P.hidden;
      eq(k,19);
      const entry=q.way.state().cur;
      assert(entry?.code==='H20'&&entry.mode==='out');
    }
    return capture(f,q,cache,opening,null);
  }
  function frame(q,cache,n=eye,edge=false){
    const raw=shot(q,cache),{b,session}=q;
    const eyes=[0,1].map(i=>f.readEye(raw,i,n)),marks=eyes.map(d=>d.out);
    for(const [j,d] of eyes.entries())eq(sha(d.mask),marks[j].mask);
    let upper=null;
    if(edge){
      assert(raw.pane&&q.hide.state.on);
      const union={...raw,pane:border(q)};
      upper=eyes.map(({mask,out},i)=>{
        const large=f.readEye(union,i,n);
        eq([large.out.all,large.out.behind],[out.all,out.behind]);
        assert(large.out.opening>=out.opening&&large.out.through>=out.through);
        for(let j=0;j<mask.length;j++)if(mask[j]!==id.mask)eq(large.mask[j],mask[j]);
        return {max:dimensions(large.out),grip:surface(large.out),mask:large.out.mask};
      });
    }
    const {under,soft,at}=q.hide.state;
    const notes={step:b.steps,time:session.night.t,phase:b.phase,mode:session.night.C[2].mode,
      guard:[b.x,b.z],at:q.actors.rigs[2].root.position.toArray(),head:q.row.head,
      lenses:raw.lenses,pose:hash(raw.actor.map(a=>a.world.elements)),
      pane:raw.pane?hash(raw.pane):null,sill:raw.pane?[under,soft.under,at[1]-under]:null,
      covered:marks.map(surface),marks,upper};
    return {notes,pixels:n===eye?together(...eyes.map(d=>eyePixels(d))):null};
  }
  const cut=XR.dark.cut*hz;eq(cut,18);
  return {frame,shot,cut,batches:f.batches};
}
