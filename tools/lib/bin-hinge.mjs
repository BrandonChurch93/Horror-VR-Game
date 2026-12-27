// R785. Follow the swinging H23 grip with either controller and compare
// it to pulling straight. Compare actual skinned faces, not a hand box.
// node tools/lib/bin-hinge.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {grip} from './bin-route.mjs';
import {replay} from './bin-check.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a),mm=d=>Math.round(d*1e6)/1e3+0;
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' versus '+b);
const unit=new T.Box3(V(-.5,-.5,-.5),V(.5,.5,.5)),W=XR.way;
const pivot=V(...grip).sub(V(2*W.aside,0,0));
const missed=[3278,3279,3280,3281,3282];

// A hit says that the triangle intersects the volume, not that the grip
// looks natural. In particular, a hit on the door can mean clipping.
function touch(mesh,edge,leaf){
  eq(mesh.isSkinnedMesh,true);
  for(const o of [mesh,edge,leaf]){
    for(let a=o;a;a=a.parent)assert(a.visible);
    assert(o.material.visible&&Math.abs(o.matrixWorld.determinant())>1e-10);
  }
  const {index,attributes:{position}}=mesh.geometry;
  mesh.skeleton.update();
  const points=Array.from({length:position.count},(_,i)=>mesh.getVertexPosition(i,V()).applyMatrix4(mesh.matrixWorld));
  const triangle=new T.Triangle();
  return [edge,leaf].map(o=>{
    eq(o.geometry.type,'BoxGeometry');
    const local=o.matrixWorld.clone().invert(),p=points.map(v=>v.clone().applyMatrix4(local));
    let count=0;
    for(let i=0;i<index.count;i+=3){
      triangle.set(p[index.getX(i)],p[index.getX(i+1)],p[index.getX(i+2)]);
      if(unit.intersectsTriangle(triangle))count++;
    }
    return count;
  });
}

async function trace(pool,hand,when,pull,arc){
  const poses=[],drive=[];
  const play=await replay(pool,hand,[when,'walk',pull,arc],(q,r)=>{
    const {b,scene,way,row,state}=q,{grab, pull:end}=r.marks;
    const k=b.steps;
    // Compare the actual readback, keeping all head, stick, button, time,
    // flashlight and wrist samples. Remove only the active grip position.
    const other=structuredClone(row);
    if(k>grab&&k<end+16)delete other[hand].pos;
    drive.push(other);
    if(k<grab||k>end+1)return;
    const {cur,drawn,pulses,bar,panel}=way.state(),held=k<=end;
    const d=(k<=end? k===end?pull:199*T.MathUtils.smoothstep(k-grab,0,12):pull)/1000;
    eq([cur.code,cur.held,pulses],['H23',held,Number(k>=end&&pull===200)]);
    eq(cur,drawn);near(cur.d,d-(held?0:W.pull/(hz*W.back)));
    eq(bar,cur.handle);near(panel.wide,2*W.aside);
    const edge=scene.getObjectByName('way edge'),leaf=scene.getObjectByName('way panel');
    eq(edge.scale.toArray(),[W.bar.thick,W.bar.long,W.bar.thick]);
    eq(leaf.scale.toArray(),[2*W.aside,W.leaf.tall,W.leaf.thick]);
    const point=edge.getWorldPosition(V()),handle=V(...bar);
    near(point.distanceTo(handle),0);
    near(leaf.localToWorld(V(-.5,0,0)).distanceTo(pivot),0);
    near(leaf.localToWorld(V(.5,0,0)).distanceTo(handle),0);
    if(!held)return;
    const anchor=V(...state.hand),gap=anchor.distanceTo(handle);
    near(anchor.distanceTo(V(...b.hand)),0);
    if(arc)near(gap,0);else near(anchor.x,grip[0]);
    // The logical left mesh is mirrored by the game when the light swaps.
    const glove=scene.getObjectByName('hand: left');
    eq(Math.sign(glove.matrixWorld.determinant()),hand==='left'?1:-1);
    poses.push([k,mm(cur.d),mm(gap),...touch(glove,edge,leaf)]);
  });
  eq(poses.length,14);
  eq(poses.map(a=>a[0]),Array.from({length:14},(_,i)=>3269+i));
  return {play,poses,drive:hash(drive)};
}

// Negative controls: a successful use pulse is not continuous contact.
// A curved pull repairs the tracking gap but still crosses the leaf.
// Keep these two defects visible if the game or either model changes.
function contacts({hand,pull,straight,arc}){
  const left=hand==='left',short=pull===199;
  eq(straight.misses,left?[]:missed);
  eq([straight.onBar,straight.onLeaf],left?[14,14]:[9,7]);
  eq(straight.last,[3282,pull,short?60.002:60.667,...(left?[short?107:105,27]:[0,0])]);
  eq([arc.onBar,arc.onLeaf,arc.misses],[14,14,[]]);
  eq(arc.last,[3282,pull,0,264,left?(short?718:716):53]);
}

export async function hinge(){
  const pool=await prepare('N29',true,{rest:true}),rows=[];
  for(const hand of ['left','right']){
    for(const [when,pull] of [['early',200],['late',200],['early',199]]){
      const a=await trace(pool,hand,when,pull,false),b=await trace(pool,hand,when,pull,true);
      eq(a.drive,b.drive);
      for(const k of ['rules','body','ear','outcome','doors','approach','steps','frames','matrices','states'])
        eq(a.play[k],b.play[k],k);
      for(const k of ['inputs','transfer','outgoing','display'])assert(a.play[k]!==b.play[k],k);
      eq(a.poses[0],b.poses[0]);
      eq(a.poses.map(p=>p[1]),b.poses.map(p=>p[1]));
      const measure=({poses})=>({
        last:poses.at(-1),onBar:poses.filter(p=>p[3]>0).length,
        onLeaf:poses.filter(p=>p[4]>0).length,misses:poses.filter(p=>!p[3]).map(p=>p[0]),poses:hash(poses)
      });
      const row={hand,when,pull,straight:measure(a),arc:measure(b),drive:a.drive,
        inputs:[a.play.inputs,b.play.inputs],result:a.play.outcome,plays:[hash(a.play),hash(b.play)]};
      contacts(row);
      if(when==='late'){
        const early=rows.at(-1);
        eq([early.hand,early.when,early.pull],[hand,'early',pull]);
        eq(early.straight,row.straight);eq(early.arc,row.arc);
        assert(early.result.hide&&!early.result.catch&&!row.result.hide&&row.result.catch);
      }
      console.log('Hands',hash(row),JSON.stringify(row));rows.push(row);
    }
  }
  console.log('Arc',hash(rows),rows.length);
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await hinge();
