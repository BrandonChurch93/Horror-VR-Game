// R784. Reuse the actual two-stick approach, including the full turn
// from the court. Change the N30 drawing only during inspection.
// node tools/lib/caster-check.mjs both [walk|sneakIn|run|sides|direct|offset|quarter]
import * as T from 'three';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,rules,hz,nav} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,tests,crossing} from './swivel-input.mjs';
import {chair,slot,duration,stroke} from './swivel-object.mjs';
import {mm} from './swivel-clearance.mjs';
import {outcome} from './swivel-check.mjs';
import * as fixed from './caster-roll.mjs';
const {track,inspect,travel,chord}=fixed;
import {fit,grips,route} from './caster-space.mjs';

const eq=assert.deepStrictEqual,near=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const direct=['walk','sneakIn','run'];
export function drive(hand,key){
  assert(direct.includes(key));
  const start=crossing('brush',hand).rows,rows=start.slice(0,6),base=start[6];
  const pace=key==='sneakIn'?'sneak':key,tilt=pace==='sneak'?.52:.9;
  function add(n,d){
    for(let i=0;i<n;i++){
      const r=structuredClone(base);r.n=1;
      eq([r.left.axes[2],r.right.axes[2],r.left.buttons[3]],[0,0,0]);
      r.left.axes[3]=d*tilt;
      r.left.buttons[3]=Number(d<0&&pace==='run');
      rows.push(r);
    }
  }
  // The first 153 steps of the walk and sneak match the retained
  // failure. Hold at the desk long enough for even the kick to expire.
  // Then walk back out and watch the chair settle all the way home.
  add(90,-1);add(duration,0);add(90,1);add(duration,0);
  return {rows,pace};
}
export function guard(pool,model,geometry,show){
  const {track,sample,inspect}=geometry.driver??fixed;
  const {home,bounds}=geometry,advance=track(home),test=route(geometry),hands=grips(bounds);
  const bin=pool.old[0].instanceMatrix.array,backup=bin.slice(),poses=[];
  let current,interrupted=0;
  function each(q){
    current=sample(q,model,home,advance(q.b,q));
    test.add(current);
  }
  function observe(q){
    const k=q.b.steps;if(!k)each(q);
    eq(k,current.k);
    const old=pool.api.copyAt('N30'),other=pool.api.copyAt('N29');
    const {x,z,knock,code}=q.body.makers[29];
    eq([x,z,knock,code,old.home,old.shown],[home.x,home.z,.45,'N30',home,true]);
    const children=q.things.group.children.slice(),m=slot*16;
    backup.set(bin);
    function back(){
      assert(!model.root.parent&&q.things.group.children.length===children.length);
      assert(q.things.group.children.every((o,i)=>o===children[i]));
      eq(bin,backup);eq(pool.api.copyAt('N30'),old);eq(pool.api.copyAt('N29'),other);
    }
    if(k===0||k===90||current.age===11){
      const stop=new Error('interrupted N30');
      assert.throws(()=>inspect(q,model,current,()=>{throw stop;}),e=>e===stop);back();interrupted++;
    }
    inspect(q,model,current,t=>{
      eq([t.age,t.turn,t.distance],[current.age,current.turn,current.distance]);
      const {root,upper}=model;
      assert(root.parent===q.things.group&&root.visible&&root.parent.visible&&!pool.api.copyAt('N30').shown);
      assert(bin[m]===0&&bin[m+5]===0&&bin[m+10]===0);
      eq(bin.subarray(0,m),backup.subarray(0,m));eq(bin.subarray(m+16),backup.subarray(m+16));
      near(upper.rotation.y+root.rotation.y,t.turn+home.rot);
      const matrices=hash(root.children.map(w=>w.matrixWorld.elements));
      poses.push([k,t.age,t.turn,t.distance,t.roll,matrices]);
      if(!t.distance&&!t.turn&&!t.steer)eq(matrices,poses[0][5]);
      hands.see(t);
      show?.(t,current);
    });
    back();
  }
  return {each,observe,report:()=>({motion:test.report(),gloves:hands.report(),draws:poses.length,
    interrupted,poses:hash(poses),still:poses[0][5],last:poses.at(-1).slice(0,5),
    biggestTurn:Math.max(...poses.map(v=>v[2]))*180/Math.PI})};
}

export async function pair(pool,model,g,key,hand,show){
  const side=Object.hasOwn(tests,key),input=side?crossing(key,hand):drive(hand,key);
  const {rows,pace}=input,control=await run(pool,rows,{hand,seed}),motion=guard(pool,model,g,show);
  const path=[],time=[];
  const trial=await run(pool,rows,{hand,seed,observe:motion.observe,each(q){
    motion.each(q);
    if(side)return;
    const {steps:k,x,z,yaw,phase}=q.b;
    if(k>=63){
      eq([x,phase],[23,'free']);path.push([k,x,z,yaw]);
      if([63,77,90,153,273,363].includes(k))time.push([k,mm(z-g.home.z)]);
    }
  }});
  eq(trial,control);
  const stamp=hash(trial),result=motion.report(),{motion:sweep}=result;
  eq([sweep.steps,result.draws,result.gloves.poses],[trial.steps+1,trial.frames,trial.frames]);
  eq(Object.values(result.gloves.intervals),Array(3).fill(result.draws-1));
  assert(Object.values(result.gloves.swept).every(d=>d>0));
  let events;
  if(side){
    const rec=outcome(trial,key);
    events={knocks:rec.knocks,caught:rec.caught,hunt:rec.hunt,pass:rec.pass};
    if(!rec.knocks.length)eq(sweep.peak,0);
    else assert(Math.abs(sweep.peak-mm(stroke*chord))<.002);
  }else{
    const knocks=trial.beats.flatMap(t=>t.sounds.filter(e=>e.what==='knocked').map(e=>{
      eq([e.thing,e.x,e.z,e.name],['N30',g.home.x,g.home.z,nav.noise[29].name]);return t.step;
    }));
    const first=trial.beats.find(t=>t.step>63);
    eq(first.pace,pace);
    eq([trial.steps,trial.result,trial.holding,trial.changes],[483,null,-1,[]]);
    if(pace==='sneak')eq(knocks,[]);
    if(pace==='walk')eq(knocks,[90]);
    if(pace==='run')eq(knocks,[75]);
    eq(new Set(path.map(p=>p[3])).size,1);
    eq(time[0],[63,850]);assert(time[3][1]<0);eq(time[3][1],time[4][1]);
    assert(time[5][1]>=580&&sweep.begin<90&&sweep.end>273&&sweep.returned===sweep.end+1);
    assert(sweep.peak<=mm(travel)&&sweep.peak>400&&sweep.separation>0);
    eq(result.last,[483,knocks.length?482-knocks[0]:null,0,0,0]);
    events={knocks,pace,path:hash(path),time};
  }
  return {hand,key,stamp,events,...result};
}
// The old two-way test could pull an untouched chair directly into a
// passing guard. A ray can prove a hit, never a pass. Use the entire
// guard square and the glove sweeps for the corrected replay.
async function offset(pool,model,g,hand,tilt,side,quarter=false){
  const tape=crossing('brush',hand).rows,rows=tape.slice(0,6);
  const wait=quarter?15:tilt===.52?30:15,shift=side*(quarter?250:500);
  if(quarter)eq(tilt,.52);
  for(let i=0;i<wait+90;i++){
    const r=structuredClone(tape[6]);r.n=1;
    r.left.axes[2]=i<wait?tilt*side:0;r.left.axes[3]=i<wait?0:-tilt;
    rows.push(r);
  }
  const advance=track(g.home,{twoWayControl:!quarter}),hits=[],path=[];
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),.01,1.59);
  const control=await run(pool,rows,{hand,seed});
  const first=quarter?63+wait:63;
  let v,peak=0;
  const failed=await run(pool,rows,{hand,seed,each({b}){v=advance(b);},observe(q){
    const {steps:k,x,z}=q.b;
    if(k<first)return;
    eq(k,first+path.length);assert(q.body.ok(x,z));
    if(k===63+wait)eq([mm(x),mm(z)],[23000+shift,37400]);
    if(k>=63+wait)eq(mm(x),23000+shift);
    const stock=pool.api.copyAt('N30');
    inspect(q,model,v,t=>{
      ray.ray.origin.set(x,1.6,z);
      peak=Math.max(t.distance,peak);
      const point=ray.intersectObject(model.root,true)[0];
      path.push([k,x,z,t.distance,t.turn,t.age]);
      if(!point)return;
      const {object,faceIndex}=point,c=faceIndex*3;
      const p=object.userData.parts.find(f=>f.first<=c&&c<f.first+f.count);
      hits.push([k,mm(x),mm(z),p.piece,mm(point.point.y),mm(t.distance)]);
    });
    eq(pool.api.copyAt('N30'),stock);eq(model.root.parent,null);
  }});
  eq(failed,control);
  // Retain the quarter-step defect as a negative control. A clear
  // centre ray on the east is not a full-width clearance result.
  if(quarter){
    const knocks=failed.beats.flatMap(b=>b.sounds.filter(e=>e.what==='knocked'));
    eq([path.length,knocks],[91,[]]);
    if(side<0){
      eq([hits.length,hits[0],hits.at(-1)],[41,
        [123,22750,36650,'rib',898,532.547],[168,22750,36350,'seat',505.504,532.547]]);
    }else eq(hits,[]);
    return [hand,shift,mm(peak),hits.length,hits[0],hits.at(-1),knocks,hash(hits),hash(failed)];
  }
  const trial=guard(pool,model,g);
  const after=await run(pool,rows,{hand,seed,each:trial.each,observe:trial.observe});
  eq(after,control);
  eq(after.beats.flatMap(b=>b.sounds.filter(e=>e.what==='knocked')),[]);
  eq([path.length,hits.length],[wait+91,side<0?(wait===30?46:68):0]);
  if(side<0)eq([hits[0][3],hits.at(-1)[3]],['rail','seat']);
  const {motion,gloves,draws,interrupted}=trial.report();
  eq([motion.steps,motion.peak,draws,gloves.poses],[after.steps+1,0,after.frames,after.frames]);
  eq(Object.values(gloves.intervals),Array(3).fill(draws-1));
  assert(motion.separation>0&&Object.values(gloves.swept).every(d=>d>0));
  return {hand,tilt,side,old:[mm(peak),path.length,mm(path.at(-1)[2]),hits.length,
    [hits[0]??null,hits.at(-1)??null,[]],hash(path),hash(after)],motion,draws,interrupted,swept:gloves.swept};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',filter]=process.argv.slice(2);
  assert(['left','right','both'].includes(which));
  eq([rules.player.run,hz],[4,60]);
  const pool=await prepare('N29',true),model=chair(),g=fit(pool,model),all=[];
  console.log('Room',hash(g.proof),JSON.stringify(g.proof));
  if(filter==='quarter'){
    for(const hand of which==='both'?['left','right']:[which])for(const side of [-1,1]){
      const row=await offset(pool,model,g,hand,.52,side,true);
      console.log('Probe',JSON.stringify(row));all.push(row);
    }
    console.log('Middle',hash(all));
  }else if(filter==='offset'){
    for(const tilt of [.52,.9])for(const side of [-1,1]){
      const list=[];
      for(const hand of which==='both'?['left','right']:[which]){
        const row=await offset(pool,model,g,hand,tilt,side);
        console.log('Offset',hash(row),JSON.stringify(row));list.push(row);all.push(row);
      }
      if(list.length>1)eq(list[0].motion,list[1].motion);
    }
    console.log('Sidesteps',hash(all),all.length);
  }else{
    for(const k of [...direct,...Object.keys(tests)]){
      if(filter&&(filter==='direct'?!direct.includes(k):filter==='sides'?direct.includes(k):filter!==k))continue;
      const hands=which==='both'?['left','right']:[which],list=[];
      for(const hand of hands){
        const r=await pair(pool,model,g,k,hand);
        console.log(hand,k,r.stamp,JSON.stringify([r.events,r.motion,r.draws,r.interrupted,r.gloves.min,r.biggestTurn,r.gloves.swept]));
        list.push(r);all.push(r);
      }
      if(list.length>1)for(const f of ['events','motion','draws','interrupted','poses','still','last'])eq(list[0][f],list[1][f]);
    }
    assert(all.length);
    const sum=f=>all.reduce((n,v)=>n+f(v),0);
    console.log('Verified',hash(all),JSON.stringify({pairs:all.length,steps:sum(v=>v.motion.steps-1),
      draws:sum(v=>v.draws),interruptions:sum(v=>v.interrupted)}));
  }
}
