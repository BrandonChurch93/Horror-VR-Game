// R770. Same opaque depth test as the earlier cupboard scene. This time
// the body walked here from the Workshop. Use the installed opening,
// the inside edge and the actual pair of eye matrices at this input.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {sha,hash,map} from './listener-walk.mjs';
import {capture} from './strips-depth.mjs';
import {round} from './scuttle-scene.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a),H=map.hides[9];
function opening({hide:{state:s,mesh:m},scene,b}){
  eq([s.on,m.visible],[b.phase==='hidden',s.on]);
  if(!s.on)return null;
  eq([b.hidden,s.i,s.aimed,s.byBand,s.side,s.corner],[9,9,true,true,null,null]);
  eq([m.renderOrder,m.material.depthWrite,m.material.depthTest],[997,false,false]);
  assert(m===scene.getObjectByName('xr hide')&&s.dim<1);
  // Unlike the XR inspector, makeHide reports radians. H10 looks
  // obliquely along the corridor, not square across the doorway.
  const along=V(H.look[0]-H.x,0,H.look[1]-H.y).normalize();
  const right=V(Math.cos(s.look),0,-Math.sin(s.look));
  assert(along.distanceTo(V(...s.at).sub(V(...s.place)).normalize())<1e-7);
  assert(along.cross(V(0,1,0)).distanceTo(right)<1e-7);
  const g=m.geometry,ix=Array.from(g.index.array.slice(72,78));
  eq(ix,[14,15,20,15,21,20]);
  const p=ix.map(i=>{
    assert(Math.abs(g.attributes.color.getW(i)-s.dim)<1e-6);
    return m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
  });
  for(const [j,x,y] of [[0,-s.left,-s.under],[1,s.right,-s.under],[2,-s.left,s.over],[4,s.right,s.over]]){
    const corner=V(...s.at).addScaledVector(right,x);corner.y+=y;
    assert(corner.distanceTo(p[j])<2e-6,'H10 corner '+j);
  }
  const tri=[p.slice(0,3),p.slice(3)];
  return [...tri,...tri.map(t=>t.slice().reverse())].map(tri=>({name:'pane',tri}));
}

export function frame(f,art,cache,q,key,arrival,n=640){
  const {b,hand,session:s,way}=q,k=b.steps;
  assert(!s.over&&!b.tablet&&!q.tablet.group.visible);
  eq(q.headMotion.dark,0);
  const shot=capture(f,q,cache,opening,arrival),pixels=[],marks=[];
  for(const e of [0,1]){
    const scan=f.readEye(shot,e,n);
    eq(sha(scan.mask),scan.out.mask);
    if(shot.pane)assert(scan.out.opening&&scan.out.count.mask);
    if(n===640)pixels.push(art.eyePixels(scan));
    marks.push(scan.out);
  }
  const w=way.state(),c=s.creature(2,0),point=w.cur;
  const notes={source:'stereo depth',key,step:k,hand,phase:b.phase,pace:b.pace,guard:[b.x,b.z],
    head:q.row.head,lenses:shot.lenses,mode:c.mode,at:[c.x,c.z],distance:round(Math.hypot(c.x-b.x,c.z-b.z)),
    actor:hash(shot.actor.map(a=>a.world.elements)),band:shot.pane?hash(shot.pane):null,
    grip:point?[point.mode,round(point.d*1000),point.held,point.spent,w.pulses]:null,n,marks};
  return {notes,pixels:pixels.length?art.together(...pixels):null};
}
export function features(d){
  return d.marks.map(({through,count:c,all,projected,overHead})=>[through,c.head??0,(c.ear0??0)+(c.ear1??0),
    c['hand: '+d.hand]??0,c['way edge']??0,c['way edge inside']??0,all,projected,overHead?.mask??0]);
}
