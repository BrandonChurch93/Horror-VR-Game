// R766. Move the controller through both axes during the lift, drop,
// return and throwing swing. Unlike the sparse wrist control, this
// requests a real draw on every step of each tested interval.
// node tools/lib/gimbal-motion.mjs drop|dash left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {prepare,run} from './tins-route.mjs';
import {exposed} from './alms-contact.mjs';
import {seed,outcome} from './alms-check.mjs';
import {collider} from './caddy-contact.mjs';
import {mount} from './gimbal-object.mjs';
import {linkage} from './gimbal-check.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),off=V(...tape.offset);
const {smoothstep,lerp,degToRad}=T.MathUtils;
// [step, local pitch, local roll] in degrees. No input is chosen from
// game state. Only rotate about the grip; do not rotate the head or ray
// about the player, adjust the thumbstick, or change any button times.
const tests={
  drop:[[264,0,0],[312,-15,10],[349,10,-8],[361,-6,5],[373,-14,11],
    [396,5,0],[440,15,-15],[475,-10,12]],
  dash:[[3085,0,0],[3111,12,-15],[3116,5,-10],[3125,-16,12],[3147,0,0]]
};
function move(row,s,keys){
  const [x,y]=keys.slice(Math.max(0,keys.findIndex(r=>r[0]>=s)-1));
  const f=smoothstep(s,x[0],y[0]),rad=j=>degToRad(lerp(x[j],y[j],f));
  const {left:p}=row,q=new T.Quaternion(...p.rot);
  const centre=V(...p.pos).add(off.clone().applyQuaternion(q));
  q.multiply(new T.Quaternion().setFromEuler(new T.Euler(rad(1),0,rad(2),'XYZ')));
  p.pos=centre.clone().sub(off.clone().applyQuaternion(q)).toArray();
  p.rot=q.toArray();
  assert(centre.distanceTo(V(...p.pos).add(off.clone().applyQuaternion(q)))<1e-12);
}
function input(test){
  const keys=tests[test],start=keys[0][0],end=keys.at(-1)[0];
  let s=0;
  const stock=exposed(test).flatMap((r,i)=>{
    if(i<2)return [r];
    s+=r.n;
    if(s<=start||s>end||r.n<=1)return [r];
    // These are stationary inputs, not a guessed trajectory.
    return Array.from({length:r.n},()=>({...structuredClone(r),n:1}));
  });
  const bent=structuredClone(stock);s=0;
  for(const [j,r] of bent.entries()){
    if(j<2)continue;
    s+=r.n;if(s>start&&s<=end)move(r,s,keys);
  }
  return {stock,bent,start,end};
}
const micro=x=>Math.round(x*1e6);
export async function testMotion(test,hand){
  assert(Object.hasOwn(tests,test)&&['left','right'].includes(hand));
  const pool=await prepare('N29'),{stock,bent,start,end}=input(test);
  const original=[],samples=[],path=[],hits=[],joint=linkage();
  const row=({b,copy,state})=>[b.steps,b.holding,b.phase,state.offer,
    ...[b.x,b.z,...copy.at,...copy.turn,...(state.hand??[])].map(micro)];
  const a=await run(pool,stock,{hand,seed,observe(q){original.push(row(q));}});
  const b=await run(pool,bent,{hand,seed,observe(q){path.push(row(q));}});
  eq(hash(original),hash(path),'wrist must not move the grip or tray');
  eq(a.rules,b.rules);eq(a.final,b.final);
  const result=outcome(b,test);
  let probe,revision;
  const c=await run(pool,bent,{hand,seed,mount,observe(q){
    const s=q.b.steps;
    joint.observe(q);
    if(s<start||s>end)return;
    const {mesh}=q.trial,version=mesh.geometry.attributes.position.version;
    if(version!==revision){probe=collider(mesh);revision=version;}
    const t=probe.glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
    if(t.hits)hits.push([s,t.hits,t.parts]);
    samples.push(s);
  }});
  eq(hash(b),hash(c));eq(samples,Array.from({length:end-start+1},(_,i)=>start+i));
  const checks={test,hand,start,end,count:samples.length,hits,stock:hash(a),bent:hash(b),path:hash(path),
    rules:b.rules,result,hardware:joint.finish()};
  console.log('Move',test,hand,hash(checks),JSON.stringify(checks));
  eq(hits,[],'glove contacts during '+test+' '+hand);
  return checks;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [test,hand,...extra]=process.argv.slice(2);eq(extra,[]);
  await testMotion(test,hand);
}
