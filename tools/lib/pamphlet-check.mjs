// R767. The original play session is the control. Suppress exactly
// one copy during inspection, without changing a collision or a sound.
// node tools/lib/pamphlet-check.mjs left|right|both [sprint|late|walk|later]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,nav,hz,per} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,crossing,trials} from './pamphlet-input.mjs';
import {stand,instead,when,slot,duration} from './pamphlet-object.mjs';
import {room,shape,lane,hands,mm} from './pamphlet-clearance.mjs';

const eq=assert.deepStrictEqual,none=new T.Matrix4().makeScale(0,0,0).elements;
const buf=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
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
  h.update(JSON.stringify([b.steps,things.drawn(27),pool.api.copyAt('N28'),copy,session.night.nmDone[27],
    b.focus?.o?.code,b.holding,b.prompt,b.hand,b.beamFrom,q.way.state().cur,q.way.state().inner]));
  for(const buffer of a)h.update(buffer);
  return h.digest('hex');
}
export const cases=Object.keys(trials).flatMap(key=>[true,false].flatMap(hit=>
  [true,false].map(look=>({key,hit,look})))).concat([{key:'walk',hit:false,look:true,reach:.199}]);
export function name({key,hit,look,reach}){return [key,hit?'hit':'miss',look?'look':'ahead',reach?'short':'full'].join('/');}
export function outcome(r,p){
  const {key,hit,look,reach}=p,{start,run:fast}=trials[key],short=reach===.199;
  const early=key==='sprint',late=key==='late',walk=!fast,slipped=walk&&!hit;
  const k=start+(fast?15:30),event=type=>r.beats.filter(v=>v.told.some(e=>e.type===type)).map(v=>v.step);
  const beat=r.beats.find(v=>v.mode==='hunt'),prior=r.beats[r.beats.indexOf(beat)-1];
  eq(prior.mode,'patrol');eq(beat.heard,beat.t);
  const knocks=r.beats.flatMap(v=>v.sounds.filter(e=>e.what==='knocked').map(e=>[v.step,e.thing,e.kind,e.x,e.z]));
  eq(knocks,hit?[[k,'N28','clatter',34.55,34.5]]:[]);
  eq(event('bump'),hit?[k]:[]);
  const target=fast?6874:hit?nav.noise[27].node:key==='later'?6644:6643;
  eq([beat.step,beat.target,beat.pace],[slipped?3090:k,target,fast?'run':'walk']);
  assert(beat.sounds.some(e=>e.what==='steps'&&e.pace===beat.pace));
  if(fast)eq(beat.target,beat.guardNode);
  const entered=early?2911:slipped&&!short?start+256:null;
  eq(r.changes,entered?[[entered,'entering'],[entered+75,'hidden']]:[]);
  // The input is consumed on the last full slide. Hiding starts
  // on the next rules tick, not after a fixed number of steps.
  eq(r.uses,entered?[early?(hit?2898:2899):start+247]:[]);
  if(entered)eq(Math.ceil(r.uses[0]/per)*per+1,entered);
  eq([r.grabs,r.landings,r.throws,r.holding],[[],[],[],-1]);
  const caught=early?2985:late||hit?3150:null;
  eq(event('caught'),caught===null?[]:[caught]);
  eq(event('hide'),entered?[entered+74]:[]);
  const last=r.beats.at(-1);
  if(caught){
    eq(r.steps,caught+1);assert(r.result&&last.told.some(e=>e.type==='caught'&&e.who==='listener'));
  }else{
    assert(!r.result);eq(last.t,key==='later'?62.25:62);
    eq(last.hidden,short?-1:20);
  }
  return {hand:r.hand,key,hit,look,short,steps:r.steps,frames:r.frames,bump:hit?k:null,
    hunt:beat.step,target:beat.target,pace:beat.pace,spent:r.uses[0]??null,entered,hidden:entered?entered+75:null,
    caught:caught===null?null:caught/hz,last:last.t,body:r.body,events:r.rules,display:r.display,seal:hash(r)};
}

export async function pair(pool,model,fit,p,hand){
  const {key,hit,look,reach}=p;
  const {rows,mark}=crossing(key,hit,{hand,look,reach}),before=[],after=[];
  const a=arrays(pool),copy=a.map(b=>Buffer.alloc(b.length)),[rod]=pool.old;
  const old=await run(pool,rows,{seed,hand,observe:q=>before.push(at(q,a))});
  const rec=outcome(old,p),laneTest=lane(fit.bounds),gloves=hands(pool);
  const turns=[],moves=[],other=new T.Matrix4(),part=slot*64,end=part+64;
  let restored=0,interrupted=0,slide=null;
  const trial=await run(pool,rows,{seed,hand,each:laneTest.each,observe(q){
    const {b,things,session,frames,copy:coins}=q,api=pool.api,k=b.steps,stock=api.copyAt('N28');
    const age=hit&&k>rec.bump?k-1-rec.bump:null,m=q.body.makers[27],home=fit.home;
    eq([frames,when(q),m.code,m.kind,m.canThrow,m.knock,m.x,m.z,m.y,things.as(27),coins.code],
      [restored,age,'N28','clatter',false,.45,34.55,34.5,0,'copy','N29']);
    eq([stock.at,stock.turn,stock.home,stock.shown],[[home.x,age===null?0:.15,home.z],
      [home.rot,0,age===null?0:Math.PI/2],home,true]);
    eq(session.story.filter(e=>e.type==='bump'&&e.what==='N28').map(e=>e.t*hz),age===null?[]:[rec.bump]);
    assert(!model.parent&&rod.visible);
    const parents=things.group.children.slice(),sphere=rod.boundingSphere.clone();
    a.forEach((b,i)=>b.copy(copy[i]));
    function back(){
      eq(model.parent,null);eq(things.group.children.length,parents.length);
      assert(things.group.children.every((m,i)=>m===parents[i]));
      eq(api.copyAt('N28'),stock);eq(api.copyAt('N29'),coins);
      assert(rod.visible&&rod.boundingSphere.equals(sphere)&&a.every((b,i)=>b.equals(copy[i])));
    }
    if(k===0||age===13){
      const stop=new Error('interrupted N28 inspection');
      assert.throws(()=>instead(q,model,()=>{throw stop;}),e=>e===stop);
      back();interrupted++;
    }
    instead(q,model,s=>{
      eq([s.age,s.stock,api.copyAt('N28').shown,api.copyAt('N29')],[age,stock,false,coins]);
      assert(model.parent===things.group&&model.visible&&things.group.visible);
      rod.getMatrixAt(slot,other);eq(other.elements,none);
      assert(a[0].subarray(0,part).equals(copy[0].subarray(0,part)));
      assert(a[0].subarray(end).equals(copy[0].subarray(end)));
      assert(a.slice(1).every((b,i)=>b.equals(copy[i+1])));
      const pose=model.matrixWorld.toArray();moves.push([k,age,pose]);
      if(age!==null&&age<=duration)turns.push([k,age,s.angle]);
      if(age===null)eq([s.angle,...pose.slice(12,15)],[0,home.x,0,home.z]);
      if(age>=duration)near(s.angle,Math.PI/2);
      if(k>=mark.go&&k<=mark.brake+3)gloves.check(s);
    });
    if(k===mark.slide){
      const h=q.way.state().cur;
      eq([h.code,h.mode,h.held,h.open,h.spent,h.need],['H21','in',true,true,!reach,.2]);
      slide=mm(h.d);
      if(reach)assert(slide<200&&slide>197);else eq(slide,200);
    }
    back();restored++;after.push(at(q,a));
  }});
  eq(after,before);eq(trial,old);eq(shape(model),fit.proof.model);
  eq([restored,interrupted,turns.length],[rec.frames,hit?2:1,hit?duration+1:0]);
  for(const [i,[k,t,angle]] of turns.entries()){
    eq([k,t],[rec.bump+1+i,i]);if(i)assert(angle>turns[i-1][2]);else eq(angle,0);
  }
  const sweep=laneTest.report(),palms=gloves.report(),rate=trials[key].run;
  eq([sweep.steps,sweep.nearest,sweep.at,sweep.inside],[rec.steps,hit?433.654:450.309,mark.go+(rate?16:32),hit?(rate?4:8):0]);
  if(hit)assert(sweep.first<=rec.bump&&rec.bump<=sweep.last);
  if(rec.entered)eq([slide,rec.spent],[200,mark.slide-1]);
  return {rec,mark,sweep,palms,slide,restored,interrupted,arrays:a.length,turns:hash(turns),
    poses:hash(moves),check:hash(before),input:hash(rows)};
}
export async function inspect(hand,filter,pool){
  pool??=await prepare('N29',true);
  const model=stand(),fit=room(pool,model),all={},list=[];
  for(const p of cases){
    if(filter&&p.key!==filter)continue;
    const key=name(p),x=all[key]=await pair(pool,model,fit,p,hand);
    const {rec:r,sweep:s,palms:h}=x;
    list.push([key,r.steps,r.frames,r.bump,r.hunt,r.target,r.hidden,r.caught,s.gap,h.count,h.min.map(a=>a[0]),x.slide]);
    if(!p.look){
      const a=all[name({...p,look:true})].rec;
      for(const k of ['steps','frames','bump','hunt','target','spent','entered','hidden','caught','last'])eq(r[k],a[k]);
    }
  }
  assert(list.length);
  const rows=Object.values(all),sum=fn=>rows.reduce((n,r)=>n+fn(r),0);
  const totals={pairs:list.length,steps:sum(x=>x.rec.steps),frames:sum(x=>x.restored),
    interruptions:sum(x=>x.interrupted),palms:sum(x=>x.palms.count),buffers:rows[0].arrays,
    minimum:[0,1,2].map(i=>Math.min(...rows.map(x=>x.palms.min[i][0])))};
  console.log('Routes',hand,hash(all),JSON.stringify(totals),JSON.stringify(list));
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side='both',filter]=process.argv.slice(2);assert(['left','right','both'].includes(side));
  if(side!=='both')await inspect(side,filter);
  else{
    // loadHands caches the pair. Keep it for both hands rather than
    // pretending to have opened the same two source files twice.
    const pool=await prepare('N29',true);
    const left=await inspect('left',filter,pool),right=await inspect('right',filter,pool);
    for(const [key,a] of Object.entries(left)){
      const b=right[key];for(const k of ['sweep','mark','poses','turns','slide'])eq(a[k],b[k]);
      // Body hashes include hand-specific prompts. Compare those to
      // the matching original directly in pair(), not to the other hand.
      for(const k of ['events','spent','caught','hidden','last','steps','frames'])eq(a.rec[k],b.rec[k],key+' '+k);
    }
    console.log('Hands',hash([left,right]));
  }
}
