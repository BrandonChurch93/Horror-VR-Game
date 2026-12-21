// R441: controller-only replay for testing a Listener handoff. Same driver as
// dock-diversion, with an onStep observer for ALL requests, not just impacts.
// No assistant controls, teleports, graphics patches or writing to a night.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Group,Scene,Euler,Quaternion,Vector3} from 'three';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {controls} from './dock-diversion.mjs';
import {right} from './van-right-route.mjs';
import {side} from './van-side-route.mjs';
import {fields,schedule} from './van-xr-route.mjs';

const eq=assert.deepEqual,copy=structuredClone;
const {seed,offset}=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
const sprint=[106,1],walk=[0,213],brake=[60,93];
export function routes(){
  eq([hz,per,seed,XR.hands.light],[60,15,1,'right']);
  const steps=(release,legs,seconds=36)=>controls(release,hz*seconds,legs).map(fields);
  const cases={
    wait:steps(false,null),decoy:steps(true,null),patrol:steps(false,sprint),
    outside:steps(false,sprint,46),sprint:steps(true,sprint),brake:steps(true,brake),
    carry:steps(false,brake),walk:steps(true,walk),holdWalk:steps(false,walk),
    sneak:steps(true,[0,0]),quiet:steps(false,[0,0]),
    turn:right('right-new').payload.rows,stop:side().payload.rows
  };
  eq(cases.sprint,schedule('sprint').payload.rows);
  eq(cases.brake,schedule('run-walk').payload.rows);
  eq(cases.turn.slice(0,244),cases.sprint.slice(0,244));
  eq(cases.stop.slice(0,219),cases.sprint.slice(0,219));
  // Keep the same throw. Delay the stick click until the search, or until
  // after the Listener gives up on the noise. No change to the night clock.
  const first=cases.sprint.findIndex((row,i)=>i>200&&row.left.buttons[3]===1);
  eq(first,209);
  const pause=cases.sprint[first-1];
  for(const [name,seconds] of [['search',4],['again',15]]){
    const rows=copy(cases.sprint);
    rows.splice(first,0,...Array.from({length:seconds},()=>({...copy(pause),n:hz})));
    cases[name]=rows;
  }
  return cases;
}

function pad(handedness,p){
  const orientation=new Quaternion(...p.rot),position=new Vector3(...p.pos);
  const grip=new Vector3(...offset).applyQuaternion(orientation).add(position);
  return {handedness,targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:grip,orientation}},
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}

// Mirror van-xr-live's witness so that existing compiled observations can be
// compared without re-rendering or feeding their positions back to the game.
function witness(sounds,events,s){
  const b=s.body.state,n=s.night,c=n.C.find(q=>q.id==='listener'),o=s.body.makers[2];
  const witness={t:n.t,mode:c.mode,node:c.node,last:c.last,player:c.ep?.player??false,heard:c.heardAt,
    hide:c.heardHide,at:n.posOf(c),guard:[b.x,b.z],dist:c.dP,air:o.air,
    sound:n.sounds,hidden:n.P.hidden,entering:n.P.entering};
  return copy({step:b.steps,rule:n.step,phase:b.phase,input:s.inputs.at(-1),sounds,events,witness,
    holding:b.holding,jar:[o.x,o.y,o.z],broken:o.broken,awake:n.C.filter(v=>v.awake).map(v=>v.id),
    caught:n.done?n.result.catchWhile:null});
}

export function follow({props,api},rows,sting=rules.sting){
  // Only the separate boundary tests pass a local warning radius. Those
  // tests keep the same hearing, shots, body, map, AI and 60 Hz inputs.
  assert(Number.isFinite(sting)&&sting>=0&&sting<=rules.sting);
  const sim=createSim(world),body=makeBody({map,nav,sight,rules,free}),b=body.state;
  const {makeHands,buildThings,makeWay,makeHide,makeFix}=api;
  const things=buildThings({body,map,nav,rules}),rig=new Group(),scene=new Scene();
  const game={body,things,live:rules,tablet:{group:new Group()}};
  scene.add(things.group,rig,game.tablet.group,props.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
  const {lookOut}=makeHide({scene,view:()=>assert.fail('no drawing')}),way=makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  let s,title=0,prior=false,starts=0;
  const source=makeSource({input,body:r,hands:{...hands,tip:()=>XR.fix.tipGlove},fix,way,
    onStart:()=>{starts++;r.place(b.x,b.z,b.yaw);},lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
  const beats=[],track=[],state=[],phases=[];
  function observe(sounds,events,session){
    const n=session.night,c=n.C[2];
    eq([c.id,b.steps,n.t],['listener',beats.length*per,b.steps/hz]);
    beats.push(witness(sounds,events,session));
    // Snapshot the WHOLE rules state relevant to the change, including
    // AI awareness and the original noise timer, not just the final node.
    state.push(copy({actors:n.C,guard:n.P,brain:n.bs,faults:n.F,result:n.result,ep:c.ep,pa:n.F.pa}));
  }
  try{
    for(const [i,row] of rows.entries()){
      const {head,n}=row,dt=n/hz;
      const e=new Euler().setFromQuaternion(new Quaternion(...head.slice(3)),'YXZ');
      r.setHead(...head.slice(0,3),e.y,e.x);
      const wish=input.read({inputSources:['left','right'].map(k=>pad(k,row[k]))},{getPose:p=>p},{},dt);
      rest(wish);
      if(!s){
        if(!wish.trigger||prior||title<XR.words.startAfter*hz){title+=n;prior=wish.trigger;continue;}
        eq([i,n],[2,0]);
        s=game.session=openSession({sim,map,nav,rules:{...rules,sting},body,source,seed});
        eq([starts,b.x,b.z,b.steps,s.night.hideOpen[1],s.brain],[1,map.start.x,map.start.y,0,1,null]);
        s.onStep(observe);
      }
      const was=b.phase;
      for(let j=0;j<n&&!s.over;j++){
        const {phase,x,z}=b;
        rest(wish);s.step();
        const h=b.phase==='free'?null:body.hides[b.hidden];
        r.after(b,wish.crouch,h&&{phase:b.phase,eye:h.eye,roof:h.roof});
        if(phase!==b.phase)phases.push([b.steps,s.night.t,b.phase,b.hidden]);
        if(phase==='free'&&!h){
          assert(body.ok(b.x,b.z)&&body.ok((x+b.x)/2,(z+b.z)/2));
          assert(Math.hypot(x-b.x,z-b.z)<=(rules.player[b.pace]??0)/hz+1e-8);
        }
        track.push([b.steps,b.x,b.z,b.pace,b.yaw,b.pitch,b.eye,b.phase,b.hidden,b.torch]);
      }
      if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(body.hides[b.hidden]));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(s,s.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:!s.over,dt,head:[hs.hx,hs.hz],b});
      if(s.over)break;
    }
    eq([starts,beats.length,track.length],[1,Math.ceil(b.steps/per),b.steps]);
    eq(beats.map(t=>t.input),s.inputs);
    return {commands:hash(rows),inputs:hash(s.inputs),track:hash(track),state,beats,phases,
      end:[b.steps,s.night.t,b.phase,b.holding,b.torch],result:copy(s.night.result)};
  }finally{scene.remove(props.group);source.stop?.();}
}
