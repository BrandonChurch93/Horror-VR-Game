// R615. The seed 20 trolley approach with the flashlight in the left hand.
// This is an input rehearsal, not a render or a visibility check.
// node tools/lib/trolley-right.mjs plan
// node tools/lib/trolley-right.mjs replay
// The original left-hand reader remains the independent control. Keep its
// packet intervals, eye height, pitches, locomotion and first hidden display.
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
import {shift} from './tree-xr-device.mjs';
import {windows,run as control} from './trolley-pass-play.mjs';
const eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a));
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
// Convert through the device's Float32 transform before extracting the
// normalized quaternion, as in the left-hand control.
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
const f=x=>Math.fround(x)||0,rad=Math.PI/180;
const reachModes=['clean','retry','held'];
const pose=(hand,at,q)=>{
  const offset=new T.Vector3(...shift(hand)).applyQuaternion(q);
  return {rot:q.toArray().map(f),pos:at.map((v,i)=>f(v-offset.getComponent(i)))};
};
const blend=(from,to,u)=>from.map((v,i)=>v+(to[i]-v)*u);
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const rawGrip=p=>Array.from(controller('right',p).gripSpace.transform.position.toArray());

// At this covered trolley the hand target is central for both roles.
// Start on the right, meet the SAME target, then return to the right knee.
// A mirrored endpoint would miss the actual off-axis approach by a little.
export function reach(base,mode){
  assert(reachModes.includes(mode));
  eq([base.hand,base.seed,base.cover,base.query.xrlight,base.commands],
    ['left',20,'H9','right',hash(base.rows)]);
  // A split display can share its controller arrays with the next one.
  // Clone each row separately so swapping a role twice cannot undo it.
  const rows=base.rows.map(q=>structuredClone(q)),{timeline,labels,grip,low}=base;
  const i=timeline.findIndex(t=>t.label==='take'),take=labels.take;
  eq(timeline.slice(i-3,i+3).map(t=>t.k),[-11,-6,-1,0,1,2].map(k=>take+k));
  eq(rows.slice(i-6,i+3).map(q=>q.n),[5,5,5,5,5,5,1,1,1]);
  const lamp=pose('left',[-.24,1.31,-.30],new T.Quaternion().setFromEuler(new T.Euler(-7*rad,-6*rad,0,'YXZ')));
  const rest=[.2,1.21,-.24],down=[.2,1.21+low-rules.hand.eye,-.24];
  const seen=[];
  for(const [j,q] of rows.entries()){
    const {left:l,right:r}=q,old=base.rows[j],k=j-i;
    const retreat=Math.ceil((timeline[j].k-take-2)/4);
    const aim=k< -6?rest:k<0?blend(rest,grip,(k+7)/6):
      k<=2?grip:blend(grip,down,Math.min(1,retreat/6));
    Object.assign(l,structuredClone(lamp));
    Object.assign(r,pose('right',aim,new T.Quaternion()));
    assert(distance(rawGrip(r),aim)<2e-7);
    for(const x of [0,1])[l.buttons[x],r.buttons[x]]=[r.buttons[x],l.buttons[x]];
    // Close while out of range. In retry, pass into range STILL CLOSED,
    // open before contact and squeeze at the original step. Held never
    // reopens until after the intended squeeze. Clean has no early press.
    if(mode!=='clean'&&k>=-3&&k<=(mode==='held'?-1:-2))r.buttons[1]=1;
    eq([q.n,q.head,l.axes,r.axes,l.buttons.slice(2),r.buttons.slice(2)],
      [old.n,old.head,old.left.axes,old.right.axes,old.left.buttons.slice(2),old.right.buttons.slice(2)]);
    eq([l.buttons[0],l.buttons[1],r.buttons[0]],[old.right.buttons[0],0,0]);
    if(r.buttons[1])seen.push(k);
  }
  eq(seen,{clean:[0,1],retry:[-3,-2,0,1],held:[-3,-2,-1,0,1]}[mode]);
  const gaps=rows.slice(i-3,i+1).map(q=>distance(rawGrip(q.right),grip));
  assert(gaps[0]>XR.way.grip&&gaps[1]<XR.way.grip&&gaps[2]<1e-6&&gaps[3]<1e-6);
  eq(hash(base.rows),base.commands);
  return {...base,hand:'right',query:{...base.query,xrlight:'left'},rows,mode,
    gaps,original:base.commands,commands:hash(rows)};
}

export function plans(){
  return pair().map(p=>{
    const a=windows(p),list=reachModes.map(m=>reach(a,m));
    const stripped=q=>q.rows.map(r=>({...r,right:{...r.right,buttons:r.right.buttons.map((x,i)=>i===1?0:x)}}));
    for(const item of list.slice(1))eq(stripped(item),stripped(list[0]));
    eq(new Set(list.map(q=>q.commands)).size,3);
    return {a,list};
  });
}

// The R603 controller reader, specialized for the actual right glove tip
// and recording the position and button edges that way.step receives.
// No interaction is injected. The negative control stops after release.
function play(api,plan){
  const {buildThings,makeHands,makeWay,makeFix,makeHide}=api;
  const {hand,query,rows,timeline,seed}=plan,previous=XR.hands.light;
  eq([plan.cover,seed,hand,hz,per],['H9',20,'right',60,15]);
  try{
    readOptions('?xrlight='+query.xrlight);
    eq([XR.hands.light,query.seed],['left',seed]);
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
    const tip=()=>{const [x,y,z]=XR.fix.tipGlove;return [-x,y,z];};
    const take=plan.labels.take,trace=[],send=way.step;
    let at=null;
    way.step=(body,roles,edges)=>{
      const result=send(body,roles,edges);
      if(roles?.left)at={hand:[...roles.left.grip],closed:!!edges.closed,opened:!!edges.opened,
        grab:!!edges.grab,lost:!!roles.left.gripLost,pulse:result};
      return result;
    };
    const source=makeSource({input,body:r,hands:{...hands,tip},fix,way,
      onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    const h=body.hides.find(o=>o.code===cover);
    eq([h.i,h.kind,h.eye,h.x,h.z,h.node],[8,'under',1,32.3,10.55,2121]);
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
      // The game's role called 'left' is the free hand. On this route
      // require both the physical RIGHT gamepad and its tracked pose.
      eq(names,['left','right']);
      assert.equal(wish.pads.left,inputSources[1].gamepad);
      assert.equal(wish.pads.right,inputSources[0].gamepad);
      eq(wish.hands.left.grip,inputSources[1].gripSpace.transform.position.toArray());
      eq(wish.hands.right.grip,inputSources[0].gripSpace.transform.position.toArray());
      if(!session){
        if(held||!wish.trigger||title<XR.words.startAfter*hz){title+=n;held=wish.trigger;continue;}
        eq([i,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),nav,map,rules,body,source,seed});
        const night=session.night;
        eq([night.hideOpen[h.i],b.steps,b.x,b.z],[1,0,map.start.x,map.start.y]);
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
            open:night.hideOpen[h.i],noise:night.sounds,guardNode:P.node}));
          for(const e of told)events.push({step:b.steps,t,...e});
        });
      }
      const was=b.phase;
      for(let j=0;j<n&&!session.over;j++){
        rest(wish);
        const phase=b.phase;
        at=null;session.step();
        if(b.steps>=take-15&&b.steps<=take+2){
          const {cur,near,pulses}=way.state();
          assert(at&&!at.lost);
          eq([cur.code,cur.mode,cur.kind,cur.open],['H9','in','take',true]);
          const gap=distance(at.hand,cur.handle);
          eq(near,gap<=XR.way.grip);
          trace.push({k:b.steps,...at,near,gap,pulses});
        }
        const hide=b.phase==='free'?null:body.hides[b.hidden];
        r.after(b,wish.crouch,hide&&{phase:b.phase,eye:hide.eye,roof:hide.roof});
        if(b.phase==='free')assert(body.ok(b.x,b.z));
        else eq(hide.code,cover);
        if(source.last.use)uses.push([b.steps,phase]);
        if(b.phase!==phase)changes.push([b.steps,session.night.t,b.phase]);
        if(b.focus?.o.code===cover&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      // As in the installed rig, only turn on the first hidden frame.
      if((was==='entering'||was==='free')&&b.phase==='hidden'&&XR.hide.turn&&rules.stage.hide.turn!==false)
        r.face(lookOut(h));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:!session.over,dt,head:[hs.hx,hs.hz],b});
      const {cur,pulses,last,near,bar,inner,panel}=way.state();
      frames.push(clean({i,label:timeline[i].label,k:b.steps,t:session.night.t,phase:b.phase,x:b.x,z:b.z,
        yaw:b.yaw,pitch:b.pitch,pace:b.pace,torch:b.torch,tablet:b.tablet,focus:b.focus?.o?.code,
        prompt:b.prompt,cur,pulses,last,near,bar,inner,panel}));
      if(!session.over)eq(b.steps,timeline[i].k);
      if(session.over||(plan.mode==='held'&&b.steps===take+2))break;
    }
    const {night}=session;
    const summary={wait:plan.opts.leave,tape:plan.commands,steps:b.steps,t:night.t,
      result:night.done?night.result:null,offer:offers[0],uses,changes,calls:beats.length,
      body:hash(steps),rules:hash(beats)};
    return {plan,summary,beats,events,frames,offers,steps,trace};
  }finally{readOptions('?xrlight='+previous);}
}

function result(ref,trial){
  const {plan:p,trace,steps,summary:s}=trial,{mode,labels:{take:t}}=p,held=mode==='held';
  eq(trace.map(v=>v.k),Array.from({length:18},(_,i)=>t-15+i));
  const edge=name=>trace.filter(v=>v[name]).map(v=>v.k);
  eq(edge('closed'),{clean:[t],retry:[t-15,t],held:[t-15]}[mode]);
  eq(edge('opened'),mode==='retry'?[t-5,t+2]:[t+2]);
  eq(edge('pulse'),held?[]:[t]);eq(s.uses,held?[]:[[t,'free']]);
  const points=[trace[0],trace[5],trace[10],trace[15]];
  eq(points.map(q=>q.near),[false,true,true,true]);
  assert(points.every((q,i)=>Math.abs(q.gap-p.gaps[i])<1e-6));
  eq(points.map(q=>q.grab),{clean:[false,false,false,true],retry:[true,true,false,true],held:[true,true,true,true]}[mode]);
  eq(trace.map(q=>q.pulses),trace.map(q=>+(q.k>=t&&!held)));
  if(held){
    eq([steps.length,s.changes,s.result],[t+2,[],null]);
    eq(hash(steps.slice(0,t-1)),hash(ref.steps.slice(0,t-1)));
    assert(steps.slice(t-1).every(q=>q[5]==='free'&&!q[9]));
  }else{
    // Only the active hand and beam orientation differ. Compare actual
    // player movement, visibility decisions, patrols and all sound calls.
    eq(s.body,ref.summary.body);eq(s.result,ref.summary.result);eq(s.changes,ref.summary.changes);
    eq(trial.events,ref.events);eq(trial.offers,ref.offers);
    const rulesOf=visit=>visit.beats.map(({input,...state})=>state);
    eq(hash(rulesOf(trial)),hash(rulesOf(ref)));
    eq(s.changes.map(q=>q[0]),[t+9,t+84]);
    eq(trial.frames.find(q=>q.label==='inside').phase,'hidden');
    if(p.opts.leave===3300)eq([s.result,s.t],[null,100]);
    else eq([s.result.caughtBy,s.result.catchWhile,s.t],['lamp','hidden',83.75]);
  }
  return {mode,t,wait:p.opts.leave,commands:p.commands,control:p.original,closed:edge('closed'),opened:edge('opened'),
    pulse:edge('pulse'),metres:points.map(q=>q.gap),steps:s.steps,phases:s.changes,until:s.t,
    caught:s.result?.caughtBy??null,while:s.result?.catchWhile??null,
    sounds:hash(trial.beats.flatMap(q=>q.sounds)),body:s.body,controlBody:ref.summary.body,
    events:hash(trial.events),trace:hash(trace)};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [op,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['plan','replay'].includes(op));
  const sets=plans(),receipts=[];
  if(op==='plan'){
    for(const {a,list} of sets)for(const p of list){
      console.log('Trolley inputs',JSON.stringify({base:a.commands,mode:p.mode,steps:p.labels.take,
        grip:p.grip,rows:p.rows.length,approach:p.gaps,commands:p.commands}));
    }
  }else{
    const {api}=await engine();
    for(const {a,list} of sets){
      const ref=control(api,a);
      for(const p of list){
        const item=result(ref,play(api,p));receipts.push(item);
        console.log('Trolley check',JSON.stringify(item));
      }
    }
    console.log('Trolley rehearsal verified',receipts.length,hash(receipts));
  }
}
