// R737. Change only the player's inputs AFTER contact. Check the
// actual submitted matrices against the two tracked-eye transforms,
// then require identical world-space motion of the test actor. No
// edits to the in-game cameras, actor, night, hands or fade.
// node tools/lib/crook-freedom.mjs [24030 24060]
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Quaternion} from 'three';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {route,play} from './stillcut-route.mjs';
import {observing} from './stillcut-source.mjs';
import {stage} from './tambour-visit.mjs';
import {openRoom} from './tambour-scene.mjs';
import {span} from './tambour-path.mjs';
import {crook} from './crook-rig.mjs';
import {safety} from './crook-clearance.mjs';
import {anchors} from './crook-pass.mjs';

const eq=assert.deepStrictEqual,m=()=>new Matrix4();
function measure(ctx){
  const {x,y,z,yaw}=ctx.state.rig,h=ctx.row.head;
  const base=m().makeRotationY(yaw*Math.PI/180).setPosition(x,y,z);
  const head=m().compose(new Vector3(...h.slice(0,3).map(Math.fround)),
    new Quaternion(...h.slice(3)).normalize(),new Vector3(1,1,1));
  const mx=base.multiply(head);
  return Math.max(...ctx.cameras.map((c,e)=>{
    const expected=mx.clone().multiply(m().makeTranslation(Math.fround((e-.5)*.063),0,0));
    return Math.max(...expected.elements.map((v,i)=>Math.abs(v-c.matrixWorld.elements[i])));
  }));
}
const near=(a,b)=>assert(Math.abs(a-b)<1e-4,JSON.stringify([a,b]));
export async function watch(f,job,pose,inspect){
  const room=openRoom('left','C'),path=crook('C'),obstructions={};
  const test=safety(pose==='ahead'?undefined:(t,hits)=>{
    if(t<=0||pose==='look')eq(hits,[]);
    for(const label of hits)span(obstructions[label]??=[],t);
  });
  const poses=[],motion=[],views=[],control=[],dark=[],partial=[],clear=[];
  let largest=0;
  const loop=await observing(pose);
  const {verdict:v}=await play(f.lib,job,ctx=>{
    const {age,state:s,serial,rig}=ctx;
    if(serial!==1||!['night','caught'].includes(s.phase)||s.game.steps<23910||age>85)return;
    const q=room.snapshot(ctx),t=q.now.k-24061;
    eq(t,poses.length-151);eq(age,t<0?null:t);
    largest=Math.max(largest,measure(ctx));
    const before=hash(q.lenses);
    const shot=t<0?path.walk(rig,t):path.hit(rig,t,q.at.z);
    if(t===-1)eq(shot.actor.map(a=>a.world.elements),q.actor.map(a=>a.world.elements));
    const evidence=test.add(q,shot,t);
    inspect?.({t,q,shot,evidence,fade:s.veil.dark,yaw:s.head.yaw});
    motion.push([t,shot.points,shot.actor.map(a=>a.world.elements)]);
    eq(hash(q.lenses),before);
    eq(q.lenses.map(l=>l.view),ctx.cameras.map(c=>c.matrixWorld.elements));
    const d=s.veil.dark;
    if(t>=0)span(d===1?dark:d===0?clear:partial,t);
    const p=[t,s.head.yaw,s.head.y,d,s.rig.yaw];
    poses.push(p);views.push([t,before]);control.push([t,ctx.row]);
  },loop);
  const get=t=>poses[t+151],ref=get(0);
  eq([poses.length,room.intact().events,ref[0]],[237,[[job.plan.opts.k,'in']],0]);
  eq([v.last,v.report.caughtBy,v.report.jobsFixed,v.outcome,v.report.win],[24061,'lamp',2,'entering',false]);
  eq([get(84)[3],get(85)[3]],[0,1]);
  assert(largest<2e-6);
  if(pose==='look')for(const [k,y] of [[12,24],[24,0],[36,-24],[48,0]])near(get(k)[1],y);
  if(pose==='stick'){near(get(36)[4]-ref[4],-37.2);near(get(36)[1],-37.2);}
  if(pose==='rise'){near(get(26)[2]-ref[2],.42);eq([get(26)[3],get(48)[3]],[1,0]);}
  const stats=test.finish();
  const outcome=hash([v.body,v.rules,v.starts,v.screens,v.report,v.repairs,v.night2,v.snapshot]);
  return {pose,commands:v.commands,moves:hash(motion),outcome,views:hash(views),maxError:largest,
    prefix:hash(control.slice(0,152)),dark,partial,clear,check:hash(stats),proofs:stats.proofs,
    sweeps:stats.sweeps,faults:stats.faults,uncertain:stats.uncertain,smallest:stats.smallest,obstructions,
    samples:[0,12,24,26,36,48,84,85].map(get)};
}
export async function freedom(f,name){
  assert(Object.hasOwn(anchors,name));
  const job=await route(f.lib,[+name,'level']),runs=[];
  for(const pose of ['ahead','look','stick','rise']){
    const r=await watch(f,job,pose);runs.push(r);
    console.log('Pose',name,pose,hash(r),JSON.stringify(r));
  }
  for(const key of ['moves','prefix','outcome'])eq(new Set(runs.map(r=>r[key])).size,1,key);
  for(const key of ['commands','views'])eq(new Set(runs.map(r=>r[key])).size,runs.length,key);
  return {name,hashes:runs.map(hash),moves:runs[0].moves,outcome:runs[0].outcome};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),names=process.argv.slice(2);
  for(const name of names.length?names:Object.keys(anchors)){
    const r=await freedom(f,name);
    console.log('Free',name,hash(r),JSON.stringify(r));
  }
}
