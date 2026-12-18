// R426. Run against each compiled game in turn. R416's XR negative control
// still belongs to its own two revisions; don't change it to pass here.
// node tools/lib/shut-spot-live.mjs BUILT_ROOT FRESH_TAG [valve|feed]
// R436 only: append one of the six sight controls after "valve". The
// original R426 runs, photos, restart and reader do not use this option.
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';

// Optional R436 subject: valve live|action LOBBY_NODE shown|absent.
// Or a direct Storage sightline: valve live|action STORAGE_NODE room.
// No subject or change to the original schedule unless explicitly requested.
const [root,tag,trial,sight,node,visibility]=process.argv.slice(2);
const target=process.argv.length===8&&trial==='valve'&&['live','action'].includes(sight)&&
  /^\d+$/.test(node)&&['shown','absent','room'].includes(visibility);
assert(process.argv.length===4||process.argv.length===5&&['valve','feed'].includes(trial)||
  process.argv.length===6&&trial==='valve'&&['live','camera','direct','action','seconds','notice'].includes(sight)||target);
const probe=sight?await import('./valve-sight-live.mjs'):null;
const subject=!target?null:visibility==='room'?await import('./valve-room-live.mjs'):await import('./valve-target-live.mjs');
const isolateFeed=trial==='feed';
const {report:r,open,load,read,json,save,photo,close}=await fixture(root,tag,'xr');
const {installHand}=await load('tools/xrfixdo.mjs'),{BODY_HZ:hz}=await load('src/core/time.js');
const map=json('data/map.json'),nav=json('data/nav.json'),head=json('config/measure.json').probe.eye;
const stands=['H21','H1'].map(code=>{
  const h=map.hides.find(o=>o.code===code);
  const dx=h.x-h.ex,dz=h.y-h.ey,l=Math.hypot(dx,dz);
  return {code,index:nav.hides.findIndex(o=>o.code===code),button:code==='H1'?'squeeze':'trigger',
    pose:[h.ex-.4*dx/l,h.ey-.4*dz/l,Math.atan2(-dx,-dz)*180/Math.PI,0],
    centre:[h.ex+.51*dx,1.05,h.ey+.51*dz]};
});
const tune=trial==='valve'?{night:12,wakes:json('config/rules.json').wakes.map(()=>1000000),first:2,tail:0,jitter:0}:null;
Object.assign(r,{test:trial??'shut spots',tune,head,hz,stands,tier:'quest',size:[1280,640],
  iwer:json('node_modules/iwer/package.json').version,rows:[],shots:{}});

// As in tablet-warning-xr: observe the real pose, not a camera we construct
// from the desired head turn. Keep the device's own matrices for both eyes.
function install(){
  const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
  d.installRuntime({forceInstall:true});window.__headset=d;
  const q=window.__refusals={scenes:[],ink:[]};
  const dev=window.__THREE_DEVTOOLS__=new EventTarget();
  dev.addEventListener('observe',e=>{if(e.detail?.isScene)q.scenes.push(e.detail);});
  const get=XRFrame.prototype.getViewerPose;
  XRFrame.prototype.getViewerPose=function(space){
    const p=get.call(this,space);
    if(p)q.views=p.views.map(v=>({eye:v.eye,proj:[...v.projectionMatrix],at:[...v.transform.matrix]}));
    return p;
  };
}
function stereo({browser}){
  return {browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    p.on('console',msg=>{if(msg.text().startsWith('SPOT '))console.log(msg.text());});
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+'\n;('+install.toString()+')();'});
    return p;
  }}};
}

async function begin({head,hz,tune,isolateFeed,sight}){
  const X=window.__gameXR,H=window.__headset,q=window.__refusals,g=window.__game;
  const L=H.controllers.left,R=H.controllers.right;
  X.hold(true,15);
  if(tune){
    const {night,wakes,...jobs}=tune;
    Object.assign(X.rules,{night,wakes});Object.assign(X.rules.jobs,jobs);
  }
  H.position.set(0,head,0);H.quaternion.set(0,0,0,1);
  for(const [c,side] of [[L,-1],[R,1]]){
    c.position.set(.24*side,head-.42,-.24);c.quaternion.set(0,0,0,1);
  }
  g.onSounds((_events,_told,s)=>{q.session=s;});
  const t=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+15);
  if(!t.presenting||t.phase!=='title')throw Error('not the title');
  const find=name=>{
    const meshes=q.scenes.map(s=>s.getObjectByName(name)).filter(Boolean);
    if(meshes.length!==1)throw Error('expected one '+name+', got '+meshes.length);
    return meshes[0];
  };
  const board=find('xr words prompt'),ctx=board.material.map.image.getContext('2d');
  // Read the actual glyph runs for THIS board, not the full-screen title or
  // the tablet strip. An old, now hidden texture is not a visible word.
  const clear=ctx.clearRect,fill=ctx.fillText;
  ctx.clearRect=function(...a){const out=clear.apply(this,a);q.ink=[];return out;};
  ctx.fillText=function(...a){const out=fill.apply(this,a);q.ink.push(a[0]);return out;};
  R.setButtonValueImmediate('trigger',1);await X.after(1);
  R.setButtonValueImmediate('trigger',0);await X.after(1);
  X.hold(true,1);
  const holder=find('xr tablet holder'),tablet=holder.getObjectByName('tablet');
  if(!tablet)throw Error('no tablet on hand');
  const faces=Object.fromEntries(Object.entries(g.screen().tabletFace).map(([name,{at,size}])=>{
    const matches=tablet.children.filter(m=>m.visible&&m.position.x===at[0]&&m.position.y===at[1]&&
      m.geometry.parameters.width===size[0]&&m.geometry.parameters.height===size[1]);
    if(matches.length!==1)throw Error('ambiguous face '+name);
    return [name,matches[0]];
  }));
  if(sight)q.targets={board,faces,holder};
  // Diagnostic page on OLD only. Never suppress the user's board in either
  // eye. Just omit that one mesh from the camera rendering to this tablet's
  // picture texture. Restore on the same render and keep its exact lens.
  if(isolateFeed){
    const scene=board.parent,tex=faces.picture.material.map;
    if(!scene.isScene||!tex?.isRenderTargetTexture)throw Error('not the tablet texture');
    const before=scene.onBeforeRender,after=scene.onAfterRender;
    q.masked=[];
    let active=null;
    scene.onBeforeRender=function(renderer,s,camera,target){
      before.apply(this,arguments);
      if(target?.texture!==tex)return;
      if(active||renderer.xr.enabled||renderer.getRenderTarget()!==target||!camera.isPerspectiveCamera)
        throw Error('unexpected camera target');
      active={step:q.session.body.state.steps,visible:board.visible,size:[target.width,target.height],
        proj:camera.projectionMatrix.toArray(),at:camera.matrixWorld.toArray(),world:board.matrixWorld.toArray()};
      board.visible=false;
    };
    scene.onAfterRender=function(renderer){
      if(renderer.getRenderTarget()?.texture===tex){
        if(!active||board.visible)throw Error('incorrect masking interval');
        board.visible=active.visible;
        q.masked.push({...active,restored:board.visible});active=null;
      }
      after.apply(this,arguments);
    };
  }
  const mesh=m=>{
    const {width,height,depth=0}=m.geometry.parameters;
    return {size:[width,height,depth],world:holder.parent.matrixWorld.clone().invert().multiply(m.matrixWorld).toArray()};
  };
  q.take=async(id,n,photo)=>{
    // Ask for both in one JS task. No controller sample or extra draw in
    // between. Judge the logical toggle separately from the moving slab.
    if(!(n>0&&n<=60))throw Error('invalid step size');
    const prev=X.state().game.steps;
    X.hold(true,n);
    const want=photo?X.picture('image/png'):null;
    const st=await X.after(n),snap=want?await want:null,s=snap?.state??st;
    const sc=g.screen(),b=q.session.body.state,focus=b.focus;
    if(!s.presenting||s.views!==2||s.phase!=='night'||sc.black||s.game.steps!==prev+n||
       st.game.steps!==b.steps||s.game.steps!==b.steps||s.counts.pictures!==st.counts.pictures||
       tablet.visible!==s.hands.tabletShown||tablet.visible!==sc.tablet||b.tablet!==s.game.tablet)
      throw Error('bad draw '+id+' '+JSON.stringify([prev,n,b.steps,st.game.steps,s.phase,sc.black]));
    const row={id,n,step:b.steps,rule:g.night().step,phase:b.phase,hidden:b.hidden,holding:b.holding,
      night:sc.night,seed:g.night().seed,
      focus:focus?[focus.kind,focus.i,focus.o.code,focus.open]:null,rawPrompt:b.prompt,
      text:b.said,about:b.saidAbout??null,until:b.saidUntil,table:b.tablet,drawn:tablet.visible,
      torch:s.game.torch,hand:s.hands.left,head:s.head,pose:s.rig,yaw:s.game.yaw,pitch:s.game.pitch,
      switched:s.wish.tablet,key:L.inputSource.gamepad.buttons[4].pressed,
      trigger:s.wish.use,grip:s.wish.grab,use:!!s.intent?.use,pulses:s.way.pulses,
      buttons:[0,1].map(k=>L.inputSource.gamepad.buttons[k].pressed),
      gripAt:s.fix.hand?.grip??null,handle:s.way.cur?.handle??null,edge:s.way.cur?.code??null,
      onHand:s.hands.tabletOnHand,at:s.hands.tabletAt,eyes:s.tablet.eyes,words:sc.tabletWords,
      tiles:sc.tabletTiles,prompt:sc.prompt,said:sc.said,lines:s.words.promptLines,board:X.promptIn(),
      printed:board.visible?q.ink:[],panel:board.visible?mesh(board):null,
      faces:tablet.visible?Object.fromEntries(Object.entries(faces).map(([k,m])=>[k,mesh(m)])):null,
      views:q.views};
    if(tune){
      const wheel=s.fix.pieces.J4;
      row.job=g.night().faults.find(f=>f.code==='J4')??null;
      row.wheel=wheel?.parts?.[0]??null;
    }
    if(photo||id.endsWith('press'))console.log('SPOT '+JSON.stringify([id,b.steps,b.saidUntil,b.tablet,row.focus,row.lines]));
    // A number of the readouts are live views. Freeze at the draw, not at the end of the case.
    return {row:JSON.parse(JSON.stringify(row)),url:snap?.url};
  };
  return {shut:g.night().hides.shut,night:g.night().night,seed:g.night().seed};
}

async function play({spot,other,isolateFeed}){
  const X=window.__gameXR,H=window.__headset,q=window.__refusals,fx=window.__fx,L=H.controllers.left;
  const h=spot.code.toLowerCase(),rail=h==='h21',frames=[];
  const take=async(id,n=1,photo=false)=>frames.push(await q.take(h+'-'+id,n,photo));
  const set=(b,v)=>L.setButtonValueImmediate(b,v);
  const head=(yaw=0,pitch=0)=>{
    const y=yaw*Math.PI/360,p=pitch*Math.PI/360;
    H.quaternion.set(Math.cos(y)*Math.sin(p),Math.sin(y)*Math.cos(p),-Math.sin(y)*Math.sin(p),Math.cos(y)*Math.cos(p));
  };
  const tap=async(id,photo=false)=>{
    set('x-button',1);await take(id,1,photo);set('x-button',0);
  };
  const stand=async o=>{
    X.hold(true,1);
    if(!await fx.stand(...o.pose))throw Error('stand refused '+o.code);
    fx.light(...o.centre);
    const handle=o.code==='H1'?X.state().way.cur?.handle:o.centre;
    if(!handle)throw Error('missing crate grip');
    await fx.hand('grip',...handle);
  };
  await stand(spot);
  await take('before',2);
  set(spot.button,1);await take('press');
  set(spot.button,0);await take('refusal',1,rail);
  await tap('lift');
  // Same samples as the original XR failure at the rail, including its nod.
  for(let n=4;n<=44;n+=4)await take('rise-'+n,4);
  await take('held',1,true);
  head(0,-27);await take('nod',3,rail);
  head();await take('return',3);
  await tap('lower',true);
  if(isolateFeed)return frames;
  await take('down',20,rail);
  // One refusal, four lowerings. A new trigger/squeeze cannot help the timer.
  await tap('again');await take('up',40);
  head(120);await take('away',10,true);
  await tap('lower-away',rail);
  await take('clear-away',20);
  await take('last',3,rail);await take('expiry',1,rail);
  await tap('late');head();await take('back',3);
  await take('spent-facing',41,!rail);
  await tap('lower-spent',!rail);await take('clear-facing',20);
  await tap('late-again');head(120);await take('spent-away',44);
  await tap('lower-empty',!rail);await take('empty',20);
  head();await take('look-back',3);
  if(other){
    // Different still-live notice and current focus. Do not turn two
    // distinct explanations into a duplicate. Use the rail with X up.
    set(spot.button,1);await take('new-press');
    set(spot.button,0);await take('release');
    await stand(other);await take('both',2,true);
    await tap('mixed-up');await take('mixed-held',44);
    set(other.button,1);await take('replace-press');
    set(other.button,0);await take('replace-release');
    head(120);await take('other-away',3);
    await tap('other-lower');await take('other-clear',20);
  }
  return frames;
}

// A separate page only. Change the test schedule before the trigger, never the
// jobs, timer, focus or displayed lines. Turn the real wheel using both hands.
async function valve({rail,stand,hz}){
  const H=window.__headset,X=window.__gameXR,g=window.__game,q=window.__refusals,fx=window.__fx;
  const L=H.controllers.left,R=H.controllers.right,frames=[];
  const take=async (id,n=1,pic=false)=>{
    const res=await q.take(id,n,pic);frames.push(res);
    if(q.sight&&['valve','lower'].includes(id)){
      // Paused between requests. Preserve the completed segment even if a
      // later callback fails. No advance, input or picture requested here.
      await window.__saveSight(frames.splice(0));
      if(X.state().game.steps!==res.row.step)throw Error('clock ran during checkpoint');
    }
    return res.row;
  };
  const tap=async (b,id,pic=false)=>{
    L.setButtonValueImmediate(b,1);const x=await take(id,1,pic);L.setButtonValueImmediate(b,0);return x;
  };
  const atRail=async()=>{
    X.hold(true,1);
    if(!await fx.stand(...rail.pose))throw Error('rail inaccessible');
    fx.light(...rail.centre);await fx.hand('grip',...rail.centre);
  };
  X.hold(true,hz);await X.after(hz*2);
  if(!fx.fault('J4'))throw Error('first fault not J4: '+JSON.stringify(g.night().faults));
  await atRail();await take('rail');const refusal=await tap('trigger','press');
  await take('release');await tap('x-button','lift');await take('rise',22);
  X.hold(true,1);
  if(!await fx.stand(...stand))throw Error('valve inaccessible');
  const start=await take('valve',2);
  if(start.focus?.[2]!=='J4')throw Error('wrong focus '+JSON.stringify(start.focus));
  await fx.touch('J4');await take('grasp');
  const work=async(to,most)=>{
    X.hold(true,4);await fx.work({code:'J4',most,upTo:to});X.hold(true,1);
  };
  await work(.5,40);await take('turn',1,true);await tap('x-button','lower',true);
  await work(1,40);await take('both',1,true);
  await fx.release('J4','wheel');
  const to=refusal.until-1-X.state().game.steps;
  if(to<1)throw Error('passed last live step by '+(1-to));
  if(to>hz)await take('more',to-hz);
  await take('last',Math.min(hz,to));await take('expired');
  if(q.sight)return {frames,passes:await q.sight()};

  // Leave a fresh, live refusal just before the dawn, deliberately not a
  // refusal that has already run out. Restart by trigger from the title.
  const end=X.rules.night*hz;
  while(X.state().game.steps<end-hz)await take('wait-'+frames.length,Math.min(hz,end-hz-X.state().game.steps));
  await atRail();await take('return');await tap('trigger','late-press');
  await take('late-release');await tap('x-button','late-lift');await take('near-dawn',20);
  const phases=[];
  X.hold(true,hz);
  for(let i=0;i<30;i++){
    const s=await X.after(hz);
    phases.push([s.phase,s.words.screen,s.counts.titleSteps,g.screen().night,q.session.body.state.steps]);
    if(s.phase==='title'&&s.counts.titleSteps>=X.numbers.words.startAfter*hz+2)break;
  }
  if(phases.at(-1)[0]!=='title')throw Error('no title');
  X.hold(true,15);
  R.setButtonValueImmediate('trigger',1);await X.after(1);R.setButtonValueImmediate('trigger',0);await X.after(1);
  await take('restart');await tap('x-button','again');await take('new-tablet',32);
  await tap('x-button','lower-again');await take('new-down',20);
  return {frames,phases};
}

async function collect(frames){
  for(const {row,url} of frames){
    r.rows.push(row);
    if(url){
      assert(url.startsWith('data:image/png;base64,'));
      const bytes=Buffer.from(url.split(',')[1],'base64');
      const file=probe?await probe.pack(tag,row.id,bytes,...r.size,target?process.env.VALVE_REUSE:null):photo(row.id,bytes,...r.size);
      r.shots[row.id]={...file,step:row.step};
    }
  }
  save();
}

async function sightRun(page,options){
  // React to renderer errors directly. An exception inside XR's animation
  // callback can leave the promise for the next picture pending forever.
  let fail;
  const broken=new Promise((_,reject)=>{fail=reject;});
  const stop=e=>{console.error('R436 page:',e.stack??e);fail(e);};
  const message=m=>{if(m.type()==='error')stop(new Error(m.text()));};
  const crashed=()=>stop(new Error('page crashed'));
  await page.exposeFunction('__saveSight',async segment=>{
    await collect(segment);console.log('R436 checkpoint',r.rows.length,r.rows.at(-1).step);
  });
  page.once('pageerror',stop);page.on('console',message);page.once('crash',crashed);
  try{
    return await Promise.race([page.evaluate(valve,options),broken]);
  }finally{
    page.off('pageerror',stop);page.off('console',message);page.off('crash',crashed);
  }
}

let done=false;
try{
  const page=await open({tier:r.tier,xrlight:'right'},{width:r.size[0],height:r.size[1]},stereo);
  await installHand(page,head);
  await page.click('#enter-vr');
  await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:120000});
  r.start=await page.evaluate(begin,{head,hz,tune,isolateFeed,sight});
  assert(stands.every(s=>r.start.shut.includes(s.code)));
  for(const spot of trial?[stands[0]]:stands){
    const other=spot.code==='H1'?stands[0]:null;
    let frames;
    if(trial==='valve'){
      const j=map.jobs.find(j=>j.code==='J4');
      // x,y is already the map's standing point, not the face of the pipe.
      const reach=json('config/rules.json').hand.use;
      assert(Math.hypot(j.x-j.wx,j.y-j.wy)<=reach);
      r.valveStand=[j.x,j.y,0,0];
      if(probe){
        r.sight=sight;
        await page.evaluate(probe.observe,sight);
        if(target){
          r.subject=subject.site(nav,map,+node,visibility);
          await page.evaluate(subject.watch,r.subject);
        }
      }
      const options={rail:spot,stand:r.valveStand,hz};
      ({frames,phases:r.phases,passes:r.passes}=probe?await sightRun(page,options):await page.evaluate(valve,options));
      if(target)r.observed=await subject.record(page,tag,r.passes);
    }else frames=await page.evaluate(play,{spot,other,isolateFeed});
    if(isolateFeed)r.masked=await page.evaluate(()=>window.__refusals.masked);
    await collect(frames);
    console.log('RECORDED through',spot.code,r.rows.length,'draws and',Object.keys(r.shots).length,'stereo pictures');
  }
  done=true;
}finally{await close(done);}
