// R733. Replay the 199 mm H6 pull through the installed XR loop.
// Node / local fixtures, no rasterizer or hardware session. End samples
// are on the catch clock, never additional steps of the museum night.
// AMBER=out/work/amber561 node tools/lib/filament-replay.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import sharp from 'sharp';
import {Clock} from '../../src/core/time.js';
import {nav,hash,hz,sha,rules} from './listener-walk.mjs';
import {checkHead} from './parallax-depth.mjs';
import {payload} from './crosshand-live.mjs';
import {equipment,setup,sink,sensors,museum,free,base,fixtures,beat} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {schedule,contact,ages} from './catchplate-live.mjs';
import {open} from './catchplate-run.mjs';
import {view} from './catchplate-eyes.mjs';
import {playCover} from './earpiece-replay.mjs';

const eq=assert.deepStrictEqual,noop=()=>{},at=m=>m.matrixWorld.elements.slice(12,15);
const gap=(a,b)=>{eq(a.length,b.length);return Math.max(...a.map((x,i)=>Math.abs(x-b[i])));};
const match=(a,b,tol=1e-9)=>{const d=gap(a,b);assert(d<tol,a+' versus '+b);return d;};
const last=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
export const recorded=[0,...ages];
const staff=JSON.parse(read('data/rooms.json')).staff;
const stock='47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569';

// Load the GLB through the game's own front-face material replacement,
// not the export's double-sided materials. No texture or bake required.
async function room(api){
  const bytes=read('public/'+staff.file);
  eq(sha(bytes),staff.sha256);
  const host=setup({fetch:async r=>{
    eq(r.url,base+staff.file);return new Response(bytes);
  },ProgressEvent:class{constructor(type,data){Object.assign(this,data,{type});}}});
  try{
    const {group}=await api.loadRooms({staff},base,{plain:true,baked:false});
    const names=[];
    group.traverse(m=>{
      if(!m.isMesh)return;
      names.push(m.name);
      assert(m.material.side===T.FrontSide&&m.material.depthWrite&&!m.material.transparent);
    });
    eq(names.sort(),['staff_floor','staff_glow','staff_metal','staff_plaster','staff_wood']);
    return group;
  }finally{host.restore();}
}

// Same controller transforms as R731, with a 32-bit eye offset.
// These lenses check placement. Use recorded projection matrices for
// ray tests, not a guessed field of view for a physical Quest.
function device(camera){
  const d=sink(),ref={},views=['left','right'].map(eye=>({eye}));
  const cameras=views.map(({eye},i)=>{
    const c=new T.PerspectiveCamera(90,1,.05,140);
    c.name=eye;c.viewport=new T.Vector4(i*640,0,640,640);
    return c;
  });
  let session,pose;
  const frame={getPose:q=>q,getViewerPose:r=>{eq(r,ref);return pose;}};
  const navigator={xr:{isSessionSupported:async t=>t==='immersive-vr',requestSession:async t=>{
    eq(t,'immersive-vr');assert(!d.xr.isPresenting);
    session=Object.assign(new EventTarget(),{inputSources:[],visibilityState:'visible',
      async end(){d.xr.isPresenting=false;this.dispatchEvent(new Event('end'));}});
    return session;
  }}};
  Object.assign(d.xr,{isPresenting:false,setReferenceSpaceType:t=>eq(t,'local-floor'),
    setFramebufferScaleFactor:noop,setFoveation:noop,getFoveation:()=>null,
    setSession:async s=>{assert(s===session);d.xr.isPresenting=true;},
    getFrame:()=>frame,getReferenceSpace:()=>ref,getCamera:()=>({cameras})});
  d.info.reset=noop;d.domElement={width:1280,height:640};
  d.render=(scene,lens)=>{
    if(lens!==camera||!d.xr.enabled)return;
    scene.updateMatrixWorld(true);
    for(const c of cameras){
      c.matrixWorld.multiplyMatrices(camera.parent.matrixWorld,c.matrix);
      c.matrixWorldInverse.copy(c.matrixWorld).invert();
    }
  };
  function sample(row){
    const {viewer,pads}=sensors(row),{position,orientation}=viewer.transform;
    pose={...viewer,views};session.inputSources=pads;
    for(const [i,c] of cameras.entries()){
      c.position.set(Math.fround((i-.5)*.063),0,0).applyQuaternion(orientation).add(position);
      c.quaternion.copy(orientation);c.updateMatrix();
    }
  }
  return {d,navigator,cameras,sample};
}

async function run(lib,plan,ref,archive,times,each){
  const {query,code,commands,program}=plan,{args:{rows,after}}=payload(code);
  eq([rows.length,hash(rows),sha(code),after,last],[618,commands,program,ages,84]);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await room(lib.api),await mount(lib.api,fixtures));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,query.seed),b=game.body.state;
    const steps=[],beats=[],saved=[],poses=[],events=[];
    const observed=Object.create(game,{step:{value(){
      const before=game.phase;game.step();
      if(before==='night')steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
    }}});
    game.onScreen(ph=>events.push([ph,b.steps]));
    game.onSounds((s,e,n)=>beats.push(beat(game,s,e,n)));
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let used=0;
    async function send(row){
      const {n}=row;assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const next=ctrl.after(n);assert(vr.frame(n/hz));const s=await next;
      used+=n;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views],
        [used,used,'VR sticks and hands','right',true,2]);
      return s;
    }
    let s;
    for(const [i,row] of rows.entries()){
      s=await send(row);
      eq(b.steps,plan.timeline[i].k,'controller packet '+i);
      eq(used,archive.clocks[i]-archive.clocks[0]);
      if(b.steps===21904){
        eq([s.way.cur.code,s.way.cur.held,s.way.cur.spent,s.way.cur.need,b.phase],['H6',true,false,.2,'free']);
        match(vr.hands.state.hand,archive.pull.hand,1e-6);
      }
    }
    eq([steps.length,beats.length,hash(steps),hash(beats)],[contact,1606,ref.summary.body,ref.summary.rules]);
    eq(events,[['title',0],['night',0],['caught',contact]]);
    const rig=game.creatures.rigs[1],bulb=rig.stalk.children.find(o=>o.isMesh&&o.material.isMeshBasicMaterial);
    eq([bulb.geometry.parameters.radius,bulb.children.length],[.06,0]);
    assert(rig.glow.parent===bulb.parent);
    const tail=rows.at(-1);
    for(const h of [tail.left,tail.right])assert(!h.buttons.some(Boolean)&&!h.axes.some(Boolean));
    const eyes=archive.get(0).s.draw.eyes;
    let prev=0,lit,cut;
    for(const age of times){
      if(age)s=await send({...tail,n:age-prev});
      prev=age;
      const c=game.caught(),black=age>last;
      eq([b.steps,b.phase,b.hidden,b.torch,b.tablet,s.phase,c.who,c.black,s.catch.steps,s.hide.on,s.veil.dark],
        [contact,'free',-1,false,false,'caught','lamp',black,age,false,+black]);
      eq([used,game.session.night.t],[contact+hz+age,401.25]);
      if(!black)assert(torch.on&&c.beam&&s.catch.aim);
      else eq(s.catch.aim,null);
      const delta=cameras.map((cam,j)=>{
        eq(cam.viewport.toArray(),eyes[j].vp);
        eq(cam.projectionMatrix.toArray().map(Math.fround),eyes[j].proj);
        return match(cam.matrixWorld.elements,eyes[j].view,1e-8);
      });
      const body=[...at(rig.root),...at(rig.head),...at(bulb),...at(rig.glow),rig.glow.intensity];
      const id=hash(body);
      // At black game.frame places the root back at the last world node
      // but no longer calls lunge. Ordinary motion still steps. Only test
      // the two neck axes that step does NOT write, not an entire pose.
      const joints=[rig.n2.rotation.z,rig.n3.rotation.y];
      if(!black)lit={age,joints};
      else{
        eq(joints,lit.joints);
        cut={previous:lit.age,joints,root:at(rig.root),id};
      }
      poses.push([age,id]);
      if(archive.has(age)){
        const {s:a,r}=archive.get(age);
        eq(a.draw.eyes,eyes);
        eq(r.clock-archive.clocks[0],used);
        eq({...r.controls,n:tail.n},tail);
        const {source:q}=a;
        const hand=match(vr.hands.state.hand,r.hand,1e-6);
        if(black){
          match(at(rig.root),q.root);eq(archive.get(age).b.live.some(x=>x!==0),false);
          Object.assign(cut,{hand,delta});
        }
        if(!black||times===recorded){
          const error=match(body,[...q.root,...r.catch.head,...q.bulb,...q.light,q.power],1e-7);
          const head=eyes.map((eye,i)=>checkHead(eye,rig.head.matrixWorld,a.head[i]));
          saved.push({age,id,error,hand,delta,head});
        }
      }
      if(each)each({age,rig,bulb,scene,eyes,c,black,state:s,raw:archive.get(age)});
    }
    eq(saved.map(a=>a.age),times===recorded?recorded:recorded.slice(0,-1));
    assert(await ctrl.leave());assert(!vr.session.presenting);
    eq([game.source.name,camera.parent===scene],['keyboard and mouse',true]);
    return {steps:hash(steps),beats:hash(beats),saved,poses:hash(poses),frames:poses.length,cut};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}

export async function replay(dir,each=null){
  sharp.cache(false);sharp.concurrency(1);
  eq(sha(read('src/xr/index.js')),stock);
  const {result,store}=await open(dir),{observations,visit,v}=result.short;
  const p=schedule('short'),archive=new Map(),rgb=[];
  eq([hash(store),hash(v),visit],['cf6adcd3f29b8a7847888655384465c24bc2fa53f6f8095e7606639a45daf09a',
    'd56ae0b0a321e1498bb5afd89889f194d39899c91e05fa71055fe1c30abeff68',
    '315e5a3de50b499e51f8f9d527f7becbff099e2df09f5635c650da52dff4cd60']);
  eq([p.commands,p.program,p.last,v.query],[v.commands,v.program,contact,p.query]);
  archive.pull=v.log.find(r=>r.game.steps===21904);
  // Browser time was already advancing before the first recorded
  // input. Match all elapsed ticks, including the title's 60, not
  // time taken to enter XR under a particular browser scheduler.
  archive.clocks=v.log.map(r=>r.clock);
  eq([archive.clocks[0],archive.clocks.at(-1)],[59,24280]);
  for(const a of observations.filter(a=>a.s.step===contact)){
    const row=await view(p,a,v.beats),age=a.s.age??0;
    eq([row.t,row.body,row.cover,row.black],[401.25,'free',null,age>last]);
    assert(a.b.live.equals(a.b.bulb));archive.set(age,a);rgb.push(row);
  }
  eq([...archive.keys()],recorded);
  const lib=await equipment(),ref=await playCover(lib.api,p);
  eq([ref.summary.steps,ref.summary.result.caughtBy],[contact,'lamp']);
  // The one bundler URL is served by the same local bytes as the game.
  register('data:text/javascript,'+encodeURIComponent([
    'let d;export function initialize(data){d=data}',
    'export function load(u,c,next){return u===d.url?{format:"module",shortCircuit:true,',
    'source:"export default "+JSON.stringify(d.file)}:next(u,c)}'
  ].join('\n')),{data:{url:new URL('../../data/sight.u8?url',import.meta.url).href,file:base+'sight.u8'}});
  lib.installXR=(await import('../../src/xr/index.js')).installXR;
  // First match the camera visit's sparse cadence. Only then split
  // the released, stationary hold, keeping the night and pose fixed.
  const sparse=await run(lib,p,ref,archive,recorded,null);
  const dense=await run(lib,p,ref,archive,Array.from({length:last+2},(_,i)=>i),each);
  eq(dense.saved,sparse.saved.slice(0,-1));
  const common=({root,hand,delta})=>({root,hand,delta});
  eq(common(dense.cut),common(sparse.cut));
  eq([sparse.cut.previous,dense.cut.previous],[82,84]);
  assert.notDeepEqual(sparse.cut.joints,dense.cut.joints);
  const report={stock,room:staff.sha256,commands:v.commands,program:v.program,store:hash(store),visit,
    eyes:hash(archive.get(0).s.draw.eyes),rgb:hash(rgb),sparse,dense:dense.poses,cut:dense.cut};
  assert(v.card.includes('SwiftShader'));
  return {report,archive,rgb,renderer:v.card};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {report}=await replay(process.argv[2]);
  console.log('Filament replay',hash(report),JSON.stringify(report));
}
