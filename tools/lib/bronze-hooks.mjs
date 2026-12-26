// R724. Exercise the generated installXR, not just its exported helpers.
// This is a Node fixture, not headset evidence. Body poses and clock gaps
// come from R722. Leave at +72 is synthetic. No edits to the frame,
// leave, pose, catch, light or scale functions and no counter injection.
// node tools/lib/bronze-hooks.mjs [out/work/clasp569]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {BODY_DT} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';
import {setJoined,joinedFacts,watchJoined,joinedShadows,rejoin} from '../../src/world/joined.js';
import {sha,hash,hz,rules} from './listener-walk.mjs';
import {capture,freeze,advance,lunge,skin,target} from './crypt-depth.mjs';
import {load,geometryHash} from './crypt-trial.mjs';
import {approach} from './crypt-source.mjs';
import {headFit,fitted} from './crypt-clear.mjs';
import {clearance} from './crypt-approach.mjs';
import {current} from './bronze-run.mjs';
import {folder} from './clasp-run.mjs';

const eq=assert.deepStrictEqual,noop=()=>{},rad=THREE.MathUtils.degToRad,round=x=>+x.toFixed(9);
const spec=rules.stage.catch;
const close=(v,w,label,epsilon=1e-6)=>{
  const d=new THREE.Vector3(...v).distanceTo(new THREE.Vector3(...w));
  assert(d<epsilon,label+': '+d);return d;
};

function caster(scene,m){
  scene.updateMatrixWorld(true);scene.onBeforeRender(null,scene,null,null);
  joinedShadows(true);
  const room=scene.userData.playJoined.list.find(j=>j.body===m.parent);
  const {mesh,list}=room.shadow.find(a=>a.list.includes(m));
  assert(mesh.visible&&mesh.castShadow&&!m.castShadow);
  const g=mesh.geometry,out=[g.index.count/3,geometryHash(g)];
  eq(out[0],list.reduce((s,a)=>s+a.geometry.index.count/3,0));
  joinedShadows(false);scene.onAfterRender(null,scene,null);
  assert(!mesh.visible&&m.castShadow);return out;
}

// G.frame normally places the figure relative to the flat view.
// The same pose in lunge() has already been moved onto the headset.
// Use that as a comparison, not as input to the generated frame.
function flat(frozen,age){
  const {actors,eye,at,pose}=frozen,s=age*BODY_DT,{k,t,beam}=advance(s);
  const from=[at.x,at.z],face=Math.atan2(eye[0]-from[0],eye[2]-from[1]);
  actors.place([at]);
  actors.lunge(0,from,eye,face+Math.PI,k,t,beam,spec.weaveHeadset??spec.weave,
    Math.min(1,s/(spec.turn*.5)),pose);
}

export async function verify(v){
  eq(hash(v.log),'3c7d21c3718ccae4e6c2d1818d72a90cd434e09138f27bdc4e5cbf8672c77826');
  eq([BODY_DT,XR.hands.light],[1/hz,'right']);
  const src=fitted();eq(sha(src),current.trial);
  // The last display is still fitted until the next call to frame().
  // Never build the expected pose on that live, possibly scaled skeleton.
  const frozen=await freeze(),{actors,at,spot,eye}=frozen,rig=actors.rigs[0];
  const control=await freeze(),other=control.actors.rigs[0];
  assert(rig!==other);eq([at,eye,spot.piece],[control.at,control.eye,control.spot.piece]);
  const {scene,m,g}=await load(),orig=geometryHash(g),size=rig.head.scale.clone();
  setJoined({join:true});joinedFacts.test(true);watchJoined(scene);
  const start=caster(scene,m);eq(start[0],6496);
  const states={},window={},wish={hands:{},panel:{on:false},pace:'still',turn:0};
  const first=v.interruption.i-1;eq(v.log[first].phase,'night');
  let fade;
  const session={presenting:true,rig:new THREE.Group(),supported:async()=>false,
    on:(k,f)=>{assert(!states[k]);states[k]=f;},
    leave(){this.presenting=false;states.leave();}};
  const b={head:{},lift:0,seat:0,hideEye:null,dark:0};
  const body={state:b,seat:noop,setHead:noop,place:noop,carry:()=>0,after:noop,idle:noop,
    rig:()=>({x:0,y:0,z:0,yaw:0})};
  const board=()=>({state:{},liftAt:noop,dockAt:noop,aside:noop,offCamera:f=>f(),
    hide:noop,close:noop,begin:noop,end:noop,stop:noop,frame:()=>false});
  const pose={views:[],transform:{position:{x:0,y:1,z:0},orientation:{x:0,y:0,z:0,w:1}}};
  const renderer={info:{reset:noop,render:{}},clear:noop,render:noop,
    xr:{getCamera:()=>({cameras:[]}),getFrame:()=>({getViewerPose:()=>pose}),getReferenceSpace:()=>({})}};
  const locals={THREE,BODY_DT,XR,rejoin,SHOW:{},window,document:{body:{appendChild:noop},
      createElement:()=>({style:{},addEventListener:noop})},
    readOptions:noop,makeSession:()=>session,makeBody:()=>body,makeInput:()=>({wish,read:noop,reset:noop}),
    makeSource:()=>({reset:noop}),makeHands:()=>({rest:noop,frame:noop,noThingAt:noop,reset:noop}),
    makeWords:board,makeHide:board,makeWay:board,makeFix:board,makeSettings:board,
    makeVeil:()=>({...board(),frame:q=>{fade=q.dark;}}),
    makeTune:board,makeHeadsetProbe:board,tick:noop,share:()=>1,
    sightUrl:null,fetch:async()=>({arrayBuffer:async()=>new ArrayBuffer(0)})};
  body.setSight=noop;
  const module=src.replace(/^import .+;$/gm,'').replace('export function installXR','function installXR');
  const install=Function(...Object.keys(locals),'"use strict";\n'+module+'\nreturn installXR;')(...Object.values(locals));
  let r,age,steps,active,light,begun=0,returned=0,draws=0,ticks=0,starts=0;
  const gb={state:{...v.log[first].game},hides:{[spot.i]:spot}},clock={alpha:0,feed(dt,fn){
    eq(Math.round(dt*hz),steps);for(let i=0;i<steps;i++)fn();
  }};
  const game={phase:'night',body:gb,live:rules,creatures:actors,tablet:{group:new THREE.Group()},
    screens:{text:()=>({title:r.phase==='title',black:r.caught?.black?1:0})},
    caught:()=>r.caught,setSource:s=>{if(s)begun++;else returned++;return true;},
    start(){eq([r.night,r.game.steps,steps],[2,0,0]);this.phase='night';starts++;},
    step(){this.phase=r.phase;},
    frame(){
      // Clearing the last scale has to happen BEFORE the next game draw.
      eq(this.phase,r.phase);eq(rig.head.scale,size);if(active)flat(frozen,age);draws++;
      return {pos:eye,t:r.t,yaw:0,torch:{on:active?advance(age/hz).beam:r.torch?.on??false}};
    }};
  const api=install({scene,camera:new THREE.PerspectiveCamera(),renderer,clock,game,
    applyView:v=>{light=v.torch;},tier:()=>'quest'});
  const restored=()=>{
    assert(m.geometry===g);eq(geometryHash(m.geometry),orig);eq(rig.head.scale,size);eq(caster(scene,m),start);
  };
  const enter=()=>{session.presenting=true;states.enter({addEventListener:noop});};
  enter();
  const sample=[],unwound=[],end=[],test=headFit();let before,copy,open,disposed=0;
  for(const s of v.shots.filter(s=>s.index>=first)){
    r=v.log[s.index];age=r.catch?.steps;
    active=r.phase==='caught'&&!r.caught.black;
    steps=before==null?0:r.clock-before;before=r.clock;
    assert(Number.isInteger(steps)&&steps>=0);
    wish.trigger=!!r.controls.left.buttons[0];
    gb.state={...r.game};b.hx=r.game.x;b.hz=r.game.z;b.eye=r.head.y;
    b.look=rad(r.head.yaw);b.head.pitch=rad(r.head.pitch);
    let expected,scale,base;
    if(active){
      while(ticks<age){
        const lit=advance(++ticks/hz).beam;
        for(const f of [frozen,control])f.actors.step([{...f.at,lit,vx:0,vz:0}],null);
      }
      // No calculation here supplies a joint transform to the fixture:
      // flat() places the stand-in afresh at every draw, including holds.
      lunge(control,r);const aim=target(r);
      approach(other,spot.piece,aim,age/hz,spec);
      scale=test.apply(other,aim,spec.clear);
      expected=skin(other);test.clear();base=skin(other);
    }
    for(let pass=0;pass<(active?2:1);pass++){
      if(pass)steps=0;
      assert(api.frame(steps*BODY_DT));
      if(active||r.phase==='caught')eq(round(fade),round(r.veil.dark));
      if(!active){
        restored();end.push([r.phase,r.night,r.game.steps,age??null]);continue;
      }
      if(!copy){
        copy=m.geometry;assert(copy!==g);open=caster(scene,m);eq(open[0],6554);
        copy.addEventListener('dispose',()=>disposed++);
      }
      assert(copy===m.geometry);eq(caster(scene,m),open);
      const mesh=skin(rig),centre=h=>new THREE.Vector3().setFromMatrixPosition(h.head).toArray();
      const error=close(centre(mesh),centre(expected),'centre +'+age);
      close(light.aim,centre(mesh),'aim +'+age,1e-9);
      close(light.pos,r.torch.pos,'light +'+age);
      eq(light.on,r.torch.on);const actual=rig.head.scale.x/size.x;
      assert(Math.abs(actual-scale)<1e-6,'scale +'+age+' pass '+pass+': '+actual+' vs '+scale);
      const bounds=clearance(mesh,s.draw.eyes);assert(bounds[0]>=spec.clear);
      if(!pass)sample.push([age,round(error),round(scale),...bounds.slice(0,3).map(round)]);
      if(age===72&&!pass){
        assert(scale<1);window.__gameXR.leave();
        restored();eq([returned,disposed],[1,1]);eq(api.frame(0),false);
        close(centre(skin(rig)),centre(base),'centre at leave');
        unwound.push(age);copy=null;enter();
      }
    }
  }
  eq(sample.map(a=>a[0]),[0,1,6,12,22,27,42,72,84]);
  eq(unwound,[72]);eq([begun,returned,disposed],[2,1,2]);
  eq(end.find(a=>a[0]==='caught')?.[3],85);assert(end.some(a=>a[0]==='title'));
  eq(end.at(-1).slice(0,3),['night',2,15]);eq(starts,1);restored();
  return {code:sha(src),draws,sample,start,open,unwound,disposed,starts,end};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const out=await verify(capture(process.argv[2]??folder));
  console.log('Generated hooks',hash(out),JSON.stringify(out));
}
