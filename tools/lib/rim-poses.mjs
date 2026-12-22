// R597. Geometry-only preflight, not a browser or a playtest. Reconstruct
// the controller and actual glove, not a proxy box. Check the capture
// precision against the unmodified game first. Materials and the torch
// have no role in this dry fit. Final evidence comes from rim-live.mjs.
// Run from the original or isolated game: node tools/lib/rim-poses.mjs
// control|proposed|settle LEFT_DROP RIGHT_DROP SWING LOW HIGH
// For a two-file preflight RIM_XR points at the isolated src/xr. Read
// the unchanged world, navigation and all controller inputs from the root.
import * as T from 'three';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {surface,measure} from './rim-surface.mjs';
import {sha,hash} from './listener-walk.mjs';
import {load} from './cover-audit.mjs';

const eq=assert.deepEqual,settings=JSON.parse(read('data/hands.json'));
const xr=resolve(process.env.RIM_XR??'src/xr');
const source=read('src/world/hands.js','utf8'),hands=read(resolve(xr,'hands.js'),'utf8');
eq(sha(source),'54bc294d90b915f906a3aaadcc6ecdbd3fffb01d65bc294998f0997f8bef773a');
// Use the loaded bones and the complete game's own curl function. No
// substitutions in frame(), thumb angles, root transform or finger weights.
export async function skin(side){
  const bytes=read('public/'+settings[side].file);
  const {scene:root}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  const group=new T.Group();let mesh;
  root.traverse(obj=>{if(obj.isSkinnedMesh)mesh=obj;});assert(mesh);
  mesh.name='hand: '+side;
  const s=source.slice(source.indexOf('  group.name = `hand '),source.indexOf('\n}\n\n// both hands'));
  assert(s.includes('return { side, group, mesh, curl, state, triangles: fact.triangles };'));
  return Function('THREE','HANDS','side','root','group','mesh','Q','fact','"use strict";'+s)
    (T,settings,side,root,group,mesh,new T.Quaternion(),settings[side]);
}
async function setup(v){
  const {XR,handReach}=await import(pathToFileURL(resolve(xr,'numbers.js')));
  XR.hands.light=v.config.hand==='left'?'right':'left';
  const rig=new T.Group(),scene=new T.Group(),tablet=new T.Group(),group=new T.Group(),held=new T.Group();
  scene.add(rig,tablet,group);held.name='held thing';group.add(held);
  const pair={left:await skin('left'),right:await skin('right')};
  const state={focus:null,holding:-1,phase:'free',steps:0},item={...v.initial};
  const makers=[];makers[item.i]=item;
  const game={body:{makers,state,takeable:()=>-1},things:{group},tablet:{group:tablet},live:JSON.parse(read('config/rules.json'))};
  // Only replace the modules that would load the scene or fetch textures.
  // Keep the XR owner code verbatim. Never replace the file on disk.
  const fn=hands.slice(hands.indexOf('export function makeHands(')+7);
  assert(fn.startsWith('function makeHands('));
  let whole;
  // The drawing code queries the existing instance for its orientation.
  // Replay only the facts recorded from that instance in the game.
  const copyAt=code=>{eq(code,item.code);eq(whole.kind,'mugs');return whole;};
  const logic=Function('THREE','XR','handReach','loadHands','showCopy','placeCopy','turnCopy','copyAt',
    '"use strict";'+fn+'\nreturn makeHands;')(T,XR,handReach,async()=>pair,()=>false,()=>false,()=>false,copyAt);
  const hand=logic({rig,game});await hand.load();eq(hand.state.gloves,'on');
  const gl=pair.left.mesh;
  const local=world=>rig.worldToLocal(new T.Vector3(...world)).toArray();
  let previous;
  return (f,inGrip=false)=>{
    const {pad:{visual},rig:pose,thing}=f;
    whole=visual.whole;
    rig.position.set(pose.x,pose.y,pose.z);rig.rotation.set(0,pose.yaw*Math.PI/180,0);rig.updateMatrixWorld(true);
    Object.assign(state,{holding:thing.holding,phase:f.phase,steps:f.step,hidden:f.hidden});
    Object.assign(item,{x:thing.at[0],y:thing.at[1],z:thing.at[2],air:thing.air,broken:thing.broken});
    held.visible=state.holding===item.i;held.position.set(item.x,item.y+f.tall/2,item.z);
    const grip=local(f.gripWorld);
    const L={grip,gripLost:f.missing==='grip',pos:f.pos,turn:f.trace.rayTurn??[0,0,0,1]};
    const wish={hands:{left:L,right:null},curl:{left:{index:f.trigger,rest:f.squeeze}},pads:{},kept:null};
    if(L.gripLost)wish.kept={grip:previous,thing:item.i,steps:f.step};
    else previous=grip;
    hand.frame(wish,true,null);scene.updateMatrixWorld(true);
    const origin=hand.shapes.left.matrixWorld.toArray(),world=gl.matrixWorld.clone();
    assert(origin.slice(12,15).every((x,i)=>Math.abs(x-f.gripWorld[i])<5e-6));
    if(visual.anchor)assert(origin.every((x,i)=>Math.abs(x-visual.anchor[i])<5e-6));
    const inv=new T.Matrix4().fromArray(inGrip?origin:visual.whole.matrix).invert(),pt=new T.Vector3(),points=[];
    for(let i=0;i<gl.geometry.attributes.position.count;i++){
      gl.getVertexPosition(i,pt).applyMatrix4(world).applyMatrix4(inv);
      points.push(...pt.toArray().map(x=>Math.round(1e6*x)));
    }
    return {hand:v.config.hand,mesh:gl.name,scale:1e6,world:world.toArray(),points};
  };
}
// The live capture includes every vertex through the first 12 air steps.
// Replay the same frame calls offscreen for 42 steps, including the rest
// of the ease. Compare to a second hand that never held a mug, not to a
// hardcoded open pose: a few throws include a fresh squeeze for the locker.
// The later samples are reconstruction, not additional browser footage.
async function settle(dirs){
  eq(dirs.length,5);
  const count=42,records=[];
  const delta=(a,b)=>{
    eq(a.length,b.length);let sq=0;
    for(let i=0;i<a.length;i+=3)
      sq=Math.max(sq,(a[i]-b[i])**2+(a[i+1]-b[i+1])**2+(a[i+2]-b[i+2])**2);
    return +(Math.sqrt(sq)/1000).toFixed(5); // micrometres to millimetres
  };
  for(const dir of dirs){
    const {v,visit}=load(dir),log=v.visits[0].log;
    const release=log.findIndex(f=>f.thing.air);
    assert(release>0&&log.length>=release+count);
    const live=await setup(v),normal=await setup(v),validate=await setup(v);
    const series=[];let from,peak=0,checked=0;
    for(const [i,f] of log.slice(0,release+count).entries()){
      if(i<release&&f.thing.holding!==v.initial.i)continue;
      const g=live(f,true),copy=validate(f),sample=f.pad.visual.glove;
      if(i>=release-1&&i<release+12){
        eq([sample.mesh,sample.scale],[copy.mesh,copy.scale]);
        const distance=delta(copy.points,sample.points);
        assert(distance<=.005,v.config.name+' unverified pose at '+f.step+' error '+distance+' mm');
        peak=Math.max(peak,distance);checked++;
      }
      if(i>=release){
        eq([f.thing.holding,f.missing,f.n],[-1,null,1]);
        const neutral=normal(f,true);
        series.push([f.step,delta(from,g.points),delta(g.points,neutral.points),f.squeeze]);
      }
      from=g.points;
    }
    eq([series.length,checked],[count,13]);
    const last=series.findLastIndex(r=>r[2]>.005);
    assert(last>=0&&last<count-2,'no sustained return to neutral');
    const fixed=v.config.name.startsWith('tilt');
    if(fixed){
      assert(series.every((r,i)=>!i||r[2]<=series[i-1][2]+.005));
      eq(new Set(log.slice(release,release+count).map(f=>JSON.stringify([f.gripWorld,f.trace.rayTurn,f.squeeze,f.trigger]))).size,1);
    }
    const report={name:v.config.name,visit,checked,peak,first:series[0][1],neutralAt:series[last+1][0],
      neutralOn:last+2,largest:Math.max(...series.map(r=>r[1])),series};
    records.push(report);console.log('Motion replay',JSON.stringify(report));
  }
  console.log('Return verified',hash(records));
}
async function preflight(mode,dirs){
if(mode==='settle')return settle(dirs);
assert(['control','proposed'].includes(mode));eq(dirs.length,5);
const old=mode==='control';
eq(sha(hands)==='f1cd57fdb54711d4ea215b009cc5d1126a843b31fb0420b13c566c21f01dfdb5',old);
const model=surface(),reports=[];
for(const dir of dirs){
  const {v,visit}=load(dir),frame=await setup(v);
  const rows=v.visits[0].log,held=[],air=[],errors=[];
  for(const f of rows){
    if(!(f.thing.holding===30||f.thing.air&&air.length<12))continue;
    const g=frame(f),r=f.pad.visual.glove;
    if(old&&r){
      eq(g.points.length,r.points.length);
      const error=g.points.reduce((m,p,i)=>Math.max(m,Math.abs(p-r.points[i]*(1e6/r.scale))),0);
      errors.push([f.step,error]);
    }
    const m=measure(model,g);
    (f.thing.air?air:held).push({step:f.step,key:f.key,status:m.status,cup:m.cup,handle:m.handle,near:m.nearest});
  }
  const bad=held.filter(f=>f.status!=='close'),hits=air.filter(f=>f.status==='crosses');
  const record={visit,name:v.config.name,held:held.length,air:air.length,bad:bad.length,hits:hits.length,
    errors,detail:[bad[0]??held[0],hits[0]??null],signature:hash({held,air})};
  console.log('Dry route',JSON.stringify(record));
  if(old)assert(errors.every(([,e])=>e<=5),'reconstruction diverged from the measured hand');
  eq([held.length,air.length],[v.config.name.startsWith('tilt')?21:12,12]);
  reports.push(record);
}
if(old)assert(reports.every(r=>r.bad===r.held));
else assert(reports.every(r=>!r.bad&&!r.hits),'dry fit failed; do not accept the game');
console.log('Dry fit verified',mode,hash(reports));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  await preflight(process.argv[2],process.argv.slice(3));
