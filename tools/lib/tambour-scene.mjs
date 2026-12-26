// R736. Two opaque scenes at the same submitted pose. Never omit a
// mesh just because it has no name, or include a hidden or zero-sized
// instance. Snapshot the skinned hands and all visible actors.
import assert from 'node:assert/strict';
import * as T from 'three';
import {shell,buildBay} from './tambour-bay.mjs';
import {rules} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,V=()=>new T.Vector3(),M=()=>new T.Matrix4();
export const parts=['body','lower neck','upper neck','head','jaw','maw','stalk','bulb','arm 0','arm 1','leg 0','leg 1'];
const boxes='night things: boxes';
const low=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5));
const centre=(a,b)=>a.clone().lerp(b,.5);
const corners=name=>name==='hand: left'||name==='hand: right'||name==='torch';

// The cache is local to a visit. Keys include instance index, all 16
// transform values, geometry identity, and the complete bone palette.
// Do not reuse a pose if the shape, pose or morph weights can change.
function batches(){
  const cache=new WeakMap();
  return function batch(mesh,world,name,id=-1){
    let byIndex=cache.get(mesh);
    if(!byIndex){byIndex=new Map();cache.set(mesh,byIndex);}
    const old=byIndex.get(id),g=mesh.geometry,ix=g.index,skin=mesh.isSkinnedMesh;
    if(skin)mesh.skeleton.update();
    const joints=skin?mesh.skeleton.bones.flatMap(b=>b.matrixWorld.elements):null;
    if(old&&old.name===name&&old.world.equals(world)&&old.g===g&&!mesh.morphTargetInfluences&&
       (!skin||old.joints.every((q,j)=>q===joints[j])&&old.bind.equals(mesh.bindMatrixInverse)))return old;
    eq([g.drawRange.start,g.drawRange.count],[0,Infinity]);
    const pos=Array.from({length:g.attributes.position.count},(_,j)=>mesh.getVertexPosition(j,V()).applyMatrix4(world));
    const box=new T.Box3().setFromPoints(pos),faces=[],len=ix?.count??pos.length;
    assert(len%3===0&&!box.isEmpty());
    const pick=j=>pos[ix?ix.getX(j):j],flip=world.determinant()<0;
    for(let j=0;j<len;j+=3){
      const tri=[pick(j),pick(j+(flip?2:1)),pick(j+(flip?1:2))];
      const index=j/3,tag=name==='staff_metal'&&mesh.name==='staff_metal'&&mesh.userData.control?
        index===214||index===215?'plate':index===164||index===165?'cabinet':name:name;
      faces.push({tri,name:tag});
    }
    const record={name,world:world.clone(),g,joints,bind:skin?mesh.bindMatrixInverse.clone():null,faces,box};
    byIndex.set(id,record);return record;
  };
}

// Identify the three marker pieces from their positions, dimensions,
// colour and emission, not by assuming fixed indices in an instance list.
function isFrame(mesh,i,w){
  if(mesh.name!==boxes)return false;
  const at=V().setFromMatrixPosition(w);
  if(at.z<.99999||at.z>1.00001)return false;
  const k=[[48.8,.95],[49.6,.95],[49.2,1.9]].findIndex(([x,y])=>Math.abs(at.x-x)<1e-5&&Math.abs(at.y-y)<1e-5);
  if(k===-1)return false;
  const color=new T.Color();mesh.getColorAt(i,color);
  eq([V().setFromMatrixScale(w).toArray().map(v=>+v.toFixed(4)),color.getHexString(),mesh.geometry.attributes.glow.getX(i)],
    [k===2?[.86,.06,.06]:[.06,1.9,.06],'2f5a3a',.25]);
  return true;
}
export function openRoom(hand,version='C'){
  const bay=buildBay(hand,version),batch=batches();
  let clipped,metal,stock,original;
  function snapshot(ctx){
    const {scene,cameras,rig,state}=ctx,now=bay.advance(ctx);
    const cast=[],actor=[],old=[],add=[],rest=[],hands=[],unknown=[];
    const total={marker:0,control:0,other:0,anon:0};
    rig.root.traverse(o=>{if(o.isMesh)cast.push(o);});
    eq(cast.length,parts.length);
    assert(cast[3]===rig.head&&cast[7].parent===rig.stalk&&cast[7].material.isMeshBasicMaterial);
    function collect(o,i,w){
      if(!w.determinant())return;
      const j=cast.indexOf(o),marker=isFrame(o,i,w);
      let name=j>=0?parts[j]:o.name;
      if(name==='staff_metal'){
        if(!clipped){
          metal=o;clipped=shell(o,version);original=o.geometry.index.array.slice();
          stock=o.clone(false);stock.userData.control=true;
        }
        assert(o===metal&&clipped.matrixWorld.equals(w));
        old.push(batch(stock,w,name));add.push(batch(clipped,w,name));total.control++;
        return;
      }
      if(!name){name='unnamed / '+(o.parent.name||o.geometry.type);total.anon++;unknown.push(name);}
      if(name==='copies: torch metal')name='torch';
      // The glove meshes keep their role names across hand swaps.
      // xr/hands.js mirrors both shapes, not the torch or the tablet.
      if(hand==='right'&&name.startsWith('hand: '))name=name==='hand: left'?'hand: right':'hand: left';
      const set=batch(o,w,marker?'marker':name,i);
      if(j>=0)actor.push(set);
      else if(marker){old.push(set);total.marker++;}
      else if(['way panel','way edge'].includes(name)&&state.way.drawn?.code==='H6')old.push(set);
      else {rest.push(set);total.other++;if(corners(name))hands.push(set);}
    }
    const wm=M();
    scene.traverseVisible(o=>{
      if(!o.isMesh||!o.material.visible||!o.material.depthWrite||o.isInstancedMesh&&!o.count)return;
      const m=o.material;
      assert(!Array.isArray(m)&&m.side===T.FrontSide&&m.depthTest&&!m.transparent&&m.opacity===1&&
        m.alphaTest===0&&!m.polygonOffset&&!m.displacementMap,'unsupported surface '+o.name);
      if(o.isInstancedMesh){
        for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);collect(o,i,wm.premultiply(o.matrixWorld));}
      }else collect(o,-1,o.matrixWorld);
    });
    assert(total.control===1&&[0,3].includes(total.marker));
    eq(hands.map(x=>x.name).sort(),['hand: left','hand: right','torch']);
    if(actor.length)eq(actor.map(x=>x.name),parts);
    const trial=bay.solids.map(m=>batch(m,m.matrixWorld,m.name));
    add.push(...trial);
    const lenses=cameras.map((cam,i)=>{
      eq([cam.name,cam.viewport.toArray()],[i?'right':'left',[i*640,0,640,640]]);
      return {view:cam.matrixWorld.toArray(),proj:cam.projectionMatrix.toArray().map(Math.fround)};
    });
    const eyes=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
    assert(Math.abs(eyes[0].distanceTo(eyes[1])-.063)<1e-6);
    const at=centre(...eyes);
    return {now,total,old,add,rest,actor,hands,trial,unknown,lenses,at,eyes,bay};
  }
  function intact(){
    eq(metal.geometry.index.array,original);
    const removed=version==='A'?12:14;
    eq(clipped.geometry.index.count,metal.geometry.index.count-3*removed);
    return {removed,built:bay.solids.length,events:bay.events};
  }
  return {snapshot,intact};
}

const unit=low.clone().expandByScalar(-1e-8);
function crosses(batch,block){
  if(!batch.box.intersectsBox(block.box))return false;
  const t=new T.Triangle(),inv=block.inv;
  for(const {tri} of batch.faces){
    t.set(...tri);
    if(inv){t.a.applyMatrix4(inv);t.b.applyMatrix4(inv);t.c.applyMatrix4(inv);}
    if((inv?unit:block.box).intersectsTriangle(t))return true;
  }
  return false;
}
const clearance=(o,p)=>o.box.distanceToPoint(p);
// Intersections of the actual triangles with solid metal volumes.
// Test each part, even if it projects into neither eye. Hand/handle
// contact is explicit. AABB clearance is a lower bound for the lever.
export function contact({trial,bay,actor,hands,at,eyes}){
  const touches=new Set(),hits=new Set(),collisions=new Set(),pairs=new Set();
  const stock=bay.occupied.map(([name,box])=>({name,box}));
  const pieces=trial.map((q,j)=>({...q,inv:q.world.clone().invert(),
    actuator:bay.hardware.includes(bay.solids[j]),moving:bay.moving.includes(bay.solids[j])}));
  const guards=[...stock,...pieces];
  let eye=Infinity,face=Infinity,body=Infinity;
  const R=rules.hand.body;
  const near=new T.Vector3(),test=new T.Triangle();
  for(const part of guards){
    eye=Math.min(eye,...eyes.map(p=>clearance(part,p)));
    if(part.box.min.y<at.y&&part.box.max.y>.03){
      const {x,z}=at,{min:a,max:b}=part.box;
      body=Math.min(body,Math.max(x-b.x,a.x-x,z-b.z,a.z-z)-R);
    }
    for(const q of hands)if(crosses(q,part)){
      const grip=['pull','push'].includes(part.name)&&q.name==='hand: '+bay.hand;
      (grip?touches:hits).add(q.name+' / '+part.name);
    }
    for(const q of actor)if(crosses(q,part))collisions.add(q.name+' / '+part.name);
    if(part.actuator)continue;
    for(const piece of pieces)if(piece.actuator||piece.moving){
      if(part.moving&&!piece.actuator)continue;
      if(piece.box.intersectsBox(part.box)&&crosses(piece,part))pairs.add(piece.name+' / '+part.name);
    }
  }
  for(const q of actor){
    if(q.box.max.y>0&&q.box.min.y<-.00001)collisions.add(q.name+' / floor');
    if(q.box.max.y<0)collisions.add(q.name+' / under floor');
    if(q.box.min.z<.15)collisions.add(q.name+' / beyond north plaster');
    if(q.box.distanceToPoint(at)>face)continue;
    for(const {tri} of q.faces){
      test.set(...tri).closestPointToPoint(at,near);
      face=Math.min(face,near.distanceTo(at));
    }
  }
  assert(eye>=0&&Number.isFinite(body));
  return {eye,body,face,hits:[...hits],touches:[...touches],collisions:[...collisions],pairs:[...pairs]};
}
