// R515. node tools/lib/amphora-handoff.mjs game|return
// The R89 sampler looks at the end of each COMPLETE 15-step interval.
// A catch is different: game.js takes the root on step ONE, then the
// lunge takes over. Read both clocks. Never complete a dead session.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {checked,install,sha} from './amphora-variant.mjs';
import {BODY_PER_RULE as per,RULES_DT as dt} from '../../src/core/time.js';
const eq=assert.deepEqual,[variant,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['game','return'].includes(variant));
const trial=variant==='return',key=+trial;
const game=checked('src/game/game.js','21556dcbcd17546633033c56d407ae76a7a3904954caadd86cae5449e37224e3').toString();
assert(game.includes('session.step();\n      at = [0, 1, 2].map((i) => standing(session.creature(i, 1), i));'));
assert(game.includes('const c = at[end.who]; end.from = [c.x, c.z];'));
checked('src/game/session.js','a59f0b579615292a287e9ffda1d947e9fa75caf914fedc3b8f306c3338c8d0b6');
checked('src/game/bot.js','547e669a9359fd35be33d69afb7b6132c182f101953cf91b5d2dc88bb203050c');
checked('src/game/body.js','1da26fdcf21ca9a3c46c70b4378a8a1f703c71eabb3dc6830279dc8e9bd4ba2d');
const rules=JSON.parse(checked('config/rules.json','ef1cd7c7ca609cd4f27c4529f2c249f3de1597ba929a829024c837da94001ae5'));
install(variant,false);
const {loadWorld}=await import('./world-node.mjs');
const {createSim,SKILLS}=await import('../../src/sim/night.js');
const {openSession,topSpeeds}=await import('../../src/game/session.js');
const {makeBody}=await import('../../src/game/body.js'),{makeBot}=await import('../../src/game/bot.js');
eq(createSim.toString().includes('R515, a candidate'),trial);
const world=loadWorld('data',{losTable:false,keep:1500}),{nav,sight}=world;
const sim=createSim(world),geometry=createSim(world);
const map=JSON.parse(read('data/map.json')),free=new Uint8Array(read('data/free.u8'));
const brain='average',body=makeBody({nav,map,free,sight,rules});
const source=makeBot({sim,nav,body,skill:SKILLS[brain],rules});
const rate=topSpeeds(rules).map(x=>x*dt),follow=rules.stage.follow;
const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v);
const point=n=>[world.X[n],world.Y[n]];
const at=o=>[o.x,o.z],f=x=>+x.toFixed(6);
const close=(a,b)=>assert(dist(a,b)<1e-8,JSON.stringify([a,b]));
const interpolate=(a,b,k)=>a.map((x,j)=>x+(b[j]-x)*k);
const digest=x=>sha(JSON.stringify(x));
const entered=c=>({node:c.node,b:c.budget??0,hop:c.budget>0&&c.tgt!==undefined&&c.node!==c.tgt?
  geometry.nextHop(c.node,c.tgt):null});

// Offline geometry only: compare the original follower to R515c's
// proposal to count a walk back down the old edge as movement. This
// comparison never writes the simulation, its inputs or its renderer.
// Endpoints are in the plane, before interpolation from the wake perch.
function predict(i,prior,next,origin,to,returnAware,awake,lit){
  const chord=dist(point(prior.node),point(next.node));
  const along=Math.max(0,chord+next.b-prior.b);
  const through=chord?geometry.nextHop(prior.node,next.node):next.hop;
  const flipped=prior.hop!==null&&through!==prior.hop;
  const cost=flipped?prior.b+chord+next.b:chord?along:Math.abs(next.b-prior.b);
  const credit=returnAware?Math.min(rate[i],cost):along;
  const gap=dist(origin,to);
  const min=(!i&&lit)||gap<=follow.near?0:follow.least*dt;
  const permitted=Math.min(Math.max(min,credit)*follow.slack,Math.max(credit,rate[i]*follow.most));
  const result=!awake||gap<=permitted?to:
    interpolate(origin,to,Math.max(permitted,gap-follow.lag)/gap);
  return result;
}
const contacts=[],ends=[],periods=[],longest=[],offenders=[],boundary=[];
const rows=rate.map(()=>({n:0,over:0,out:0,max:0,lit:0,stuck:0,changed:0,first:null,
  alt:{over:0,out:0,max:0,lit:0,stuck:0}}));
function add(entry,from,to,target,lit,wasLit,i){
  const d=dist(from,to),gap=dist(to,target);
  if(d-rate[i]>.02)entry.over++;
  assert(d<=rate[i]*follow.most+1e-7);
  if(!i&&lit&&wasLit&&d>1e-6)entry.stuck++;
  entry.max=Math.max(entry.max,gap);
  if(gap>follow.near){entry.out++;if(!i&&lit)entry.lit++;}
}
for(let seed=1;seed<=40;seed++){
  const s=openSession({sim,nav,map,rules,seed,body,source,brain});
  const n=s.night,history=n.C.map(c=>({address:entered(c),root:n.posOf(c),alt:n.posOf(c)}));
  const intervals=new Map(),trail=[];let count=0,ended=null,complete=0;
  function extend(kind,active,record){
    if(!active){intervals.delete(kind);return;}
    let a=intervals.get(kind);
    if(!a){
      const out=kind==='held'?periods:longest;
      out.push(a={seed,first:record.t,prev:trail.slice(-2),begin:record});
      intervals.set(kind,a);
    }
    a.last=record.t;a.seconds=a.last-a.first+dt;
    if(kind==='held'){
      // A lit pose that stood still can be a long way off its rules.
      eq(record.target,a.begin.target);eq(record.root,a.begin.root);
      if(record.beam)a.beam=(a.beam??0)+1;
      if(record.onRoot)a.onRoot=(a.onRoot??0)+1;
    }
  }
  // Snapshot in onStep: before bot.think opens the next interval, not
  // after it has changed the clock or woken an additional creature.
  s.onStep(()=>{
    const t=n.t;eq(t,count*dt);count++;
    const endedNow=n.done;
    n.C.forEach((c,i)=>{
      const prev=history[i],address=entered(c),target=n.posOf(c);
      const publicDraw=s.creature(i,1),lit=!!c.lit,awake=c.awake;
      const calc=(old,alt)=>predict(i,prev.address,address,old,target,alt,awake,lit);
      const root=calc(prev.root,false),alt=calc(prev.alt,true);
      const skip=!prev.awake||!awake||prev.up>0;
      const draw=at(publicDraw),ruled=at(s.ruledCreature(i,1));
      const next={address,root,alt,awake,lit,target,up:publicDraw.up,draw,ruled};
      history[i]=next;
      if(endedNow&&n.result.caughtBy===c.id)ended={i,c,prev,next};
      if(endedNow||skip)return;
      const row=rows[i];row.n++;
      close(draw,root);close(ruled,target);
      // R89 compares the actual two returned positions, not an analytic
      // gap rounded to centimetres. Wake and endpoint interpolation can
      // put a strict boundary on either side by a few machine units.
      const gap=dist(draw,ruled),analytic=dist(root,target);
      if((gap>follow.near)!==(analytic>follow.near)){
        assert(Math.max(Math.abs(gap-follow.near),Math.abs(analytic-follow.near))<1e-10);
        boundary.push({seed,i,t,lit,gap,analytic});
      }
      add(row,prev.draw,draw,ruled,lit,prev.lit,i);
      add(row.alt,prev.alt,alt,target,lit,prev.lit,i);
      if(dist(root,alt)>1e-6){
        row.changed++;
        if(!row.first)row.first={seed,t,d:f(dist(root,alt))};
      }
      if(i)return;
      const record={t,lit,torch:!!n.P.flash,mode:c.mode,
        node:c.node,hop:address.hop,paid:f(address.b),target:target.map(f),root:root.map(f),gap:f(gap),alt:f(dist(alt,target))};
      if(lit&&gap>follow.near){
        // The rule has already held this target in place. For comparison
        // only, ask the same ray test about the stopped drawing. Never set
        // c.px/c.py or return the alternative answer to the simulation.
        assert(n.P.own&&prev.awake);
        close(target,prev.target);
        record.beam=n.beamOn(c);record.onRoot=n.beamOn({...c,px:draw[0],py:draw[1]});
      }
      extend('any',gap>follow.near,record);extend('held',lit&&gap>follow.near,record);
      trail.push(record);if(trail.length>2)trail.shift();
    });
  });
  let steps=0;
  while(!s.over){
    s.step();steps++;
    if(steps%per===0){
      // This is exactly when tools/follow.mjs samples. The listener
      // restored the same points that step 15 now actually supplies.
      complete++;
      for(const [i,h] of history.entries()){
        eq(at(s.creature(i,1)),h.draw);eq(at(s.ruledCreature(i,1)),h.ruled);
      }
    }
  }
  const M=n.result;
  eq(complete,count-1);
  eq(steps,(count-1)*per+1);
  ends.push([seed,M.win,M.reason,M.caughtBy,M.tCatch??M.endT??null,n.t]);
  if(M.reason!=='caught'){eq(ended,null);continue;}
  assert(ended);const {i,c,prev,next}=ended;
  eq([M.caughtBy,M.tCatch,c.awake,prev.up,next.up],[c.id,n.t,true,0,0]);
  const used=[n.P.px,n.P.py],post=at(body.state),target=next.target;
  const h=s.inputs.at(-1),before=[h.x,h.y],free=n.P.hidden<0&&n.P.entering<=0;
  // At a hide the rules explicitly take the hiding node, not the eye
  // approaching it. Do not count this change of reference as a body move.
  const justLeft=s.told.some(o=>o.type==='unhide');
  const anchor=free&&!justLeft?null:nav.hides[n.P.hidden>=0?n.P.hidden:n.P.hideIdx];
  close(target,[c.px,c.py]);close(used,anchor?point(anchor.node):before);
  assert(Math.abs(c.eP-dist(used,target))<1e-8);
  const start=at(s.creature(i,0)),visible=at(s.creature(i,1)),guide=at(s.ruledCreature(i,1));
  close(start,prev.root);close(visible,interpolate(prev.root,next.root,1/per));
  close(guide,interpolate(prev.target,target,1/per));
  const radius=free?(i===2?rules.listener.touch:rules.catchR):null;
  if(free)assert(c.eP<=radius&&c.dP<=radius+1.2);
  const after=dist(visible,post);
  const info={seed,who:c.id,t:n.t,while:M.catchWhile,free,radius,ruled:f(c.eP),path:f(c.dP),
    anchor:anchor?.code??null,toAnchor:f(dist(used,before)),guardStep:f(dist(before,post)),
    start:f(dist(start,before)),root:f(after),
    ruleLag:f(dist(target,visible)),rawLag:f(dist(guide,visible)),
    lastFull:f(dist(prev.root,prev.target)),alt:f(dist(interpolate(prev.alt,next.alt,1/per),post))};
  contacts.push(info);
  if(free&&after>radius)offenders.push(seed);
}
eq(digest(ends),['74ca0f243c279e1655fd9fc27628f4f13b669cf525573d1f18def8ae25b2aea3',
  '77b6c5d00c5a9302480375af874e6a723d64ebea90bec3baa97bfe0d609fee5e'][key]);
for(const row of rows){
  row.max=f(row.max);row.alt.max=f(row.alt.max);
  eq([row.stuck,row.alt.stuck],[0,0]);
}
const order=a=>a.sort((x,y)=>y.seconds-x.seconds||x.seed-y.seed);
const focus=order(longest)[0];order(periods);
console.log('Follow',JSON.stringify({variant,rows,peak:focus,periods,boundary}));
const count=rate.map((_,i)=>contacts.filter(c=>c.who===['statue','lamp','listener'][i]).length);
const worst=k=>contacts.reduce((q,r)=>q[k]>=r[k]?q:r);
const outcomes={variant,hash:digest(ends),wins:ends.filter(e=>e[1]).length,catches:count,
  free:contacts.filter(c=>c.free).length,beyond:offenders,longest:worst('ruleLag'),prior:worst('lastFull'),
  changed:contacts.filter(c=>c.root!==c.alt).map(c=>c.seed),proof:digest(contacts)};
console.log('Handoff',JSON.stringify(outcomes));
for(const item of contacts)console.log('Contact',JSON.stringify(item));
// Controls from the original R89 observer on precisely these nights.
eq(rows.map(r=>[r.n,r.out,r.lit]),[
  [[56371,116,0],[48173,48,0],[59794,82,0]],
  [[52594,233,205],[46309,0,0],[54477,9,0]]
][key]);
eq([count,focus.seconds],[[[10,4,4],2.75],[[9,5,8],37.5]][key]);
eq(periods.reduce((n,r)=>n+r.seconds/dt,0),rows[0].lit);
eq(periods.map(x=>[x.seed,x.first,x.last,x.seconds,x.begin.gap]),
  trial?[[29,597.75,634.75,37.25,.35],[36,337.5,350.75,13.5,.59678],[36,380.75,381,.5,.350022]]:[]);
eq(rows.map(r=>[r.over,r.alt.over,r.alt.out,r.alt.lit]),[
  [[132,146,76,0],[45,47,36,0],[33,52,27,0]],
  [[38,0,0,0],[3,0,0,0],[10,0,0,0]]
][key]);
eq(outcomes.proof,[
  '35f5decf3310344c477983b8b34d8b6851a72d13a462eb873cf8c7a1dc0472d1',
  'cd082da0128a53988341414e198df44edef55a9441459e8909db6c2907eafe2f'
][key]);
