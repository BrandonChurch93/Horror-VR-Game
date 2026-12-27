// R783. Two fresh sessions for each input. Keep the room, signals,
// time, movement and noise maker from the game. Change one drawing
// during inspection only. Check the exceptional return path as well.
// node tools/lib/swivel-check.mjs both [brush|clear|early|sneak|edge|repeat]
// node tools/lib/swivel-check.mjs both forward  # reproduce the installation failure
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,nav,hz,per,rules,sim} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,crossing,tests} from './swivel-input.mjs';
import {chair,instead,when,slot,duration} from './swivel-object.mjs';
import {room,shape,lane,mm} from './swivel-clearance.mjs';

const eq=assert.deepStrictEqual,none=new T.Matrix4().makeScale(0,0,0).elements;
const buf=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
function arrays(pool){
  const set=new Set();
  pool.props.copies.traverse(m=>{
    if(!m.isInstancedMesh)return;
    set.add(m.instanceMatrix.array);
    for(const [key,a] of Object.entries(m.geometry.attributes))if(key.startsWith('copyAir'))set.add(a.array);
  });
  const first=pool.old[0].instanceMatrix.array;assert(set.delete(first)&&set.size>1);
  return [first,...set].map(buf);
}
function at(q,a){
  const h=createHash('sha256'),{pool,b,things,copy,session}=q;
  h.update(JSON.stringify([b.steps,things.drawn(29),pool.api.copyAt('N30'),copy,session.night.nmDone[29],
    b.focus?.o?.code,b.holding,b.prompt,b.hand,b.beamFrom,q.way.state().cur,q.way.state().inner]));
  for(const buffer of a)h.update(buffer);
  return h.digest('hex');
}
const hits={clear:[],brush:[3180],sneak:[],early:[3165],edge:[360],repeat:[360,735]};
export function outcome(r,key){
  const {step,soft,again,mm:pass}=tests[key],expected=hits[key],caught=key==='brush';
  const event=type=>r.beats.flatMap(v=>v.told.filter(e=>e.type===type).map(()=>v.step));
  const knocks=r.beats.flatMap(v=>v.sounds.filter(e=>e.what==='knocked').map(e=>[v.step,e]));
  const o=nav.noise[29];
  eq([o.code,o.kind,o.name,o.reach,o.throw,o.node,rules.noise[o.reach],rules.listener.hearWalk,rules.listener.hearSneak],
    ['N30','clatter','Office chair on wheels','room',false,7384,12,9,2.5]);
  eq(knocks,expected.map(k=>[k,{what:'knocked',thing:o.code,kind:o.kind,name:o.name,x:o.x,z:o.y}]));
  eq(event('bump'),expected);eq(event('hunt'),caught?[step]:[]);eq(event('caught'),caught?[3285]:[]);
  eq([r.changes,r.uses,r.grabs,r.landings,r.throws,r.holding],[[],[],[],[],[],-1]);
  const at=r.beats[step/per],prior=r.beats[step/per-1];
  const pace=soft?'sneak':'walk';
  eq([at.step,at.t,mm(at.guard[0]-o.x),mm(at.guard[1]-o.y),at.pace,at.mask,at.pa],
    [step,step/hz,0,pass,pace,false,false]);
  assert(at.sounds.some(e=>e.what==='steps'&&!e.wet&&e.pace===pace));
  // Hearing is decided at the node BEFORE this rule's movement.
  // The two paths 2 mm apart have different nearest guard nodes.
  const range=sim.dist(prior.node,o.node),feet=sim.dist(prior.node,at.guardNode);
  if(again){
    assert(r.beats.every(b=>!b.awake&&b.mode==='dormant'));
    eq([r.steps,r.beats.at(-1).t],[856,14.25]);
  }else{
    const early=key==='early';
    eq([prior.mode,prior.node,range,feet,at.guardNode],
      ['patrol',early?5674:5884,early?12.57:11.35,early?12.57:key==='clear'?11.23:11.35,key==='clear'?7500:7384]);
    assert(feet>(soft?rules.listener.hearSneak:rules.listener.hearWalk));
    eq(expected.length>0&&range<=rules.noise[o.reach],caught);
    eq(at.mode,caught?'hunt':'patrol');
    if(caught){
      eq([at.target,at.heard,at.last,at.player],[o.node,53,o.node,true]);
      assert(at.sounds.some(e=>e.what==='hunt starts'&&e.who==='listener'));
      eq([r.steps,r.result.caughtBy,r.result.endT,r.result.bumps],[3286,'listener',54.75,1]);
    }else{
      eq([r.steps,r.beats.at(-1).t],[3690,61.25]);
      assert(r.beats.filter(v=>v.awake).every(v=>v.mode==='patrol'&&v.heard<0));
    }
  }
  if(!caught)eq(r.result,null);
  return {key,hand:r.hand,pace,step,pass,knocks:expected,range,feet,hunt:event('hunt'),caught:event('caught'),
    steps:r.steps,frames:r.frames,body:r.body,events:r.rules,display:r.display,seal:hash(r)};
}
function palms(pool,bounds){
  const q=new T.Box3(),v=new T.Vector3(),m=new T.Matrix4(),min=[Infinity,Infinity,Infinity],samples=[];
  function check({scene,b}){
    const objects=[pool.hands.left.mesh,pool.hands.right.mesh,scene.getObjectByName('copies: torch metal')];
    const row=objects.map((o,j)=>{
      assert(o.visible&&o.material.visible);q.makeEmpty();
      if(o.isSkinnedMesh){o.skeleton.update();m.copy(o.matrixWorld);}
      else{eq(o.count,1);o.getMatrixAt(0,m);m.premultiply(o.matrixWorld);}
      assert(m.determinant()!==0);
      const p=o.geometry.attributes.position;
      for(let i=0;i<p.count;i++){
        if(o.isSkinnedMesh)o.getVertexPosition(i,v);else v.fromBufferAttribute(p,i);
        q.expandByPoint(v.applyMatrix4(m));
      }
      const d=Math.hypot(...['x','y','z'].map(k=>Math.max(0,q.min[k]-bounds.max[k],bounds.min[k]-q.max[k])));
      assert(d>0,o.name+' at '+b.steps);min[j]=Math.min(d,min[j]);return d;
    });
    samples.push([b.steps,...row]);
  }
  return {check,report:()=>({minimum:min.map(mm),count:samples.length,seal:hash(samples)})};
}

export async function pair(pool,model,fit,key,hand){
  const {rows,mark}=crossing(key,hand),before=[],after=[],frames=[],atRest=[];
  const a=arrays(pool),copy=a.map(b=>Buffer.alloc(b.length)),[rod]=pool.old;
  const old=await run(pool,rows,{seed,hand,observe:q=>before.push(at(q,a))});
  const rec=outcome(old,key),laneTest=lane(fit),gloves=palms(pool,fit.bounds);
  const other=new T.Matrix4(),part=slot*64,end=part+64,guard=[],attempts=[];
  let restored=0,interrupted=0;
  const trial=await run(pool,rows,{seed,hand,each(q){
    laneTest.each(q);
    const {b,session}=q;
    if(tests[key].again&&[360,540,720,735].includes(b.steps))
      guard.push([b.steps,session.night.t,session.night.nmDone[29]]);
  },observe(q){
    const {b,things,session,copy:coins}=q,api=pool.api,k=b.steps,stock=api.copyAt('N30');
    const seen=rec.knocks.filter(t=>t<k),age=seen.length?k-1-seen.at(-1):null,m=q.body.makers[29],home=fit.home;
    eq([q.frames,when(q),m.code,m.kind,m.canThrow,m.knock,m.x,m.z,m.y,things.as(29),coins.code],
      [restored,age,'N30','clatter',false,.45,23,36.55,0,'copy','N29']);
    eq([stock.at,stock.turn,stock.home,stock.shown],[[home.x,age===null?0:.15,home.z],
      [home.rot,0,age===null?0:Math.PI/2],home,true]);
    eq(session.story.filter(e=>e.type==='bump'&&e.what==='N30').map(e=>e.t*hz),seen);
    eq(session.night.nmDone[29],seen.length?seen.at(-1)/hz+6:0);
    assert(!model.root.parent&&rod.visible);
    const parents=things.group.children.slice(),sphere=rod.boundingSphere.clone();
    a.forEach((b,i)=>b.copy(copy[i]));
    function back(){
      eq(model.root.parent,null);eq(things.group.children.length,parents.length);
      assert(things.group.children.every((obj,i)=>obj===parents[i]));
      eq(api.copyAt('N30'),stock);eq(api.copyAt('N29'),coins);
      assert(rod.visible&&rod.boundingSphere.equals(sphere)&&a.every((b,i)=>b.equals(copy[i])));
    }
    if(k===0||age===13){
      const stop=new Error('interrupted N30 inspection');
      assert.throws(()=>instead(q,model,()=>{throw stop;}),e=>e===stop);back();interrupted++;
    }
    instead(q,model,s=>{
      eq([s.age,s.stock,api.copyAt('N30').shown,api.copyAt('N29')],[age,stock,false,coins]);
      assert(model.root.parent===things.group&&model.root.visible&&things.group.visible);
      rod.getMatrixAt(slot,other);eq(other.elements,none);
      assert(a[0].subarray(0,part).equals(copy[0].subarray(0,part)));
      assert(a[0].subarray(end).equals(copy[0].subarray(end)));
      assert(a.slice(1).every((b,i)=>b.equals(copy[i+1])));
      const pose=hash(model.root.children.map(w=>w.matrixWorld.elements));
      frames.push([k,age,pose,s.turn,s.roll,s.distance]);
      if(!age||age>=duration){
        eq([s.turn,s.distance,s.roll],[0,0,0]);
        atRest.push(pose);eq(pose,atRest[0]);
      }else assert(s.turn>0&&pose!==atRest[0]);
      if(age!==null&&age<=duration)attempts.push([k,age,pose]);
      gloves.check(s);
    });
    back();restored++;after.push(at(q,a));
  }});
  eq(after,before);eq(trial,old);
  eq([model.upper,model.feet,model.wheels[0]].map(shape),fit.proof.shapes);
  eq([restored,interrupted],[rec.frames,1+rec.knocks.length]);
  const sweep=laneTest.report();
  eq([sweep.steps,sweep.nearest,sweep.at,sweep.gap],[rec.steps,rec.pass,rec.step,rec.pass===451?2:0]);
  const inside={brush:[3180],clear:[],early:[3165],sneak:[3179,3180,3181],
    edge:[360,540,720],repeat:[360,540,735]};
  eq(sweep.inside,inside[key]);
  assert(rec.knocks.every(k=>sweep.touch.includes(k)));
  if(tests[key].again){
    eq(guard.slice(0,3),[[360,5.75,0],[540,8.75,12],[720,11.75,12]]);
    eq(guard[3],[735,12,12]);
  }
  const poses=rec.knocks.map(t=>attempts.filter(([k])=>k>t&&k<=t+duration+1).map(([k,age,p])=>{
    eq(k,t+age+1);return [age,p];
  }));
  for(const [j,list] of poses.entries()){
    eq(list[0],[0,atRest[0]]);eq(list[1][0],1);
    const length=Math.min(duration+1,rec.steps-rec.knocks[j]);
    eq(list.map(([age])=>age),Array.from({length},(_,i)=>i));
    if(length===duration+1)eq(list.at(-1),[duration,atRest[0]]);
    if(j)eq(list,poses[0]);
  }
  return {rec,mark,sweep,gloves:gloves.report(),restored,interrupted,arrays:a.length,guard,
    initial:atRest[0],moves:hash(frames),tested:poses.map(o=>o.length),check:hash(before),input:hash(rows)};
}
export async function inspect(hand,filter,pool){
  pool??=await prepare('N29',true);
  const model=chair(),fit=room(pool,model),all={},list=[];
  for(const key of Object.keys(tests)){
    if(filter&&key!==filter)continue;
    const x=all[key]=await pair(pool,model,fit,key,hand),r=x.rec;
    list.push([key,r.steps,r.frames,r.knocks,r.hunt,r.caught,x.sweep.gap,x.tested,x.gloves.minimum]);
    console.log('Pair',hand,key,r.seal,r.events,x.moves);
  }
  assert(list.length);const rows=Object.values(all),sum=f=>rows.reduce((n,row)=>n+f(row),0);
  const totals={pairs:rows.length,steps:sum(x=>x.rec.steps),frames:sum(x=>x.restored),
    interruptions:sum(x=>x.interrupted),palms:sum(x=>x.gloves.count),buffers:rows[0].arrays,
    minimum:[0,1,2].map(i=>Math.min(...rows.map(x=>x.gloves.minimum[i])))};
  eq(new Set(rows.map(o=>o.initial)).size,1);
  console.log('Routes',hand,hash(all),JSON.stringify(totals),JSON.stringify(list));
  return all;
}
// Negative control. The near-tangent lane above is not a test of whether
// the player can occupy the seat. Keep going straight after the initial
// turn. A vertical line through the guard is a sufficient witness of an
// overlap; a miss would NOT prove the whole player clear.
export async function forward(pool,hand,tilt){
  assert([.9,.52].includes(tilt));
  const opening=crossing('brush',hand).rows,rows=opening.slice(0,6);
  const one=structuredClone(opening[6]);one.n=1;one.left.axes[3]=-tilt;
  eq(one.left.axes[2],0);eq(one.right.axes[2],0);
  for(let i=0;i<90;i++)rows.push(structuredClone(one));
  const model=chair(),hits=[],samples=[];
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),.01,1.55);
  const control=await run(pool,rows,{hand,seed});
  const replay=await run(pool,rows,{hand,seed,observe(q){
    const {steps:k,x,z}=q.b;
    if(k<63)return;
    eq(k,63+samples.length);eq(x,23);assert(q.body.ok(x,z));
    if(k===63)eq(z,37.4);
    ray.ray.origin.set(x,1.6,z);
    instead(q,model,({age})=>{
      const first=ray.intersectObject(model.root,true)[0];
      samples.push([k,mm(z),age]);
      if(!first)return;
      const {object,faceIndex,point}=first;
      const {piece}=object.userData.parts.find(p=>3*faceIndex>=p.first&&3*faceIndex<p.first+p.count);
      hits.push([k,object.name,piece,mm(point.y),age]);
    });
    eq(model.root.parent,null);assert(pool.api.copyAt('N30').shown);
  }});
  eq(replay,control);
  const walk=tilt===.9,start=walk?77:90;
  const knocks=replay.beats.flatMap(v=>v.sounds.filter(e=>e.what==='knocked').map(e=>[v.step,e.thing]));
  eq([replay.steps,samples.length,knocks],[153,91,walk?[[90,'N30']]:[]]);
  eq(hits.map(r=>r[0]),Array.from({length:154-start},(_,i)=>start+i));
  eq(hits.at(-1).slice(1,3),['N30 saddle','seat']);
  return {hand,tilt,knocks,count:hits.length,first:hits[0],last:hits.at(-1),
    path:hash([samples,hits]),record:hash(control)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side='both',filter]=process.argv.slice(2);assert(['left','right','both'].includes(side));
  if(filter==='forward'){
    const pool=await prepare('N29',true),reports=[];
    for(const tilt of [.9,.52]){
      const part=[];
      for(const hand of side==='both'?['left','right']:[side])part.push(await forward(pool,hand,tilt));
      eq(new Set(part.map(v=>v.path)).size,1);reports.push(...part);
    }
    console.log('Overlap',hash(reports),JSON.stringify(reports));
  }else if(side!=='both')await inspect(side,filter);
  else{
    const pool=await prepare('N29',true);
    const left=await inspect('left',filter,pool),right=await inspect('right',filter,pool);
    for(const [key,a] of Object.entries(left)){
      const b=right[key];
      for(const k of ['sweep','mark','moves','initial','guard','tested'])eq(a[k],b[k]);
      for(const k of ['events','hunt','caught','steps','frames'])eq(a.rec[k],b.rec[k],key+' '+k);
    }
    console.log('Hands',hash([left,right]));
  }
}
