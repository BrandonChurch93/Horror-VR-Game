// R587. Test the entire two runs, not isolated poses of a character.
// node tools/lib/hand-beam-check.mjs PREFIX [away|follow]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Ray,Vector3} from 'three';
import {hash,hz,dt,per} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {door} from './return-xr-check.mjs';
import {drawing,looking} from './return-xr-sight.mjs';
import {itinerary as earlier} from './return-xr-route.mjs';
import {visits,first,pass,off,itinerary,outcome,play} from './hand-beam-route.mjs';
import {build,load} from './hand-beam-live.mjs';
import {trace,packets,sensor} from './hand-beam-trace.mjs';
import {run,light,catchLight,face} from './hand-beam-light.mjs';
import {pixels} from './hand-beam-pixels.mjs';
const eq=assert.deepEqual;
const record=(v,k)=>v.log.find(r=>r.phase==='night'&&r.game.steps===k);

// Cases where a vertex-only test gets it wrong. Include both windings,
// an interior hit, an edge-only hit, and a face behind the flashlight.
export function geometry(){
  const pt=new Vector3(),ray=new Ray(new Vector3(),new Vector3(0,0,1)),results=[];
  for(const [a,b,c,expected] of [
    [[-2,-1,1],[2,-1,1],[0,2,1],1],
    [[-2,.25,1],[2,.25,1],[0,2,1],1/Math.hypot(1,.25)],
    [[1,1,1],[4,1,1],[1,3,1],1/Math.sqrt(3)],
    [[-2,-1,-1],[2,-1,-1],[0,2,-1],-1/Math.sqrt(6)]
  ]){
    const p=[a,b,c].map(x=>new Vector3(...x));
    const peaks=[0,1,2].flatMap(i=>[1,2].map(d=>face(p[i],p[(i+d)%3],p[(i+3-d)%3],ray,pt)));
    for(const v of peaks)assert(Math.abs(v-expected)<1e-12,'wrong closest angle on face');
    results.push(peaks[0]);
  }
  return results;
}

// Calibrate each type of check with deliberate damage to copies only.
async function failures(item,sim){
  const {v,plan:p}=item,items=[];
  const reject=(id,op)=>{
    assert.throws(op,e=>e.code==='ERR_ASSERTION',id);items.push(id);
  };
  const frame=(id,k,change,test)=>{
    const i=record(v,k).i,log=v.log.slice(),r=log[i]=structuredClone(log[i]);
    change(r);reject(id,()=>test({...v,log},p,sim));
  };
  frame('skipped pull',first,r=>r.controls.right.buttons[0]=0,packets);
  frame('stick drift',pass,r=>r.controls.left.axes[2]+=.1,packets);
  frame('untracked wrist',pass,r=>r.fit.inRig.right[0]+=.01,grips);
  frame('displaced eye',pass,r=>r.head.x+=.001,lenses);
  frame('one undrawn view',pass,r=>r.draws.omit=true,drawing);
  frame('body moves in hold',pass,r=>r.meter.root[12]+=.001,light);
  frame('head moves in hold',pass,r=>r.meter.bones[2][1][13]+=.001,light);
  frame('incorrect head count',pass,r=>r.meter.counts[2][1]++,light);
  frame('aim unrelated to wrist',pass,r=>r.controls.right.rot=[0,0,0,1],light);
  frame('beam moved off controller',pass,r=>r.controls.right.pos[0]+=.05,light);
  const beat=(id,k,change)=>{
    const i=k/per,beats=v.beats.slice();assert(Number.isInteger(i));
    change(beats[i]=structuredClone(beats[i]));reject(id,()=>sensor({...v,beats},p));
  };
  beat('light bit flipped',32775,b=>b.recorder.lit=false);
  beat('walking during hold',32775,b=>b.track[0][4][0]+=.01);
  beat('rule ray reversed',32775,b=>{b.input.fx*=-1;b.input.fy*=-1;});
  const log=v.log.slice(),i=v.interruption.i+1;
  log[i]=structuredClone(log[i]);log[i].torch.aim[0]+=.1;
  reject('catch beam misses head',()=>catchLight({...v,log}));
  const shots=v.shots.slice(),j=shots.findIndex(s=>s.label.startsWith('relit-'));
  assert(j>0);shots[j]=structuredClone(shots[j]);shots[j].frames[0].image.rgb='0'.repeat(64);
  await assert.rejects(()=>pixels({...item,v:{...v,shots}}),e=>e.code==='ERR_ASSERTION'&&e.message.includes('original RGB'));
  items.push('substitution for restored stereo image');
  return items;
}

// The rule consumes the step just completed. Observe the actual hand
// lamp at that step separately from the hold reported one step later.
export function joinRules(v,route,beam){
  const rows=beam.readings.map(b=>{
    const r=route.rows.find(s=>s.step===b.k);
    eq([b.on,b.holdsNext,b.player],[r.flash,r.lit,r.guard]);
    const after=v.log.find(q=>q.game.steps===b.k+1);
    assert(after);
    if(after.phase==='night')eq(after.actors[0].lit,r.lit);
    else eq([r.lit,after.phase],[false,'caught']);
    return {step:b.k,t:r.t,on:b.on,sensor:r.angle,clear:r.clear,d:r.d,
      hold:r.lit,vertices:b.corners,triangles:b.triangles,axis:b.part,
      separation:b.missBy,head:b.head,phase:after.phase};
  });
  eq(rows.filter(a=>a.hold).length,route.replay.lit);
  eq(beam.hold.steps,route.replay.lit*per);
  eq([rows.at(-1).hold,rows.at(-1).t],[false,route.replay.through+dt]);
  const s=beam.passAt;
  return {rows,pass:s.k,heldWithoutCorners:rows.filter(a=>a.hold&&!a.vertices).map(a=>a.step),
    litOutsideRule:rows.filter(a=>a.on&&a.vertices&&!a.hold).map(a=>a.step)};
}

export async function check(item,api,b){
  const {plan:p,v,visit,observations}=item;
  const net=network(v,b),draw=drawing(v,p),hands=grips(v,p),eyes=lenses(v),exit=door(v,p);
  const sim=await run(api,p),route=trace(v,p,sim.ref),roots=looking(v,p,sim.ref);
  const beam=light(v,p,sim),match=joinRules(v,route,beam),caught=catchLight(v);
  const photos=await pixels(item),ignored=await failures(item,sim);
  eq(draw.photos,route.timing.draws);eq(eyes.count,hands.poses/2);
  eq(eyes.count,route.timing.packets+route.timing.tail);
  return {name:p.name,visit,observations,net,draw,hands,eyes,exit,route,roots,beam,match,caught,photos,ignored};
}

export function compare(A,B,a,b){
  const x=A.v,y=B.v;
  eq([a.name,b.name],visits);eq(a.exit,b.exit);
  eq(A.plan.timeline,B.plan.timeline);eq(A.plan.rows.length,B.plan.rows.length);
  const turns=[];
  for(const [i,s] of A.plan.rows.entries()){
    const t=B.plan.rows[i],k=A.plan.timeline[i].k;
    eq({...t,right:{...t.right,rot:s.right.rot}},s,'not wrist only '+k);
    if(hash(s.right.rot)!==hash(t.right.rot))turns.push(k);
  }
  eq(turns[0],pass+1);
  const prefix=x.log.filter(r=>r.phase==='night'&&r.game.steps<=pass);
  for(const r of prefix){
    const s=y.log[r.i];
    for(const key of ['controls','phase','game','actors','head','rig','torch','meter','player','figures'])
      eq(r[key],s[key],r.i+' '+key);
  }
  // The first missed reading is itself calculated on exactly the
  // same approach. The two simulations diverge AFTER that sample.
  const n=(x.interruption.step-1)/per;
  eq(x.beats.slice(0,n),y.beats.slice(0,n));
  const last=record(x,x.interruption.step-1),other=record(y,x.interruption.step-1);
  for(const k of ['head','game','actors','rig','figures','player'])eq(last[k],other[k],k+' before release');
  eq(last.meter.bones,other.meter.bones);eq(last.meter.root,other.meter.root);
  assert.notDeepEqual(last.torch.aim,other.torch.aim);
  eq([last.torch.on,other.torch.on,x.beats[n].recorder.lit,y.beats[n].recorder.lit],[true,true,false,true]);
  // Once the controller turns, the lamp and illuminated geometry
  // differ even though the guard, eyes, hand and actor haven't moved
  // relative to their counterparts in the other run.
  const crossing=({k,lit,on,gaze,pos,feet,player})=>({k,lit,on,gaze,pos,feet,player});
  eq([a.beam.pose,crossing(a.beam.passAt)],[b.beam.pose,crossing(b.beam.passAt)]);
  eq(a.beam.arm.along,b.beam.arm.along);
  eq(a.beam.arm.across,b.beam.arm.across);
  for(let k=pass+1;k<=last.game.steps;k++){
    const q=record(x,k),r=record(y,k);
    for(const key of ['game','actors','head','rig','player','figures'])
      eq(q[key],r[key],k+' '+key);
    eq([q.torch.pos,q.meter.bones],[r.torch.pos,r.meter.bones]);
    assert.notDeepEqual(q.torch.aim,r.torch.aim);
  }
  const repeated=[];
  for(const q of a.photos.list.filter(r=>r.phase==='night')){
    const f=b.photos.list.find(s=>s.label===q.label);
    if(q.step<=pass){eq(q,f);repeated.push(q.label);}
    else{eq(q.step,32790);assert.notEqual(q.rgb,f.rgb);}
  }
  eq(repeated,['step-32730','step-32775']);
  eq([a.route.travel.passed.length,b.route.travel.passed.length],[0,1]);
  eq([a.route.replay.through,b.route.replay.through],[546.25,546.75]);
  eq([a.route.timing.packets,b.route.timing.packets],[x.interruption.i+1,y.interruption.i+1]);
  // The guard gets physically beyond the held feet in BOTH visits.
  // Test for getting through the door, not just for passing the feet.
  eq([a.beam.arm.along,a.beam.passAt.k,b.route.travel.passed[0].slice(0,2)],
     [32782,32783,['D15',32980]]);
  eq([a.route.travel.steps,b.route.travel.steps],[150,435]);
  eq([a.beam.hold.key,b.beam.hold.key],[a.beam.pose,a.beam.pose]);
  eq([a.beam.passAt.triangles,b.beam.passAt.triangles],[0,31]);
  eq(a.beam.arm.heldClear,Array.from({length:11},(_,i)=>32780+i));
  eq(b.beam.arm.heldClear,[]);
  eq(b.beam.arm.heldOff,[32806,32807,32810,32815,32820]);
  for(const [i,u] of [a,b].entries()){
    const split=u.match.rows.find(r=>r.step===last.game.steps);
    eq([split.on,split.clear,split.hold,split.triangles,split.vertices,split.head],
       i?[true,true,true,382,257,221]:[true,true,false,0,0,0]);
    const shot=key=>u.photos.list.find(s=>s.label===key).eyes;
    const states=rows=>rows.map(e=>[e.signal,e.clipped]);
    eq(states(shot('step-32730')),[[true,false],[true,false]]);
    eq(states(u.photos.diff.dark.eyes),i?[[false,true],[false,true]]:[[false,false],[true,false]]);
    // Not seeing the Statue in the image is not proof the beam missed.
    for(const tag of ['step-32790','interrupted'])
      eq(shot(tag).map(e=>[e.type,e.body]),[['outside',0],['outside',0]],tag);
    eq(states(shot('end-50')),[[true,true],[true,true]]);
    eq(u.photos.diff.head.map(e=>e.distinct>0),[!i,!i]);
  }
  const delay=b.route.replay.t-a.route.replay.t;
  eq(delay*hz,y.interruption.step-x.interruption.step);
  return {repeated,common:prefix.length,past:n,split:turns[0],release:last.game.steps,
    cutoff:off,delay,through:hash(x.beats.slice(0,n)),turns:hash(turns)};
}

// Additional INPUT replays, not new browser visits or inferred wins.
async function alternatives(api){
  const results=[];
  for(const [name,t,who] of [['rush',545.5,'statue'],['beam',546,'statue'],['lift',546.75,'statue'],['wait',606.25,null]]){
    const p=name==='lift'?itinerary(name):earlier(name),ref=await play(api,p),s=ref.summary;
    eq([s.t,s.result?.caughtBy??null],[t,who]);
    if(!who)eq(ref.beats.at(-1).jobs,[['J3',222.75],['J6',343.5],['J11',602.5]]);
    const lit=ref.seen.filter(r=>r.t>=544.25&&r.t<=547&&r.lit);
    if(name==='lift')eq(outcome(p,ref).lit,10);
    if(name==='beam')eq(lit.length,7);
    results.push({name,t,who,steps:s.steps,commands:p.commands,lit:lit.length,
      through:lit.at(-1)?.t??null,record:hash(ref.beats),jobs:ref.beats.at(-1).jobs});
  }
  return results;
}

export async function inspect(prefix,names=visits){
  const {api}=await engine(),built=await build();
  try{
    const records=names.map(n=>load(prefix,n)),runs=[];
    for(const item of records)runs.push(await check(item,api,built));
    const both=runs.length===2;
    const data={build:built.summary,geometry:geometry(),renderer:records[0].v.card,version:records[0].v.version,
      iwer:records[0].v.iwer,runs,comparison:both?compare(...records,...runs):null,other:both?await alternatives(api):null};
    return {...data,digest:hash(data)};
  }finally{built.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,mode,...extra]=process.argv.slice(2);eq(extra,[]);assert(prefix&&(!mode||visits.includes(mode)));
  const r=await inspect(prefix,mode?[mode]:visits);
  console.log(JSON.stringify(r));console.log('Checked',r.digest,r.runs.length);
}
