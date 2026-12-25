// R705. Re-pose both shipped gloves and the physical torch. Unlike
// ordinary play the *beam* during a catch is not attached to the lamp.
// Derive it from neither the head nor the beam. See src/xr/hands.js.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {sha} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
const eq=assert.deepStrictEqual,L=XR.torch;
const hands=JSON.parse(read('data/hands.json')),lamp=JSON.parse(read('data/props.json')).torch;
const V=(...a)=>new T.Vector3(...a);
function asset(f){
  const b=read('public/'+f.file);eq([b.length,sha(b)],[f.bytes,f.sha256]);return b;
}
export async function gloves(){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  const {loadHands,handsSet}=await import('../../src/world/hands.js');
  const base='https://fixture.invalid/',todo=new Map([hands.left,hands.right].map(h=>[base+h.file,h]));
  const {fetch,ProgressEvent}=globalThis,tex=T.TextureLoader.prototype,load=tex.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const f=todo.get(req.url);assert(f,req.url);todo.delete(req.url);
      return new Response(asset(f));
    };
    globalThis.ProgressEvent??=class{constructor(type,p){Object.assign(this,p);}};
    tex.loadAsync=async()=>new T.Texture();
    handsSet({base});
    const pair=await loadHands();eq(todo.size,0);
    const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(asset(lamp)).buffer,'');
    const parts=[];scene.traverse(o=>{if(o.isMesh)parts.push(o);});eq(parts.length,1);
    return {...pair,light:scene,metal:parts[0]};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;tex.loadAsync=load;}
}
export function handsAt(r,pool){
  const {fit,rig,controls}=r;
  eq([r.light,r.gloves,fit.leftShown,fit.rightShown,fit.rest.left,fit.rest.right],['right','gloves',true,true,0,0]);
  const turn=new T.Quaternion().setFromAxisAngle(V(0,1,0),rig.yaw*Math.PI/180);
  const rotation=k=>turn.clone().multiply(new T.Quaternion(...controls[k].rot));
  const world=k=>V(...fit.inRig[k]).applyQuaternion(turn).add(V(rig.x,rig.y,rig.z));
  const beam=rotation('right'),origin=V(...fit.rightAt),left=V(...r.hand);
  assert(origin.distanceTo(world('right'))<2e-6&&left.distanceTo(world('left'))<2e-6);
  const foot=V(0,-L.up,L.ahead).applyQuaternion(beam).add(origin);
  const fist=foot.clone().sub(V(...L.inHand).applyQuaternion(beam));
  function pose(o,point,q){
    o.position.copy(point);o.quaternion.copy(q);o.updateMatrixWorld(true);
  }
  function glove(side,point,q){
    const {group,curl,mesh}=pool[side],[i,j]=fit.curls[side];
    curl(i,j,side==='right'?L.thumb:j);pose(group,point,q);mesh.skeleton.update();
    const g=mesh.geometry,vertices=Array.from({length:g.attributes.position.count},(_,i)=>
      mesh.getVertexPosition(i,V()).applyMatrix4(mesh.matrixWorld));
    const rows=[];
    for(let j=0;j<g.index.count;j+=3){
      const p=[0,1,2].map(k=>vertices[g.index.getX(j+k)]);
      rows.push({t:new T.Triangle(...p),box:new T.Box3().setFromPoints(p),name:side});
    }
    eq(rows.length,hands[side].triangles);
    let low=Math.min(...vertices.map(v=>v.y));
    // The game's readout also bounds its unused fallback torch.
    // Reproduce it for validation, never as a collision primitive.
    if(side==='right'){
      const proxy=new T.Group(),head=new T.Mesh(new T.CylinderGeometry(.024,.020,.070,12));
      const handle=new T.Mesh(new T.CylinderGeometry(.017,.017,.130,12));
      head.rotation.x=Math.PI/2;head.position.z=.035;handle.position.set(0,-.075,.05);
      proxy.add(head,handle);pose(proxy,origin,beam);
      low=Math.min(low,new T.Box3().setFromObject(proxy,true).min.y);
      for(const m of [head,handle]){m.geometry.dispose();m.material.dispose();}
    }
    assert(Math.abs(low-fit.lowest[side])<2e-6,side+' '+low+' vs '+fit.lowest[side]);
    return rows;
  }
  pose(pool.light,foot,new T.Quaternion().setFromEuler(new T.Euler().setFromQuaternion(beam,'YXZ')));
  return {left:glove('left',left,rotation('left')),right:glove('right',fist,beam),
    lamp:triangles(pool.metal,pool.metal.matrixWorld,'lamp')};
}
