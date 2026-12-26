// R731. Run the installed XR loop and the exact R730 display candidate.
// Node only. Fake session, two modelled cameras, no drawing, no headset,
// no fonts, no screenshots. Check what is submitted, not what can be seen.
// node tools/lib/crosshand-room.mjs
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Vector4} from 'three';
import {Clock} from '../../src/core/time.js';
import {XR,asked} from '../../src/xr/numbers.js';
import {mount} from './tree-xr-armour.mjs';
import {load,geometryHash} from './crypt-trial.mjs';
import {source} from './stow-room.mjs';
import {original} from './rush-door.mjs';
import {hash,sha,nav,hz,per} from './listener-walk.mjs';
import {equipment,setup,base,free,sensors,sink,museum,fixtures,beat,repairAt} from './crosshand-game.mjs';
import {ends,order,pair,inputs,payload} from './crosshand-live.mjs';
import {trace} from './crosshand-play.mjs';

const eq=assert.deepStrictEqual;
const noop=()=>{},copy=o=>JSON.parse(JSON.stringify(o));
// Measured on the R730 mesh tests (stow-room.mjs). Compare every buffer,
// not just the existence of a new geometry or a flag in the trial code.
const moduleC='84cf8c5143c1a27779b5b24b43018c8f395d7e03edd4564b365e968c73670c8c';
const stock='8bcbd9c5bc6fc185f9f85fc04a33ca1bbfde73efb875f6b5b30a7b721ec562bc';
const shape={
  left:{sneak:'e44cb9d61754e1a9a7b8f466e502e8177822e21d3d18e235ef4d6cf3d8cee9e7',
    run:'ec7386c9affa6a9a5ea946a3738207032587ec8870ff5a32c27ab66829221890'},
  right:{sneak:'908bfbdd558136e161c4bcf53d44023dd9a5cdc6f7896ac0aa6caa7d7051b02d',
    run:'fa6abbaef9a80cc291281469b94d82b930117db898cf110752a7f60e18250bfa'}
};

export async function modules(){
  const lib=await equipment(),text=source();
  eq(sha(text),moduleC); // source() also checks the installed module
  // Only Vite's binary URL and the distinctly named candidate are
  // intercepted. All ordinary imports, including stock index.js, run
  // from the working tree. This test runs in its own Node process.
  const data={text,sight:new URL('../../data/sight.u8?url',import.meta.url).href,
    trial:new URL('../../src/xr/index.js?trial',import.meta.url).href,url:base+'sight.u8'};
  register('data:text/javascript,'+encodeURIComponent([
    'let d; export function initialize(data){d=data}',
    'const js=source=>({format:"module",shortCircuit:true,source});',
    'export function load(u,c,next){',
    '  if(u===d.sight)return js("export default "+JSON.stringify(d.url));',
    '  if(u===d.trial)return js(d.text);',
    '  return next(u,c);',
    '}'
  ].join('\n')),{data});
  const {installXR:installed}=await import('../../src/xr/index.js');
  const {installXR:trial}=await import('../../src/xr/index.js?trial');
  assert(installed!==trial);
  return {...lib,installed,trial};
}

// Use the IWER default separation and vertical angle, 640-square eyes.
// Only the input transforms and the calls needed by the loop are modelled.
function device(camera){
  const renderer=sink(),{xr}=renderer,reference={};
  const cameras=[0,1].map(e=>{
    const lens=new PerspectiveCamera(90,1,camera.near,camera.far);
    lens.viewport=new Vector4(e*640,0,640,640);
    return lens;
  });
  let session,viewer,light;
  const frame={getViewerPose:space=>{assert(space===reference);return viewer;},getPose:s=>s};
  Object.assign(xr,{isPresenting:false,setReferenceSpaceType:t=>eq(t,'local-floor'),
    setFramebufferScaleFactor:noop,setFoveation:noop,getFoveation:()=>null,
    setSession:async s=>{assert(s===session);xr.isPresenting=true;},
    getFrame:()=>frame,getReferenceSpace:()=>reference,getCamera:()=>({cameras})});
  renderer.info.reset=noop;renderer.domElement={width:1280,height:640};
  renderer.render=(_,view)=>{
    if(view!==camera||!xr.enabled)return; // exclude tablet camera passes
    for(const eye of cameras){
      eye.matrixWorld.multiplyMatrices(camera.parent.matrixWorld,eye.matrix);
      eye.matrixWorldInverse.copy(eye.matrixWorld).invert();
    }
  };
  const navigator={xr:{isSessionSupported:async t=>t==='immersive-vr',
    async requestSession(type){
      eq(type,'immersive-vr');assert(!xr.isPresenting);
      session=Object.assign(new EventTarget(),{inputSources:[],visibilityState:'visible',
        async end(){xr.isPresenting=false;this.dispatchEvent(new Event('end'));}});
      return session;
    }}};
  function sample(row){
    const pose=sensors(row);
    viewer={...pose.viewer,views:[{eye:'left'},{eye:'right'}]};
    session.inputSources=pose.pads;
    const {position,orientation}=viewer.transform;
    for(const [i,c] of cameras.entries()){
      c.position.set((i-.5)*.063,0,0).applyQuaternion(orientation).add(position);
      c.quaternion.copy(orientation);c.updateMatrix();
    }
    light=null;
  }
  return {renderer,navigator,sample,applyView:v=>{light=copy(v.torch);},lamp:()=>light};
}

export async function visit(lib,p,version,early=false){
  const {mode,hand,query,labels}=p,{last,who,entry,offer}=ends[mode];
  const {args:{rows,after}}=payload(p.code),tape=rows.concat(after);
  eq([sha(p.code),hash(tape)],[p.program,p.commands]);
  if(early)eq([mode,version],['run','trial']);
  const {scene,m,g}=await load(),props=await mount(lib.api,fixtures);
  eq(geometryHash(g),stock);assert(m.geometry===g);
  const camera=new PerspectiveCamera(),d=device(camera);
  scene.add(camera,props);
  const host=setup({navigator:d.navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr;
  try{
    const game=await museum(lib.makeGame,scene,camera,d.renderer,query.seed);
    const b=game.body.state,keys=game.source.name,clock=new Clock();
    const steps=[],beats=[],screens=[],next=[],parts=[],log=[],panels=[],disposals=[],prompts=[];
    const caught=[],approach=[],starts=[];
    let j=0,age=null,serial=0,opening=null,changed=null,used=0;
    // Observe the game's own step after it has returned. Never feed
    // an intent back or substitute the game's body, clock or rules.
    const observed=Object.create(game,{step:{value(){
      const was=game.phase;
      game.step();
      if(was==='night'&&serial===1)
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night'){serial++;starts.push([j,b.steps,game.session.seed]);}
    });
    game.onSounds((s,e,n)=>(serial===1?beats:next).push(beat(game,s,e,n)));
    vr=lib[version]({game:observed,renderer:d.renderer,scene,camera,clock,
      tier:()=>query.tier,free,grid:nav,applyView:d.applyView});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());
    await vr.hands.load();
    eq([host.used,XR.hands.light,vr.hands.state.gloves],
      [[base+'nav.json',base+'sight.u8',base+'sight.u8'],query.xrlight,'on']);
    const step=async row=>{
      const {n}=row;
      assert(Number.isInteger(n)&&n>=0&&n<=hz);
      d.sample(row);
      ctrl.hold(true,n||1);
      const promise=ctrl.after(n);
      assert(vr.frame(n/hz));
      const r=await promise;
      used+=n;
      eq([r.step,r.counts.steps,r.source,r.settings.light,r.presenting,r.views],
        [used,used,'VR sticks and hands',query.xrlight,true,2]);
      assert(d.lamp());
      return r;
    };
    for(j=0;j<tape.length;j++){
      const s=await step(tape[j]),k=b.steps,c=game.caught(),lamp=d.lamp();
      const {phase,veil,way,words}=s;
      age=s.catch?.steps??null;
      eq(phase,game.phase);
      if(j<rows.length){
        eq(k,p.timeline[j].k,'main packet '+j);
        const part=repairAt(k,()=>s.fix,lib.api,props);
        if(part)parts.push(part);
      }
      if(phase==='caught'){
        eq([c.who,age,c.black],[who,j<rows.length?0:p.ages[j-rows.length],age>=85]);
        if(who==='listener'&&age<85)assert(lamp.on&&c.beam);
        caught.push([age,c.k,c.beam,veil.cut,veil.dark,lamp.on]);
      }
      if(phase==='night'&&serial===1&&k>=offer&&k<=last&&b.phase==='free'){
        const loc=words.at.prompt;
        if(loc&&words.prompt?.includes('Upright sarcophagus'))
          prompts.push([k,words.prompt,loc.x,loc.y,loc.z,loc.yaw]);
      }
      if(phase==='night'&&serial===1&&b.phase==='entering'&&b.hidden===16){
        eq([veil.cut,veil.dark],[1,1]);approach.push(k);
      }
      const expect=phase==='caught'&&!c.black&&(who==='statue'||version==='trial');
      if(expect){
        if(!changed){
          changed=m.geometry;assert(changed!==g);opening=geometryHash(changed);
          eq(opening,shape[hand][mode]);
          // dispose fires during frame(), before after(n) publishes its
          // state. Use the actual clock, not the previous packet's age.
          eq(age,0);
          const contact=clock.step;
          changed.addEventListener('dispose',()=>disposals.push(clock.step-contact));
        }
        assert(m.geometry===changed);panels.push(age);
      }else assert(m.geometry===g,'unexpected lid, packet '+j);
      log.push(copy([serial,phase,k,s.game,s.head,s.rig,s.body,s.veil,s.catch,lamp,s.hide,
        s.tablet,words.prompt,words.screenLines,way.cur,s.settings.light,s.intent]));
      if(early&&age===19)break;
    }
    assert(prompts.length&&prompts[0][0]===offer);
    eq(prompts[0][1],hand[0].toUpperCase()+hand.slice(1)+' grip on the edge, pulled open: hide in here (Upright sarcophagus)');
    eq(approach[0],entry);
    if(mode==='run')eq(approach,[38446,38451,38456,38460]);
    const core=trace(mode,steps,beats);
    eq(parts.map(t=>t.slice(0,3)),[[18722,'J9',0],[18814,'J9',1],[21332,'J2',0],
      [37771,'J7',0],[37876,'J7',1]]);
    const shouldOpen=mode==='sneak'||mode==='run'&&version==='trial';
    eq(panels,shouldOpen?caught.filter(a=>a[0]<85).map(a=>a[0]):[]);
    if(early)eq([age,disposals.length,m.geometry===g],[19,0,false]);
    else{
      eq(disposals,shouldOpen?[85]:[]);
      eq(starts,[[2,0,7],[tape.length-2,0,8]]);
      eq(screens,[['title',0],['night',0],[who?'caught':'dawn',last],['title',last],['night',0]]);
      eq([game.phase,b.steps,b.phase,b.hidden,game.session.seed,next.length],
        ['night',per,'free',-1,8,1]);
      const report=game.nights[0];
      eq([report.seed,report.win,report.caughtBy,report.jobsFixed,report.endT],
        [7,!who,who,3,ends[mode].time]);
    }
    const snapshot=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,keys,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse','keyboard and mouse',true,false,snapshot]);
    assert(m.geometry===g);eq(geometryHash(g),stock);
    eq(disposals,shouldOpen?[early?19:85]:[]);
    if(early){
      // Same catch, same pose and zero elapsed time. A new session
      // must not resume an armed slide from before the leave event.
      assert(await ctrl.enter());
      const r=await step({...tape[j],n:0});
      eq([r.phase,r.catch.steps,r.game.steps,m.geometry===g,disposals],['caught',19,last,true,[19]]);
      assert(await ctrl.leave());assert(m.geometry===g);
    }
    eq(hash(tape),p.commands);
    return {mode,hand,version,early,opening,panels,disposals,
      night:{...core,frames:log.length,display:hash(log),stepsUsed:used,parts,approach,
        prompt:[prompts.length,prompts[0],prompts.at(-1),hash(prompts)],caught,starts,screens,
        report:game.nights[0],second:hash(next),snapshot}};
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}
  }
}

export async function checks(lib,mode){
  const programs=pair(mode),proof=inputs(programs),all=[],prior=[XR.hands.light,...asked];
  for(const hand of ['right','left']){
    const p=programs[hand],visits=[];
    for(const version of ['installed','trial']){
      const v=await visit(lib,p,version);
      eq([XR.hands.light,...asked],prior);visits.push(v);
    }
    const [before,after]=visits;
    eq(before.night,after.night,mode+' '+hand+' display inputs');
    if(mode!=='run')eq(before.opening,after.opening);
    const early=mode==='run'?await visit(lib,p,'trial',true):null;
    eq([XR.hands.light,...asked],prior);
    all.push({hand,before:before.opening,after:after.opening,panels:after.panels,
      disposed:after.disposals,early:early&&{frames:early.night.frames,opening:early.opening,
        disposed:early.disposals,display:early.night.display},night:after.night});
  }
  const shared=({night:{display,prompt,...n}})=>({...n,placement:prompt.slice(1,3).map(([k,,...x])=>[k,...x])});
  eq(shared(all[0]),shared(all[1]),mode+' two hands');
  return {mode,inputs:hash(proof),all};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const lib=await modules(),results=[];
  for(const mode of order){
    const r=await checks(lib,mode);results.push(r);
    console.log('Scene',mode,hash(r),JSON.stringify(r));
  }
  console.log('Sessions',hash({original,moduleC,results}));
}
