// R746. Actual cart, both gloves, rules, title, sticks and grip input.
// The only network responses here are from the checkout. No browser,
// no texture decode, no player, object or creature state injected.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {readPair} from './floor-replay.mjs';
import {gloves} from './pintle-hands.mjs';
import {map,nav,world,rules,hz,per,sha,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR,readOptions} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,json=file=>JSON.parse(read(file));
const tape=json('tools/lib/floor-inputs.json');
export const pair=readPair(tape,'N12');
export const offset=tape.offset;
const v=(...a)=>new T.Vector3(...a),point=o=>[o.x,o.y,o.z];
const clean=a=>JSON.parse(JSON.stringify(a));
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
export async function prepare({withBucket=false}={}){
  const hands=await gloves(); // also enables the game's JSON imports in Node
  const api=Object.assign({},...await Promise.all(['world/props','world/copies','world/rooms',
    'game/things','creatures/standins','xr/way','xr/hide','xr/fix','xr/hands'].map(p=>import('../../src/'+p+'.js'))));
  const {cart_fallen,chairs_fallen,torch,clatter,clang}=json('data/props.json'),{corridor}=json('data/rooms.json');
  const pieces={cart_fallen,chairs_fallen,torch,clatter,...(withBucket && {clang})};
  const base='https://fixture.invalid/',assets=[corridor,...Object.values(pieces)];
  const files=new Map(assets.map(p=>[base+p.file,p]));
  assert(files.delete(base+pieces.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async request=>{
      const p=files.get(request.url);assert(p,request.url);files.delete(request.url);
      const bytes=read('public/'+p.file);eq([bytes.length,sha(bytes)],[p.bytes,p.sha256]);
      return new Response(bytes);
    };
    globalThis.ProgressEvent??=class{constructor(type,p){Object.assign(this,p);}};
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms({corridor},base,{plain:true,baked:false});
    const props=await api.loadProps(pieces,base);
    eq(files.size,0);eq(props.standIns,[]);
    const up=room.group.getObjectByProperty('name','corridor_cart__metal');
    const down=api.propBody('cart_fallen@N12');
    assert(up?.isMesh&&down?.isGroup);
    eq(up.userData.shape,'cart');
    return {api,room,props,hands,up,down,assets:assets.map(p=>[p.file,p.sha256])};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;}
}

function pad(name,p){
  const q=new T.Quaternion(...p.rot),a=v(...p.pos);
  const pose=position=>({transform:{position,orientation:q}});
  return {handedness:name,targetRaySpace:pose(a),gripSpace:pose(v(...tape.offset).applyQuaternion(q).add(a)),
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
// Swap hands and NOT sticks. Both runs walk with the physical left stick.
function swap(r){
  const o=structuredClone(r);
  for(const side of ['left','right']){
    const p=o[side],other=r[side==='left'?'right':'left'];
    p.pos=other.pos;p.rot=other.rot;
    for(const k of [0,1])p.buttons[k]=other.buttons[k];
  }
  return o;
}
export async function run(pool,rows,{seed=tape.seed,hand='left',mount,observe,each}={}){
  const {api,room,props,up,down}=pool;
  const light=hand==='left'?'right':'left',previousLight=XR.hands.light;
  readOptions('?xrlight='+light);
  const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
  const body=makeBody({map,nav,rules,sight,free}),b=body.state,o=body.makers.find(m=>m.code==='N12'),i=o.i;
  const things=api.buildThings({body,map,nav,rules}),game={body,live:rules,things,tablet};
  const actors=api.buildCreatures(map,rules);
  const box=things.boxes.makers,held=things.group.getObjectByName('held thing');
  eq([hz,per,i,o.tall,o.kind,o.canThrow,o.takes],[60,15,11,.3,'clatter',true,'spray bottles']);
  scene.add(rig,tablet.group,things.group,props.group,props.copies,room.group,actors.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=api.makeHands({rig,game}),fix=api.makeFix({game,scene});
  const {lookOut}=api.makeHide({scene,view:()=>assert.fail('unexpected hide')});
  const way=api.makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const source=makeSource({input,body:r,hands,fix,way,onStart:()=>r.place(b.x,b.z,b.yaw),
    lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const log=[],poses=[],grabs=[],throws=[],landings=[],beats=[],track=[];
  const setup={pool,scene,rig,body,b,things,box,held,o,i,hands,source,hand,up,down,actors};
  let session,prior=false,title=0,frames=0,trial;
  try{
    await hands.load();eq(hands.state.gloves,'on');
    trial=mount?.(setup);
    const inputs=hand==='left'?rows:rows.map(swap);
    for(const [at,row] of inputs.entries()){
      trial?.rest?.();
      const {head,n}=row,dt=n/hz,q=new T.Quaternion(...head.slice(3));
      const rot=new T.Euler().setFromQuaternion(q,'YXZ');
      r.setHead(...head.slice(0,3),rot.y,rot.x);
      const inputSources=['left','right'].map(name=>pad(name,row[name]));
      const wish=input.read({inputSources},{getPose:p=>p},{},dt);
      eq(wish.pads.left,inputSources.find(p=>p.handedness===hand).gamepad);
      hands.rest(wish,null);
      if(!session){
        if(!wish.trigger||prior||title<XR.words.startAfter*hz){title+=n;prior=wish.trigger;continue;}
        eq([at,n,title],[2,0,60]);
        session=game.session=openSession({sim:createSim(world),map,nav,rules,body,source,seed});
        actors.reset();
        session.onStep((sounds,told,s)=>{
          const night=s.night,c=night.C.find(x=>x.id==='listener');
          const row=clean({step:b.steps,t:night.t,at:night.posOf(c),node:c.node,last:c.last,
            mode:c.mode,awake:c.awake,heard:c.heardAt,player:c.ep?.player??null,
            guard:[b.x,b.z],pace:night.P.mode,sounds,told});
          beats.push(row);
          if(told.length||sounds.some(s=>s.thing))log.push(row);
        });
      }
      for(let j=0;j<n;j++){
        const was=b.holding,air=o.air;
        hands.rest(wish,null);session.step();r.after(b,wish.crouch,null);
        assert(b.phase==='free'&&body.ok(b.x,b.z)&&!b.tablet,'body '+b.steps);
        const cast=[0,1,2].map(i=>session.creature(i,1)),target=cast[2].heard;
        actors.step(cast,target<0?null:[nav.x[target],nav.y[target]],[b.x,b.eye,b.z]);
        if(was<0&&b.holding>=0){
          eq([b.holding,source.last.want,air],[i,i,false]);grabs.push(b.steps);
        }
        if(was===i&&b.holding<0){
          assert(source.last.throw&&o.air&&b.held);
          throws.push(clean({step:b.steps,anchor:b.held,first:point(o),...source.thrown}));
        }
        if(air&&!o.air){eq([o.y,o.broken,b.holding],[0,false,-1]);landings.push([b.steps,...point(o)]);}
        if(o.air)eq(body.takeable(),-1);
        track.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.holding,b.torch,b.offer,b.prompt,b.held,
          o.air,o.broken,o.moved,...point(o),session.night.nmDone[i]]);
        each?.({...setup,session,at,j});
        if(session.over){eq(j,n-1);break;}
      }
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      const cast=[0,1,2].map(i=>session.creature(i,0));
      actors.place(cast);
      const walkers=[{id:'player',x:hs.hx,z:hs.hz}];
      for(const [id,at] of [['left hand',b.hand],['right hand',b.beamFrom]])if(at)walkers.push({id,x:at[0],z:at[2]});
      cast.forEach(({x,z,awake},id)=>{if(awake)walkers.push({id,x,z,awake});});
      things.show(session,session.night.t,0,walkers,b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:true,dt,head:[hs.hx,hs.hz],b});
      hands.frame(wish,true,{x:head[0],y:head[1],z:head[2],q});
      eq([things.as(i),o.tall,up.userData.shown,api.copyAt('N12').shown],
        ['shape',.3,!down.visible,false]);
      // Keep the input-facing values, including curls, before any
      // change to the drawn glove. The trial checks that they match
      // the original again on removal, not that the pictures match.
      const state=hands.state;
      poses.push([b.steps,...rig.position.toArray(),rig.rotation.y,state.hand,things.hand(),
        state.heldFootAt,state.gloves,hands.curls(),down.visible,things.drawn(i),cast[2]]);
      trial?.sync();
      scene.updateMatrixWorld(true);
      observe?.({...setup,at,session,trial,state,row,frames});frames++;
      if(session.over)break; // the contact tick only, not a staged lunge
    }
    // The rules read the previous step's actions before body step 1,
    // 16, 31, ...; a landing at step 1018 is heard at 1020, not 1018.
    eq(beats.length,Math.ceil(b.steps/per));
    beats.forEach((beat,j)=>eq(beat.step,j*per));
    return {seed,hand,frames,steps:b.steps,inputs:hash(inputs),body:hash(track),rules:hash(beats),
      display:hash(poses),grabs,throws,landings,log,beats,result:session.state().result,final:hash(session.state())};
  }finally{
    trial?.remove();source.stop?.();scene.remove(props.group,props.copies,room.group);
    readOptions('?xrlight='+previousLight);
  }
}
