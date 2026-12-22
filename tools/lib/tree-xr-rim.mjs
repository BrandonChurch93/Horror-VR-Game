// R570. Do not feed use events or world coordinates into the game.
// Walk to the mounted valve via H15. At a known input ask for a grip
// pose that isn't there. No controller disconnect. No edits to the sim.
// Run from either tested root: node PATH/tree-xr-rim.mjs [case...]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {metaQuestTouchPlus as touch} from 'iwer/lib/device/configs/controller/meta.js';
import {map,world,nav,rules,hash,hz,per} from './listener-walk.mjs';
import {hands as sides,seed,mirrored} from './tree-xr-route.mjs';
import {onward} from './tree-xr-pipe.mjs';
import {mount} from './tree-xr-armour.mjs';
import {shift} from './tree-xr-device.mjs';

const eq=assert.deepEqual,clean=v=>JSON.parse(JSON.stringify(v)),round=x=>+x.toFixed(6);
const here=f=>import(pathToFileURL(resolve(f)).href);
const {engine}=await here('tools/lib/dock-throw-replay.mjs');
const {createSim}=await here('src/sim/night.js'),{makeBody}=await here('src/game/body.js');
const {openSession}=await here('src/game/session.js'),{ownThings}=await here('src/game/own.js');
const {wordsOf,byHandOf,atEdgeOf}=await here('src/game/input.js');
const {makeBody:makeRig}=await here('src/xr/body.js');
const {makeSource,makeInput}=await here('src/xr/input.js');
const {XR,readOptions}=await here('src/xr/numbers.js');
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
export const cases=['plain','open','early','half','out','all','ray','lamp','only','resume'];
export function route(hand,name){
  assert(sides.includes(hand)&&cases.includes(name));
  const p=onward(hand,'sneak',{path:'corners',delay:10*hz});
  const {rows:literal,timeline:line,labels:L,query}=p;
  const at=k=>line.findIndex(q=>q.label===k);
  const first=at('take-rim'),half=at('half-turn-wheel'),end=at('end-turn'),last=at('after-wheel');
  eq([p.prefix,L['outside-again'],L.valve,half-first,end-half,per,hz,seed],[137,3860,7511,12,12,15,60,666]);
  if(hand==='left')eq(p.commands,'59d413437213d9063ceb8af12530c9094b9771207113b31cb7556e046e0e7d2d');
  const rows=[],timeline=[],marks={},other=query.xrlight;
  let k=0;
  const add=(base,label,loss,n=base.n,hold=base[hand].buttons[1])=>{
    const a=structuredClone(base);
    a.n=n;a[hand].buttons[1]=hold;
    if(loss)a.loss={side:loss==='lamp'?other:hand,kind:loss==='lamp'?'grip':loss};
    const i=rows.length;if(i>2)k+=n;
    if(label){assert(!Object.hasOwn(marks,label));marks[label]=i;}
    timeline.push({i,k,label});rows.push(a);
  };
  for(let i=0;i<=last;i++){
    const a=literal[i],turn=i>=first&&i<=end;
    let loss;
    if(name==='resume'&&i===first){
      add(a,'missing-at-take','grip',per);
      add(a,'back-closed',null,per);
      add(a,'first-open',null,1,0);
    }
    if(name==='resume'&&i===half+1){
      const prev=literal[half];
      add(prev,'missing-midway','grip',per);
      add(prev,'tracked-closed',null,per);
      add(prev,'second-open',null,1,0);
      add(prev,'grip-again',null,1);
    }
    if((name==='early'&&i===first)||(name==='half'&&i===half+1)||
       (name==='all'&&turn)||(name==='out'&&i>half&&i<=end))loss='grip';
    if((name==='ray'||name==='lamp')&&i===half+1)loss=name;
    if(name==='only'&&turn)loss='only';
    // Two missing intervals + two intervals back with the grip closed.
    // Use one input for each release. Shorten only the idle waits AFTER
    // the repair: this is a tablet check, not the subsequent Listener catch.
    const idle=name==='resume'&&['settled','after-wheel'].includes(line[i].label);
    add(a,line[i].label,loss,idle?per:a.n,name==='open'&&turn?0:a[hand].buttons[1]);
  }
  const cut=rows.filter((a,i)=>!['missing-at-take','back-closed','first-open','missing-midway',
    'tracked-closed','second-open','grip-again'].includes(timeline[i].label)).map(({loss,...a})=>structuredClone(a));
  if(name==='open')for(let i=first;i<=end;i++)cut[i][hand].buttons[1]=1;
  if(name==='resume')for(const tag of ['settled','after-wheel']){
    const i=at(tag);eq([literal[i].n,cut[i].n],[tag==='settled'?2*per:hz,per]);
    cut[i].n=literal[i].n;
  }
  eq(cut,literal.slice(0,last+1));
  for(const t of timeline.filter(t=>t.i<first))eq(t,line[t.i]);
  return {name,hand,query,marks,rows,timeline,prior:p.commands,commands:hash(rows)};
}

// Match Touch Plus's non-mirrored grip translations on both controllers.
// All working-hand target rays in the rim test stay upright. Hand rotations
// are read from the same controller profile, not copied from the ray.
export function pad(hand,p){
  const orientation=new T.Quaternion(...p.rot),position=new T.Vector3(...p.pos);
  const off=new T.Matrix4().fromArray(touch.layout[hand].gripOffsetMatrix);
  const q=new T.Quaternion().setFromRotationMatrix(off);
  const g=new T.Vector3(...shift(hand)).applyQuaternion(orientation).add(position);
  const grip=new T.Vector3(...g.toArray().map(Math.fround));
  return {handedness:hand,gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))},
    targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:grip,orientation:orientation.clone().multiply(q).normalize()}}};
}
export function sample(input,a,h,dt){
  const inputSources=sides.map(side=>pad(side,a[side])),missing=inputSources.find(p=>p.handedness===a.loss?.side);
  const kind=a.loss?.kind,reads=[];
  if(kind==='only')missing.gripSpace=null;
  const wish=input.read({inputSources},{getPose(space){
    const part=space===missing?.gripSpace?'grip':space===missing?.targetRaySpace?'ray':null;
    if(part)reads.push(part);
    return part&&part===kind?null:space;
  }},{},dt);
  eq(reads,kind?(kind==='only'?['ray']:['ray','grip']):[]);
  const active=wish.hands.left,lost=a.loss?.side===h;
  eq(wish.pads.left,inputSources.find(q=>q.handedness===h).gamepad);
  eq(!!active,!(kind==='ray'&&lost));eq(!!active?.gripLost,lost&&kind==='grip');
  if(active&&(lost&&['only','grip'].includes(kind)))eq(active.grip,a[h].pos);
  return wish;
}
export async function play(api,p){
  const prev=XR.hands.light,hand=p.hand,group=await mount(api);
  try{
    readOptions('?xrlight='+p.query.xrlight);
    eq(XR.hands.light,hand==='left'?'right':'left');
    const own=ownThings(rooms,finished,map,rules.stage.switchAt);eq(own.refused,[]);
    const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
    const body=makeBody({nav,map,rules,sight,free}),b=body.state;
    const things=api.buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
    scene.add(rig,tablet.group,things.group,group);
    const head=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
    const input=makeInput(),hands=api.makeHands({game,rig}),fix=api.makeFix({game,scene});
    const {lookOut}=api.makeHide({scene,view:()=>assert.fail('input replay')});
    const way=api.makeWay({game,scene,lookOut});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    const tip=()=>hand==='left'?XR.fix.tipGlove:mirrored(XR.fix.tipGlove);
    const source=makeSource({input,body:head,hands:{...hands,tip},fix,way,
      onStart:()=>head.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    const rest=wish=>hands.rest(wish,head.state.hideEye!==null&&head.state.lift<0?XR.hide.handFloor-head.state.ry:null);
    const steps=[],beats=[],frames=[],events=[];
    let title=0,held=false,session,index;
    for(const [i,a] of p.rows.entries()){
      index=i;const {head:h,n}=a,dt=n/hz;
      eq(h.slice(4,6),[0,0]);eq(a[hand].rot,[0,0,0,1]);
      head.setHead(...h.slice(0,3),0,2*Math.atan2(h[3],h[6]));
      const wish=sample(input,a,hand,dt);rest(wish);
      if(!session){
        if(held||!wish.trigger||title<XR.words.startAfter*hz){title+=n;held=wish.trigger;continue;}
        eq([i,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),nav,map,rules,body,source,seed});
        session.onStep((sounds,told,s)=>{
          const z=session.night,j=z.jobs.find(q=>q.code==='J4'),c=z.C[2];eq(c.id,'listener');
          const item=clean({i:index,k:b.steps,t:z.t,input:s.inputs.at(-1),events:told,sounds,
            rule:z.step,phase:b.phase,hidden:z.P.hidden,entering:z.P.entering,
            mode:c.mode,at:z.posOf(c),dist:c.dP,heard:c.heardAt,
            wet:[...(z.F.water??[])],guard:[b.x,b.z],work:j?.prog,fixed:j?.fixedAt});
          eq([item.k,item.t],[beats.length*per,beats.length*rules.dt]);
          beats.push(item);for(const e of told)events.push({t:z.t,...e});
        });
      }
      const was=b.phase;
      for(let j=0;j<n;j++){
        assert(!session.over,hand+' '+p.name+' input '+i+' at '+b.steps+': '+JSON.stringify(session.night.result));
        rest(wish);session.step();
        const hide=b.phase==='free'?null:body.hides[b.hidden];
        head.after(b,wish.crouch,hide&&{phase:b.phase,eye:hide.eye,roof:hide.roof});
        if(hide)eq(hide.code,'H15');else assert(body.ok(b.x,b.z));
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet]);
      }
      if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)head.face(lookOut(body.hides[b.hidden]));
      const pose=head.rig(0),s=head.state,z=session.night;
      rig.position.set(pose.x,pose.y,pose.z);rig.rotation.y=pose.yaw;rig.updateMatrixWorld(true);
      things.show(session,z.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[s.hx,s.hz]});
      way.frame({presenting:true,dt,head:[s.hx,s.hz],b});
      eq(b.steps,p.timeline[i].k);
      if(i<p.marks['ready-hand'])continue;
      const state=fix.state(),part=state.pieces.J4,w=part.left;
      const model=api.propBody('valve_wheel@J4'),j=z.jobs.find(q=>q.code==='J4');
      assert(part.real&&part.adopted&&!part.drawn&&model.parent===group);
      const g=things.grips().find(q=>q.code==='J4');
      eq([g.body,part.sweep,round(part.r)],['valve_wheel@J4',120,.146]);
      assert(Math.abs(model.rotation.z*180/Math.PI-g.value)<1e-6&&Math.abs(part.angle+g.value)<1e-6);
      const f={i,label:p.timeline[i].label,k:b.steps,t:z.t,grasp:!!state.hand,held:w.held,takes:w.takes,lets:w.lets,
        use:part.use,angle:round(part.angle+120),work:j.prog,fixed:j.fixedAt,travel:round(w.travel),lag:round(part.lag)};
      frames.push(f);
    }
    eq(hash(p.rows),p.commands);
    const paid=beats.filter(q=>q.input.fix===0);
    eq(paid.map(q=>q.t),beats.filter(q=>q.sounds.some(s=>s.what==='fixing'&&s.job==='J4')).map(q=>q.t));
    eq(frames.at(-1).work,paid.length*rules.dt);
    return {hand,mode:p.name,commands:p.commands,frames,beats,events,body:hash(steps),paid:paid.map(x=>x.t)};
  }finally{readOptions('?xrlight='+prev);}
}
export function summary(v){
  const {hand,mode,body,commands,frames,beats,paid,events}=v;
  const key=frames.filter(f=>f.label).map(q=>[q.label,q.t,q.work,+q.held,+q.grasp,q.takes,q.lets,q.angle]);
  return {hand,mode,commands,body,callbacks:beats.length,digest:hash(beats),reading:hash(frames),
    events:hash(events),count:paid.length,finish:frames.at(-1).fixed,key,paid,
    requests:beats.filter(b=>b.input.fix===0).map(b=>b.i),
    taken:frames.filter(f=>f.held).map(f=>f.i),active:frames.filter(f=>f.use).map(f=>f.i),
    prefix:hash(beats.filter(b=>b.t<126)),work:frames.map(f=>f.work)};
}
export async function run(names=cases){
  const {api}=await engine();
  for(const name of names)for(const side of sides){
    const v=await play(api,route(side,name));
    console.log(JSON.stringify(summary(v)));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await run(process.argv.length>2?process.argv.slice(2):cases);
