// R736. A separate, to-scale test assembly. The loaded room, its
// materials, game state and controller targets must stay untouched.
// Dimensions in metres. +z points into Staff, x to the east, y up.
import assert from 'node:assert/strict';
import * as T from 'three';
import {map,hz,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const spot=map.hides.find(h=>h.code==='H6');
const row=map.furn.find(o=>o.id===spot.obj);
const {x:X,y:Z,ey:out}=spot,{x0,x1,y0,h}=row;
const W=XR.way,I=W.inside;
eq([spot.obj,X,Z,out,x0,x1,y0,row.y1,h,hz],['staff_lockers',49.2,.55,1.45,46.8,49.6,.2,.9,1.9,60]);
eq([W.pull,W.aside,W.high,W.bar.long,W.bar.thick,I.far,I.under,I.aside,I.push,rules.hand.eye],
  [.2,.18,1.05,.24,.035,.35,.3,.15,.15,1.62]);
const west=X-.4,front=row.y1-.02;
const rounded=v=>v.toArray().map(x=>+x.toFixed(4));
const stamp=(a,b)=>[...rounded(a),...rounded(b)];
const box=new T.BoxGeometry(),ink=new T.MeshBasicMaterial({color:0x4b687c});
const ramp=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));
const V=(...p)=>new T.Vector3(...p);
const dims=(a,b)=>new T.Box3(V(...a),V(...b));
export const track=.812;

// Preserve every index and vertex attribute on the five other plates
// and the row's top and outer sides. Replace the two triangles
// spanning the WHOLE row with a narrower closed front plus a reveal.
// Remove all four old edges as well as the face of the H6 plate.
// B and C also re-skin the back: a recessed tray inside H6 only.
export function shell(mesh,version='C'){
  const g=mesh.geometry,ix=g.index,keep=[],removed=[],oldFace=new T.Box3(),skin=new T.Box3(),rear=new T.Box3();
  eq([mesh.name,mesh.material.side,g.groups.length,g.drawRange.start,g.drawRange.count],
    ['staff_metal',T.FrontSide,0,0,Infinity]);
  const corners=i=>[0,1,2].map(j=>mesh.getVertexPosition(ix.getX(i*3+j),V()).applyMatrix4(mesh.matrixWorld));
  for(let i=0;i<ix.count/3;i++){
    if(version!=='A'&&(i===162||i===163)){
      const q=corners(i);for(const p of q)rear.expandByPoint(p);
      assert(new T.Triangle(...q).getNormal(V()).z<-.9999);
      removed.push(i);
    }else if(i===164||i===165||i>=206&&i<=215){
      const q=corners(i),slab=i>=206;
      for(const p of q)(slab?skin:oldFace).expandByPoint(p);
      if(!slab||i>=214)assert(new T.Triangle(...q).getNormal(V()).z>.9999);
      removed.push(i);
    }else keep.push(ix.getX(i*3),ix.getX(i*3+1),ix.getX(i*3+2));
  }
  eq(stamp(oldFace.min,oldFace.max),[46.8,0,.88,49.6,1.9,.88]);
  eq(stamp(skin.min,skin.max),[48.81,.1,.88,49.59,1.86,.9]);
  if(version!=='A')eq(stamp(rear.min,rear.max),[46.8,0,.2,49.6,1.9,.2]);
  eq(removed,[...(version==='A'?[]:[162,163]),164,165,206,207,208,209,210,211,212,213,214,215]);
  const copy=mesh.clone(false);
  copy.geometry=g.clone();copy.geometry.setIndex(keep);
  copy.matrixAutoUpdate=false;copy.matrix.copy(mesh.matrixWorld);copy.updateMatrixWorld(true);
  eq(copy.geometry.index.count,ix.count-3*removed.length);
  return copy;
}

// Each trial piece is a closed six-sided solid, not a mask. There
// are two pierced bands for fingers and a third opening at eye level.
// The full plate rides OUTSIDE the five doors and INSIDE the marker.
export function buildBay(hand,version='C'){
  assert(['left','right'].includes(hand));
  assert(['A','B','C'].includes(version));
  const flush=version!=='A',hinged=version==='C';
  const sign=hand==='left'?1:-1,outer=sign*W.aside,inner=sign*I.aside;
  const frame=new T.Group(),leaf=new T.Group(),fixed=[],moving=[],hardware=[];
  frame.name='Staff / H6';leaf.name='H6 / carriage';frame.add(leaf);
  const block=(set,name,x,y,a,u,v,b)=>{
    assert(u>x&&v>y&&b>a,name);
    const m=new T.Mesh(box,ink);m.name=name;
    m.scale.set(u-x,v-y,b-a);
    m.position.set((x+u)/2,(y+v)/2,(a+b)/2);
    (set===fixed?frame:leaf).add(m);set.push(m);return m;
  };
  const wall=(name,...a)=>block(fixed,name,...a);
  wall('row front',x0,0,front-.006,west,h,front);
  wall('west return',west,0,y0,west+.012,h,front);
  wall('east return',x1-.012,0,y0,x1,h,front);
  if(!flush)wall('rear return',west+.012,0,y0,x1-.012,h,y0+.012);
  else {
    // The exported north plaster is at z=.15 above its skirting.
    // Keep the full west back, and step the inside only to .178 at
    // wrist height. The cassette is closed on every side and clears
    // the wall by 16 mm. No change to the rig, its turn or the hands.
    const start=1.12,top=1.41,L=X-.338,R=X+.338;
    wall('row back',x0,0,y0,west,h,y0+.006);
    wall('rear return',west+.012,0,y0,x1-.012,start,y0+.012);
    wall('rear return',west+.012,top,y0,x1-.012,h,y0+.012);
    wall('rear return',west+.012,start,y0,L,top,y0+.012);
    wall('rear return',R,start,y0,x1-.012,top,y0+.012);
    wall('tray',L,start,.166,R,top,.178);
    for(const a of [L-.012,R])wall('tray side',a,start,.166,a+.012,top,y0);
    for(const a of [start-.012,top])wall('tray lip',L-.012,a,.166,R+.012,a+.012,y0);
  }
  for(const [a,b,label] of [[0,.028,'foot'],[1.872,h,'crown']]){
    wall(label,west+.012,a,y0+.012,x1-.012,b,front);
    wall('runner',west-track,a,.902,x1,b,.965);
  }
  // Keep a real, continuous jamb on both sides. In the control, the
  // three temporary green boxes disappear while the guard is hidden.
  for(const s of [-1,1])wall('post',X+s*.4-.03,0,.97,X+s*.4+.03,1.87,1.03);
  wall('crossbar',X-.43,1.87,.97,X+.43,1.93,1.03);
  const plate=(a,b,lo,hi)=>block(moving,'shutter',X+a,lo,.914,X+b,hi,.928);
  // Both ends support each horizontal rail. In B the exit hand can
  // cross the centre in the upper slot; the pull keeps its centre web.
  const low=flush?1.136:1.164,high=low+.02;
  for(const [a,b] of [[.028,.956],[low,high],[1.456,1.472],[1.843,1.872]])plate(-.4,.4,a,b);
  for(const [lo,hi,gap] of [[.956,low,.264],[high,1.456,flush?.332:.276],[1.472,1.843,.357]]){
    plate(-.4,-gap,lo,hi);plate(gap,.4,lo,hi);
    if(lo<1.472&&(!flush||lo===.956))plate(-.048,.048,lo,hi);
  }
  const bar=(name,x,y,depth)=>{
    const r=W.bar.thick/2,l=W.bar.long/2;
    return block(hardware,name,X+x-r,y-l,depth-r,X+x+r,y+l,depth+r);
  };
  const take=bar('pull',-outer,W.high,1),push=bar('push',inner,rules.hand.eye-I.under,Z+I.far);
  const link=block(hardware,'lever',X-.18,.932,.994,X+.18,.944,1.006);
  const peg=block(hardware,'pivot',X+outer-.009,.929,.928,X+outer+.009,.947,1);
  const rod=block(hardware,'ram',X+inner-.009,1.435,.899,X+inner+.009,1.452,.968);
  block(hardware,'guide',X+inner-.014,1.448,.928,X+inner+.014,1.464,.967);
  const pos=o=>o.getWorldPosition(V()).toArray();
  const solids=[...fixed,...moving,...hardware];
  let start=null,end=null,last=-1,lastTravel=0,d0=0;
  const events=[];
  function advance({state:s,age}){
    const k=s.game.steps+(age??0),phase=s.game.phase,c=s.way.cur;
    assert(k>last);
    const signal=c?.code==='H6'&&c.open&&c.held&&c.spent;
    if(start===null&&signal){
      start=k;d0=c.d;end=null;
      eq([c.need,c.d],[c.mode==='in'?W.pull:I.push,c.need]);events.push([k,c.mode]);
    }
    if(start!==null&&end===null&&['hidden','free'].includes(phase)&&
       (phase==='hidden')===(events.at(-1)[1]==='in'))end=k;
    // A spring latch releases only on use. A short pull can move the
    // catch but not the steel. The slide is driven by elapsed ticks,
    // including during the catch when the night itself has stopped.
    const active=start!==null?events.at(-1)[1]:null;
    // B nests the catches between the .9 doors and .97 post BEFORE
    // the side travel starts. On exit the free hand and the torch
    // go through the slot first. Travel still clears the body's path.
    const delay=!flush?5:active==='out'?(hinged?8:14):3;
    const run=!flush?15:active==='out'&&!hinged?12:14;
    const since=start===null?0:k-start,opening=start===null?0:ramp((since-delay)/run);
    const closing=end===null?0:ramp((k-end-2)/18);
    const travel=track*opening*(1-closing);
    const stroke=mode=>active===mode?d0*(1-ramp(since/(flush?3:5))):
      start===null&&c?.code==='H6'&&c.mode===mode?c.d:0;
    const a=stroke('in'),b=stroke('out'),stow=flush?
      ramp(since/3)*(end===null?1:1-ramp((k-end-20)/4)):opening*(1-closing);
    const width=2*W.aside,dx=sign*Math.sqrt(width*width-a*a),base=1-.05*stow;
    leaf.position.x=-travel;
    take.position.set(X+outer-dx,W.high,base+a);
    push.position.z=Z+I.far+.048*stow+b;
    // C: after the push returns, fold it toward the centre on its
    // existing ram. Keep the hinge attached through the entire arc,
    // then park the whole carriage beside the five shut doors.
    if(hinged){
      const fold=active==='out'?ramp((since-3)/4)*stow:0;
      const theta=-sign*fold*Math.PI/2,d=.115,pin=rules.hand.eye-I.under+d;
      push.rotation.z=theta;
      push.position.x=X+inner+d*Math.sin(theta);
      push.position.y=pin-d*Math.cos(theta);
      assert(Math.abs(push.position.x-d*Math.sin(theta)-(X+inner))<1e-8);
      assert(Math.abs(push.position.y+d*Math.cos(theta)-pin)<1e-8);
      if(travel>0&&active==='out')eq(fold,1);
    }
    peg.scale.z=base-.928;peg.position.z=(base+.928)/2;
    link.rotation.y=Math.atan2(-a,-dx);
    link.position.x=X+outer-dx/2;link.position.z=base+a/2;
    rod.scale.z=Math.abs(push.position.z-.955)+.012;rod.position.z=(push.position.z+.955)/2;
    frame.updateMatrixWorld(true);
    if(c?.code==='H6'&&c.held&&(!active||!since)){
      const at=pos(c.mode==='in'?take:push);
      assert(V(...at).distanceTo(V(...c.handle))<1e-7,JSON.stringify([k,at,c.handle]));
    }
    assert(Math.abs(travel-lastTravel)<=(flush?.102:.082)*(k-last)+1e-9);
    last=k;lastTravel=travel;
    if(closing===1&&stow===0){start=end=null;}
    return {k,travel,pull:pos(take),push:pos(push),active};
  }
  const occupied=[
    ['other bays',dims([x0,0,y0],[west,h,front])],
    ...Array.from({length:5},(_,i)=>['other doors',dims([x0+i*.4+.01,.1,front],[x0+(i+1)*.4-.01,1.86,row.y1])])
  ];
  return {advance,events,fixed,moving,hardware,frame,solids,occupied,hand,version};
}
