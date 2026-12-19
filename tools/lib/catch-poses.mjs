// QA 15: an independent, whole-interval rig comparison. This is a CPU
// check, not 756 rendered frames. No game or recording is altered.
// node tools/lib/catch-poses.mjs
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {Vector3,Quaternion} from 'three';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {nav,sim,world} from './listener-walk.mjs';
import {hz,C,cast,seeds,keySteps,plain,hash,rules,map,hitTime,script} from './catch-routes.mjs';
const free=new Uint8Array(readFileSync('data/free.u8'));
const clamp=t=>Math.min(1,Math.max(0,t));

// Use time spent in the dark, not elapsed time, for the Statue. This is
// the area under five dark pulses, evaluated at the requested instant.
export function progress(i,t){
  const start=C.turn/2;
  if(i!==0)return {u:clamp((t-start)/(C.face*C.lunge)),lit:true,shake:t};
  const span=C.face*C.gutter,width=span/C.flickers;
  let u=0,lit=true;
  for(let k=0;k<C.flickers;k++){
    const a=start+(k+C.lit)*width,b=start+(k+1)*width;
    if(t>=a&&t<b)lit=false;
    u+=clamp((t-a)/(b-a))/C.flickers;
  }
  return {u,lit,shake:u*span};
}
const pose=o=>[...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray()];
const round=n=>+n.toFixed(6);
const range=values=>[round(Math.min(...values)),round(Math.max(...values))];
const different=arr=>new Set(arr.map(p=>hash(plain(p)))).size;

function mouthOf(r,i){
  if(i===0)return null; // skinned sphere on the head bone, no mouth
  if(i===2)return r.jaw.children[0];
  // Keep the original in the paired control: its lower jaw was just
  // a child of n3. If it has a hinge, read the mesh, not that hinge.
  const boxes=[];
  const joint=r.jaw??r.n3;
  for(const o of joint.isMesh?[joint]:joint.children){
    if(o.isMesh&&o.geometry.type==='BoxGeometry')boxes.push(o);
  }
  assert.equal(boxes.length,1);
  assert.equal(r.head.parent,r.n3);
  assert(boxes[0].parent===r.n3||boxes[0].parent===r.jaw&&r.jaw.parent===r.n3);
  return boxes[0];
}

export function motion(seed){
  return motionOf(buildCreatures,seed);
}

// Reuse exactly the same route and clock with a pinned actor module.
// A separate entry keeps seeds.map(motion) from passing an index as a rig.
export function motionOf(make,seed){
  const {plan,who,i,seq}=script(seed);
  const body=makeBody({nav,sight:world.sight,map,rules,free});
  const session=openSession({map,nav,sim,body,rules,seed,source:{read:b=>seq[b.steps]}});
  const creatures=make(map,rules),r=creatures.rigs[i],parts=[];
  r.root.traverse(o=>parts.push(o));
  const ids=parts.map(o=>[o.type,o.name,parts.indexOf(o.parent),o.geometry?.type??null]);
  const jaw=mouthOf(r,i),v=new Vector3(),q=new Quaternion();
  const relative=()=>jaw?r.head.matrixWorld.clone().invert().multiply(jaw.matrixWorld).toArray():null;
  const mouth=jaw?parts.indexOf(jaw):null;
  creatures.reset();r.root.updateWorldMatrix(true,true);
  const rest=relative();
  const frames=[];
  let at;
  while(!session.over && body.state.steps<plan.end){
    session.step();
    at=cast.map((_,j)=>session.creature(j,1));
    const node=at[2].heard;
    creatures.step(at,node>=0?[nav.x[node],nav.y[node]]:null);
  }
  const end=session.state();
  assert.equal(end.result.reason,'caught');assert.equal(end.result.caughtBy,who);
  const from=[at[i].x,at[i].z],eye=body.view(.5,0).pos;
  const yaw=Math.atan2(eye[0]-from[0],eye[2]-from[1])+Math.PI;
  // This is the actual game's pose path on identical inputs, not a
  // collection of artificially placed actors or randomly chosen attacks.
  for(let offset=0;offset<keySteps.cut;offset++){
    if(offset!==0)creatures.step(at.map((a,j)=>({ ...a,vx:0,vz:0,
      lit:j===i?i===0&&progress(i,offset/hz).lit:a.lit })),null);
    // Use the same eye as game.frame() for pre-lunge placement. Earlier
    // builds ignore that argument. The loss still comes from the rules.
    creatures.place(at,eye);
    const t=(offset+.5)/hz,{u,lit,shake}=progress(i,t);
    creatures.lunge(i,from,eye,yaw,u,shake,lit,C.weave,clamp(t/(C.turn*.5)));
    r.root.updateWorldMatrix(true,true);
    const head=v.setFromMatrixPosition(r.head.matrixWorld).toArray();
    const distance=v.distanceTo(v.clone().fromArray(eye));
    const transforms=parts.map(pose);
    frames.push({offset,lit,u,head,distance,relative:relative(),transforms,
      jaw:jaw?pose(jaw):null,orientation:r.head.getWorldQuaternion(q).toArray()});
  }
  const bodySamples=body.state.steps;
  const info={seed,who,body:bodySamples,at:end.t,from,eye,nodes:ids.length,
    ttl:frames.length,firstFull:frames.find(f=>f.u>=1-1e-10).offset,
    firstDark:frames.find(f=>!f.lit)?.offset??null,
    lit:frames.filter(f=>f.lit).length,hit:hitTime(who),
    distance:range(frames.filter(f=>f.u>=1-1e-10).map(f=>f.distance)),
    headRotations:different(frames.map(f=>f.orientation)),
    mouth,posesVsHead:jaw?different([rest,...frames.map(f=>f.relative)]):null,
    motion:hash(plain(frames)),atRest:hash(plain(rest))};
  assert(info.firstFull-.5<hz*info.hit&&info.firstFull+.5>=hz*info.hit-1e-10);
  return {info,ids,frames,rest};
}
export function inventory(motions){
  const summaries=motions.map(m=>m.info);
  assert.deepEqual(summaries.map(s=>s.seed),seeds);
  const rows=cast.map(who=>{
    const group=summaries.filter(s=>s.who===who),s=group[0];
    assert.equal(group.length,3);
    const distinct=different(group.map(g=>g.motion));
    return {who,starts:group.map(g=>g.seed),distinct,signatures:[...new Set(group.map(g=>g.motion))],
      body:s.body,at:s.at,nodes:s.nodes,headRotations:s.headRotations,
      jawNode:s.mouth,posesVsHead:s.posesVsHead,full:s.firstFull,lit:s.lit,distance:s.distance};
  });
  return {rows,samples:summaries.reduce((n,s)=>n+s.ttl,0),digest:hash(plain(summaries))};
}
if(fileURLToPath(import.meta.url)===resolve(process.argv[1]??'')){
  const measured=inventory(seeds.map(motion));
  console.log(JSON.stringify(measured,null,2));
  // A fixed jaw on the lamp is a failing control, not an accepted feature.
  assert(measured.rows.find(r=>r.who==='listener').posesVsHead>1);
  assert(measured.rows.every(r=>r.distinct===1));
}
