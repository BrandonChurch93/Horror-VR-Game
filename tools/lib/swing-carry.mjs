// R599: a sprint must not be a throw. Run from the game root:
//   node tools/lib/swing-carry.mjs
// No local recordings, browser, textures or network. Use the game's real
// skinned gloves, prop loader, copy lookup and XR hand pose. This checks
// transforms only; swing-contact checks the surfaces in recorded flights.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';

register('data:text/javascript,'+encodeURIComponent(
  'export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const source=name=>import(pathToFileURL(resolve('src/'+name+'.js')));
const [{makeHands},{XR},{loadProps},{loadHands},{copyAt,placeCopy,showCopy},{BODY_HZ:hz}]=await Promise.all(
  ['xr/hands','xr/numbers','world/props','world/hands','world/copies','core/time'].map(source));
const eq=assert.deepEqual,sha=b=>createHash('sha256').update(b).digest('hex');
const json=file=>JSON.parse(read(file)),rules=json('config/rules.json');
const {mugs}=json('data/props.json'),gloves=json('data/hands.json');
const [where]=mugs.place;
eq([where.code,XR.cups.code,XR.cups.on],['N31','N31',true]);

// Resolve only the three model requests. No replacements for the hand
// code, skeleton, grip fit, copy orientation or movement calculations.
async function models(){
  const base='https://fixture.invalid/',todo=new Map([mugs,gloves.left,gloves.right].map(p=>[base+p.file,p]));
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const p=todo.get(req.url);assert(p,req.url);todo.delete(req.url);
      const b=read('public/'+p.file);eq([b.length,sha(b)],[p.bytes,p.sha256]);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,params){Object.assign(this,params);}};
    proto.loadAsync=async()=>new T.Texture();
    const props=await loadProps({mugs},base),pair=await loadHands();
    eq(todo.size,0);eq(props.standIns,[]);eq(copyAt(where.code).kind,'mugs');
    return {props,pair};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;}
}
const {props,pair}=await models();
const scene=new T.Scene(),rig=new T.Group(),tablet=new T.Group(),group=new T.Group(),held=new T.Group();
held.name='held thing';group.add(held);scene.add(rig,tablet,group,props.group);
// The step-551 hold and the measured per-step swing, rounded to mm.
const start=new T.Vector3(21.220,1.260,38.980),delta=new T.Vector3(.050,.045,-.044);
const item={code:where.code,tall:.300,i:0},state={focus:null,phase:'free',holding:item.i,hidden:-1};
const game={body:{state,makers:[item]},live:rules,tablet:{group:tablet},things:{group}};
const hands=makeHands({game,rig});await hands.load();eq(hands.state.gloves,'on');
assert(showCopy(item.code));
const anchor=hands.shapes.left,skin=pair.left.mesh;
const mm=m=>+(1000*m).toFixed(5);
const near=(x,y)=>assert(Math.abs(x-y)<1e-9,x+' differs from '+y);
function sample(hand,yaw,dx,dz,speed,swing){
  // "left" in makeHands is the using hand; its shape is mirrored for
  // a player holding the flashlight in the left hand.
  XR.hands.light=hand==='right'?'left':'right';
  hands.reset();
  rig.rotation.set(0,yaw*Math.PI/180,0);
  const trace=[];
  for(let k=0;k<=4;k++){
    const distance=k*speed/hz;
    rig.position.set(21.340+dx*distance,0,38.649+dz*distance);
    rig.updateMatrixWorld(true);
    const point=start.clone().addScaledVector(delta,swing?k:0);
    point.x+=dx*distance;point.z+=dz*distance;
    const grip=rig.worldToLocal(point.clone()).toArray();
    state.steps=551+k;
    Object.assign(item,{x:point.x,y:point.y-item.tall,z:point.z});
    held.position.set(item.x,item.y+item.tall/2,item.z);
    assert(placeCopy(item.code,item.x,item.y,item.z));
    hands.frame({hands:{left:{grip,turn:[0,0,0,1]},right:null},curl:{left:{index:0,rest:1}}},true,null);
    scene.updateMatrixWorld(true);
    assert(anchor.visible&&pair.left.group.visible&&skin.isSkinnedMesh);
    eq(hands.state.holding,item.i);
    hands.state.heldAt.forEach((x,i)=>near(x,point.getComponent(i)));
    const pose=new T.Matrix4().copy(anchor.matrixWorld).invert().multiply(skin.matrixWorld);
    trace.push(pose);
  }
  return trace;
}
const steps=trace=>trace.slice(1).map((m,i)=>mm(new T.Vector3().setFromMatrixPosition(m)
  .distanceTo(new T.Vector3().setFromMatrixPosition(trace[i]))));
const same=(a,b)=>a.forEach((m,i)=>m.elements.forEach((x,j)=>near(x,b[i].elements[j])));
const paces=['sneak','walk','run'],axes=[[1,0],[-1,0],[0,1],[0,-1]];
const rows=[],before=XR.hands.light;
try{
  for(const hand of ['right','left'])for(const yaw of [270,90]){
    const rest=sample(hand,yaw,0,0,0,false),swing=sample(hand,yaw,0,0,0,true);
    eq(steps(rest),[0,0,0,0]);
    // Sensitivity check: a disabled fit or an ignored hand movement
    // must not pass just because the moving and still controls agree.
    if(hand==='right'){
      if(yaw===270)assert(steps(swing).slice(0,3).every(n=>n>0&&n<mm(delta.length())));
      else eq(steps(swing),[0,0,0,0]);
    }
    for(const pace of paces)for(const [dx,dz] of axes){
      const speed=rules.player[pace];assert(speed>0);
      const walk=sample(hand,yaw,dx,dz,speed,false),toss=sample(hand,yaw,dx,dz,speed,true);
      same(walk,rest);same(toss,swing);
      rows.push({hand,yaw,pace,speed,dx,dz,fixed:steps(walk),swing:steps(toss)});
    }
    console.log('Carry control',JSON.stringify({hand,yaw,fixed:steps(rest),swing:steps(swing)}));
  }
}finally{XR.hands.light=before;hands.reset();}
eq(rows.length,48);
console.log('Carry verified',rows.length,'fixed and',rows.length,'moving',sha(JSON.stringify({hz,rows})));
