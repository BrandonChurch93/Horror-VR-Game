// R785. Title to N33 and H23 with only recorded controllers and head
// poses. No forced sound, enemy, player, hide, seed change or clock jump.
// node tools/lib/bin-check.mjs both stops|stall
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sim,rules,hz,per,map,world} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed} from './swivel-input.mjs';
import {bin,stall,grip,visit,paths} from './bin-route.mjs';

const eq=assert.deepStrictEqual;
const mm=x=>Math.round(1e6*x)/1e3+0;
const near=(a,b,e=1e-8)=>assert(Math.abs(a-b)<e,a+' versus '+b);
const event=(r,type)=>r.beats.flatMap(v=>v.told.filter(e=>e.type===type).map(e=>[v.step,e]));
const sound=(r,type)=>r.beats.flatMap(v=>v.sounds.filter(e=>e.what===type).map(e=>[v.step,e]));
const at=(r,k)=>{eq(k%per,0);const b=r.beats[k/per];eq(b.step,k);return b;};
const leads=new Set(['brush','early','late']);
const samples=[
  ['early','walk'],['late','walk'],['early','walk',199],['brush','walk'],
  ['clear','walk'],['quiet','walk'],['early','run'],['late','run'],
  ['early','sneak'],['late','sneak']
];
const limits={walk:rules.listener.hearWalk,sneak:rules.listener.hearSneak,run:rules.listener.hearRun};
eq([seed,limits,rules.noise[bin.reach],stall.entry,sim.hides[22].noisy],
   [19,{walk:9,sneak:2.5,run:20},12,'quiet',false]);

// The game still draws a generic pail at N33. Check the real matrix and
// copy slot, not just the rule's bump or the label assigned by things.
function matrices(pool,kick){
  const g=pool.props.copies,mesh=g.getObjectByName('copies: clang metal'),m=new T.Matrix4();
  eq([mesh?.userData.prop,mesh?.count,mesh?.geometry.index.count],['clang',5,1872]);
  const yaw=111*Math.PI/180,frames=[],states=[];
  const others=[[9.3,7,47],[.85,9.2,94],[33.2,7.1,282],[57.2,10.6,298]]
    .map(([x,z,deg])=>new T.Matrix4().makeRotationY(deg*Math.PI/180).setPosition(x,0,z).elements);
  function frame({things,b,session}){
    const step=b.steps,down=!!kick&&step>kick,y=down?.139:0,z=down?Math.PI/2:0;
    const a=pool.api.copyAt(bin.code),what=things.drawn(32);
    eq([a.kind,a.code,a.room,a.shown,a.at,what,things.as(32),session.night.nmDone[32]],
       ['clang','N33','rest',true,[bin.x,y,bin.y],down?'fallen':'standing','copy',down?kick/hz+6:0]);
    eq([mesh.visible,mesh.material.visible],[true,true]);
    near(a.turn[0],yaw);eq(a.turn.slice(1),[0,z]);
    for(const [j,v] of others.entries()){
      mesh.getMatrixAt(j,m);m.premultiply(mesh.matrixWorld);
      for(let i=0;i<16;i++)near(m.elements[i],v[i],2e-6);
    }
    mesh.getMatrixAt(4,m);
    const actual=m.premultiply(mesh.matrixWorld).toArray();
    const want=new T.Matrix4().makeRotationFromEuler(new T.Euler(0,yaw,z,'YXZ')).setPosition(bin.x,y,bin.y);
    for(let i=0;i<16;i++)near(actual[i],want.elements[i],2e-6);
    if(states.at(-1)?.[1]!==what)states.push([step,what]);
    frames.push([step,actual]);
  }
  function summary(r){
    eq(frames.length,r.frames);
    eq(states,kick?[[0,'standing'],[kick+1,'fallen']]:[[0,'standing']]);
    return {states,matrices:hash(frames)};
  }
  return {frame,summary};
}

// Reconstruct the hearing distance BEFORE the Listener advances. In
// particular, the distance in the emitted beat already includes its move.
// These two actors occupy different links. Check both ends of each one.
function feet(before,a){
  const {IP,IX,WT,X,Y}=world,from=before.node,to=sim.nextHop(from,before.target);
  const j=IX.indexOf(to,IP[from]);assert(j>=IP[from]&&j<IP[from+1]);
  const w=WT[j],b=before.budget,[end,span,d]=a.hop;
  assert(b>0&&b<w&&d>0&&d<span&&![from,to].includes(end)&&![from,to].includes(a.guardNode));
  for(const [axis,v] of [X,Y].entries())near(v[from]+(v[to]-v[from])*b/w,before.at[axis]);
  const line=Math.hypot(before.at[0]-a.guard[0],before.at[1]-a.guard[1]);
  const routes=[];
  for(const [i,x] of [[from,b],[to,w-b]])
    for(const [k,z] of [[a.guardNode,d],[end,span-d]])routes.push(x+sim.dist(i,k)+z);
  return Math.max(line,Math.min(...routes));
}

function hearing(r,p){
  const {key,pace,mm:gap,marks:m}=p,t=m.rule,knock=leads.has(key);
  const a=at(r,t),before=at(r,t-per),early=key==='early',dash=key==='sprint';
  const heard=knock&&!early||dash;
  eq([a.t,a.pace,a.mask,a.pa,mm(a.guard[0]-bin.x),mm(a.guard[1]-bin.y),a.guardNode],
     [t/hz,pace,false,false,0,gap,7406]);
  eq(event(r,'bump'),knock?[[t,{type:'bump',what:bin.code}]]:[]);
  eq(sound(r,'knocked'),knock?[[t,{what:'knocked',thing:bin.code,kind:'clang',name:'Bin',x:bin.x,z:bin.y}]]:[]);
  eq(a.sounds.filter(e=>e.what==='steps').map(e=>[e.pace,e.wet]),[[pace,false]]);
  const binDistance=sim.dist(before.node,bin.node),distance=feet(before,a);
  eq([before.mode,before.node,binDistance],['patrol',early?5674:5884,early?12.75:11.6]);
  assert(before.heard<0&&before.awake);
  eq(distance<=limits[pace],dash);
  eq(heard,dash||knock&&binDistance<=rules.noise[bin.reach]);
  eq([a.mode,a.heard,a.last],[heard?'hunt':'patrol',heard?t/hz:before.heard,heard?(dash?a.guardNode:bin.node):before.last]);
  if(heard)eq([a.target,a.player],[a.last,true]);
  eq(a.sounds.filter(e=>e.what==='hunt starts').map(e=>e.who),heard?['listener']:[]);
  return {at:t,mm:gap,pace,binDistance,footMm:mm(distance),target:heard?a.last:null};
}

function verdict(r,p,arm){
  const {key,marks:m,travel,pull,arc}=p;
  const chase=key==='brush'||key==='late'||key==='sprint';
  const hunt=chase?3180:travel==='run'?3195:null;
  const caught=!hunt?null:!travel?3285:travel==='sneak'?3345:chase?3315:3330;
  const start=travel&&pull===200&&(!caught||caught>m.pull)?Math.ceil(m.pull/per)*per:null;
  const hide=start&&!caught?start+5*per:null;
  eq(event(r,'hunt'),hunt?[[hunt,{type:'hunt',who:'listener'}]]:[]);
  eq(event(r,'caught'),caught?[[caught,{type:'caught',who:'listener'}]]:[]);
  eq(event(r,'hide').map(([k,e])=>[k,e.hide]),hide?[[hide,stall.code]]:[]);
  eq(sound(r,'in hiding').map(([k,e])=>[k,e.spot,e.noisy]),hide?[[hide,stall.code,false]]:[]);
  eq(r.changes,[...(start?[[start+1,'entering']]:[]),...(hide?[[hide+1,'hidden']]:[])]);
  eq([r.grabs,r.throws,r.landings,r.holding,r.uses],[[],[],[],-1,start?[m.pull]:[]]);
  eq(r.steps,caught?caught+1:m.end);
  if(!hunt)assert(r.beats.filter(b=>b.awake).every(b=>b.mode==='patrol'&&b.heard<0));
  if(caught){
    eq([r.result.caughtBy,r.result.endT,r.result.bumps],['listener',caught/hz,Number(leads.has(key))]);
    const hit=at(r,caught);
    eq([hit.entry>0,hit.hidden],[!!start,-1]);
    assert(hit.range<=rules.listener.touch&&hit.t-hit.heard<=rules.listener.memory);
  }else eq(r.result,null);
  if(travel){
    eq([m.leave,m.stop,m.grab,m.pull],travel==='sneak'?[3181,3325,3341,3354]:
      [3181,travel==='run'?3217:3253,3269,3282]);
    const reached=m.pull<r.steps;
    eq(arm,[[m.grab,0,0,0],...(reached?[[m.pull-1,199,0,arc?0:60.002],
       [m.pull,pull,Number(pull===200),arc?0:pull===200?60.667:60.002]]:[])]);
  }
  if(hide){
    eq(at(r,hide).hidden,22);
    assert(r.beats.filter(b=>b.step>=hide).every(b=>b.hidden===22));
  }
  return {hunt,catch:caught,enter:start,hide,last:r.beats.at(-1).t};
}

export async function replay(pool,hand,[key,travel,pull=200,arc=false],observe){
  const route=visit(key,hand,{travel,pull,arc}),{rows,marks:m}=route;
  assert(m.depart>2&&m.depart<rows.length);
  eq(rows.slice(2,m.depart).reduce((s,r)=>s+r.n,0),3181);
  const glass=matrices(pool,leads.has(key)?m.rule:0),arm=[],approach=[],transfer=[],doors=[];
  const r=await run(pool,rows,{hand,seed,second:{after:0,code:stall.code},each:q=>{
    const {b,body}=q,k=b.steps;
    if(k===1)eq([body.makers[32].knock,body.makers[32].canThrow,q.session.night.hideOpen[22]],[.45,false,1]);
    if(k>=m.start&&k<=m.turn){
      near(b.x,map.start.x+(k-m.start)/hz);near(b.z,map.start.y);
      if(k>m.start)eq(b.pace,'sneak');
      if(k===2520||k===3000)doors.push([k,mm(b.x),mm(b.z)]);
    }
    if(k>m.begin&&k<=m.pass){
      const d=Math.hypot(b.x-bin.x,b.z-bin.y);
      if(k<m.pass)assert(d>.45);else eq(mm(d),route.mm);
      eq(b.pace,k===m.pass?route.pace:route.pace==='sneak'?'sneak':'walk');
      approach.push([b.x,b.z,b.pace]);
    }
    if(travel&&k>m.leave&&k<=m.stop)eq(b.pace,travel);
    if(k===m.stop){near(b.x,m.x);near(b.z,m.z);}
    if(travel&&k>=m.leave&&k<=Math.min(m.pull,3345))
      transfer.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hand,b.beamFrom,b.torch]);
  },observe:q=>{
    glass.frame(q);
    const k=q.b.steps;
    if(travel&&[m.grab,m.pull-1,m.pull].includes(k)){
      const {cur:c,pulses}=q.way.state();
      eq([c.code,c.mode,c.kind,c.given,c.rest,c.open,c.held,c.need,c.way],
        [stall.code,'in','shut',true,grip,true,true,.2,[0,0,-1]]);
      eq(q.b.hand.map(mm),arc?c.handle.map(mm):[36705,1015,38407-mm(c.d)]);
      const gap=new T.Vector3(...q.b.hand).distanceTo(new T.Vector3(...c.handle));
      arm.push([k,mm(c.d),pulses,mm(gap)]);
    }
    observe?.(q,route);
  }});
  eq(doors,[[2520,26000,37400],[3000,34000,37400]]);
  const outcome=verdict(r,route,arm),ear=hearing(r,route);
  const data={hand,key,travel:travel??'stop',pull:travel?pull:null,pass:m.pass,ear,arm,outcome,doors,
    steps:r.steps,frames:r.frames,inputs:r.inputs,body:r.body,rules:r.rules,display:r.display,
    approach:hash(approach),transfer:hash(transfer),outgoing:hash(rows.slice(m.depart)),
    after:hash(r.beats.filter(b=>b.step>=3180)),
    ...glass.summary(r),replay:hash(r)};
  return data;
}

export async function check(which,mode){
  assert(['both','left','right'].includes(which)&&['stops','stall'].includes(mode));
  const hands=which==='both'?['left','right']:[which],pool=await prepare('N29',true,{rest:true});
  const plan=mode==='stops'?Object.keys(paths).map(k=>[k]):samples;
  const list=[];
  for(const hand of hands){
    const same=[];
    for(const job of plan){
      const a=await replay(pool,hand,job);
      if(hand==='right'&&which==='both'){
        const b=list[same.length];
        for(const k of ['key','travel','pull','ear','outcome','arm','doors','rules','approach','matrices','frames','steps'])eq(b[k],a[k]);
        assert(a.inputs!==b.inputs);
      }
      console.log('Route',hand,a.key,a.travel,a.pull,hash(a),JSON.stringify([a.ear,a.outcome,a.states,a.arm]));
      same.push(a);list.push(a);
    }
    if(mode==='stall'){
      const [early,late,short,brush]=same;
      for(const [a,b] of [[early,late],[early,short],[late,brush],[same[6],same[7]],[same[8],same[9]]]){
        eq(a.approach,b.approach);
        if(a!==early||b!==short){eq(a.transfer,b.transfer);eq(a.outgoing,b.outgoing);}
      }
      eq(early.pass+1,late.pass);eq(late.after,brush.after);
      assert(early.outcome.hide&&!short.outcome.hide&&late.outcome.catch);
    }
  }
  const sum=k=>list.reduce((n,a)=>n+a[k],0),count=k=>list.filter(a=>a.outcome[k]).length;
  const result={mode,hands,assets:hash(pool.assets),sessions:list.length,steps:sum('steps'),frames:sum('frames'),
    hunts:count('hunt'),caught:count('catch'),hidden:count('hide'),records:hash(list)};
  console.log('Bin',hash(result),JSON.stringify(result));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await check(process.argv[2],process.argv[3]);
