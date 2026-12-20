// Loading dock, seed 1. Run from the root: node tools/lib/dock-diversion.mjs
// Extend the two checked controller tapes, not the game's clock or the
// guard's position. Use a second instance of the same simulation for the
// optional hearing log; replay inputs, never tell the creature where to go.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {decode,engine,play} from './dock-throw-replay.mjs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,near=(x,y,eps=2e-6)=>assert(Math.abs(x-y)<eps,x+' vs '+y);
const copy=structuredClone;
const tape=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
const {seed,offset}=tape;
const route=[6.8,2.05],length=Math.hypot(...route),units=Math.round(length*hz);
const edge=[3.8,.5,6],cueStep=1155,pause=36*hz;
eq([hz,per,seed,units,XR.hands.light],[60,15,1,426,'right']);

// There is a real half-second pause at the end of the two source
// recordings. An approach starts at impact + 5 steps instead. The first
// rules update of the extension reads the landing before the guard moves.
export function controls(open,delay,walk){
  assert(typeof open==='boolean'&&Number.isSafeInteger(delay)&&delay>=0&&delay%per===0);
  assert(delay<rules.night*hz);
  const rows=decode(tape,open?'swing':'hold'),list=[];
  let step=-hz;
  for(const row of rows){
    step+=row.n;
    if(step>cueStep)break;
    list.push(row);
    if(step===1080){
      eq(row.left.buttons[1],1);
      for(let extra=delay;extra>0;extra-=hz)list.push({...row,n:Math.min(extra,hz)});
    }
  }
  const total=()=>list.reduce((k,r)=>k+r.n,-hz);
  eq(total(),cueStep+delay);
  const base=copy(list.at(-1));
  eq(base.left.buttons[1],+!open);eq(base.left.axes.slice(2),[0,0]);
  function frame(label,n,fn){
    const r=copy(base);r.n=n;r.label=label;fn?.(r);list.push(r);
  }
  if(walk){
    // Distances in units of one sixtieth of a metre. Walk the same line,
    // including braking between a clicked stick and smaller tilts.
    const [run,fast]=walk,quiet=units-4*run-2*fast;
    assert([run,fast,quiet].every(k=>Number.isInteger(k)&&k>=0));
    for(const [pace,count] of [['run',run],['walk',fast],['sneak',quiet]]){
      if(!count)continue;
      const tilt=pace==='sneak' ? .6 : 1;
      const [x,y]=[route[1],-route[0]].map(v=>Math.fround(v*tilt/length));
      assert(Math.min(Math.abs(x),Math.abs(y))>XR.stick.dead);
      for(let i=0;i<count;i+=6)frame(pace,Math.min(6,count-i),r=>{
        r.left.axes=[null,null,x,y];r.left.buttons[3]=+(pace==='run'&&!i);
      });
      if(pace==='run')frame('release stick',1);
    }
    // The tracked head turns and lowers, not the game body. The grip is
    // measured on the side of the van. Convert its point into the tracked
    // hand's floor coordinates, with the same ray/grip offset as the tape.
    const hand=[-.45,.5,0].map((v,i)=>v-offset[i]);
    for(let j=1;j<=12;j++){
      const u=j/12;
      const rot=new T.Quaternion().setFromEuler(new T.Euler((-19-29*u)*Math.PI/180,Math.PI*(1-u/2),0,'YXZ'));
      base.head=[0,Math.fround(1.7-.63*u),0,...rot.toArray().map(Math.fround)];
      base.left.pos=hand.map((v,i)=>Math.fround(v*u+rows.at(-1).left.pos[i]*(1-u)));
      frame('reach',3);
    }
    frame('take',1,r=>r.left.buttons[open?1:0]=1);
    frame('let go',2);
  }
  for(let i=total();i<cueStep+delay+17*hz;i+=per)
    frame('wait',Math.min(per,cueStep+delay+17*hz-i));
  return list;
}

function pad(handedness,p){
  const orientation=new T.Quaternion(...p.rot),position=new T.Vector3(...p.pos);
  const grip=new T.Vector3(...offset).applyQuaternion(orientation).add(position);
  return {handedness,targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:grip,orientation}},
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
const listener=n=>n.C.find(c=>c.id==='listener');
const patrol=n=>{
  const c=listener(n);
  return [n.step,n.t,n.P.node,n.P.hidden,n.P.entering,n.done,n.sounds,c.node,c.last,c.mode,c.ep?.player,c.heardAt,c.heardHide,c.dP,c.eP,n.posOf(c)];
};
export function visit(lab,open,delay,walk){
  const rows=controls(open,delay,walk);
  const {props,api:{makeHands,buildThings,makeWay,makeHide,makeFix}}=lab;
  const free=new Uint8Array(read('data/free.u8')),sight=world.sight,sim=createSim(world);
  const body=makeBody({map,nav,sight,rules,free}),b=body.state,o=body.makers[2],h=body.hides[1];
  const things=buildThings({body,map,nav,rules}),rig=new T.Group(),scene=new T.Scene();
  const game={body,things,live:rules,tablet:{group:new T.Group()}};
  scene.add(things.group,rig,game.tablet.group,props.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
  const {lookOut}=makeHide({scene,view:()=>assert.fail('no drawing')}),way=makeWay({game,scene,lookOut});
  const target=way.edgeOf(h,'in');
  eq([h.code,target.rest,target.kind,target.given,o.code],['H2',edge,'take',true,'N3']);
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  let starts=0;
  const source=makeSource({input,body:r,hands:{...hands,tip:()=>XR.fix.tipGlove},fix,way,
    onStart:()=>{starts++;r.place(b.x,b.z,b.yaw);},lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const trace=sim.openNight(copy(rules),null,seed,{tell:true,trace:true});
  const due=cueStep+delay,events=[],heard=[],beats=[],flight=[],track=[],phases=[],signals=[],steps=[];
  let s,title=0,prior=false,contact,reach,anchor,grab,release=0,metres=0,ticks=0;
  const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
  function observe(sounds,told,game){
    const n=game.night,c=listener(n);
    trace.tick(copy(game.inputs.at(-1)));eq(patrol(trace),patrol(n));
    eq(b.steps,ticks++*per);eq(n.t,b.steps/hz);
    for(const e of trace.told)if(e.type==='heard')heard.push([n.t,e.what,e.r,e.from]);
    for(const e of told)events.push([n.t,e]);
    for(const e of sounds)if(e.what==='landed'||e.what==='in hiding')signals.push([n.t,e]);
    if(b.steps<due-per)return;
    eq(n.C.filter(v=>v.awake).map(v=>v.id),['listener']);
    assert(!n.F.fire&&!n.F.pa&&!n.F.mask&&!n.F.water);
    beats.push({t:n.t,mode:c.mode,node:c.node,last:c.last,player:c.ep?.player??false,heard:c.heardAt,
      hide:c.heardHide,at:n.posOf(c),guard:[b.x,b.z],dist:c.dP,air:o.air,
      sound:copy(n.sounds),hidden:n.P.hidden,entering:n.P.entering});
  }
  try{
    for(const [idx,row] of rows.entries()){
      const {head,n,label}=row,dt=n/hz;
      const e=new T.Euler().setFromQuaternion(new T.Quaternion(...head.slice(3)),'YXZ');
      r.setHead(...head.slice(0,3),e.y,e.x);
      const wish=input.read({inputSources:['left','right'].map(k=>pad(k,row[k]))},{getPose:p=>p},{},dt);
      rest(wish);
      if(!s){
        if(!wish.trigger||prior||title<XR.words.startAfter*hz){title+=n;prior=wish.trigger;continue;}
        eq([idx,n],[2,0]);
        s=game.session=openSession({sim,map,nav,rules,body,source,seed});
        eq([starts,b.x,b.z,b.steps,s.night.hideOpen[1],s.brain],[1,map.start.x,map.start.y,0,1,null]);
        s.onStep(observe);
      }
      const was=b.phase;
      for(let j=0;j<n&&!s.over;j++){
        const {x,z,holding,phase}=b;
        rest(wish);s.step();
        const spot=b.phase==='free'?null:body.hides[b.hidden];
        r.after(b,wish.crouch,spot&&{phase:b.phase,eye:spot.eye,roof:spot.roof});
        if(phase!==b.phase)phases.push([b.steps,s.night.t,b.phase,b.hidden]);
        const d=Math.hypot(x-b.x,z-b.z);
        if(!spot){
          assert(body.ok(b.x,b.z)&&body.ok((x+b.x)/2,(z+b.z)/2));
          assert(d<=(rules.player[b.pace]??0)/hz+1e-8);
          if(b.steps>due){
            metres+=d;
            if(['walk','run','sneak'].includes(label)){
              eq(b.pace,label);near(d,rules.player[label]/hz);
              steps.push(b.pace);
            }else eq(b.pace,'still');
          }
        }else{
          // The physical slide carries on after the stick goes neutral.
          eq([b.hidden,b.pace],[1,'still']);assert(d<.022);
          if(b.phase==='hidden')eq([b.x,b.z],[h.x,h.z]);
        }
        if(holding<0&&b.holding>=0){
          eq([grab,b.holding,source.last.want],[undefined,2,2]);grab=b.steps;
        }
        if(holding===2&&b.holding===-1){
          assert(open&&source.last.throw&&b.held&&o.air);eq(release,0);
          release=b.steps;anchor=[...b.held];
        }
        if(release&&!contact){
          flight.push([o.x,o.y,o.z]);if(!o.air){eq([o.y,o.broken],[0,true]);contact=b.steps;}
        }
        if(label==='take'){
          eq([b.focus?.o.code,b.focus?.open,b.phase],['H2',true,'free']);
          const gap=Math.hypot(...b.hand.map((v,i)=>v-edge[i]));
          assert(gap<=XR.way.grip);
          reach={step:b.steps,x:b.x,z:b.z,head:head[1],grip:[...b.hand],gap,prompt:b.prompt,use:source.last.use};
        }
        if(grab)eq(b.holding,release ? -1 : 2);
        if(b.steps>=1080&&b.steps<=1080+delay)eq([b.pace,o.air,o.broken],['still',false,false]);
        track.push([b.steps,b.x,b.z,b.pace,b.yaw,b.pitch,b.eye,b.phase,b.hidden,b.torch]);
      }
      if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(body.hides[b.hidden]));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(s,s.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});way.frame({presenting:!s.over,dt,head:[hs.hx,hs.hz],b});
      eq([o.tall,things.as(2)],[.3,'copy']);
      if(s.over)break;
    }
    eq([starts,grab],[1,1071]);eq([release,contact,flight.length],open?[1110+delay,1150+delay,41]:[0,undefined,0]);
    eq(ticks,Math.ceil(b.steps/per));eq(ticks,s.inputs.length);
    const first=beats.find(q=>q.t===due/hz),stop=s.state().result;
    return {open,delay,walk,due,first,rows:hash(rows),inputs:s.inputs,track,beats,events,heard,signals,phases,
      grab,release,contact,anchor,flight,reach,steps,metres,edge:way.state().last,pulses:way.state().pulses,end:[b.steps,s.night.t,b.phase,b.holding,b.torch],
      outcome:stop?[stop.reason,stop.caughtBy,s.night.result.catchWhile]:null};
  }finally{scene.remove(props.group);source.stop?.();}
}

// Regression readings, not commands. Each row's last two entries describe
// the released and retained jar respectively. Times are the rules' clock.
const escape={enter:57.75,hidden:59,search:59.5,node:1051};
const found={enter:60,hidden:61.25,caught:61.25,when:'hidden',search:59,node:1275};
const routes=[
  ['still',null,{search:59,node:1479},{}],
  ['sprint',[106,1],escape,escape],
  ['walk',[0,213],{caught:59.25,when:'idle'},{enter:59.5,hidden:60.75}],
  ['sneak',[0,0],{caught:58.5,when:'travel'},{enter:63,hidden:64.25}],
  ['run-sneak',[60,0],found,found],
  ['run-walk',[60,93],{enter:58.5,caught:59.25,when:'getting in'},{enter:58.5,caught:59.5,when:'getting in'}]
];
const times=(v,type)=>v.events.filter(([,e])=>e.type===type).map(([t])=>t);
const at=(v,t)=>v.beats.find(q=>q.t===t);
function check(v,reference,name,expected){
  const {enter,hidden,caught,when,search,node}=expected;
  const {open,first,inputs,beats,signals,phases,flight}=v;
  const {listener:ear,noise}=rules;
  eq([v.delay,v.due,first.t,first.air],[pause,3315,55.25,false]);
  eq(times(v,'wake'),[50]);eq(at(v,55).mode,'patrol');
  eq([first.mode,first.last,first.player],open?['hunt',1479,false]:['patrol',403,false]);
  eq(first.sound,open?[{node:1479,r:noise.next,loud:true,byPlayer:false,hide:-1,what:'thrown'}]:[]);
  eq(times(v,'thrown'),open?[first.t]:[]);
  const land=signals.filter(([,e])=>e.what==='landed');
  eq(land.map(([t,e])=>[t,e.thing,e.kind]),open?[[first.t,'N3','shatter']]:[]);
  eq(v.heard.filter(([,e])=>e==='thrown'),open?[[first.t,'thrown',noise.next,20.1]]:[]);
  eq(inputs.flatMap((u,i)=>u.throws.length?[i]:[]),open?[v.due/per]:[]);
  let maxDelta=null;
  if(open){
    // Input derives velocity from differences of elapsed times. Subtracting
    // times 36 s later can change the low bits. Compare all coordinates,
    // not just the endpoint, with a separate bound for that roundoff.
    eq(v.anchor,reference.anchor);eq(flight.length,reference.flight.length);
    maxDelta=0;
    for(const [i,p] of flight.entries()){
      eq(p.length,3);
      for(const [j,x] of p.entries())
        maxDelta=Math.max(maxDelta,Math.abs(x-reference.flight[i][j]));
    }
    assert(maxDelta<1e-12,'delayed flight differs by '+maxDelta+' m');
    eq([v.release,v.contact],[3270,3310]);
    const [x,y,z]=flight.at(-1);eq(y,0);eq(inputs[v.due/per].throws,[{i:2,x,y:z}]);
    eq([land[0][1].x,land[0][1].z],[+x.toFixed(2),+z.toFixed(2)]);
  }else eq([v.release,v.contact,flight],[0,undefined,[]]);

  const last=caught??72,position=hidden?'hidden':enter?'entering':'free';
  eq(v.end,[last*hz+(caught?1:per),last,position,open?-1:2,!hidden||!!caught]);
  eq(v.outcome,caught?['caught','listener',when]:null);
  eq(times(v,'caught'),caught?[caught]:[]);eq(times(v,'hide'),hidden?[hidden]:[]);
  eq(phases,[[enter,'entering'],[hidden,'hidden']].filter(([t])=>t).map(([t,p])=>[t*hz+1,t,p,1]));
  eq(inputs.flatMap((u,i)=>u.hide>=0?[[i*per/hz,u.hide]]:[]),enter?[[enter,1]]:[]);
  eq(signals.filter(([,e])=>e.what==='in hiding'),hidden?[[hidden,{what:'in hiding',spot:'H2',noisy:false}]]:[]);
  eq([v.pulses,!!v.reach,!!v.edge],enter?[1,true,true]:[0,false,false]);
  if(enter){
    eq(v.edge,{code:'H2',mode:'in',kind:'take',open:true,step:v.reach.step-1});
    assert(v.reach.use&&v.reach.gap<.003);
    assert(v.reach.prompt.startsWith('Left '+(open?'grip':'trigger')));
    eq(Math.ceil(v.reach.step/per)*per,enter*hz);
  }
  const [run,walk]=v.walk??[0,0],sneak=!v.walk?0:when==='travel'?196:units-4*run-2*walk;
  eq(v.steps,[...Array(run).fill('run'),...Array(walk).fill('walk'),...Array(sneak).fill('sneak')]);
  near(v.metres,(4*run+2*walk+sneak)/hz);
  const sweep=beats.find(q=>q.mode==='search');
  eq([sweep?.t,sweep?.node,sweep?.last],[search,node,node]);
  const leave=search&&!caught?search+ear.search:null;
  eq(times(v,'giveup'),leave?[leave]:[]);
  if(leave){
    assert(beats.filter(q=>q.t>=search&&q.t<leave).every(q=>q.mode==='search'&&q.last===node));
    eq(at(v,leave).mode,'patrol');
  }
  if(name==='still'||(!open&&!run)){
    assert(beats.every(q=>!q.player));
    if(!open)assert(beats.every(q=>q.mode==='patrol'));
  }
  if(name==='sprint'){
    eq([at(v,55.5).player,at(v,55.5).heard],[true,55.5]);
    eq([sweep.t-hidden,sweep.hidden,sweep.heard,sweep.hide],[.5,1,57.25,-1]);
    eq(at(v,hidden).sound,[{node:1051,r:ear.hearSneak,loud:false,byPlayer:true,hide:1}]);
    // Node 1051 is by the opening. A zero graph distance at that node
    // does not put the two bodies in the same place under the van.
    eq(sweep.dist,0);
    near(Math.hypot(...sweep.guard.map((x,i)=>x-sweep.at[i])),Math.hypot(.05,1.5));
    assert(beats.filter(q=>q.t>=hidden).every(q=>q.hidden===1&&q.hide===-1));
  }
  if(when==='hidden')eq([at(v,hidden).heard,at(v,hidden).hide],[hidden,1]);
  return {open,maxDelta,metres:+v.metres.toFixed(6),hand:v.reach?.step,phases,search:search?[search,node]:null,
    giveUp:leave,heard:v.heard,stop:last,outcome:v.outcome,inputs:hash(inputs),tape:v.rows,track:hash(v.track),rules:hash(beats)};
}

// Paired visits can stop at different times. Check every common step, not
// just the final point. The free hand uses a grip; an occupied hand uses a
// trigger. The only change reaching the rules during overlap is the throw.
function compare(a,b){
  const count=Math.min(a.track.length,b.track.length),n=Math.min(a.inputs.length,b.inputs.length);
  eq(a.track.slice(0,count),b.track.slice(0,count));
  eq([n,a.inputs[a.due/per].throws.length,b.inputs[a.due/per].throws.length],[Math.ceil(count/per),1,0]);
  for(let i=0;i<n;i++){
    const u=a.inputs[i];eq(i===a.due/per?{...u,throws:[]}:u,b.inputs[i]);
  }
  return {steps:count,ticks:n,onlyChange:a.due/per};
}

export async function diversion(){
  const lab=await engine(),reference=play(tape,'swing',lab.api,lab.props);
  const out=[];
  let delayed;
  for(const [name,walk,thrown,held] of routes){
    const a=visit(lab,true,pause,walk),b=visit(lab,false,pause,walk);
    delayed??=a.flight;
    eq(a.flight,delayed);
    const pair=compare(a,b);
    out.push({name,walk,pair,release:check(a,reference,name,thrown),hold:check(b,reference,name,held)});
  }
  return out;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const out=await diversion();
  for(const row of out)console.log('Dock Listener',JSON.stringify(row));
  console.log('Paired controller routes',out.length,hash(out));
}
