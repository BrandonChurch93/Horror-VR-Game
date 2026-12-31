// R731. Exercise the installed game, including its own title, catch,
// dawn, report and next night. These are controller measurements, NOT
// a WebXR session. Text and tablet writes have no pixel destination.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Euler,Group,PerspectiveCamera,Quaternion,Scene,Vector3} from 'three';
import {mat4,quat} from 'gl-matrix';
import {metaQuestTouchPlus as kit} from 'iwer/lib/device/configs/controller/meta.js';
import {map,nav,world,rules,hz,per,hash,sha} from './listener-walk.mjs';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR,asked,readOptions} from '../../src/xr/numbers.js';
import {mount} from './tree-xr-armour.mjs';
import {gloves} from './pintle-hands.mjs';
import {engine} from './dock-throw-replay.mjs';
import {payload} from './crosshand-live.mjs';

const eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a));
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
export const free=new Uint8Array(read('data/free.u8'));
const sides=['left','right'];
export const base='https://fixture.invalid/';
const local=new Map(['nav.json','sight.u8'].map(k=>[base+k,read('data/'+k)]));

// Supply only the two local assets requested by makeGame, and inert
// DOM sinks for its page, keyboard bindings and tablet. No browser, no
// GL, no substitute game logic. Restore Node even on an assertion.
const noop=()=>{};
function element(){
  return {style:{},dataset:{},append:noop,appendChild:noop,addEventListener:noop,
    // Leaving a live headset night builds a pause dialog, not a title.
    setAttribute:noop,cloneNode:element,querySelector:element,showModal:noop,close:noop,remove:noop,
    getBoundingClientRect:()=>({top:0,bottom:0}),clientHeight:0,
    getContext(kind){
      eq(kind,'2d');
      // No font rasterizer. The board can consume a line, but no word
      // dimensions, fits, clipping, visibility or colours can be tested.
      return {fillRect:noop,strokeRect:noop,fillText:noop,strokeText:noop,
        beginPath:noop,moveTo:noop,lineTo:noop,fill:noop,stroke:noop,closePath:noop,
        translate:noop,rotate:noop,arc:noop,roundRect:noop,drawImage:noop,
        createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),
        getImageData:(_x,_y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:noop,
        clearRect:noop,save:noop,restore:noop,scale:noop,measureText:()=>({width:0,
          actualBoundingBoxLeft:0,actualBoundingBoxRight:0,actualBoundingBoxAscent:0,actualBoundingBoxDescent:0})};
    }};
}
export function setup(extra={}){
  const used=[],light=XR.hands.light,options=[...asked],env={
    fetch:async url=>{assert(local.has(url),String(url));used.push(url);return new Response(local.get(url));},
    addEventListener:noop,document:{createElement:element,body:element(),getElementById:()=>null,
      hidden:false,addEventListener:noop},
    getComputedStyle:()=>({paddingTop:'0',paddingBottom:'0'}),...extra
  };
  const orig=Object.getOwnPropertyDescriptors(globalThis);
  for(const [k,value] of Object.entries(env))Object.defineProperty(globalThis,k,{configurable:true,writable:true,value});
  return {used,restore(){
    XR.hands.light=light;asked.clear();for(const k of options)asked.add(k);
    for(const k of Object.keys(env)){
      if(orig[k])Object.defineProperty(globalThis,k,orig[k]);else delete globalThis[k];
    }
  }};
}
export const sink=()=>({xr:{isPresenting:true,enabled:true},shadowMap:{autoUpdate:false},
  info:{autoReset:false,render:{calls:0,triangles:0}},getRenderTarget:()=>null,
  setRenderTarget:noop,setClearColor:noop,clear:noop,render:noop});

// Round through the same 32-bit transforms as IWER, independently of
// the generator. Keep the controller's target ray and grip distinct.
function space(m){
  const q=mat4.getRotation(quat.create(),m);
  return {transform:{position:new Vector3(...m.slice(12,15)),orientation:new Quaternion(...quat.normalize(q,q))}};
}
const matrix=(q,p)=>mat4.fromRotationTranslation(mat4.create(),q,p);
function pad(handedness,{pos,rot,axes,buttons}){
  const ray=matrix(rot,pos),offset=new Float32Array(kit.layout[handedness].gripOffsetMatrix);
  return {handedness,targetRaySpace:space(ray),gripSpace:space(mat4.multiply(mat4.create(),ray,offset)),
    gamepad:{axes,buttons:buttons.map(value=>({value,pressed:value===1}))}};
}
// Same observation schema as earpiece-replay, so the R722 seals on
// the fixed steps and the *entire* rules log apply to either hand.
export function beat(game,sounds,told,s){
  const b=game.body.state,h=game.body.hides[1],{night:n}=s,{P}=n;
  const actors=n.C.map(c=>{
    const at=n.posOf(c);
    return {id:c.id,awake:c.awake,mode:c.mode,at,node:c.node,sees:c.sees,knows:c.knowsHide,
      heard:c.heardAt,heardHide:c.heardHide,fromCover:Math.hypot(at[0]-h.x,at[1]-h.z),path:c.dP,direct:c.eP};
  });
  return clean({step:b.steps,rule:n.step,t:n.t,phase:b.phase,guard:[b.x,b.z],hidden:P.hidden,
    entering:P.entering,actors,events:told,sounds,input:s.inputs.at(-1),open:n.hideOpen[h.i],
    noise:n.sounds,guardNode:P.node,flash:P.flash,tablet:P.tablet,own:P.own,dockLight:n.roomLitEff(s.R.dock),
    grace:n.C[1].graceUntil,ray:[n.C[1].px,n.C[1].py,P.px,P.py]});
}
export async function equipment(){
  const {api}=await engine();
  await gloves(); // both verified shipped meshes; textures not decoded
  const {makeGame}=await import('../../src/game/game.js');
  return {api,makeGame};
}

export function sensors(row){
  const viewer=space(matrix(row.head.slice(3),row.head));
  return {viewer,pads:sides.map(h=>pad(h,row[h]))};
}
export async function museum(makeGame,scene,camera,renderer,seed){
  const game=await makeGame({scene,camera,canvas:element(),renderer,rules,map,rooms,finished,
    free,navUrl:base+'nav.json',sightUrl:base+'sight.u8',seed,
    project:'Horror VR Game',tune:false,settings:false});
  eq([game.phase,game.session,game.BODY_HZ],['title',null,hz]);
  return game;
}
export const fixtures=['phone_handset','case_door','case_key','torch'];
// These five grip edges are actual actions in the controller tape.
// The PA uses its XR mechanism. Only the phone and case are attached
// to named world props. Never use J7.held: the case has TWO actions.
const edges=new Map([[18722,['J9',0]],[18814,['J9',1]],[21332,['J2',0]],
  [37771,['J7',0]],[37876,['J7',1]]]);
export function repairAt(k,readFix,api,props){
  if(!edges.has(k))return null;
  const [code,index]=edges.get(k),q=readFix().pieces[code],{parts}=q;
  const active=parts.map(t=>t.held);
  eq(active,parts.map((_,i)=>i===index),code+' at '+k);
  let bound=[];
  if(code==='J9')eq([q.real,q.adopted,...parts.map(t=>t.kind)],[false,false,'leaf','slide']);
  else{
    eq([q.real,q.adopted,q.told,q.drawn],[true,true,true,false]);
    bound=parts.map(t=>t.body);
    eq(bound,code==='J2'?['phone_handset@J2']:['case_door@J7','case_key@J7']);
    for(const name of bound)assert(api.propBody(name).parent===props);
  }
  return [k,code,index,active,bound];
}

export async function play({api,makeGame},p){
  const {args:{rows,after}}=payload(p.code),packets=rows.concat(after);
  eq([sha(p.code),hash(packets)],[p.program,p.commands]);
  const props=await mount(api,fixtures);
  const host=setup();
  try{
    readOptions('?'+new URLSearchParams(p.query));
    const light=XR.hands.light,hand=light==='right'?'left':'right';
    eq([hand,light,p.query.seed,p.query.mode,XR.hide.eye],[p.hand,p.query.xrlight,7,'live',true]);
    const scene=new Scene(),camera=new PerspectiveCamera(),rig=new Group();
    scene.add(props,rig,camera);
    const game=await museum(makeGame,scene,camera,sink(),p.query.seed);
    eq(host.used,[...local.keys()]);
    const {body,live}=game,b=body.state,keys=game.source.name;
    const r=makeRig({grid:nav,free,sight:world.sight,speeds:live.player,share:live.hand.crouch/live.hand.eye});
    const input=makeInput(),hands=api.makeHands({game,rig}),fix=api.makeFix({game,scene});
    const {lookOut}=api.makeHide({scene,view:()=>assert.fail('no hiding mask in an input check')});
    const way=api.makeWay({game,scene,lookOut});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    await hands.load();eq(hands.state.gloves,'on');
    const steps=[],beats=[],charges=[],starts=[],screens=[],head=[],ray=[],closed=[],trail=[],frames=[],next=[];
    const changes=[],uses=[],hits=[],repairParts=[],tablet=[];
    let prev=false,title=0,viewWas=null,hidWas='free',age=-1,serial=0,i=-1;
    const source=makeSource({input,body:r,hands,
      fix:{...fix,step(b,h,f){
        const credit=fix.step(b,h,f);
        if(credit)charges.push([b.steps+1,b.focus.job]);
        return credit;
      }},
      way:{...way,step(b,h,f){
        const use=way.step(b,h,f),k=b.steps+1;
        assert(h?.left&&!h.left.gripLost&&h.right);
        if(serial===1){
          if(f.closed)closed.push([k,b.focus?.o?.code??null,h.left.grip]);
          head.push(h.head);
          if(p.mode==='run'&&k>38403)trail.push({k,head:h.head,working:h.left.grip,
            lamp:h.right.grip,grab:f.grab,closed:f.closed,used:!!use});
          if(use)uses.push([k,way.state().last.code]);
        }
        return use;
      }},
      onStart(seed){
        serial++;starts.push([i,title,seed,b.steps,b.x,b.z]);
        r.place(b.x,b.z,b.yaw);
      },lightOff:()=>live.stage.hide.lightOff!==false});
    input.reset();hands.reset();source.reset();input.wish.flashlight=!!b.torch;
    assert(game.setSource(source));eq(game.source.name,'VR sticks and hands');
    game.onScreen(ph=>screens.push([ph,b.steps]));
    game.onSounds((sounds,told,s)=>{
      const q=beat(game,sounds,told,s);
      if(serial===1)beats.push(q);else next.push(q);
    });
    const rest=()=>hands.rest(input.wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
    const spot=()=>{
      if(b.phase==='free'||(game.phase!=='night'&&game.phase!=='caught'))return null;
      const h=body.hides[b.hidden];
      return {phase:game.phase==='night'||b.phase==='exiting'?b.phase:'hidden',eye:h.eye,roof:h.roof};
    };
    const catchAt=()=>{
      const c=game.caught();
      if(c)hits.push([age,c.who,c.k,c.beam,c.black,c.since]);
    };
    for(const [j,row] of packets.entries()){
      i=j;
      const {n,head:pose}=row,dt=n/hz;
      const {viewer,pads}=sensors(row),{orientation:q}=viewer.transform;
      const a=new Euler().setFromQuaternion(q,'YXZ');
      r.setHead(...pose.slice(0,3),a.y,a.x);
      const wish=input.read({inputSources:pads},{getPose:s=>s},{},dt);
      rest();
      eq([XR.hands.light,wish.pads.left,wish.pads.right],[light,pads.find(v=>v.handedness===hand).gamepad,
        pads.find(v=>v.handedness===light).gamepad]);
      if(game.phase==='title'&&wish.trigger&&!prev&&title>=XR.words.startAfter*hz)game.start();
      prev=wish.trigger||wish.panel.on;
      for(let j=0;j<n;j++){
        rest();
        const was=game.phase,phase=b.phase;
        game.step();
        if(was==='night'){
          r.after(b,wish.crouch,spot());
          if(serial===1){
            if(b.phase==='free')assert(body.ok(b.x,b.z));
            if(b.phase!==phase)changes.push([b.steps,b.phase,b.hidden]);
            steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
            assert(source.last.beam);ray.push(source.last.beam);
            if(game.phase!=='night')age=0;
          }
        }else{
          r.idle(wish,wish.crouch,spot());
          if(age>=0)age++;
        }
        title=game.phase==='title'?title+1:0;
        catchAt();
      }
      const ph=game.phase,v=game.frame(0),open=ph==='night'&&b.phase!=='free';
      if(ph!==viewWas){
        if(ph==='title')r.place(v.pos[0],v.pos[2],Math.PI);
        if(ph==='dawn')r.place(v.pos[0],v.pos[2],v.yaw);
        viewWas=ph;
      }
      if(open&&b.phase==='hidden'&&hidWas!=='hidden'&&XR.hide.turn&&live.stage.hide.turn!==false)
        r.face(lookOut(body.hides[b.hidden]));
      hidWas=open?b.phase:'free';
      const g=r.rig(0),s=r.state;
      rig.position.set(g.x,g.y,g.z);rig.rotation.y=g.yaw;rig.updateMatrixWorld(true);
      rest();hands.frame(wish,true,{x:s.head.x,y:s.head.y,z:s.head.z,q});
      fix.frame({presenting:true,dt,at:[s.hx,s.hz]});
      way.frame({presenting:ph==='night',dt,head:[s.hx,s.hz],b});
      if(serial===1&&i<rows.length){
        eq([b.steps,game.session.seed],[p.timeline[i].k,7],'packet '+i);
        const part=repairAt(b.steps,fix.state,api,props);
        if(part)repairParts.push(part);
        if(wish.tablet!==!!tablet.at(-1)?.[1])tablet.push([b.steps,wish.tablet,b.cam]);
      }
      if(i>=rows.length&&serial===1)eq(age,p.ages[i-rows.length]);
      const {cur,panel}=way.state(),text=game.screens.text();
      frames.push(clean({i,serial,ph,k:b.steps,age,light,phase:b.phase,hidden:b.hidden,
        focus:b.focus?.o?.code,prompt:text.prompt,cur,panel,rig:[g.x,g.y,g.z,g.yaw],
        hand:hands.state.hand,catch:game.caught(),black:text.black,line:text.last,words:text.words}));
    }
    const session=game.session,n=session.night;
    eq([serial,game.phase,b.steps,session.seed,n.step],[2,'night',per,8,1]);
    const restart=[b.x,b.z,b.phase,b.hidden,b.holding,b.torch,b.tablet,n.jobs.filter(j=>j.fixedAt>=0).length];
    const before=hash(session.state()),took=source.asked;
    // Exercise the nonvisual handoff, not the XR session end event.
    fix.hide();way.hide();hands.reset();source.reset();r.seat(0);
    assert(game.setSource(null));
    eq([game.source.name,hash(session.state()),source.asked,hands.state.hand,way.group.visible],
      [keys,before,took,null,false]);
    eq(hash(packets),p.commands,'input mutation');
    return {steps,beats,charges,closed,changes,uses,hits,repairParts,tablet,frames,starts,screens,
      trail,head,ray,report:game.nights[0],next,restart,handoff:[keys,before,took]};
  }finally{host.restore();}
}
