// R765. Tilt the physical controller around its grip rather than the
// ray origin. Keep the old buttons, stick, guard and tray positions.
// node tools/lib/spindle-wrist.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {prepare,run} from './tins-route.mjs';
import {exposed} from './alms-contact.mjs';
import {seed,outcome} from './alms-check.mjs';
import {collider} from './caddy-contact.mjs';
import {mount} from './spindle-object.mjs';

const V=(...a)=>new T.Vector3(...a),eq=assert.deepStrictEqual;
const basis={pitch:V(1,0,0),roll:V(0,0,1)},off=V(...tape.offset);
const sample=[314,315,351,363,364,365,368,442,443,475];
// These are failure controls for the trial, NOT an acceptance threshold.
// A replacement grip must clear the glove with the same controller path.
const controls={
  left:'1568ab6f49ae24f78ffd910f11fe6c2637c216ffadc629c6394d434b529afad3',
  right:'01ba992179e7b496e751defd522b981bdc0b9800bdfbf71a61e10fb1386fbc18'
};
const microns=a=>a.map(v=>Math.round(v*1e6));
export function bend(axis,angle){
  const rows=exposed('drop');
  if(!angle)return rows;
  let t=0;
  for(const [j,r] of rows.entries()){
    if(j>=2)t+=r.n;
    if(t<=264)continue;
    const p=r.left,q=new T.Quaternion(...p.rot);
    const grip=V(...p.pos).add(off.clone().applyQuaternion(q));
    const rad=angle*Math.PI/180*T.MathUtils.smoothstep(t,264,312);
    q.multiply(new T.Quaternion().setFromAxisAngle(basis[axis],rad));
    p.rot=q.toArray();
    p.pos=grip.clone().sub(off.clone().applyQuaternion(q)).toArray();
    assert(V(...p.pos).add(off.clone().applyQuaternion(q)).distanceTo(grip)<1e-12);
  }
  return rows;
}

export async function wrists(hand,install=mount){
  assert(['left','right'].includes(hand));
  const pool=await prepare('N29'),results=[];
  let reference;
  const angles=[-30,-15,-5,5,15,30];
  for(const [axis,angle] of [['level',0],...Object.keys(basis).flatMap(k=>angles.map(a=>[k,a]))]){
    const rows=bend(axis,angle),poses=[],fixed=[];
    const play=await run(pool,rows,{seed,hand,mount:install,observe(q){
      const {b,copy,state,trial:{mesh}}=q;
      fixed.push([b.steps,b.holding,state.offer,b.phase,microns([b.x,b.z,...copy.at,...copy.turn,...(state.hand??[])])]);
      if(!sample.includes(b.steps))return;
      const glove=pool.hands.left.mesh;
      eq(Math.sign(glove.matrixWorld.determinant()),hand==='left'?1:-1);
      const touch=collider(mesh).glove(glove,mesh.matrixWorld.clone().invert());
      poses.push([b.steps,touch.hits,touch.parts]);
    }});
    const {flight:f}=outcome(play,'drop');
    eq([f.step,f.at,f.cue,play.frames],[364,388,390,403]);
    eq(poses.map(a=>a[0]),sample);
    const location=hash(fixed);
    if(!reference)reference=location;
    eq(location,reference,'a wrist turn must not move the grab '+axis+' '+angle);
    if(!angle||install!==mount)for(const [t,n] of poses)
      eq(n,0,'glove crossing at '+[hand,axis,angle,t].join(' '));
    const record={axis,angle,poses,location,full:hash(play)};
    console.log('Wrist',hand,JSON.stringify(record));
    results.push(record);
  }
  eq(results.length,13);
  eq(reference,'3ff46b42161636b2abba0caa6136a0c2f7dc4daae80392e9f10f13d3f63dd84d');
  if(install===mount){
    const sign=hand==='left'?1:-1;
    const at=(s,axis,angle)=>results.find(a=>a.axis===axis&&a.angle===angle).poses.find(p=>p[0]===s);
    for(const s of [315,443]){
      eq(at(s,'roll',sign*5),[s,4,{handle:4}]);
      eq(at(s,'pitch',-30),[s,114,{handle:114,stitch:5}]);
    }
    // One step after release the two wrists are NOT mirror controls.
    // Count each glove face only once, even if it hits two tray pieces.
    eq([5,15,30].map(angle=>at(365,'roll',sign*angle)[1]),
      hand==='left'?[0,8,10]:[4,9,19]);
    eq(results.flatMap(r=>r.poses).filter(([,hits])=>hits>0).length,
      hand==='left'?38:39);
    eq(hash(results),controls[hand],'R765 failure control has changed');
  }
  console.log('Motion',hand,hash(results),results.length*sample.length);
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...args]=process.argv.slice(2);eq(args,[]);await wrists(hand);
}
