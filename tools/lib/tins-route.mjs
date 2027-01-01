// R753. Play the two recorded N7 visits and a pad-only extension to H5.
// Same source, body, chase, grip, room files and copy manager as the game.
// No stand(), forced events, actor edits, accelerated clock or browser.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {gloves} from './pintle-hands.mjs';
import {map,nav,world,rules,hz,per,sha,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {ownThings} from '../../src/game/own.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';

const eq=assert.deepStrictEqual,json=f=>JSON.parse(read(f));
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
const vec=(...p)=>new T.Vector3(...p),point=o=>[o.x,o.y,o.z];
const clean=o=>JSON.parse(JSON.stringify(o));
// R764 selects the two rooms either side of the office threshold.
// Keep the original order (including the two fire leaves) for N7.
export async function prepare(code='N7',sightline=false,{workshop:through=false,rest:toStall=false,staged=false}={}){
  assert(['N7','N29'].includes(code));
  assert(!sightline||code==='N29');
  assert(!(through||toStall)||sightline);
  // R788: stage() has already verified both GLBs. Do not ask the
  // cold-load test for a second pair of network requests in one process.
  const hands=staged?await (await import('../../src/world/hands.js')).loadHands():await gloves();
  if(staged)assert(toStall&&hands.left.mesh.isSkinnedMesh&&hands.right.mesh.isSkinnedMesh);
  const api=Object.assign({},...await Promise.all(['world/props','world/copies','world/rooms',
    'game/things','creatures/standins','xr/way','xr/hide','xr/fix','xr/hands'].map(p=>import('../../src/'+p+'.js'))));
  const all=json('data/props.json'),{torch,clatter,leaf}=all;
  const {workshop,corridor,lobby,office,hall,rest}=json('data/rooms.json');
  const rooms=code==='N7'?{workshop,corridor}:sightline?{office,lobby,hall,corridor}:{office,lobby};
  // The R769 player leaves the rail, crosses both sets of doors and
  // actually uses J3. Load its two bodies in the same registration pass.
  if(through)rooms.workshop=workshop;
  // R785 follows the two south doorways to the bin in the Restrooms.
  // Leave the original four-room route and asset order alone by default.
  if(toStall)rooms.rest=rest;
  const items=code==='N7'?{torch,clatter,leaf}:Object.fromEntries(Object.entries(all)
    .filter(([k,p])=>k==='torch'||p.place.some(o=>Object.hasOwn(rooms,o.room))));
  const base='https://fixture.invalid/',assets=[...Object.values(rooms),...Object.values(items)];
  const files=new Map(assets.map(p=>[base+p.file,p]));
  assert(files.delete(base+items.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async request=>{
      const p=files.get(request.url);assert(p,request.url);files.delete(request.url);
      const bytes=read('public/'+p.file);eq([bytes.length,sha(bytes)],[p.bytes,p.sha256]);
      return new Response(bytes);
    };
    globalThis.ProgressEvent??=class{constructor(type,p){Object.assign(this,p);}};
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms(rooms,base,{plain:true,baked:false});
    const props=await api.loadProps(items,base);
    eq(files.size,0);eq(props.standIns,[]);
    const old=[],leaves=[],index=clatter.place.findIndex(p=>p.code===code);
    props.copies.traverse(o=>{
      if(o.userData.prop==='clatter')old.push(o);
      if(o.userData.prop==='leaf')leaves.push(o);
    });
    // The prop loader batches rods and tray together by surface.
    eq([index,clatter.parts,old.map(m=>m.userData.part)],
      [code==='N7'?1:8,['rods__mopwood','tray__mopwood'],['mopwood']]);
    for(const m of old)eq(m.count,clatter.place.length);
    const floor=room.group.getObjectByName((code==='N7'?'workshop':'lobby')+'_floor');assert(floor?.isMesh);
    if(code==='N29'){
      eq(clatter.place[index],{code,room:'lobby',rot:283,x:25.5,y:0,z:34.5});
      const ids=sightline?['corridor','hall','lobby','office']:['lobby','office'];
      if(toStall)ids.push('rest');
      if(through)ids.push('workshop');
      eq(room.ids.slice().sort(),ids);
      return {api,room,props,hands,old,index,floor,clatter,lobby:true,assets:assets.map(p=>[p.file,p.sha256])};
    }
    const door=leaf.place.flatMap((p,j)=>p.code==='D3'?[j]:[]);
    eq([door.length,leaves.length,clatter.place.length],[2,2,10]);
    return {api,room,props,hands,old,index,floor,clatter,door,leaves,assets:assets.map(p=>[p.file,p.sha256])};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;}
}

function pad(handedness,p){
  const orientation=new T.Quaternion(...p.rot),ray=vec(...p.pos);
  const space=position=>({transform:{position,orientation}});
  return {handedness,targetRaySpace:space(ray),gripSpace:space(vec(...tape.offset).applyQuaternion(orientation).add(ray)),
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
// Preserve both physical sticks. Change which hand carries the flashlight.
export function swap(r){
  const o=structuredClone(r);
  for(const side of ['left','right']){
    const p=o[side],other=r[side==='left'?'right':'left'];
    p.pos=other.pos;p.rot=other.rot;
    // Trigger, grip and the two face buttons follow the active hand.
    // The sticks, including their clicks, are always physical.
    for(const k of [0,1,4,5])p.buttons[k]=other.buttons[k];
  }
  return o;
}

export async function run(pool,rows,{hand='left',mount,observe,each,second,tablet={group:new T.Group()},seed=tape.seed,roomThings=false}={}){
  const {api,room,props,lobby}=pool;
  if(!lobby)eq(seed,tape.seed);
  const light=hand==='left'?'right':'left',previousLight=XR.hands.light;
  readOptions('?xrlight='+light);
  const scene=new T.Scene(),rig=new T.Group();
  const body=makeBody({map,nav,rules,sight,free}),b=body.state,o=body.makers[lobby?28:6],i=o.i,h=body.hides[lobby?20:4];
  // R787: the automatic dryer is part of the loaded room. Match the
  // game's ownership call for routes that need it. Keep the original
  // grey-box control for the existing recorded routes.
  const finished=roomThings?room.ids:[],own=roomThings?
    ownThings(json('data/rooms.json'),finished,map,rules.stage.switchAt):null;
  const things=api.buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
  const actors=api.buildCreatures(map,rules),held=things.group.getObjectByName('held thing');
  const load=things.group.getObjectByName(lobby?'N29 donation tray':'N7 paint tins');
  eq([hz,per,i,o.code,o.kind,o.canThrow,o.takes,h.code,h.kind],lobby?
    [60,15,28,'N29','clatter',true,'coins','H21','soft']:[60,15,6,'N7','clatter',true,'tins','H5','soft']);
  scene.add(rig,tablet.group,things.group,props.group,props.copies,room.group,actors.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=api.makeHands({rig,game}),fix=api.makeFix({game,scene});
  const {lookOut}=api.makeHide({scene,view:()=>assert.fail('no headset view requested')});
  const way=api.makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const source=makeSource({input,body:r,hands,fix,way,onStart:()=>r.place(b.x,b.z,b.yaw),
    lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const poses=[],grabs=[],throws=[],landings=[],beats=[],track=[],changes=[],uses=[],offers=[];
  const setup={pool,scene,rig,body,b,things,held,o,i,h,hands,source,hand,way,actors,tablet};
  let session,prior=false,title=0,frames=0,trial;
  const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
  try{
    await hands.load();eq(hands.state.gloves,'on');
    trial=mount?.(setup);
    const inputs=hand==='left'?rows:rows.map(swap);
    for(const [at,row] of inputs.entries()){
      trial?.rest();
      const {head,n}=row,dt=n/hz,q=new T.Quaternion(...head.slice(3));
      const rot=new T.Euler().setFromQuaternion(q,'YXZ');
      r.setHead(...head.slice(0,3),rot.y,rot.x);
      const inputSources=['left','right'].map(name=>pad(name,row[name]));
      // Lose only the active grip pose. Leave the controller, its ray,
      // all levels and the physical movement sticks connected.
      const missing=row.lostGrip?inputSources.find(p=>p.handedness===hand).gripSpace:null;
      const wish=input.read({inputSources},{getPose:p=>p===missing?null:p},{},dt);
      if(missing)eq([row.lostGrip,n,wish.hands.left.gripLost],[true,1,true]);
      eq(wish.pads.left,inputSources.find(p=>p.handedness===hand).gamepad);
      rest(wish);
      if(!session){
        if(!wish.trigger||prior||title<XR.words.startAfter*hz){title+=n;prior=wish.trigger;continue;}
        eq([at,n,title],[2,0,60]);
        session=game.session=openSession({sim:createSim(world),map,nav,rules,body,source,seed});
        eq([b.steps,b.x,b.z,session.night.hideOpen[h.i]],[0,map.start.x,map.start.y,1]);
        actors.reset();
        session.onStep((sounds,told,s)=>{
          const night=s.night,c=night.C[2];eq(c.id,'listener');
          beats.push(clean({step:b.steps,t:night.t,at:night.posOf(c),node:c.node,last:c.last,
            mode:c.mode,awake:c.awake,heard:c.heardAt,player:c.ep?.player??null,
            mask:night.F.mask,pa:night.F.pa,guard:[b.x,b.z],pace:night.P.mode,
            target:c.tgt,budget:c.budget,range:c.dP,guardNode:night.P.node,hop:night.P.hop,
            entry:night.P.entering,hidden:night.P.hidden,sounds,told}));
        });
      }
      const phase=b.phase;
      for(let j=0;j<n&&!session.over;j++){
        const was=b.holding,air=o.air,old=b.phase;
        rest(wish);session.step();
        const cover=b.phase==='free'?null:body.hides[b.hidden];
        r.after(b,wish.crouch,cover&&{phase:b.phase,eye:cover.eye,roof:cover.roof});
        if(cover){
          // R761 can reach a fourth spot. Walk only the recorded
          // expectations, never the body's answer. Reject a bad order.
          let expected=second;
          while(expected?.next&&b.steps>expected.next.after){
            assert(expected.next.after>expected.after);
            expected=expected.next;
          }
          eq(cover.code,expected&&b.steps>expected.after?expected.code:h.code);
        }
        else assert(body.ok(b.x,b.z));
        if(b.phase!==old)changes.push([b.steps,b.phase]);
        if(b.focus?.o?.code===h.code&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        if(source.last.use)uses.push(b.steps);
        const cast=[0,1,2].map(i=>session.creature(i,1)),target=cast[2].heard;
        actors.step(cast,target<0?null:[nav.x[target],nav.y[target]],b.phase==='free'?[b.x,b.eye,b.z]:null);
        tablet.step?.({on:b.tablet,cam:b.cam,session});
        if(was<0&&b.holding>=0){eq([b.holding,source.last.want,air],[i,i,false]);grabs.push(b.steps);}
        if(was===i&&b.holding<0){
          assert(source.last.throw&&o.air&&b.held);
          throws.push(clean({step:b.steps,anchor:b.held,first:point(o),...source.thrown}));
        }
        if(air&&!o.air){eq([o.y,o.broken,b.holding],[0,false,-1]);landings.push([b.steps,...point(o)]);}
        if(o.air)eq(body.takeable(),-1);
        track.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.holding,b.torch,b.offer,b.prompt,b.held?.slice(),
          o.air,o.broken,o.moved,...point(o),session.night.nmDone[i],source.last.want,source.last.use]);
        each?.({...setup,session,at,j});
      }
      if(['entering','free'].includes(phase)&&b.phase==='hidden'&&XR.hide.turn&&rules.stage.hide.turn!==false)
        r.face(lookOut(body.hides[b.hidden]));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      const cast=[0,1,2].map(i=>session.creature(i,0));
      actors.place(cast);
      const walkers=[{id:'player',x:hs.hx,z:hs.hz}];
      for(const [id,a] of [['left hand',b.hand],['right hand',b.beamFrom]])if(a)walkers.push({id,x:a[0],z:a[2]});
      cast.forEach(({x,z,awake},id)=>{if(awake)walkers.push({id,x,z,awake});});
      things.show(session,session.night.t,0,walkers,b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:!session.over,dt,head:[hs.hx,hs.hz],b});
      hands.frame(wish,true,{x:head[0],y:head[1],z:head[2],q});
      // The carried copy gets its real location here, not in things.show.
      scene.updateMatrixWorld(true);
      const state=hands.state,copy=api.copyAt(o.code);
      // In the loaded rooms the tray and tins replace their GLB copies.
      // Check its actual foot after applying the latest controller pose.
      if(load){
        eq([things.as(i),o.tall,copy.shown],[lobby?'tray':'tins',Math.fround(.3377),false]);
        eq(load.parent===held,b.holding===i);
        if(b.holding===i&&state.heldFootAt)
          assert(load.getWorldPosition(vec()).distanceTo(vec(...state.heldFootAt))<2e-6);
      }else{
        eq([things.as(i),o.tall,copy.shown],['copy',.3377,true]);
        if(b.holding===i&&state.heldFootAt)assert(vec(...copy.at).distanceTo(vec(...state.heldFootAt))<2e-6);
      }
      poses.push(clean([b.steps,...rig.position.toArray(),rig.rotation.y,state.hand,state.offer,things.hand(),
        state.heldFootAt,state.gloves,hands.curls(),things.drawn(i),copy,cast[2]]));
      trial?.sync();
      scene.updateMatrixWorld(true);
      observe?.({...setup,at,session,trial,state,row,copy,frames,
        headMotion:{lean:hs.lean,rise:hs.rise,dark:hs.dark}});frames++;
      if(session.over)break;
    }
    eq(beats.length,Math.ceil(b.steps/per));beats.forEach((beat,j)=>eq(beat.step,j*per));
    return {seed,hand,frames,steps:b.steps,inputs:hash(inputs),body:hash(track),rules:hash(beats),
      display:hash(poses),grabs,throws,landings,beats,offers,changes,uses,holding:b.holding,
      result:session.state().result,final:hash(session.state())};
  }finally{
    trial?.remove();source.stop?.();scene.remove(props.group,props.copies,room.group);
    readOptions('?xrlight='+previousLight);
  }
}
