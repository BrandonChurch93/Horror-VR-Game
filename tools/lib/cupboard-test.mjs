// R496. Run from the root: node tools/lib/cupboard-test.mjs
// The observers below see the game's choices. No aim, grip, time, actor,
// sound, outcome or player position is written to an open session.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {follow} from './dock-handoff.mjs';
import {hz,per,world,hash,rules} from './listener-walk.mjs';
import {route,visitPlan} from './cupboard-route.mjs';

const eq=assert.deepEqual,round=n=>+n.toFixed(5),xy=b=>b.witness.guard.map(round);
const signals=(beats,what)=>beats.flatMap(b=>b.sounds.filter(q=>q.what===what).map(()=>b.witness.t));
const hitAt=t=>t*hz+1;
export function readHearing(beats,{depart=33,release=true}={}){
  const at=t=>beats.find(b=>b.witness.t===t);
  for(const [i,b] of beats.entries())eq([b.step,b.witness.t],[i*per,i*rules.dt]);
  const thrown=beats.filter(b=>b.input.throws.length);
  eq(thrown.map(b=>b.witness.t),release?[32.75]:[]);
  eq(signals(beats,'landed'),release?[32.75]:[]);
  const glass=at(32.75);
  eq([xy(glass),glass.broken,glass.holding,glass.witness.player],[[6,9.5],release,release?-1:2,false]);
  if(release){
    const [e]=glass.witness.sound;
    eq([e.what,e.byPlayer,e.loud,e.node,glass.input.throws[0].i],['thrown',false,true,glass.witness.last,2]);
    eq(glass.jar.map(round),[8.676,0,5.932]);
    eq(glass.events.filter(q=>q.type==='thrown').map(q=>q.what),['N3']);
  }
  const first=depart+rules.dt,alert=at(first);
  const w=alert.witness,[s]=w.sound;
  eq(beats.find(b=>b.witness.player)?.witness.t,first);
  eq([at(depart).witness.mode,w.mode,w.heard,s.what,s.self,s.node,s.byPlayer],
    [!release?'patrol':depart===33?'hunt':'search','hunt',first,'run',true,w.last,true]);
  // A new episode from patrol uses the normal warning timer. An episode
  // transferred from a decoy has a separate, explicit sting event (R441).
  eq(alert.events.filter(e=>['hunt','sting'].includes(e.type)).map(e=>[e.type,e.who]),
    (release?['hunt','sting']:['hunt']).map(t=>[t,'listener']));
  for(const what of ['sting','hunt starts']){
    eq(signals(beats,what),[first]);
    eq(alert.sounds.find(e=>e.what===what).who,'listener');
  }
  assert(alert.sounds.some(e=>e.what==='breath'&&e.how==='fast'));
  assert(alert.sounds.some(e=>e.what==='heartbeat'&&e.hunted));
  const footsteps=beats.filter(b=>b.witness.t>=depart&&b.witness.sound.some(e=>e.what==='run'));
  eq(footsteps.map(b=>b.witness.t),Array.from({length:7},(_,i)=>first+i*rules.dt));
  const last=footsteps.at(-1);
  eq([xy(last),last.witness.heard,last.witness.hide],[[10.4,11.5],last.witness.t,-1]);
  const entered=beats.filter(b=>b.events.some(e=>e.type==='hide'));
  assert(entered.length<=1);
  let entry=null;
  if(entered.length){
    const b=entered[0],i=beats.indexOf(b),prev=beats[i-1].witness;
    const w=b.witness,[noise]=w.sound;
    eq(w.sound.length,1);
    eq([w.hidden,noise.hide,noise.r,noise.loud,noise.byPlayer,!!noise.self],
      [7,7,rules.listener.hearSneak,false,true,false]);
    eq(b.events.find(e=>e.type==='hide').hide,'H8');
    const before=world.paths.row(prev.node)[noise.node]/100;
    const heard=w.heard===w.t;
    eq(heard,before<=noise.r);
    eq([w.heard,w.hide],[heard?w.t:last.witness.t,heard?7:-1]);
    eq(!!b.caught,heard&&w.dist<=1.2);
    entry={t:w.t,from:prev.node,node:noise.node,radius:noise.r,before,after:round(w.dist),heard};
  }
  const tail=beats.at(-1),caught=tail.caught;
  eq(signals(beats,'scream'),caught?[tail.witness.t]:[]);
  if(caught)eq(tail.events.at(-1).who,'listener');
  return {first,from:at(depart).witness.mode,last:last.witness.t,entry,
    caught,until:tail.witness.t,search:beats.find(b=>b.witness.t>first&&b.witness.mode==='search')?.witness.t??null};
}

export function trial(env,options={}){
  const {wait=29,release=true,depart=33,press=true,extra=.001}=options;
  const p=route(options),{arrived,pull}=p;
  const hands=[],move=[],make=env.api.makeWay;
  function makeWay(opts){
    const real=make(opts);
    return {...real,step(b,h,flags){
      const did=real.step(b,h,flags),k=b.steps+1;
      if(k>p.leave&&k<=arrived)move.push([b.x,b.z].map(round));
      if(k===1579||k===1580||k===arrived+1||(k>pull-25&&k<=pull)){
        const {cur}=real.state();
        hands.push({k,grip:h.left.grip.map(round),code:cur?.code,d:cur?.d,
          held:cur?.held,did,holding:b.holding,offer:b.offer,closed:flags.closed});
      }
      return did;
    }};
  }
  const r=follow({...env,api:{...env.api,makeWay}},p.payload.rows);
  eq(r.commands,p.commands);
  const [take,next,offered]=hands;
  eq([take.k,take.offer,take.closed,take.grip,next.holding],[1579,2,true,[11.3,1.05,8.5],2]);
  eq([offered.code,offered.holding],['H8',release?-1:2]);
  const stride=rules.player.run/hz;
  eq(move,Array.from({length:96},(_,i)=>[round(6+Math.max(0,i-30)*stride),round(9.5+Math.min(i,30)*stride)]));
  const reach=hands.filter(h=>h.k>=pull-12),pulses=hands.filter(h=>h.did).map(h=>h.k);
  const canFinish=r.end[0]>=pull&&press&&extra>0;
  eq(pulses,canFinish?[pull]:[]);
  if(reach.length){
    eq(reach[0].grip,[10.27,1.05,10.95]);
    for(const [j,h] of reach.entries()){
      eq([h.code,h.held,h.closed],['H8',press,press&&j===0]);
      assert(Math.abs(h.d-(press?j*.2/12:0))<1e-6);
    }
  }
  const outcome=readHearing(r.beats,options);
  const {entry,until,caught}=outcome;
  eq(r.result.chases,[0,0,1]);
  eq(r.result.caughtBy,caught?'listener':null);
  eq(r.end[0],caught?hitAt(until):44*hz);
  eq(r.phases.filter(q=>q[2]==='hidden').map(q=>q[0]),entry?[hitAt(entry.t)]:[]);
  if(!caught)eq([r.end[2],r.end[4]],['hidden',false]);
  const report={wait,depart,release,press,extra,steps:r.end[0],ticks:r.beats.length,
    pulse:pulses[0]??null,pull:reach.at(-1)?.d??null,enter:r.phases[0]?.[1]??null,...outcome,
    hands:hash(hands),stride:hash(move),commands:r.commands,track:r.track,beats:hash(r.beats)};
  return {r,report};
}

export async function check(){
  const env=await engine(),all=[],groups=[],controls=[],nominal=[];
  const one=o=>{const t=trial(env,o);all.push(t.report);return t;};
  const poses=rows=>rows.map(({left,right,head,n})=>[n,head,left.pos,left.rot,left.axes,right]);
  let approach;
  for(const depart of [33,35.5])for(const release of [true,false]){
    const opts={wait:0,depart,release};
    for(const press of [true,false]){
      const {r,report:m}=one({...opts,press});
      const prefix=hash(r.beats.filter(b=>b.witness.t<=32));
      approach??=prefix;eq(prefix,approach);
      controls.push(m);
    }
    eq(poses(route(opts).payload.rows),poses(route({...opts,press:false}).payload.rows));
  }
  eq(controls.map(c=>[c.until,c.caught]),[[43.75,null],[37,'idle'],[35.75,'getting in'],[35.5,'idle'],
    [37.25,'travel'],[37.25,'travel'],[37.5,'idle'],[37.5,'idle']]);
  for(const wait of [29,30]){
    const {report:m}=one({wait,extra:0});
    eq([m.pulse,m.enter,m.caught,m.until],[null,null,'idle',37]);
    assert(m.pull<.2-1e-9&&m.pull>.199999);nominal.push(m.pull);
  }
  const predictions=[];
  for(let wait=0;wait<=hz;wait++){
    const [pull,miss]=wait?[true,false].map(press=>one({wait,press}).report):controls.slice(0,2);
    const a=route({wait}).payload.rows,b=route({wait,press:false}).payload.rows;
    eq(poses(a),poses(b));eq(a.length,b.length);
    eq([miss.pulse,miss.enter,miss.entry,miss.until,miss.caught],[null,null,null,37,'idle']);
    eq([pull.pulse,pull.enter],[2076+wait+25,Math.ceil((2076+wait+25)/per)*rules.dt]);
    const signature=[pull.entry?.t??null,pull.entry?.before??null,pull.entry?.heard??null,pull.caught,pull.until];
    if(hash(groups.at(-1)?.signature??[])!==hash(signature))groups.push({start:wait,signature});
    groups.at(-1).end=wait;
    if(wait===29||wait===30){
      eq(pull.commands,visitPlan(wait===29?'early':'late').commands);predictions.push(pull);
    }
  }
  eq(groups.map(g=>[g.start,g.end,...g.signature]),[
    [0,14,36.5,3.91,false,null,43.75],[15,29,36.75,3.91,false,null,43.75],
    [30,44,37,1.61,true,'hidden',37],[45,60,null,null,null,'getting in',37]]);
  eq(new Set(all.map(r=>r.stride)).size,1);
  eq(all.length,130);
  return {runs:all.length,steps:all.reduce((s,r)=>s+r.steps,0),ticks:all.reduce((s,r)=>s+r.ticks,0),
    caught:all.filter(q=>q.caught).length,controls,nominal,groups,predictions,approach,all:hash(all)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,2);
  console.log('Cupboard',JSON.stringify(await check()));
}
