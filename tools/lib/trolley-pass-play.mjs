// R603. Test both walks through the actual XR input, way, session and
// night code without rendering. No changes to the older court driver:
// this route must track all three actors, not assume a Statue patrol.
// node tools/lib/trolley-pass-play.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {mat4,quat} from 'gl-matrix';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
import {engine} from './dock-throw-replay.mjs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {ownThings} from '../../src/game/own.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {hands as names} from './tree-xr-route.mjs';
import {pair,cover} from './trolley-pass.mjs';
const eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a));
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
// As in XRFrame.getPose and XRRigidTransform: convert through the
// Float32 transform BEFORE extracting a normalized quaternion. This
// matters for the combined pitch and yaw of the over-shoulder glance.
function space(m){
  const q=mat4.getRotation(quat.create(),m);
  const orientation=new T.Quaternion(...quat.normalize(q,q));
  return {transform:{position:new T.Vector3(...m.slice(12,15)),orientation}};
}
function controller(handedness,p){
  const ray=mat4.fromRotationTranslation(mat4.create(),p.rot,p.pos);
  const offset=metaQuestTouchPlus.layout[handedness].gripOffsetMatrix;
  const grip=mat4.multiply(mat4.create(),ray,new Float32Array(offset));
  return {handedness,targetRaySpace:space(ray),gripSpace:space(grip),
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
// A separate observation from each rules callback, not frame times.
export function run(api,plan){
  return playAtDoor(api,plan,20);
}
// R623: same input and observation path. Do not let a different night
// through the original seed-20 checks, or choose a seed from a result.
export function runBetween(api,plan){
  return playAtDoor(api,plan,425);
}
// R714. The open-sided tall crate is scenery, NOT the H1 hide. This
// path only accepts the take under the van on a lamp-first night.
export function loadingBay(api,plan){
  eq([plan.cover,plan.next,plan.third,plan.fourth,plan.fifth],['H2',undefined,undefined,undefined,undefined]);
  assert(Number.isSafeInteger(plan.seed)&&plan.seed>0);
  eq(hash(plan.rows),plan.commands);
  return playAtDoor(api,plan,plan.seed,'H2');
}
// R669. Same observer, different door. Preserve the exact checks and
// recorded dates of both H9 routes; only this entry point permits H20.
export function gallery(api,plan,expected){
  assert(Number.isSafeInteger(expected)&&expected>0);
  return playAtDoor(api,plan,expected,'H20');
}
// The original recording used a stationary squeeze. keeper-route.mjs
// adds the pull and push before this observer plays the inputs.
export function wolves(api,plan){
  assert(Number.isSafeInteger(plan.seed)&&plan.seed>0);
  eq([plan.next,plan.third,plan.fourth],[undefined,undefined,undefined]);
  return playAtDoor(api,plan,plan.seed,'H16');
}
// R690. Admit the tent only on the exact escape from the wolves to
// the padlocked box. The old single-door walk still rejects a second.
export function campaign(api,plan){
  eq([plan.seed,plan.cover,plan.next,plan.third,plan.fourth,plan.timeline[304].k],
     [9,'H16','H12',undefined,undefined,7261]);
  eq(hash(plan.rows.slice(0,305)),'202b9922d4841cbb75283f2bbe3d031b658c3f19c91240be967ca84a82d6503a');
  return playAtDoor(api,plan,9,'H16','H12');
}
// Same seed and rooms after the keeper door became a hinged pull.
// Only the old stationary squeeze is different before the keypad.
export function tentRun(api,plan){
  eq([plan.seed,plan.cover,plan.next,plan.third,plan.timeline[304].k],[9,'H16','H12',undefined,7261]);
  eq(hash(plan.rows.slice(0,305)),'cd77e6708d2d05c6e5b5983076eee6a3867b54eff53404830a7c547fd4b70b1b');
  return playAtDoor(api,plan,9,'H16','H12');
}
// R693. The first two doors and the entire quicker phone repair are
// prerequisites. Never select a hide based on what the player reached.
export function staff(api,plan){
  eq([plan.seed,plan.cover,plan.next,plan.third,plan.fourth,plan.labels.receiver16,plan.timeline[590].k],
     [9,'H16','H12','H6',undefined,17806,17806]);
  eq(hash(plan.rows.slice(0,591)),'6aebaef9c0013c6094517beca603a10a1c878eabee24cd85543b4a1623f162e6');
  return playAtDoor(api,plan,9,'H16','H12','staff');
}
// R696. A separate entry point. A three-door run still rejects a fourth
// and a seed-twelve game still has to use the original sarcophagus.
export function paintings(api,plan){
  eq(plan.fifth,undefined);
  eq([plan.seed,plan.cover,plan.next,plan.third,plan.fourth,plan.labels.receiver16,plan.labels.settleLatch],
     [9,'H16','H12','H6','H19',17806,31712]);
  eq([plan.timeline[949].k,hash(plan.rows.slice(0,950))],
     [31712,'15b74721d806b896c7c1cfa4ee9aa192ac0e6e4bea2b66c3f7d2f9f03f9a8ed0']);
  return playAtDoor(api,plan,9,'H16','H12','staff',true);
}
// R702. Only the complete 640 s exit, six-metre sprint and one-second
// stop may precede a fifth hiding place. Keep every earlier door check.
export function homeward(api,plan){
  eq([plan.seed,plan.cover,plan.next,plan.third,plan.fourth,plan.fifth],
    [9,'H16','H12','H6','H19','H22']);
  eq([plan.timeline[1145].k,hash(plan.rows.slice(0,1146))],
    [38626,'441e7f3a8e2292cdf4fa455874771ed10299faaaf99dc328084d18a6b275e3f0']);
  return playAtDoor(api,plan,9,'H16','H12','staff',true,true);
}
// R707. Do not relax homeward's pin for the successful repair. This is
// a separate pair of tapes with a single early release, not a state edit.
export function unlatched(api,plan){
  const stay=plan.fifth===undefined;
  eq([plan.seed,plan.cover,plan.next,plan.third,plan.fourth,plan.fifth],
    [9,'H16','H12','H6','H19',stay?undefined:'H22']);
  eq([plan.timeline[947],plan.rows[947].left.buttons[1],plan.rows.length],
    [{i:947,k:31681,label:'twistLatch12'},0,stay?1188:1435]);
  eq(hash(plan.rows),stay?'205ddf4d56aa744daeb1b472b3e30ebe28f61fef1b3fbd377b6f1c1faca436f2':
    'd2b06a30cecd2e49c31faa8c80d57975060ab62e7cec099637ce44a867b2e4fe');
  eq(plan.commands,hash(plan.rows));
  return playAtDoor(api,plan,9,'H16','H12','staff',true,!stay);
}
// R671. Pin the second door as well as the first. Neither of the
// original H9 and H20 tests can admit a different hiding spot.
export function plant(api,plan){
  eq([plan.seed,plan.next,plan.labels.letGo],[12,'H7',7043]);
  return playAtDoor(api,plan,12,'H20','H7');
}
// R674. Only the recording which has already visited the confessional
// and the boiler gap can reach the office. Never treat every new hide
// as a locker, or a failed pull as a change of the observer's target.
export function office(api,plan){
  eq([plan.seed,plan.next,plan.third,plan.labels.letGo,plan.labels.secondScreen],
     [12,'H7','H22',7043,20805]);
  eq([plan.timeline[804].k,hash(plan.rows.slice(0,805))],
     [20805,'4b558523073de426223413345a72958537995a653b35558ad899450f252c7b89']);
  // R675. Do not relax the other three doors. Only the longer wait and
  // completed case may continue to the sarcophagus.
  if(plan.fourth!==undefined){
    eq([plan.fourth,plan.timeline[1228].k,hash(plan.rows.slice(0,1229))],
      ['H17',36259,'9d04de0a30ee9696ef2da4aed756682f0c81ce80b983b6bf02c89e72d9d90a43']);
  }
  return playAtDoor(api,plan,12,'H20','H7',true);
}
function playAtDoor(api,plan,expected,coverCode=cover,next=null,locker=false,alcove=false,home=false){
  const {buildThings,makeHands,makeWay,makeFix,makeHide}=api;
  const {hand,query,rows,timeline,seed}=plan,previous=XR.hands.light;
  eq([plan.cover,seed,hand,hz,per],[coverCode,expected,'left',60,15]);
  try{
    readOptions('?xrlight='+query.xrlight);
    eq([XR.hands.light,query.seed],[hand==='left'?'right':'left',seed]);
    const own=ownThings(rooms,finished,map,rules.stage.switchAt);eq(own.refused,[]);
    const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
    const body=makeBody({nav,map,rules,sight,free}),b=body.state;
    const things=buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
    scene.add(rig,tablet.group,things.group);
    const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
    const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
    const {lookOut}=makeHide({scene,view:()=>assert.fail('not rendering here')});
    const way=makeWay({game,scene,lookOut});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    const tip=()=>XR.fix.tipGlove;
    const source=makeSource({input,body:r,hands:{...hands,tip},fix,way,
      onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    const h=body.hides.find(o=>o.code===coverCode);
    const gap=next&&body.hides.find(o=>o.code===next);
    const tent=next==='H12';
    if(tent)eq([gap.i,gap.kind,gap.x,gap.z,gap.node],[11,'soft',14.6,28,5550]);
    else if(gap)eq([gap.i,gap.kind,gap.x,gap.z,gap.node],[6,'soft',53.6,1.5,679]);
    const third=locker&&body.hides.find(o=>o.code===plan.third);
    if(locker==='staff')eq([third.i,third.kind,third.x,third.z,third.ex,third.ez,third.node],[5,'shut',49.2,.55,49.2,1.45,170]);
    else if(locker)eq([third.i,third.kind,third.x,third.z,third.node],[21,'shut',21.2,39.5,7832]);
    const fourth=locker&&plan.fourth&&body.hides.find(o=>o.code===plan.fourth);
    if(alcove)eq([fourth.i,fourth.kind,fourth.x,fourth.z,fourth.ex,fourth.ez,fourth.node],
      [18,'soft',47.6,39.3,47.6,38.3,7770]);
    else if(locker&&plan.fourth)eq([fourth.i,fourth.kind,fourth.x,fourth.z,fourth.node],[16,'shut',46.8,29.3,5603]);
    const fifth=home&&body.hides.find(o=>o.code===plan.fifth);
    if(home)eq([fifth.i,fifth.kind,fifth.x,fifth.z,fifth.ex,fifth.ez,fifth.node],
      [21,'shut',21.2,39.5,21.2,38.7,7832]);
    const secondStop=locker==='staff'?17806:plan.labels.secondScreen;
    const expectedDoor=()=>fifth&&b.steps>38626?fifth:
      fourth&&b.steps>(alcove?31712:36259)?fourth:third&&b.steps>secondStop?third:
      gap&&b.steps>(tent?7261:plan.labels.letGo)?gap:h;
    const wolf=coverCode==='H16',van=coverCode==='H2';
    eq([h.i,h.kind,h.eye,h.x,h.z,h.node],van?[1,'under',.3,3.8,4.95,1051]:wolf?[15,'among',1.62,38.6,14,2742]:coverCode==='H20'?
      [19,'shut',1.62,59.2,32.2,6474]:[8,'under',1,32.3,10.55,2121]);
    const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
    const changes=[],beats=[],frames=[],uses=[],steps=[],events=[],offers=[];
    let title=0,held=false,session;
    for(const [i,row] of rows.entries()){
      const {head,n}=row,dt=n/hz;
      const viewer=space(mat4.fromRotationTranslation(mat4.create(),head.slice(3),head));
      const rot=new T.Euler().setFromQuaternion(viewer.transform.orientation,'YXZ');
      r.setHead(...head.slice(0,3),rot.y,rot.x);
      const inputSources=names.map(k=>controller(k,row[k]));
      const wish=input.read({inputSources},{getPose:p=>p},{},dt);rest(wish);
      if(!session){
        if(held||!wish.trigger||title<XR.words.startAfter*hz){title+=n;held=wish.trigger;continue;}
        eq([i,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),nav,map,rules,body,source,seed});
        const night=session.night;
        eq([night.hideOpen[h.i],b.steps,b.x,b.z],[1,0,map.start.x,map.start.y]);
        if(van)eq([night.order[0],night.hideOpen[0],h.ex,h.ez,h.roof],[1,0,3.8,6.45,.5]);
        if(gap)eq(night.hideOpen[gap.i],1);
        if(tent)eq(night.hideOpen[10],0);
        if(third)eq(night.hideOpen[third.i],1);
        if(fourth)eq([night.hideOpen[fourth.i],night.hideOpen[alcove?19:17]],[1,0]);
        if(fifth)eq(night.hideOpen[fifth.i],1);
        eq(night.C.map(c=>c.id),['statue','lamp','listener']);
        session.onStep((sounds,told,s)=>{
          const {t,P}=night,actors=night.C.map(c=>{
            const at=night.posOf(c);
            return {id:c.id,awake:c.awake,mode:c.mode,at,node:c.node,sees:c.sees,
              knows:c.knowsHide,heard:c.heardAt,heardHide:c.heardHide,
              fromCover:Math.hypot(at[0]-h.x,at[1]-h.z),path:c.dP,direct:c.eP};
          });
          beats.push(clean({step:b.steps,rule:night.step,t,phase:b.phase,guard:[b.x,b.z],
            hidden:P.hidden,entering:P.entering,actors,events:told,sounds,input:s.inputs.at(-1),
            open:night.hideOpen[h.i],noise:night.sounds,guardNode:P.node,
            ...(van?{flash:P.flash,tablet:P.tablet,own:P.own,dockLight:night.roomLitEff(s.R.dock),
              grace:night.C[1].graceUntil,ray:[night.C[1].px,night.C[1].py,P.px,P.py]}:null),
            ...(wolf?{pace:P.mode,lit:night.playerLit(),freeze:night.C[0].lit,exit:P.exiting}:null)}));
          for(const e of told)events.push({step:b.steps,t,...e});
        });
      }
      const was=b.phase;
      for(let j=0;j<n&&!session.over;j++){
        rest(wish);
        const phase=b.phase;
        session.step();
        const hide=b.phase==='free'?null:body.hides[b.hidden];
        r.after(b,wish.crouch,hide&&{phase:b.phase,eye:hide.eye,roof:hide.roof});
        if(b.phase==='free')assert(body.ok(b.x,b.z));
        else eq(hide.code,expectedDoor().code);
        if(source.last.use)uses.push([b.steps,phase]);
        if(b.phase!==phase)changes.push([b.steps,session.night.t,b.phase]);
        if(b.focus?.o.code===coverCode&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      // As in the installed rig, only turn on the first hidden frame.
      if((was==='entering'||was==='free')&&b.phase==='hidden'&&XR.hide.turn&&rules.stage.hide.turn!==false)
        r.face(lookOut(expectedDoor()));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:!session.over,dt,head:[hs.hx,hs.hz],b});
      const {cur,pulses,last,near,bar,inner,panel}=way.state();
      frames.push(clean({i,label:timeline[i].label,k:b.steps,t:session.night.t,phase:b.phase,x:b.x,z:b.z,
        yaw:b.yaw,pitch:b.pitch,pace:b.pace,torch:b.torch,tablet:b.tablet,focus:b.focus?.o?.code,
        prompt:b.prompt,cur,pulses,last,near,bar,inner,panel,
        ...(wolf?{tracked:[hs.hx,hs.eye,hs.hz],lean:hs.lean,dark:hs.dark,wish:wish.pace}:null)}));
      if(!session.over)eq(b.steps,timeline[i].k);
      if(session.over)break;
    }
    const {night}=session;
    const summary={wait:plan.opts.leave,tape:plan.commands,steps:b.steps,t:night.t,
      result:night.done?night.result:null,offer:offers[0],uses,changes,calls:beats.length,
      body:hash(steps),rules:hash(beats)};
    return {plan,summary,beats,events,frames,offers,steps};
  }finally{readOptions('?xrlight='+previous);}
}

// Measure distance from the physical spot separately from the route
// distance used by the catch rule. Only count awake actors while hidden.
export function observe(ref){
  const {summary:s,beats,events,frames,steps,plan:p}=ref;
  const sel=beats.filter(b=>b.hidden===8),near=[];
  for(const q of sel)for(const c of q.actors){
    if(c.awake)near.push({t:q.t,...c});
  }
  near.sort((a,b)=>a.fromCover-b.fromCover||a.t-b.t);
  const key=events.filter(e=>['hide','found','caught','hunt','unhide'].includes(e.type));
  const see=beats.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t))
    .map(c=>[q.t,c.id,c.sees?'sees':'hears',c.heardHide]));
  const pressed=frames.filter(q=>['reach','take','held','let','inside'].includes(q.label))
    .map(f=>[f.label,f.k,f.phase,f.cur?.mode??null,f.cur?.kind??null,f.pulses]);
  const rec={...s,result:s.result?[s.result.caughtBy,s.result.catchWhile,s.result.tCatch]:null,
    pressed,events:key,first:sel[0]?.t,near:near[0],senses:see.length,
    firstSense:see[0]??null,lastSense:see.at(-1)??null,firstKnows:near.filter(c=>c.knows===8)
      .sort((a,b)=>a.t-b.t)[0]?.t??null,route:hash(steps.slice(2+s.wait,2+s.wait+1576))};
  console.log('Trolley rehearsal',JSON.stringify(rec));
  eq(steps.length,s.steps);eq(beats.length,Math.ceil(s.steps/per));
  eq([p.commands,hash(p.rows)],[s.tape,s.tape]);
  eq([p.labels.take,p.labels.inside],[1492+s.wait,1578+s.wait]);
  eq(s.uses,[[p.labels.take,'free']]);
  eq(pressed.map(r=>r[0]),['reach','take','held','let','inside']);
  eq(pressed.map(r=>r.slice(1,5)),[
    [p.labels.take-1,'free','in','take'],[p.labels.take,'free','in','take'],
    [p.labels.take+1,'free','in','take'],[p.labels.take+2,'free','in','take'],
    [p.labels.inside,'hidden','out','take']
  ]);
  eq(pressed.map(r=>r[5]),[0,1,1,1,1]);
  eq(s.changes,[[1501+s.wait,25+s.wait/hz,'entering'],[1576+s.wait,26.25+s.wait/hz,'hidden']]);
  assert(sel.length>0&&near.length>0);
  for(const b of sel)eq([b.open,b.guard],[1,[32.3,10.55]]);
  for(const q of steps.slice(1))eq([q[7],q[8]],[false,false]);
  return rec;
}

// The rules tick is immediately before its corresponding body step.
// The first route passes closer to the trolley than the second, but
// only the later entry is witnessed. Distances are not interchangeable:
// the fixed spot is under the trolley; the path ends at the entrance.
export function compare(refs){
  eq(refs.map(r=>r.plan.opts.leave),[3300,3420]);
  const [a,b]=refs.map(observe);
  const moving=({steps,summary:{wait}})=>steps.slice(wait+2,wait+1578);
  eq(moving(refs[0]),moving(refs[1]));
  eq([a.route,b.route],[a.route,a.route]);
  eq([a.t,a.steps,a.calls,a.result,a.first,a.offer,a.senses,a.firstKnows],
     [100,6015,401,null,81.25,4676,0,null]);
  eq(a.events,[{step:4875,t:81.25,type:'hide',hide:'H9',forced:true}]);
  eq([a.near.id,a.near.mode,a.near.t,a.near.knows,a.near.sees],
     ['lamp','patrol',85.5,-1,false]);
  eq([b.steps,b.calls,b.first,b.offer,b.senses,b.firstKnows,b.t,b.result],
     [5026,336,83.25,4796,2,83.25,83.75,['lamp','hidden',83.75]]);
  eq([b.firstSense,b.lastSense],[[82.75,'lamp','sees',-1],[83,'lamp','sees',-1]]);
  eq(b.events,[
    {step:4965,t:82.75,type:'hunt',who:'lamp'},
    {step:4995,t:83.25,type:'found',who:'lamp',hide:'H9',how:'saw you get in'},
    {step:4995,t:83.25,type:'hide',hide:'H9',forced:true},
    {step:5025,t:83.75,type:'caught',who:'lamp'}
  ]);
  eq([b.near.id,b.near.mode,b.near.t,b.near.knows],['lamp','open',83.75,8]);
  eq([a,b].map(r=>[r.near.fromCover,r.near.path].map(d=>Math.round(d*1000))),
     [[913,204],[1240,903]]);
  return [a,b];
}
// A renderer that takes only packet-end pictures would skip the entry,
// the nearest pass and the catch. Subdivide held input, never interpolate
// a pose or resample a button. Keep the original end labels. The second
// tape still has its idle tail, although the game stops at the catch.
export function windows(p,splitFirstHidden=false){
  const wait=p.opts.leave;
  assert([3300,3420].includes(wait));
  // The first *displayed* hidden frame turns the rig to face out. An
  // extra boundary exactly at the transition advances that turn. Keep
  // the original first hidden display and bracket the change instead.
  const marks=wait===3300?[4791,4792,4801,4875,4878,4895,5116,5131,5146]:
    [4911,4912,4921,4966,4981,4995,4998,5015,5025,5026];
  if(splitFirstHidden)marks.splice(marks.indexOf(p.labels.inside),0,p.labels.inside-2);
  return markPackets(p,marks);
}

// A photograph may divide a held packet, not move its endpoint.
// Leave the title packets and the first hidden display to each night.
export function markPackets(p,marks){
  eq(marks,[...new Set(marks)].sort((a,b)=>a-b));
  assert(marks.every(k=>Number.isSafeInteger(k)&&k>0));
  const rows=[],timeline=[],joined=[];
  for(const [j,row] of p.rows.entries()){
    const {k:end,label}=p.timeline[j],start=j>2?end-row.n:0;
    const inside=j>2?marks.filter(k=>start<k&&k<end):[];
    let last=start,total=0;
    for(const k of [...inside,end]){
      const n=j>2?k-last:row.n;
      if(j>2)assert(n>0);
      const part={...row,n};
      eq({...part,n:row.n},row);
      timeline.push({i:rows.length,k,label:k===end?label:''});
      rows.push(part);total+=n;last=k;
    }
    joined.push({...row,n:total});
  }
  eq(joined,p.rows);eq(hash(joined),p.commands);
  eq(timeline.filter(x=>marks.includes(x.k)).map(x=>x.k),marks);
  eq(timeline.filter(x=>x.label).map(({k,label})=>[k,label]),
     p.timeline.filter(x=>x.label).map(({k,label})=>[k,label]));
  return {...p,rows,timeline,commands:hash(rows),marks};
}

export function checkWindows(api,ref){
  const plan=windows(ref.plan),v=run(api,plan);
  for(const key of ['steps','beats','events','offers'])eq(v[key],ref[key],key);
  eq({...v.summary,tape:ref.summary.tape},ref.summary);
  const bad=run(api,windows(ref.plan,true)),shift=[];
  eq(bad.steps.length,ref.steps.length);
  for(const [j,q] of bad.steps.entries()){
    const original=ref.steps[j];
    if(q[2]!==original[2])shift.push(j+1);
    for(let i=0;i<q.length;i++)if(i!==2)eq(q[i],original[i]);
  }
  eq(shift,[plan.labels.inside-1,plan.labels.inside]);
  const samples=v.frames.filter(f=>plan.marks.includes(f.k));
  eq(samples.map(f=>f.k),plan.marks);
  const report={wait:v.summary.wait,tape:plan.commands,packets:plan.rows.length,rejectedYaw:shift,
    body:v.summary.body,rules:v.summary.rules,marks:samples.map(f=>[f.k,f.t,f.phase])};
  console.log('Trolley windows',JSON.stringify(report));
  return report;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  assert(process.argv.length===2||process.argv.length===3&&process.argv[2]==='windows');
  const {api}=await engine();
  const refs=pair().map(p=>run(api,p)),report=compare(refs);
  eq(hash(report),'81b885c3f451c1b18cfba01fa57e6f24d876f05b423c8793e9cefd1a4917477f');
  console.log('Trolley observations',hash(report));
  if(process.argv[2]==='windows'){
    const checked=refs.map(r=>checkWindows(api,r));
    console.log('Trolley timings',hash(checked));
  }
}
