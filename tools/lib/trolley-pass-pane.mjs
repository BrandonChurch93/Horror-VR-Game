// R603 / R604. Project one vertical line, not a creature. The first
// pair of eyes uses the pose of the player. The second asks what a
// quarter-turn in place would do. Neither is a rendered comparison.
// node tools/lib/trolley-pass-pane.mjs PASS_DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Scene,Vector3} from 'three';
import {map,nav,world,rules,hash,sha} from './listener-walk.mjs';
import {makeHide} from '../../src/xr/hide.js';
import {makeBody} from '../../src/game/body.js';
import {camera} from './amphora-sight.mjs';
import {opacity} from './van-xr-pane.mjs';
import {engine} from './dock-throw-replay.mjs';
import {load} from './trolley-pass-live.mjs';
import {follow,bearings,tracking,packets} from './trolley-pass-check.mjs';

const eq=assert.deepStrictEqual,deg=180/Math.PI,round=x=>+x.toFixed(5);
const freeze=q=>JSON.parse(JSON.stringify(q));
export function shell(){
  const free=new Uint8Array(read('data/free.u8'));
  const spot=makeBody({map,nav,rules,free,sight:world.sight}).hides[8];
  const a=map.hides[8];
  eq([a.code,spot.code,spot.kind,spot.posture,spot.own,spot.eye,rules.stage.hide.byKind],
    ['H9','H9','under','crouch',null,rules.hand.crouch,false]);
  const h=makeHide({scene:new Scene(),view:()=>({...rules.stage.hide,fov:rules.hand.fov})});
  h.frame({spot,eye:spot.eye});h.mesh.updateMatrixWorld(true);
  const panel=freeze({...h.state,look:h.state.look*deg});
  eq([panel.on,panel.i,panel.aimed,panel.byBand,panel.dim,panel.side,h.mesh.material.depthTest],
    [true,8,true,true,.25,null,false]);
  return {mesh:h.mesh,panel};
}

// Horizontal projection at the height of the eyes. A point behind the
// lens gets no screen coordinate. Do not divide a negative depth into
// an apparent hit. A point on a black wall is not a visible creature.
export function measure(mesh,r,[x,z],left){
  const head={...r.head,yaw:r.head.yaw+left};
  eq([head.pitch,head.roll],[0,0]);
  return [0,1].map(i=>{
    const c=camera({head},i),origin=c.position.toArray(),p=new Vector3(x,head.y,z);
    const depth=-c.worldToLocal(p.clone()).z,ndc=depth>0?p.clone().project(c).x:null;
    const alpha=y=>round(opacity(mesh,origin,[x,y,z]));
    return {depth:round(depth),ndc:ndc===null?null:round(ndc),
      inLens:ndc!==null&&Math.abs(ndc)<1,level:alpha(head.y),floor:alpha(0)};
  });
}

export async function sweep(dir){
  const {v,plan,visit}=load(dir,'pass');
  packets(v,plan);tracking(v,plan);
  // IWER's default vertical FOV, stereo aspect and equal projections.
  // These are the pinned emulator defaults, not measured Quest optics.
  const code=read('node_modules/iwer/build/iwer.min.js');
  eq(sha(code),v.iwer);
  for(const token of ['ipd:.063,fovy:Math.PI/2','device.stereoEnabled?.5:1)',
      'projectionMatrices[Vt.Left],this[be].device.fovy','projectionMatrices[Vt.Right],this[be].projectionMatrices[Vt.Left]']){
    assert(code.includes(token),token);
  }
  const {api}=await engine(),{marks}=bearings(v,plan,follow(api,plan));
  const {mesh,panel}=shell(),rows=[];
  for(const k of [5131,5146,5178,5238]){
    const shot=v.shots.find(s=>s.label==='step-'+k),r=v.log[shot.index],m=marks.find(l=>l.step===k);
    eq(shot.display.gl.map(e=>[e.x,e.y,e.width,e.height]),[[0,0,640,640],[640,0,640,640]]);
    eq([r.player.hidden,r.veil.cut,r.head.x,r.head.y,r.head.z],['H9',0,...panel.place]);
    assert(Math.abs(r.hide.look-panel.look)<1e-10&&Math.abs(r.head.yaw-panel.look)<1e-5);
    eq({...r.hide,look:panel.look},panel);
    const onAxis=measure(mesh,r,m.location,0),turned=measure(mesh,r,m.location,90);
    rows.push({k,t:m.t,left:round(m.bearing),onAxis,turned});
  }
  const pair=fn=>[0,1].map(i=>rows.map(q=>fn(q,i)));
  const same=xs=>[xs,xs];
  eq(pair((q,i)=>q.onAxis[i].inLens),same([false,false,false,true]));
  eq(pair((q,i)=>q.turned[i].inLens),same([true,true,true,false]));
  for(const key of ['onAxis','turned']){
    eq(pair((q,i)=>q[key][i].level),same([1,1,.25,.25]));
  }
  // The more distant floor line at 87.25 s crosses the left soft
  // edge after the turn. Both turned points are outside the lenses
  // there. Do not count this difference as a change in visibility.
  eq(pair((q,i)=>q.onAxis[i].floor),same([1,1,1,.25]));
  eq(pair((q,i)=>q.turned[i].floor),[[1,1,1,.3346],[1,1,1,.25]]);
  return {visit,projection:'square stereo, 90 degrees, level head',rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);const proof=await sweep(process.argv[2]);
  for(const item of proof.rows)console.log('Trolley ray',JSON.stringify(item));
  console.log('Trolley shell',hash(proof));
}
