// R759. Storage, wardrobe facing east. Use the recorded eyes, the
// visible meshes and the actual order-997 band and order-998 grip.
// The generous border check never enters a picture.
import assert from 'node:assert/strict';
import * as T from 'three';
import {sha,hash,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {capture} from './strips-depth.mjs';
import {dimensions} from './pew-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {tools,paint,V,round} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';

const eq=assert.deepStrictEqual,eye=640;
const both=tris=>[...tris,...tris.map(t=>t.slice().reverse())].map(tri=>({name:'pane',tri}));
function windowOf({b,scene,hide:{mesh:m,state:s}},wide=false){
  eq([s.on,m.visible],[b.phase==='hidden',b.phase==='hidden']);
  if(!s.on)return null;
  eq([s.i,s.aimed,s.byBand,s.side,s.corner,s.look,s.place,s.at,s.dim],
    [2,false,true,null,null,-Math.PI/2,[12.7,1.62,7.6],[13.2,1.62,7.6],.25]);
  assert(m===scene.getObjectByName('xr hide'));
  eq([m.renderOrder,m.material.depthWrite,m.material.depthTest,m.material.side],
    [997,false,false,T.DoubleSide]);
  const g=m.geometry,ix=Array.from(g.index.array),alpha=i=>g.attributes.color.getW(i);
  const point=i=>m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
  if(wide){
    // Every front triangle with at least one corner lighter than
    // black, even the darkest part of the feathered border.
    const tris=[];
    for(let k=0;k<150;k+=3){
      const a=ix.slice(k,k+3);assert(a.every(i=>i<36));
      if(a.some(i=>alpha(i)<1))tris.push(a.map(point));
    }
    eq(tris.length,16);
    const ys=tris.flat().map(p=>p.y);
    assert(Math.abs(Math.min(...ys)-(s.at[1]-s.under-s.soft.under))<2e-6);
    return both(tris);
  }
  const mid=ix.slice(72,78);eq(mid,[14,15,20,15,21,20]);
  assert(mid.every(i=>Math.abs(alpha(i)-s.dim)<1e-6));
  const v=mid.map(point);
  // Facing east, screen right is south (+z). Verify the four actual
  // corners separately, not just the bounding rectangle.
  for(const [j,z,y] of [[0,-s.left,-s.under],[1,s.right,-s.under],[2,-s.left,s.over],[4,s.right,s.over]])
    assert(v[j].distanceTo(V(...s.at).add(V(0,y,z)))<2e-6);
  return both([v.slice(0,3),v.slice(3)]);
}

// Material colours are just a key to the nearest triangle. In
// particular, never show cloth through a glove or wood over a grip.
const colours={storage_floor:[66,81,101],storage_metal:[105,126,141],
  storage_plaster:[128,151,162],storage_wood:[162,115,82]};
function materials(raw,i,d,rgb){
  const room=raw.world.filter(o=>Object.hasOwn(colours,o.name));
  eq(room.map(o=>o.name).sort(),Object.keys(colours).sort());
  const pass=distances(raw.lenses[i],room.flatMap(o=>o.faces),null,eye);
  const used={};
  for(let j=0;j<d.mask.length;j++){
    if(!pass.owner[j]||d.mask[j]!==id.other||pass.depth[j]!==d.depth[j])continue;
    const name=pass.names[pass.owner[j]],col=colours[name];used[name]=(used[name]??0)+1;
    for(let c=0;c<3;c++){
      const k=3*j+c;rgb[k]=Math.min(255,Math.round(rgb[k]*col[c]/[84,101,123][c]));
    }
  }
  return used;
}
const behindGrip=m=>Object.entries(m.gripOver).reduce((s,[k,n])=>
  s+(id[k]>=id.body&&id[k]<=id.rear1?n:0),0);
export const counts=a=>a.marks.map(dimensions);
export async function eyes(){
  const f=await tools(),{eyePixels,together,palette}=await paint();
  eq(palette.other,'54657b');eq(XR.dark.cut*hz,18);
  function frame(q,cache,n=eye){
    const {b,session:s,tablet,headMotion:h,way}=q;
    assert([160,eye].includes(n)&&!s.over&&!b.tablet&&!tablet.group.visible);
    assert(['free','hidden'].includes(b.phase)&&b.steps>22441);
    eq(h.dark,0);
    if(b.phase==='hidden')eq([s.night.P.hidden,way.state().cur.code,way.state().cur.mode],[2,'H3','out']);
    const raw=capture(f,q,cache,windowOf,null);
    const data=[0,1].map(i=>f.readEye(raw,i,n)),marks=data.map(d=>d.out);
    for(const [i,d] of data.entries())eq(sha(d.mask),marks[i].mask);
    const rgb=n===eye?data.map(d=>eyePixels(d)):null;
    const inks=rgb?data.map((d,i)=>materials(raw,i,d,rgb[i])):null;
    let upper=null;
    if(raw.pane){
      const outer={...raw,pane:windowOf(q,true)};
      upper=data.map(({mask,out},i)=>{
        const t=f.readEye(outer,i,n);
        eq([t.out.all,t.out.behind],[out.all,out.behind]);
        assert(t.out.opening>=out.opening&&t.out.through>=out.through);
        for(let j=0;j<mask.length;j++)if(mask[j]!==id.mask)eq(t.mask[j],mask[j]);
        return {max:dimensions(t.out),grip:behindGrip(t.out),mask:t.out.mask};
      });
    }
    const edge=way.state().cur;
    const notes={step:b.steps,time:s.night.t,phase:b.phase,mode:s.night.C[2].mode,
      guard:[b.x,b.z],at:q.actors.rigs[2].root.position.toArray(),head:q.row.head,lenses:raw.lenses,
      pose:hash(raw.actor.map(o=>o.world.elements)),yaw:round(b.yaw),lean:round(h.lean),
      pane:raw.pane?hash(raw.pane):null,pad:hash(q.row),hand:b.hand.map(round),
      grip:edge?[edge.code,edge.mode,edge.held,edge.spent,round(edge.d)]:null,
      covered:marks.map(behindGrip),marks,upper,inks};
    return {notes,pixels:rgb?together(...rgb):null};
  }
  return {frame,batches:f.batches};
}
