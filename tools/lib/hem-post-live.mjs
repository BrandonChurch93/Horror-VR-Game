// R428: paired recording of real frames in the two retained H19 rehearsals.
// node tools/lib/hem-post-live.mjs <root> <unused tag> left|right open|absent|off|reset|side [same-tree open tag for absent]
// Use git trees, not the name of a branch, to distinguish these from other trials.
// No alternate materials, changes to rules or injected use. The extra reset test
// asks the game's test door to wake one creature after the hand-off to VR.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';

const [folder,tag,hand,mode]=process.argv.slice(2);
assert(folder&&/^[a-z0-9-]+$/i.test(tag)&&['left','right'].includes(hand));
assert(['open','absent','off','reset','side'].includes(mode));
const root=path.resolve(folder),out=path.resolve('out/work/hem-post-'+tag);
const load=f=>import(pathToFileURL(path.join(root,f)).href);
const read=f=>fs.readFileSync(path.join(root,f));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const sha=b=>createHash('sha256').update(b).digest('hex');
const json=f=>JSON.parse(read(f));
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const pins={
  f615a17d26d8755badd30b4a1bf9b1a7612745b4:'0ceb496db99962342931eed4744626748f696fa6133f09e016d15a65d47bb747',
  '75dc78f9603bcb100c866833a5963ddc40e3101c':'1ed12a3ec66a2c9091d34e1a2bb653b6f6d8eb162947c85e1e93b507745c6bc7'
};
const trial=tree.startsWith('75dc78f'),script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('rev-parse','HEAD^{tree}'),tree);
  assert(!git('status','--porcelain','--','src','data','public','config','index.html','vite.config.js','tools/lib/harness.mjs','tools/xrfixdo.mjs'));
  assert(script&&pins[tree]);assert.equal(sha(read('dist/'+script)),pins[tree]);
}
clean();
const {ROOT,serve,launch,openGame}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
const {BODY_HZ}=await load('src/core/time.js');
assert.equal(ROOT,root);
const code='H19',nav=json('data/nav.json'),h=nav.hides.find(v=>v.code===code);
const grip=json('data/rooms.json').paintings.own_things.find(q=>q.code===code).grip;
const head=json('config/measure.json').probe.eye,light=hand==='left'?'right':'left';
assert.deepEqual(grip,[47.24,1.05,38.81]);
const seed=mode==='absent'?1:3,view={width:1280,height:640},params={mode:'live',tier:'quest',seed,xrlight:light};
if(mode==='off')params.xrway=0;
const stand=[h.ex,h.ey-.4,h.x,h.y],targets=[[47.2,.95,38.8],[48,.95,38.8],[47.6,1.9,38.8]];
const r={rev,tree,script,trial,use:json('config/rules.json').hand.use,hand,mode,seed,light,stand,targets,head,view,grip,params,h,BODY_HZ,
  iwer:json('node_modules/iwer/package.json').version,rows:[],errors:[],network:[],finished:false};
fs.mkdirSync(out);
const save=()=>fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(r,null,2)+'\n');
save();
// Only observe the finished drawing. Capture all the instances, not just
// the one the trial says it dropped, and the actual transforms of both eyes.
function watch(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),all=new Set();
  hub.addEventListener('observe',e=>{if(e.detail?.isScene||e.detail?.isWebGLRenderer)all.add(e.detail);});
  window.__postRead=(s,slots)=>{
    const G=window.__game,T=G.things(),m=G.boxes(),a=m[0][0];
    const nodes=new Set();
    for(const scene of [...all].filter(v=>v.isScene))scene.traverseVisible(o=>{
      if(o.isMesh&&o.material?.visible!==false)nodes.add(o);
    });
    const box=[...nodes].filter(o=>o.isInstancedMesh&&o.name==='night things: boxes');
    const bar=[...nodes].filter(o=>o.name==='way edge');
    // The "left" asset is the using glove in both settings. The game
    // mirrors this mesh when the light is in the physical left hand.
    const gloves=[...nodes].filter(o=>o.isSkinnedMesh&&o.userData.hand==='left');
    const cams=[...all].filter(o=>o.isWebGLRenderer&&o.xr.isPresenting).flatMap(o=>o.xr.getCamera().cameras);
    if(box.length!==1||bar.length>1||cams.length!==(s.presenting?2:0))throw Error('Unexpected XR mesh or camera count');
    if(a.some((v,i)=>v!==box[0].instanceMatrix.array[i]))throw Error('Instance readback not the live matrix');
    const matrices=slots.map(id=>a.slice(16*id,16*id+16));
    a.splice(16*slots[0],16);
    const eyes=cams.map(c=>({viewport:c.viewport.toArray(),view:c.matrixWorldInverse.toArray(),lens:c.projectionMatrix.toArray(),
      boxes:c.layers.test(box[0].layers),glove:gloves.length===1&&c.layers.test(gloves[0].layers),bar:!!bar[0]&&c.layers.test(bar[0].layers)}));
    return {serial:s.counts.pictures,step:s.game.steps,phase:s.phase,source:s.source,views:s.views,eyes,rig:s.rig,game:s.game,
      body:s.body,head:s.head,light:s.settings.light,flash:s.torch,hold:s.hold,read:s.asked,
      use:!!s.intent?.use,gloves:gloves.length,glove:gloves[0]?.matrixWorld.toArray()??null,
      mode:s.way.drawn?.mode,tracked:s.wish.hands,hide:s.hide.on,cut:s.veil.cut,dark:s.veil.dark,pull:s.way.pull,drawn:s.way.drawn?.code,
      cur:s.way.cur?.code,near:s.way.near,locked:s.way.cur?.held,pulses:s.way.pulses,inner:s.way.inner,bar:s.way.bar,
      open:s.way.on,missing:s.way.absent.includes('H19'),squeeze:s.wish.grab,physical:s.fix.hand?.grip,
      tint:bar[0]?.material.color.getHexString()??null,
      handle:bar[0]?.matrixWorld.toArray()??null,boxes:box[0].matrixWorld.toArray(),matrices,rest:JSON.stringify(m),
      mark:T.marks?.find(p=>p.code==='H19'),cover:T.covers.find(p=>p.code==='H19'),lines:s.words.promptLines,
      night:G.night().night,seed:G.night().seed,tick:G.night().step,who:s.catch?.who,recent:G.nights().at(-1)?.caughtBy};
  };
}
const init=read('node_modules/iwer/build/iwer.min.js').toString()+
  '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}';
let loaded,browser,page;
const site=await serve({dist:true});
try{
  browser=await launch();
  const ctx={newPage:async o=>{
    const p=await browser.newPage(o);
    await p.addInitScript(watch);await p.addInitScript({content:init});
    p.on('pageerror',e=>r.errors.push(String(e)));
    p.on('response',v=>{if(v.url()===site.url+script)loaded=v;if(v.status()>=400)r.network.push([v.url(),v.status()]);});
    p.on('requestfailed',v=>r.network.push([v.url(),v.failure()?.errorText]));
    return p;
  }};
  const app=await openGame(ctx,site.url,params,view);page=app.page;r.console=app.errors;
  assert(loaded?.ok());r.served=sha(await loaded.body());assert.equal(r.served,pins[tree]);
  const go=(f,x)=>page.evaluate(f,x);
  await installHand(page,head,hand==='right');
  await go(()=>window.__game.holdAt(0));await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.night()?.phase==='night');
  assert(await go(p=>window.__game.put(...p),stand));
  await go(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true)))));
  const spots=await go(targets=>{
    const a=window.__game.boxes()[0][0],loc=targets.map(p=>{
      const hits=[];
      for(let i=0;i<a.length;i+=16)if(p.every((v,j)=>Math.abs(a[i+12+j]-v)<.0001))hits.push(i/16);
      return hits;
    });return {loc,open:window.__game.night().hides.open.includes('H19')};
  },targets);
  r.loc=spots.loc;assert.equal(spots.open,mode!=='absent');
  // Seed 1 has only boards. Take its indices from the open control in this
  // very same build. Validate against the inclined boards and both closed
  // uprights in the readback; a hidden, zero-scale box has no unique centre.
  if(mode==='absent'){
    const sibling=process.argv[6];assert(/^[a-z0-9-]+$/i.test(sibling));
    const open=JSON.parse(fs.readFileSync(path.resolve('out/work/hem-post-'+sibling,'report.json')));
    assert(open.finished&&open.mode==='open'&&open.tree===tree&&open.hand===hand);
    r.slots=open.slots;
  }else{
    assert(spots.loc.every(ids=>ids.length===1),JSON.stringify(spots));
    const [w,e,t]=spots.loc.flat();assert(e===w+1&&t===w+2);
    r.slots=Array.from({length:10},(_,i)=>w+i);
  }
  const slots=r.slots;
  const keep=async (key,z)=>{
    const {url,rest,...row}=z;
    row.key=key;row.elsewhere=sha(rest);
    if(url){
      const b=Buffer.from(url.split(',')[1],'base64');
      row.png=sha(b);row.size=[b.readUInt32BE(16),b.readUInt32BE(20)];
      assert.deepEqual(row.size,[view.width,view.height]);
      // Store the original, or losslessly pack the same RGB while space is
      // tight. Decode the bytes we will actually keep and check every pixel.
      const pack=process.env.HEM_PACK==='1';
      const encoded=pack?await sharp(b).removeAlpha().webp({lossless:true,effort:3}).toBuffer():b;
      const decode=bytes=>sharp(bytes).removeAlpha().toColourspace('srgb').raw().toBuffer();
      const rgb=await decode(b);
      row.rgb=sha(rgb);row.file=key+(pack?'.webp':'.png');row.hash=sha(encoded);
      fs.writeFileSync(path.join(out,row.file),encoded,{flag:'wx'});
      assert(rgb.equals(await decode(fs.readFileSync(path.join(out,row.file)))));
    }
    r.rows.push(row);save();
    console.log(key,row.phase,row.game.phase,row.step,'cut',row.cut,'pull',row.pull.m,'west',!!row.matrices[0][0],
      'grip',row.bar?.[0],row.pulses);
    return row;
  };
  const flat=async key=>{
    await page.waitForFunction(()=>!window.__gameXR.state().presenting&&window.__gameXR.state().source==='keyboard and mouse');
    const z=await go(async slots=>{
      await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
      return window.__postRead(window.__gameXR.state(),slots);
    },slots);
    return keep(key,z);
  };
  const snap=async (key,n,act={},photo=true)=>{
    if(['absent','off'].includes(mode))photo=['first','park','close','test201','released'].includes(key);
    if(mode==='side')photo=['first','side','startWalk','near','sway','lean','reach','heldLean','recover'].includes(key);
    if(mode==='reset')photo=['first','step','held','back','next','resumed','caught','lunge','title','restart','restarted'].includes(key);
    const z=await go(async ({n,act,slots,photo,hand,head,grip})=>{
      const X=window.__gameXR,H=window.__headset,C=H.controllers[hand],fx=window.__fx;
      const pitch=p=>H.quaternion.set(Math.sin(p*Math.PI/360),0,0,Math.cos(p*Math.PI/360));
      if(act.enter){
        X.hold(true,1);H.position.set(0,head,0);pitch(-27);
        C.position.set(hand==='left'?-.54:.54,head-.45,-.25);C.quaternion.set(0,0,0,1);
        C.setButtonValueImmediate('squeeze',0);
        if(!await X.enter())throw Error('No XR session');
      }
      if(act.light)fx.light(grip[0]-.08,grip[1]+.06,grip[2]);
      if(act.walk!==undefined)H.controllers.left.updateAxes('thumbstick',0,act.walk);
      if(act.pitch!==undefined)pitch(act.pitch);
      if(act.face){
        // Head only, in the headset's floor space. Do not rotate the rig or hand.
        const q=X.state(),p=act.face[2]*Math.PI/360;
        const y=(Math.atan2(q.body.hx-act.face[0],q.body.hz-act.face[1])-q.rig.yaw*Math.PI/180)/2;
        H.quaternion.set(Math.cos(y)*Math.sin(p),Math.sin(y)*Math.cos(p),-Math.sin(y)*Math.sin(p),Math.cos(y)*Math.cos(p));
      }
      if(act.lean){
        const phi=X.state().rig.yaw*Math.PI/180,c=Math.cos(phi),s=Math.sin(phi),[x,z]=act.lean;
        H.position.set(c*x-s*z,head,s*x+c*z);
      }
      if(act.where)fx.put('grip',...act.where);
      if(act.squeeze!==undefined)C.setButtonValueImmediate('squeeze',act.squeeze);
      if(act.trigger!==undefined)H.controllers[hand==='left'?'right':'left'].setButtonValueImmediate('trigger',act.trigger);
      const before=X.hold(true,n||1);
      const [s,p]=await Promise.all([X.after(n),photo?X.picture('image/png'):null]);
      const q=window.__postRead(s,slots);
      if(s.counts.pictures!==before.counts.pictures+1||s.counts.pictures!==X.state().counts.pictures||
        (p&&(s.counts.pictures!==p.state.counts.pictures||s.step!==p.state.step)))throw Error('Unsynchronised capture');
      X.hold(true,1);
      return {...q,n,act,previous:before.counts.pictures,advanced:s.step-before.step,url:p?.url};
    },{n,act,slots,photo,hand,head,grip});
    assert.equal(z.advanced,n,key);return keep(key,z);
  };
  const place=async point=>go(async p=>{
    const X=window.__gameXR,b=X.state(),e=await window.__fx.hand('grip',...p);
    return {step:b.game.steps,to:e.game.steps,at:e.fix.hand?.grip,point:p};
  },point);
  r.calibration=[];
  const leave=async label=>{assert(await go(()=>window.__gameXR.leave()));return flat(label);};
  const at=mm=>[grip[0]-mm/1000,grip[1],grip[2]];
  await flat('flat');
  const first=await snap('first',0,{enter:true});
  assert.equal(first.light,light);
  await snap('step',1,{light:true});
  await snap('approach',24);
  if(mode==='side'){
    const a=await go(async at=>{
      const X=window.__gameXR,F=window.__fx;
      if(!await F.stand(...at))throw Error('Side position not available');
      return X.state().rig;
    },[49.05,38.75,Math.atan2(49.05-grip[0],38.75-grip[2])*180/Math.PI,-17]);
    r.side=a;await snap('side',24,{light:true});
    // The east pocket above is outside reach. Start the in-range approach
    // separately in its clear aisle. Only the stick and head move from here.
    // The world-space +z offset is rotated into floor space in snap().
    const aisle=[49.25,38.45,90,-17];
    assert(await go(p=>window.__fx.stand(...p).then(Boolean),aisle));
    r.aisle=aisle;
    await snap('startWalk',24,{light:true});
    await snap('walkIn',13,{walk:-1},false);
    await snap('near',2,{walk:0,light:true});
    // First a small sway; then a larger room-scale step. Keep the unadvanced
    // reading as well as the body's response and any obscuring safety fade.
    for(const [key,n,z] of [['sway',1,.10],['lean',0,.30],['reach',1,.30],['heldLean',12,.30],['recover',16,0]])
      await snap(key,n,{lean:[0,z]});
  }else{
    await snap('walk',12,{walk:-1},false);await snap('park',2,{walk:0,light:true});
    r.calibration.push(await place(grip));await snap('touch',1);
    await snap('close',1,{squeeze:1});
    if(mode==='open'){
      let last;
      for(const mm of [30,40,50,60,61,62,80,199]){
        last=await snap('pull'+mm,1,{where:at(mm),pitch:-27});
        if([60,61,62].includes(mm))await snap('toward'+mm,0,{face:[at(mm)[0],grip[2],-27]});
      }
      assert.equal(last.pulses,0,'unexpected action before the full stroke');
      await snap('release',1,{squeeze:0});await snap('return',18);await snap('rest',8);
      r.calibration.push(await place(grip));await snap('again',1,{squeeze:1});
      let enter=await snap('pull200',1,{where:at(200)});
      if(!enter.pulses)enter=await snap('pull201',1,{where:at(201)});
      if(enter.pulses===1){
        await snap('entering',30,{squeeze:0});await snap('turn',1,{},false);
        await snap('inside',59,{},false);const e=await snap('look',15);
        if(e.game.phase==='hidden'){
          const x=await go(()=>window.__gameXR.state().way.drawn);
          if(x?.mode==='out'){
            await go(()=>window.__headset.quaternion.set(0,0,0,1)&&true);
            r.calibration.push(await place(x.rest));await snap('exitGrip',1);
            await snap('push',1,{squeeze:1},false);
            await snap('exit',1,{where:x.rest.map((v,i)=>v+x.way[i]*(x.need+.01))});
            await snap('exiting',20,{squeeze:0},false);await snap('outside',60);
          }
        }
      }
    }else if(mode==='reset'){
      await snap('held',1,{where:at(40)});
      await leave('leftHeld');await snap('back',0,{enter:true});await snap('next',1,{light:true});
      await snap('resumed',24);
      const cfg=json('config/rules.json');
      r.catchSetup=await go(async ({maxWait,tell,hz})=>{
        const X=window.__gameXR,G=window.__game;
        const who=1,creature=()=>G.night().creatures[who],start=X.state().step;
        if(!X.wake(who))throw Error('Wake unavailable');
        X.hold(true,hz);
        while(!creature().awake&&X.state().step-start<hz*(maxWait+10))await X.after(hz);
        if(!creature().awake)throw Error('No wake');
        await X.after(hz*(tell+1));X.hold(true,1);
        const c=creature();
        for(const d of [.9,1.2,1.5])for(let i=0;i<8;i++){
          const x=c.x+d*Math.cos(i*Math.PI/4),z=c.z+d*Math.sin(i*Math.PI/4);
          if(X.place(x,z,Math.atan2(x-c.x,z-c.z)*180/Math.PI))return {c,x,z,start,end:X.state().step};
        }
        throw Error('No valid point beside awake creature');
      },{maxWait:cfg.wakeWait,tell:cfg.wakeTell,hz:BODY_HZ});
      let row=await snap('nearby',1,{pitch:0});
      for(let i=1;i<=18&&row.phase==='night';i++)row=await snap('await'+i,10,{},false);
      if(row.phase==='caught'){
        await snap('caught',0);await snap('lunge',24);
        for(let i=1;i<=5&&row.phase==='caught';i++)row=await snap('toTitle'+i,50,{},false);
        if(row.phase==='title'){
          await snap('title',60);await snap('restart',0,{trigger:1});await snap('restarted',1,{trigger:0});
        }
      }
    }else{
      await snap('test40',1,{where:at(40)});await snap('test201',1,{where:at(201)});
      await snap('released',20,{squeeze:0});
    }
  }
  await leave('backFlat');
  await page.close();clean();
  assert.deepEqual([r.console,r.errors,r.network],[[],[],[]]);
  r.finished=true;save();console.log('RECORDED',mode,hand,tree,r.rows.length);
}catch(e){r.error=String(e);save();throw e;}
finally{await browser?.close();await site.close();}
