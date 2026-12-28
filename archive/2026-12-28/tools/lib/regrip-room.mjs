// R734. The same locked controller tapes through makeGame and installXR.
// No callbacks into the controls or the rules. A two-eye fixture records
// what the real loop submits. It has no WebGL context and supplies NO RGB.
// node tools/lib/regrip-room.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,hash,hz,sha,per,map} from './listener-walk.mjs';
import {equipment,setup,sink,sensors,museum,free,base,fixtures,beat} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {schedule,ends} from './crosshand-live.mjs';
import {fixed,trace} from './crosshand-play.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {endAge} from './daybreak-live.mjs';
import {attempt,first,full,cut} from './regrip-route.mjs';
import {verify,lastSafe,lastInside} from './regrip-play.mjs';
import {playCover} from './earpiece-replay.mjs';
import {play as playCase} from './turnkey-play.mjs';

const eq=assert.deepStrictEqual,noop=()=>{},round=t=>+t.toFixed(6);
const staff=JSON.parse(read('data/rooms.json')).staff;
const stock='47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569';

// Same pinned local model and sensor fixture as filament-replay. That
// exact, independently runnable control and its recordings stay intact.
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

export async function modules(){
  eq(sha(read('src/xr/index.js')),stock);
  const lib=await equipment();
  register('data:text/javascript,'+encodeURIComponent([
    'let d;export function initialize(data){d=data}',
    'export function load(u,c,next){return u===d.url?{format:"module",shortCircuit:true,',
    'source:"export default "+JSON.stringify(d.file)}:next(u,c)}'
  ].join('\n')),{data:{url:new URL('../../data/sight.u8?url',import.meta.url).href,file:base+'sight.u8'}});
  lib.installXR=(await import('../../src/xr/index.js')).installXR;
  return lib;
}

// First establish a clean control on the stock night. Then require the
// exact same inputs and output trace after recovering from the miss.
// A suffix is controller data, never a saved checkpoint.
export const trials=[
  ['wait',first],['open',first],['short',first],['pull',first,'beam'],
  ['pull',lastSafe,'beam'],['pull',lastSafe,'run'],['pull',lastSafe,'sneak'],
  ['pull',lastSafe+1],['pull',lastInside],['pull',lastInside+1],
  ['pull',24060],['pull',24061],['pull',24075]
];
function afterCatch(tail){
  // There is no more movement in Night 1. Retain the actual head and
  // controller locations. Let go, wait, press once, then release.
  const ages=[...Array.from({length:86},(_,i)=>i+1),145,179,180,240,240,255];
  eq([ages.at(-4),hz,per],[endAge.caught,60,15]);
  return ages.map((age,i)=>{
    const r=structuredClone(tail);
    r.n=age-(ages[i-1]??0);
    for(const h of [r.left,r.right]){h.axes.fill(0);h.buttons.fill(0);}
    if(i===ages.length-2)r.left.buttons[0]=1;
    return r;
  });
}
const split=full.last;
function tape(p,ref,keep){
  const success=ref.result==='unseen';
  eq(success,!!keep);
  const last=keep?ends[keep.mode].last:ref.steps;
  const rows=[],at=[];
  const add=(r,t)=>{
    if(rows.length>2)eq(at.at(-1)+r.n,t);
    at.push(t);rows.push(r);
  };
  for(const t of p.timeline)if(t.k<=ref.steps)add(p.rows[t.i],t.k);
  eq(at.at(-1),ref.steps);
  let after;
  if(keep){
    eq([ref.steps,p.query,keep.timeline[763].k,keep.rows[763]],[split,keep.query,split,p.rows.at(-1)]);
    eq(keep.rows.slice(0,764),full.rows);
    for(const t of keep.timeline.slice(764))add(keep.rows[t.i],t.k);
    after=keep.extra;
  }else after=afterCatch(rows.at(-1));
  eq(at.at(-1),last);
  return {at,last,after,rows,commands:hash([...rows,...after])};
}

export async function visit(lib,plan,ref,keep=null,control=null,each=null){
  const {at,last,after,rows,commands}=tape(plan,ref,keep);
  const {query,mode,opts:{k}}=plan,who=keep?ends[keep.mode].who:'lamp';
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await room(lib.api),await mount(lib.api,fixtures));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch,serial=0;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,query.seed),b=game.body.state;
    const steps=[],beats=[],starts=[],screens=[],next=[],seen=[],entry=[],catchFrames=[],presses=[],log=[];
    const observed=Object.create(game,{step:{value(){
      const was=game.phase;game.step();
      if(was==='night'&&serial===1)
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((s,e,n)=>(serial===1?beats:next).push(beat(game,s,e,n)));
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let used=0;
    const all=rows.concat(after);
    for(const [i,row] of all.entries()){
      const {n}=row;assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      used+=n;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views,s.phase],
        [used,used,'VR sticks and hands','right',true,2,game.phase]);
      const t=b.steps;
      if(i<rows.length)eq(t,at[i],'controller packet '+i);
      if(t===ref.steps&&i<rows.length){
        eq([steps.length,hash(steps),hash(beats)],[ref.steps,ref.body,ref.rules]);
      }
      if(i<rows.length&&[21904,21905,cut,k-6,k].includes(t)){
        const c=s.way.cur;
        eq([b.phase,s.way.pulses,c.code,c.held,c.spent],
          ['free',2+Number(t===k&&mode==='pull'),'H6',t===21904||t>=k-6&&['short','pull'].includes(mode),
            t===k&&mode==='pull']);
        presses.push([t,c.held,c.spent,round(c.d),s.way.pulses]);
      }
      if(serial===1&&game.phase==='night'&&t>cut&&b.hidden===5){
        if(b.phase==='entering'){
          entry.push(t);eq([s.veil.cut,s.veil.dark],[1,1]);
        }
        if(b.phase==='hidden'){
          eq([s.hide.on,s.hide.i],[true,5]);seen.push([t,s.veil.dark]);
        }
      }
      if(game.phase==='caught'){
        const c=game.caught(),age=s.catch.steps;
        eq([t,c.who,c.black,s.hide.on],[last,who,age>=85,false]);
        if(!c.black){
          assert(s.catch.aim);
          if(who!=='statue')assert(c.beam&&torch.on);
        }
        else eq([s.veil.dark,s.catch.aim],[1,null]);
        const face=scene.getObjectByName('xr dark');
        eq([face.material.opacity,face.visible],[s.veil.dark,s.veil.dark>.001]);
        catchFrames.push([age,round(s.veil.cut),round(s.veil.dark),c.black,b.phase,b.hidden]);
      }
      if(each&&serial===1&&t>=23910&&(game.phase==='caught'||game.phase==='night'&&t<=24076))
        each({age:game.phase==='caught'?s.catch.steps:null,scene,cameras,state:s,
          game,rig:game.creatures.rigs[1],row});
      log.push([t,serial,s.phase,b.phase,b.hidden,b.x,b.z,s.veil.dark,s.veil.cut,s.hide.on,s.catch?.steps,
        s.words.prompt,s.tablet.on,s.way.pulses,torch.on]);
    }
    eq(presses.length,5);
    const times=keep?ends[keep.mode].time:ref.time;
    eq(starts,[7,8].map(seed=>[seed,0,map.start.x,map.start.y]));
    eq(screens,[['title',0],['night',0],[who?'caught':'dawn',last],['title',last],['night',0]]);
    const report=game.nights[0];
    eq([report.seed,report.win,report.caughtBy,report.jobsFixed,report.endT],[7,!who,who,keep?3:2,times]);
    const repairs=beats.flatMap(q=>q.events.filter(e=>e.type==='fixed').map(e=>[e.job,q.t]));
    eq(repairs,keep?fixed:fixed.slice(0,2));
    if(keep){
      const continued=[hash(steps.slice(split)),hash(beats.filter(x=>x.step>=split))];
      eq(continued,control.suffix);
      eq([steps.length,beats.length],[control.last,control.calls]);
      assert(seen.length&&seen.some(x=>x[1]===0));
    }else{
      eq(catchFrames.map(a=>a[0]),[...Array.from({length:87},(_,i)=>i),145,179]);
      eq(catchFrames[0][4],({outside:'free',inside:'hidden',entering:'entering'})[ref.result]);
    }
    eq([game.phase,b.steps,b.phase,b.hidden,game.session.seed,next.length,game.nights.length],
      ['night',per,'free',-1,8,1,1]);
    const snapshot=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,snapshot]);
    eq(hash(all),commands);
    const key=catchFrames.filter(a=>[0,1,6,12,17,18,22,82,84,85].includes(a[0]));
    return {mode,k,path:keep?.mode??null,outcome:ref.result,commands,frames:all.length,used,last,presses,
      entry,covered:seen.length,first:seen[0]??null,report,starts,screens,repairs,night2:hash(next),
      snapshot,log:hash(log),body:hash(steps),rules:hash(beats),catch:hash(catchFrames),key};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}

// For the three suffixes use the original R722 full-body and rule seals,
// not the trace of a retry graded against itself.
export async function reference(api,mode){
  const plan=schedule(mode,'left'),v=await playCase(api,{...plan,commands:hash(plan.rows)});
  const a=trace(mode,v.steps,v.beats);
  return {plan,control:{last:a.steps,calls:a.decisions,body:a.body,rules:a.rules,
    suffix:[hash(v.steps.slice(split)),hash(v.beats.filter(x=>x.step>=split))]}};
}
export async function probe(lib,[mode,k,path],refs=new Map(),each,dense=false){
  const source=attempt(mode,k);
  const plan=dense?markPackets(source,Array.from({length:167},(_,i)=>23910+i)):source;
  const ref=verify(await playCover(lib.api,plan));
  if(path&&!refs.has(path))refs.set(path,await reference(lib.api,path));
  const keep=refs.get(path);
  return visit(lib,plan,ref,keep?.plan,keep?.control,each);
}
export async function run(){
  const lib=await modules(),refs=new Map(),visits=[];
  for(const trial of trials){
    const v=await probe(lib,trial,refs);visits.push(v);
    console.log('Night',v.mode,v.k,v.path??v.outcome,v.report.reason,v.report.caughtBy,
      v.report.endT,v.report.jobsFixed,v.key.slice(0,1),v.night2);
  }
  const controls=Object.fromEntries([...refs].map(([m,x])=>[m,x.control]));
  eq(Object.keys(controls),['beam','run','sneak']);
  return {stock,staff:staff.sha256,split,controls,visits};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const result=await run();console.log('Second pull',hash(result),JSON.stringify(result));
}
