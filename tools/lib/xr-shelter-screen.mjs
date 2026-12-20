// Lead 942. Drive the original compiled page by the IWER controllers.
// No visitor fixture, substituted imports, clock seek, injected intent or
// stand-ins positioned for a shot. One browser, one visitor at a time.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit,entry} from './static-night-package.mjs';
import {game,js,sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {visit,settle} from './xr-shelter-trials.mjs';
import {loadNight,other,home,start,approach} from './xr-shelter-stick.mjs';

const eq=assert.deepEqual;
export const eye=640;
const places={locker:['H22',1,'left'],curtain:['H19',3,'right']};
// A fifth, separate run checks the specific source result against the
// compiled page: a right turn with a stationary grip on EACH side. No
// update of the controller pose during a turn. Generate the entire
// command stream before the browser opens; never steer from its result.
function pivot(lab,key){
  const [code,seed,hand]=places.curtain,test={code,seed,hand,method:'turn'};
  const d=start(lab,seed,code,hand),{frame,commands}=d;
  approach(d);
  for(const [mode,limit] of [['in',16],['out',20]]){
    const edge=d.way.state().cur;
    eq([edge.code,edge.mode,edge.open,edge.kind],[code,mode,true,'soft']);
    frame(mode+'-ready',2,{at:edge.rest});
    const grip=frame(mode+'-squeeze',1,{grab:true});
    assert(grip.held&&grip.fresh);
    for(let j=1;j<=limit;j++){
      const label=j===limit?'cross':j===limit-1?'before':'pivot';
      const c=frame(mode+'-'+label,1,{turn:1,grab:true});
      eq([c.raw,c.x,c.z,c.pulses,c.held],[grip.raw,grip.x,grip.z,grip.pulses+Number(j===limit),true]);
    }
    frame(mode+'-release');
    settle(d,{mode,request:d.uses.at(-1).step});
  }
  eq(d.uses.map(v=>v.step),[595,729]);
  eq(d.phases.map(v=>v.phase),['entering','hidden','exiting','free']);
  const query={mode:'live',tier:'quest',seed,sound:0,xrlight:other(hand)};
  const shots=['in-cross','in-settle','out-cross','out-settle'];
  const target=commands.find(k=>k.label==='in-squeeze').raw;
  return {key,test,query,shots,commands,target,home,expected:digest(d.stats())};
}
export function plan(lab,key){
  if(key==='curtain-turn')return pivot(lab,key);
  const [place,method,...rest]=key.split('-');
  assert(Object.hasOwn(places,place)&&['picture','stick'].includes(method)&&!rest.length);
  const [code,seed,hand]=places[place],test={code,seed,hand,method};
  const {commands,row}=visit(lab,test);
  assert(row.open);
  const query={mode:'live',tier:'quest',seed,sound:0,xrlight:other(hand)};
  const shots=method==='picture'?
    ['offer','in-squeeze','in-short-by-mm','in-cross','in-settle','out-short-by-mm','out-settle']:
    ['fixed-grip','fixed-stop','in-settle'];
  const target=commands.find(c=>c.label===(method==='picture'?'in-squeeze':'fixed-grip')).raw;
  const end=row.inside??row.control.result;
  assert(end.phase==='hidden'&&commands.filter(c=>shots.includes(c.label)).length===shots.length);
  assert.equal(row.stats.commands,digest(commands));
  return {key,test,query,shots,commands,target,home,expected:digest(row)};
}

// This whole function runs in the page. Even on a slow renderer only
// requested steps advance the clock. Pitch and beam point at the edge;
// neither sets the player's position, heading or focus.
async function play({test,query,shots,commands,target,home,watch}){
  const G=window.__game,X=window.__gameXR,H=window.__headset;
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  const {left:L,right:R}=H.controllers,C=H.controllers[test.hand],T=H.controllers[query.xrlight];
  const vec=p=>[p.x,p.y,p.z];
  const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  const first=G.night();
  check(X.state().game.steps===0&&first.seed===test.seed&&first.player.room==='office'&&
    first.hides.open.includes(test.code),'not a fresh open night');
  const head=(height,deg,gaze=0,forward=0)=>{
    const a=deg*Math.PI/360;
    // Translation in tracking space, not along a turned viewing ray.
    // Never move the stick, controller, rig, or game to simulate a lean.
    H.position.set(0,height,forward?-forward:0);
    // A physical look, not a stick turn. Keep every previous plan's
    // pitch-only transform exactly as before. Yaw first, then local pitch.
    if(!gaze)H.quaternion.set(Math.sin(a),0,0,Math.cos(a));
    else{
      const b=gaze*Math.PI/360,c=Math.cos(a),s=Math.sin(a);
      H.quaternion.set(Math.cos(b)*s,Math.sin(b)*c,-Math.sin(b)*s,Math.cos(b)*c);
    }
  };
  head(commands[0].head,0);
  for(const k of ['left','right']){
    const c=H.controllers[k];c.position.set(...home[k]);c.quaternion.set(0,0,0,1);
  }
  async function advance(count){
    let s;
    do{
      const n=Math.min(count,60);X.hold(true,n||1);
      s=await X.after(n);count-=n;
    }while(count>0);
    return s;
  }
  X.hold(true,1);check(await X.enter(),'could not enter XR');
  let s=await advance(0);
  const start={game:s.game,source:s.source,eyes:s.views,hand:s.settings.light,first,head:s.head};
  check(s.presenting&&s.wish.hands===2&&s.game.steps===0&&s.settings.light===query.xrlight,'XR start '+JSON.stringify(start));
  // The tracked grip is not necessarily the origin of the simulated pad.
  // The closed-hand controls get this one calibration, never a correction
  // based on progress along the handle.
  const offset=s.hands.inRig.left.map((v,i)=>v-vec(C.position)[i]);
  check(Math.hypot(...offset)<.2,'unrecognised controller offset');
  const pointLight=()=>{
    const x=test.hand==='left'?.31:-.31,y=1.34,z=-.08;
    T.position.set(x,y,z);
    const dx=target[0]-x,dy=target[1]+.12-y,dz=target[2]-.08-z;
    const a=Math.atan2(-dx,-dz)/2,b=Math.atan2(dy,Math.hypot(dx,dz))/2;
    T.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  };
  const views=[],trace=[];
  let show=false,locked=false,margin=0;
  function sample(label,s){
    const n=G.night(),p=n.player,g=s.game,w=s.way;
    check(s.presenting&&s.phase==='night'&&s.views===2&&s.source===start.source&&s.wish.hands===2&&
      !n.over&&!n.creatures.some(v=>v.awake)&&!n.faults.length&&g.holding===-1&&!g.tablet&&
      !s.intent.grab&&!s.intent.throw&&g.steps===s.asked,'lost visit '+label);
    const v={label,step:g.steps,x:g.x,z:g.z,look:s.body.look,pace:g.pace,phase:g.phase,torch:g.torch,
      code:p.hidden,entering:p.gettingIn,exiting:p.gettingOut,room:p.room,shell:s.hide.on,
      cut:s.veil.cut,focus:g.focus,prompt:g.prompt,t:n.t,raw:s.hands.inRig.left,pad:vec(C.position),
      world:s.intent.hand,grab:s.wish.grab,trigger:s.wish.use,pulses:w.pulses,last:w.last,use:s.intent.use,
      edge:w.cur,drawn:w.drawn,rest:s.hands.rest.left,rig:s.rig,eye:s.body.eye,gloves:s.hands.gloves};
    if(test.method==='turn'){
      v.turn=s.wish.turn;v.move=s.intent.move;
      v.padRotation=[C.quaternion.x,C.quaternion.y,C.quaternion.z,C.quaternion.w];
      v.head=[...vec(H.position),H.quaternion.x,H.quaternion.y,H.quaternion.z,H.quaternion.w];
    }
    if(watch?.includes(label)){
      v.render=window.__hinge.read(s);
      v.near=w.near;
    }
    trace.push(v);return v;
  }
  async function capture(v){
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    check(f.state.counts.pictures===p.state.counts.pictures&&p.state.game.steps===v.step&&
      f.state.game.steps===v.step&&f.state.way.pulses===v.pulses&&f.state.game.phase===v.phase&&
      gap(f.state.hands.inRig.left,v.raw)<1e-5,'not the same picture '+v.label);
    const view={label:v.label,step:v.step,url:f.url,gl:p.eyes,unlike:p.unlike,
      frame:f.state.counts.pictures,head:f.state.head,rig:f.state.rig,prompt:f.state.game.prompt};
    if(watch?.includes(v.label))view.render=window.__hinge.read(f.state);
    views.push(view);
  }
  for(const k of commands){
    const l=k.label;
    if(l==='offer'){show=true;pointLight();}
    const pitch=!show?0:l.startsWith('out-')?-20:l==='in-settle'||l==='in-end'?0:-40;
    head(k.head,k.headPitch??pitch,k.gaze,k.headForward);
    L.updateAxes('thumbstick',...k.axes);L.setButtonValueImmediate('thumbstick',Number(k.click));
    R.updateAxes('thumbstick',k.turn,0);
    if(test.method==='turn'&&l.endsWith('-release'))locked=false;
    if(!locked)C.position.set(...k.raw.map((v,i)=>v-offset[i]));
    if(test.method==='turn'&&l.endsWith('-squeeze'))locked=true;
    if(l==='fixed-grip')locked=true;
    C.setButtonValueImmediate('squeeze',Number(k.grab));
    C.setButtonValueImmediate('trigger',Number(k.trigger));
    const duration=k.count-(l==='in-accept'?margin:0);
    check(duration>0,'bad duration');
    s=await advance(duration);
    if(watch&&l==='offer')window.__hinge.attach();
    const v=sample(l,s);
    if(shots.includes(l))await capture(v);
    // Precision control. If the quantised grip is just below 200 mm at
    // rest, keep that exact controller pose and log a further sneak step
    // plus a stop. Never call that an exact 200 mm result.
    if(l==='fixed-stop'&&!v.pulses){
      check(v.edge?.held&&v.edge.d>.1999&&v.edge.d<.2,'not just roundoff '+JSON.stringify(v));
      const a=commands.find(z=>z.label==='fixed-walk').axes;
      L.updateAxes('thumbstick',...a);sample('margin-walk',await advance(1));
      L.updateAxes('thumbstick',0,0);const e=sample('margin-stop',await advance(1));
      check(e.pulses===1,'no response with margin');margin=2;await capture(e);
    }
    const step=k.step+(l==='fixed-release'?margin:0);
    check(v.step===step&&v.phase===k.phase&&v.grab===k.grab&&v.trigger===k.trigger&&
      gap(v.raw,k.raw)<.0001&&v.pace===k.pace,'input mismatch '+JSON.stringify({k,v}));
    if(!margin||['hidden','free'].includes(v.phase)&&l!=='fixed-release')
      check(Math.hypot(k.x-v.x,k.z-v.z)<.0001,'path mismatch '+JSON.stringify({k,v}));
    if(l!=='fixed-stop')check(v.pulses===k.pulses,'pulse mismatch '+JSON.stringify({k,v}));
  }
  return {start,offset,trace,views,margin,finish:G.night().player};
}

export async function run(lab,key,out,options=null){
  const a=options?.plan??plan(lab,key),name=join(out,key);
  const release=options?.release??{asset:entry,js,game};
  eq([a.key,lab.identity.game,lab.identity.js,lab.m.pkg.site.asset],[key,release.game,release.js,release.asset]);
  mkdirSync(name);
  const write=(p,b)=>writeFileSync(join(name,p),b,{flag:'wx'});
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  const init=iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}';
  const site=await serve(lab.m.pkg.files,'/'),bad=[];
  let browser,response;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      p.on('response',r=>{if(r.url()===site.url+release.asset)response=r;});
      p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
      await p.addInitScript({content:init});
      if(options?.observer)await p.addInitScript(options.observer);
      await p.route('**/*',route=>{
        const req=route.request(),why=admit(req.url(),site.origin,'/',req.method());
        if(why){bad.push([req.url(),why]);return route.abort();}
        return route.continue();
      });
      return p;
    }};
    const {page,info,errors}=await openGame(ctx,site.url,a.query,{width:2*eye,height:eye});
    const served=sha(await response.body());eq(served,release.js);eq(info.commit,release.game.slice(0,7));
    eq(await page.evaluate(()=>window.__game.holdAt(0)),0);
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const result=await page.evaluate(play,a);
    const requests=site.requests;
    eq([bad,errors,requests.filter(v=>v.rejected||v.status!==200)],[[],[],[]]);
    const log={identity:lab.identity,eye,plan:digest(a),test:a.test,key,query:a.query,iwer:sha(iwer),served,
      bad,errors,requests,...result};
    for(const f of result.views){
      const prefix='data:image/png;base64,';assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');delete f.url;
      f.png=sha(png);
      const im=sharp(png),meta=await im.metadata();
      eq([meta.format,meta.width,meta.height],['png',2*eye,eye]);
      const rgb=await im.removeAlpha().raw().toBuffer();f.rgb=sha(rgb);
      eq([0,1].map(e=>gl(rgb,eye,e)),f.gl);
      assert(f.unlike>0&&f.gl.every(d=>d.mean>0));
      // Keep exact pixels; save disk by re-encoding the unmodified RGB.
      const b=await sharp(rgb,{raw:{width:eye*2,height:eye,channels:3}}).png({compressionLevel:9,adaptiveFiltering:true}).toBuffer();
      f.stored=sha(b);write(f.label+'.png',b);
      const reread=await sharp(read(join(name,f.label+'.png'))).raw().toBuffer();
      assert(rgb.equals(reread));
    }
    write('visit.json',JSON.stringify(log)+'\n');
    console.log(key,requests.length,'requests',result.trace.length,'commands',result.margin,'extra steps',
      result.views.map(f=>[f.label,f.step,f.gl.map(e=>+e.mean.toFixed(2))]),digest(log));
  }finally{await browser?.close();await site.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,out,...keys]=process.argv.slice(2);
  assert(keys.length&&out&&new Set(keys).size===keys.length);
  const lab=await loadNight(dir,walk);
  try{
    for(const key of keys){
      const p=plan(lab,key);
      console.log(key,p.commands.length,p.commands.at(-1).step,p.target,p.expected);
      if(out!=='--plan')await run(lab,key,out);
    }
  }finally{await lab.close();}
  process.exit(0);
}
