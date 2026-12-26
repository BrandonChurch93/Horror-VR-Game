// R723. The R722 ray map could not say which object was NEARER.
// Re-run the stick tape, including the last step when the night ends.
// Pose the original skinned lunge and test surfaces in BOTH eyes.
// node tools/lib/crypt-depth.mjs [out/work/clasp569]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Euler,Matrix4,Vector3} from 'three';
import {hz,map,rules,sha,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
import {XR} from '../../src/xr/numbers.js';
import {fixed,distances,checkHead} from './parallax-depth.mjs';
import {schedule,rehearsal,ends} from './clasp-live.mjs';
import {current} from './sunrise-build.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),pair=[0,1],c=rules.stage.catch;
const ages=[12,22,27,42,72,84],mode='sneak',contact=ends[mode].last;
const stamp='f37b25340b2e5ea57ed63b4abf3015d1ea1ecc37fb3566ee248ed1a7ea7037ea';

// Do not interpolate between the rounded k values in the trace.
// The Statue advances in the dark interval of each pulse (game.js).
export function advance(s){
  const len=c.face*c.gutter,x=(s-c.turn*.5)/(len/c.flickers),n=Math.floor(x);
  if(n<0)return {k:0,t:0,beam:true};
  if(n>=c.flickers)return {k:1,t:len,beam:true};
  const dark=x-n>=c.lit,k=(n+(dark?(x-n-c.lit)/(1-c.lit):0))/c.flickers;
  return {k,t:k*len,beam:!dark};
}

export async function freeze(){
  const {api}=await engine(),actors=buildCreatures(map,rules);
  let game,way,last=0,at;
  actors.reset();
  function tick(){
    const s=game.session,b=game.body.state;
    if(!s||b.steps===last)return;
    eq(b.steps,++last);
    at=s.creature(0,1);
    actors.step([at],null,b.phase==='free'?[b.x,b.eye,b.z]:null);
  }
  const {v}=await rehearsal({...api,makeHands(o){
    game=o.game;
    const h=api.makeHands(o);
    return {...h,rest(...args){const out=h.rest(...args);tick();return out;}};
  },makeWay(o){way=api.makeWay(o);return way;}},schedule(mode));
  tick(); // The terminal body step has no following input sample.
  const {body,session}=game,b=body.state,spot=body.hides[b.hidden],edge=way.state();
  eq([v.summary.steps,last,session.over,b.phase,spot.code,session.night.result.caughtBy],
    [contact,contact,true,'entering','H17','statue']);
  eq([edge.shown,edge.panel,edge.bar,edge.inner,way.group.visible],[false,null,null,null,false]);
  const pose=actors.contactPose(),eye=body.view(0,contact/hz).pos;
  return {actors,at,pose,eye,spot};
}

export function skin(rig){
  const mesh=rig.root.getObjectByName('the Statue, one mesh'),g=mesh.geometry;
  const {position,skinIndex,skinWeight}=g.attributes,{bones,boneInverses}=mesh.skeleton;
  eq([position.count,g.index.count],[389,436*3]);
  rig.root.updateMatrixWorld(true);
  const points=Array.from({length:position.count},(_,i)=>{
    const j=skinIndex.getX(i),bone=bones[j];
    eq(skinWeight.getX(i),1);
    const world=mesh.getVertexPosition(i,new Vector3()).applyMatrix4(mesh.matrixWorld);
    const test=new Vector3().fromBufferAttribute(position,i).applyMatrix4(boneInverses[j]).applyMatrix4(bone.matrixWorld);
    assert(world.distanceTo(test)<1e-9);
    return {j,world};
  });
  const faces=[];
  for(let i=0;i<g.index.count;i+=3){
    const vs=[0,1,2].map(t=>points[g.index.getX(i+t)]);
    assert(vs.every(q=>q.j===vs[0].j));
    faces.push({name:bones[vs[0].j].name,tri:vs.map(q=>q.world)});
  }
  const shape=rig.shapes.find(q=>q.name==='head');
  eq(shape.at,[0,0,0]);assert(shape.on===rig.head);
  const head=rig.head.matrixWorld.clone().scale(new Vector3(...shape.ball));
  return {faces,head,bones:hash(bones.map(b=>b.matrixWorld.toArray()))};
}

// The recorded eye pair is interpolated. The lunge and the flashlight
// use the non-interpolated body centre. On this tape only the contact
// display has not yet caught up. Check it against the lamp, not the mesh.
export function target(r){
  const {aim}=r.catch,h=r.head,g=r.game;
  const p=new Vector3(g.x,h.y,g.z),mid=new Vector3(h.x,h.y,h.z);
  const gap=mid.distanceTo(p);
  if(r.catch.steps===0)assert(gap>0&&Math.abs(gap-g.speed/hz)<1e-9);
  else assert(gap<1e-9);
  const view=new Matrix4().makeRotationFromEuler(new Euler(aim.pitch,aim.yaw,0,'YXZ')).setPosition(p);
  const light=new Vector3(...XR.catch.light).applyMatrix4(view);
  assert(light.distanceTo(new Vector3(...r.torch.pos))<1e-8);
  return view;
}

// First place the figure relative to the flat, interpolated view.
// Then move that frame to the recorded headset aim, not vice versa.
export function lunge({actors,at,eye,pose},r){
  const {steps:age}=r.catch,s=age/hz,{k,t,beam}=advance(s);
  assert(s>=0&&s<=c.turn+c.face);
  const from=[at.x,at.z],azimuth=p=>Math.atan2(eye[0]-p[0],eye[2]-p[1]);
  eq([r.caught.from,r.caught.k,r.caught.beam],[from.map(a=>+a.toFixed(2)),+k.toFixed(3),beam]);
  eq(eye.map(round),[r.game.shownX,r.game.eye,r.game.shownZ].map(round));
  const rig=actors.rigs[0],{root}=rig;
  actors.place([at]);
  const lead=c.turn>0?Math.min(1,s/(c.turn*.5)):1;
  actors.lunge(0,from,eye,azimuth(from)+Math.PI,k,t,beam,c.weaveHeadset??c.weave,lead,pose);
  root.updateMatrix();
  const flat=new Matrix4().makeRotationY(azimuth(r.caught.from)).setPosition(...eye);
  const view=target(r);
  flat.invert().multiply(root.matrix).premultiply(view).decompose(root.position,root.quaternion,new Vector3());
  const mesh=skin(rig),centre=rig.head.getWorldPosition(new Vector3());
  const error=centre.distanceTo(new Vector3(...r.catch.head));
  assert(error<1e-6,'head error '+age+': '+error);
  eq(root.position.toArray().map(a=>+a.toFixed(2)),r.figures[0].at);
  return {...mesh,error};
}

const bin=()=>({projected:0,front:0,shell:0,other:0});
export function nearest(camera,mesh,room,runs,seen,plot){
  // Only the control has a recorded analytic mask. Never assign that
  // mask, or the measured colour values within it, to a different pose.
  const mask=runs?checkHead(camera,mesh.head,runs):null;
  const actor=distances(camera,mesh.faces),solid=distances(camera,room,actor.bounds);
  const all=bin(),head=bin(),hands=bin(),by={},err={outside:0,behind:0,front:0};
  for(let j=0;j<actor.depth.length;j++){
    const part=actor.names[actor.owner[j]],hit=seen?.(j);
    if(!part){if(hit)err.outside++;continue;}
    const block=solid.depth[j]>actor.depth[j]?solid.names[solid.owner[j]]:null;
    const key=!block?'front':['sarcophagus','lid','lining','reverse lid'].includes(block)?'shell':'other';
    if(plot)plot(j,part,block,actor.depth[j],solid.depth[j]);
    if(hit)err[block?'behind':'front']++;
    if(block)by[block]=(by[block]??0)+1;
    all.projected++;all[key]++;
    const area=part==='head'?head:/hand/i.test(part)?hands:null;
    if(area){area.projected++;area[key]++;}
  }
  for(const q of [all,head,hands])eq(q.front+q.shell+q.other,q.projected);
  return {mask,all,head,hands,by,...seen?{changed:err}:{}};
}

export function capture(dir){
  const file=join(dir,'room.json.xz'),db=JSON.parse(execFileSync('xz',['-dc','--',file],{maxBuffer:240*1024**2}));
  const v=db.visits.find(a=>a.mode===mode);
  eq([sha(JSON.stringify(v)+'\n'),v.summary,v.eye,db.records[mode]],[stamp,current,640,stamp]);
  return v;
}
export async function inspect(v,compare=null,trial=null){
  for(const [path,pin] of [
    ['src/game/game.js','4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488'],
    ['src/creatures/standins.js','1d25e08af23a291cf9d03cad61b9633121abf3cf8b34b97ec479a15445390811'],
    ['src/xr/index.js','2b309d88fd72e6594709ffb634148f18c9552ebeb3d7a301135b041467586ad3']
  ])eq(sha(read(path)),pin);
  const frozen=await freeze(),room=await fixed({recording:false});
  const {actors,at}=frozen,samples=[],shell=room.faces.filter(f=>f.name==='sarcophagus');
  eq(shell.length,58);
  let tick=0;
  for(const age of ages){
    const s=v.shots.find(q=>q.step===contact&&q.age===age),r=v.log[s.index];
    eq([r.phase,r.game.phase,r.game.hidden,r.catch.steps,r.catch.who,r.caught.black,r.catch.shown],
      ['caught','entering',16,age,0,false,true]);
    eq([r.edgeShown,r.edge,r.panel,r.bar,r.inner,r.hide.on],[false,null,null,null,null,false]);
    while(tick<age)actors.step([{...at,lit:advance(++tick/hz).beam,vx:0,vz:0}],null);
    const mesh=lunge(frozen,r);
    const eyes=pair.map(e=>nearest(s.draw.eyes[e],mesh,room.faces,s.head[e],compare?.(age,e)));
    if(trial)await trial({age,s,r,mesh,eyes,room,frozen});
    samples.push({age,bones:mesh.bones,error:mesh.error,eyes});
  }
  return {visit:stamp,room:room.stamp,triangles:shell.length,edge:false,samples};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=await inspect(capture(process.argv[2]??'out/work/clasp569'));
  console.log('Depth',hash(a),JSON.stringify(a));
}
