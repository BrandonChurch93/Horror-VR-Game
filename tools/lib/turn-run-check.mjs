// R588. Follow two controller runs all the way from the title. One
// changed decision: switch the right flashlight off earlier or later.
// node tools/lib/turn-run-check.mjs PREFIX [short|long]
import assert from 'node:assert/strict';
import {Matrix4} from 'three';
import {pathToFileURL} from 'node:url';
import {hash,hz,dt,per} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {door} from './return-xr-check.mjs';
import {drawing,looking} from './return-xr-sight.mjs';
import {geometry} from './hand-beam-check.mjs';
import {measure,recorderEvidence} from './hand-beam-turn.mjs';
import {catchLight} from './hand-beam-light.mjs';
import {visits,first,plans,reference,compareControls} from './turn-run-route.mjs';
import {build,load} from './turn-run-live.mjs';
import {trace,packets,sensor,warning} from './turn-run-trace.mjs';
import {run,light} from './turn-run-light.mjs';
import {recorder} from './turn-run-panel.mjs';
import {pixels,turnProjection,outline} from './turn-run-pixels.mjs';

const eq=assert.deepEqual,pass=32783;
const record=(v,k)=>v.log.find(r=>r.phase==='night'&&r.game.steps===k);

// Check an exact tangent, then a tiny clip on each side. A clipped
// sphere need not hit any ray on the outermost cells of a 64 x 64 grid.
function edges(){
  const at=(x,y)=>outline(new Matrix4().makeTranslation(x,y,-3));
  const margin=320*(1-1/Math.sqrt(8)),x=3-Math.sqrt(2);
  for(const p of at(0,0))assert(Math.abs(p-margin)<1e-7);
  for(const [i,[u,v]] of [[-1,0],[0,1],[1,0],[0,-1]].entries()){
    assert(Math.abs(at(u*x,v*x)[i])<1e-7);
    assert(at(u*(x+.001),v*(x+.001))[i]<0);
    assert(at(u*(x-.001),v*(x-.001))[i]>0);
  }
  assert.throws(()=>outline(new Matrix4().makeTranslation(0,0,-.99)),{code:'ERR_ASSERTION'});
  return {margin,tangent:x,edgeCount:4};
}

// All controls come from the original page. Challenge copies, never
// steer either game with observations or synthetic damage.
async function failures(item,sim){
  const {v,plan:p}=item,items=[];
  const reject=(id,op)=>{
    assert.throws(op,e=>e.code==='ERR_ASSERTION',id);items.push(id);
  };
  const frame=(id,k,change,test)=>{
    const i=k===v.interruption.step?v.interruption.i:record(v,k).i,log=v.log.slice(),r=log[i]=structuredClone(log[i]);
    change(r);reject(id,()=>test({...v,log},p,sim));
  };
  frame('skipped pull',first,r=>r.controls.right.buttons[0]=0,packets);
  frame('sideways drift',pass,r=>r.controls.left.axes[2]+=.1,packets);
  frame('right stick let go',pass,r=>r.controls.right.axes[2]=0,packets);
  frame('untracked wrist',pass,r=>r.fit.inRig.right[0]+=.01,grips);
  frame('displaced eye',pass,r=>r.head.x+=.001,lenses);
  frame('unreported head in right eye',pass,r=>r.rays[1]++,turnProjection);
  frame('one undrawn view',pass,r=>r.draws.omit=true,drawing);
  frame('body moves in hold',pass,r=>r.meter.root[12]+=.001,light);
  frame('head moves in hold',pass,r=>r.meter.bones[2][1][13]+=.001,light);
  frame('wrong head count',pass,r=>r.meter.counts[2][1]++,light);
  frame('aim unrelated to wrist',pass,r=>r.controls.right.rot=[0,0,0,1],light);
  frame('beam moved off controller',pass,r=>r.controls.right.pos[0]+=.05,light);
  frame('rig skips interpolation',pass,r=>r.fit.body.look=r.rig.yaw,light);
  frame('old beam after turn',pass,r=>r.intent.beam.dir[0]+=.02,light);
  const beat=(id,k,change,test=sensor)=>{
    const i=k/per,beats=v.beats.slice();assert(Number.isInteger(i));
    change(beats[i]=structuredClone(beats[i]));reject(id,()=>test({...v,beats},p,sim.ref));
  };
  beat('light bit flipped',32775,b=>b.recorder.lit=false);
  beat('walking during hold',32775,b=>b.track[0][4][0]+=.01);
  beat('rule ray reversed',32775,b=>{b.input.fx*=-1;b.input.fy*=-1;});
  beat('missing hunt warning',32655,b=>b.sounds=b.sounds.filter(s=>s.what!=='sting'),warning);
  beat('music only at contact',v.interruption.step-1-per,b=>b.sounds.find(s=>s.what==='music').near=[],warning);
  beat('cameras back',v.interruption.step-1,b=>b.recorder.blind=false,recorder);
  beat('claimed repair',v.interruption.step-1,b=>b.jobs[2][1]=b.witness.t,recorder);
  if(p.name==='long'){
    const cap=(a,b,s)=>recorder(a,b,s.ref);
    frame('false shallow press',33505,r=>r.recorder.panel.pressed=0,cap);
    frame('lost contact',33506,r=>r.recorder.panel.use=false,cap);
    frame('withdrawn finger',33510,r=>r.recorder.hand.tip[2]+=.05,cap);
    frame('early work',33510,r=>r.alerts[2].worked=dt,cap);
    frame('left trigger fix',33510,r=>r.controls.left.buttons[0]=1,cap);
    frame('spurious use request',33506,r=>r.wish.use=true,cap);
    frame('button moves off grip',33510,r=>r.recorder.panel.parts[0].face[0]+=.03,cap);
    frame('false ring size',33505,r=>r.recorder.panel.ringR*=2,cap);
    frame('board drops over cap',33506,r=>r.board.y-=.35,cap);
    frame('right eye omits board',33510,r=>r.inside[1].whole=false,cap);
    frame('head and ring in the same direction',33506,r=>{
      const m=r.meter.bones[2][1],face=r.recorder.panel.parts[0].face;
      for(const [i,axis] of ['x','y','z'].entries())m[12+i]=r.head[axis]+2*(face[i]-r.head[axis]);
    },cap);
    frame('wrong countdown',33510,r=>r.prompt=r.lines[0]='Hold the recorder button until the timer ends (7.8 s)',cap);
    frame('false green signal',33510,r=>r.recorder.signal.set='#30d060',cap);
    frame('stale cap at contact',33511,r=>{
      const b=r.recorder.panel.parts[0],g=r.recorder.grips[0];
      b.local=b.value=b.push=g.progress=g.value=0;b.face[2]=g.at[2]=36.2;
    },cap);
    beat('duplicate work',33510,b=>b.recorder.job.prog+=dt,recorder);
  }
  const log=v.log.slice(),i=v.interruption.i+1;
  log[i]=structuredClone(log[i]);log[i].torch.aim[0]+=.1;
  reject('catch beam misses head',()=>catchLight({...v,log}));
  const shots=v.shots.slice(),j=shots.findIndex(s=>s.label==='step-'+pass);
  assert(j>0);shots[j]=structuredClone(shots[j]);shots[j].frames[2].image.rgb='0'.repeat(64);
  await assert.rejects(()=>pixels({...item,v:{...v,shots}}),e=>e.code==='ERR_ASSERTION'&&e.message.includes('original RGB'));
  items.push('altered restored stereo');
  return items;
}

// A completed movement step is read at the following rule update.
// The first recorded packet showing its result need not be a single step.
export function joinRules(v,route,beam,motion){
  const rows=beam.readings.map(b=>{
    const r=route.rows.find(s=>s.step===b.k);
    eq([b.on,b.holdsNext,b.player],[r.flash,r.lit,r.guard]);
    const after=v.log.find(q=>q.game.steps>b.k);
    assert(after&&after.phase==='night'&&after.game.steps<=b.k+per);
    eq([after.actors[0].lit,after.t],[r.lit,r.t]);
    return {step:b.k,t:r.t,on:b.on,sensor:r.angle,clear:r.clear,d:r.d,hold:r.lit,
      vertices:b.corners,triangles:b.triangles,axis:b.part,separation:b.missBy,
      head:b.head,observed:after.game.steps};
  });
  eq(rows.filter(a=>a.hold).length,motion.holding);
  eq(beam.hold.steps,motion.holding*per);
  eq([rows.at(-1).hold,rows.at(-1).t],[false,motion.through+dt]);
  eq([beam.passAt.k,motion.crossing],[pass,pass]);
  return {rows,heldWithoutCorners:rows.filter(a=>a.hold&&!a.vertices).map(a=>a.step),
    litOutsideRule:rows.filter(a=>a.on&&a.vertices&&!a.hold).map(a=>a.step)};
}

export async function check(item,api,b){
  const {plan:p,v,visit,observations}=item;
  const net=network(v,b),draw=drawing(v,p),hands=grips(v,p),eyes=lenses(v),exit=door(v,p);
  const sim=await run(api,p),route=trace(v,p,sim.ref),roots=looking(v,p,sim.ref);
  const {record:original,now}=await reference(api,p);
  eq(measure(p,sim.ref),now);
  const {panel,samples,...motion}=now;
  const beam=light(v,p,sim),match=joinRules(v,route,beam,motion),caught=catchLight(v);
  const repair=recorder(v,p,sim.ref),photos=await pixels(item),ignored=await failures(item,sim);
  eq(panel.length,repair.samples);eq(draw.photos,route.timing.draws);
  eq(eyes.count,hands.poses/2);eq(eyes.count,route.timing.packets+route.timing.tail);
  eq(repair.report,route.timing.report);
  // A failure during the pass must not be concealed by a visible lunge
  // or an average over the two eyes. Later sightings are a separate test.
  const turn=[32730,32760,32783,32790,32805,32845];
  eq(photos.turn.lengths,Array(2).fill([['inside',32726,32845]]),'head on the turn');
  for(const {pixels,k} of photos.turn.tightest.flat())assert(pixels>0,'cropped head at '+k);
  eq(photos.turn.full,turn);
  eq(photos.whole.filter(k=>k<=32845),turn,'contrast and outline in BOTH eyes');
  const at=k=>photos.list.find(a=>a.label==='step-'+k).eyes;
  const short=p.name==='short';
  eq(at(32980).map(e=>[e.type,e.clipped,e.cells]),short?
    [['signal',true,450],['signal',true,327]]:[['low contrast',false,11],['signal',false,12]]);
  for(const k of short?[32953,33105]:[32953,33105,33324,33475,33505,33506,33510]){
    eq(at(k).map(e=>[e.count,e.type]),[[0,'outside'],[0,'outside']],k+' head outside');
  }
  if(!short){
    eq(repair.final.map(a=>a.separation?.excess>0),[true,true,true,false]);
    for(const k of [33324,33475,33505,33506,33510])eq(at(k).map(e=>e.body),[0,0],k+' office view');
  }
  return {name:p.name,visit,observations,net,draw,hands,eyes,exit,route,roots,beam,match,
    motion,source:original,readings:hash(samples),caught,repair,photos,ignored};
}

export function compare(A,B,a,b){
  const x=A.v,y=B.v,split=compareControls(A.plan,B.plan);
  eq([a.name,b.name],visits);eq(a.exit,b.exit);eq(a.motion.turns,b.motion.turns);
  eq(a.motion.stats,b.motion.stats);eq(a.motion.envelope,b.motion.envelope);
  const prefix=x.log.slice(0,record(x,plans.short).i);
  eq(prefix.at(-1).game.steps,plans.short-1);
  for(const [i,r] of prefix.entries()){
    const s=y.log[i];
    for(const key of ['controls','phase','game','actors','head','rig','torch','meter','player','figures'])
      eq(r[key],s[key],i+' '+key);
  }
  const border=Math.ceil(plans.short/per)*per,until=border/per;
  eq(x.beats.slice(0,until),y.beats.slice(0,until));
  eq([x.beats[until].recorder.lit,y.beats[until].recorder.lit],[false,true]);
  // Same guard and same controller positions even after switching
  // off. The light and the pursuit are allowed to differ, not the feet.
  const approach=x.log.slice(prefix.length,x.interruption.i);
  for(const r of approach){
    const s=y.log[r.i],k=r.game.steps;
    eq([r.phase,r.head,r.rig,r.controls.left],[s.phase,s.head,s.rig,s.controls.left],k+' pose');
    for(const key of ['steps','x','z','pitch','yaw','pace','phase'])eq(r.game[key],s.game[key],k+' guard '+key);
    eq([r.torch.pos,r.torch.aim,r.torch.on,s.torch.on],[s.torch.pos,s.torch.aim,false,k<plans.long],k+' hand');
    if(k<=border)eq(r.actors,s.actors);
  }
  eq(a.beam.passAt,b.beam.passAt);eq(a.beam.pose,b.beam.pose);
  eq([a.beam.arm.along,a.beam.passAt.k,b.beam.arm.along],[32782,32783,32782]);
  const repeated=[],changed=[];
  for(const q of a.photos.list.filter(r=>r.phase==='night')){
    const f=b.photos.list.find(s=>s.label===q.label);
    eq(q.step,f.step);
    if(q.step<plans.short){eq(q,f);repeated.push(q.label);}
    else if(q.rgb!==f.rgb)changed.push(q.label);
  }
  eq(repeated,['step-32730','step-32760','step-32783','step-32790','step-32805']);
  const doors=[a,b].map(u=>u.route.travel.passed.map(d=>d.slice(0,2)));
  eq(doors,[[['D15',32980]],[['D15',32980],['D20',33324]]]);
  eq([a.route.travel.steps,b.route.travel.steps],[435,713]);
  eq([a.motion.through,b.motion.through],[546.75,549]);
  eq([a.repair.contact,b.repair.contact,a.repair.credited,b.repair.credited],[null,33506,0,.25]);
  recorderEvidence([a.source,b.source]);
  const delay=b.motion.time-a.motion.time;
  eq([delay*hz,delay],[y.interruption.step-x.interruption.step,6.75]);
  return {split,common:prefix.length,identicalThrough:prefix.at(-1).game.steps,sharedSteps:approach.at(-1).game.steps,
    sharedRules:until,through:hash(x.beats.slice(0,until)),repeated,changed,delay,doors,
    controls:hash([a.source,b.source])};
}

export async function inspect(prefix,names=visits){
  const {api}=await engine(),built=await build();
  try{
    const records=names.map(n=>load(prefix,n)),runs=[];
    for(const item of records)runs.push(await check(item,api,built));
    const data={build:built.summary,geometry:geometry(),edges:edges(),renderer:records[0].v.card,version:records[0].v.version,
      iwer:records[0].v.iwer,runs,comparison:runs.length===2?compare(...records,...runs):null};
    return {...data,digest:hash(data)};
  }finally{built.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,mode,...extra]=process.argv.slice(2);eq(extra,[]);assert(prefix&&(!mode||visits.includes(mode)));
  const r=await inspect(prefix,mode?[mode]:visits);
  console.log(JSON.stringify(r));console.log('Checked',r.digest,r.runs.length);
}
