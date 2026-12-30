// Post-build and hosted smoke. No data is written into the game or its checks.
// See FLOWS.md. Close this process before taking the same QA port for another run.
import { launch, ROOT } from './harness.mjs';
import { playing } from './play.mjs';
import { preview } from 'vite';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const [mode,which,expected] = process.argv.slice(2);
const external = process.env.PRIVATE_PREVIEW_URL;
const run = process.env.QA_RUN || 'review';
assert(/^[a-zA-Z0-9-]+$/.test(run) && /^[0-9a-f]{7,40}$/.test(expected));
assert(['prod','preview','hosted'].includes(which));
assert(['client','full','layout','frame','framed','quick','turn','stride'].includes(mode));
assert.equal(!!external,which==='hosted');
if(external)assert(new URL(external).protocol==='https:');
const dry = mode === 'client', frame = ['frame','framed','turn','stride'].includes(mode);
assert(!external || !frame && !dry);
const folder = which === 'prod' ? 'dist' : 'out/work/play-preview';
const name = 'out/work/QA-'+which+'-'+mode+'-'+expected+'-'+run;
mkdirSync('out/work',{recursive:true});
const server = external ? null : await preview({configFile:false,root:ROOT,logLevel:'error',build:{outDir:folder},
  preview:{host:'127.0.0.1',port:4193,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
const url = external || server.resolvedUrls.local[0];
const summary = {mode,which,expected,errors:[],bad:[],checks:[],assets:0};
const mark = (check,ok,more={}) => {
  const row = {check,ok,...more};
  console.log(JSON.stringify(row).slice(0,360));
  summary.checks.push(row);
  if (!ok) process.exitCode=1;
};
async function skill() {
  const program=process.env.WEB_GAME_CLIENT || '/home/user/.perplexity/skills/website-building/game/scripts/web_game_playwright_client.js';
  assert(!existsSync(name+'/state-0.json'),'Choose a new QA_RUN to keep each capture separate');
  // Let advanceTime wait for the game to load. At the client's 1280x720
  // viewport the centre of the canvas is scenery, not Play on desktop.
  const actions=[{buttons:[],frames:1},{buttons:['left_mouse_button'],mouse_x:199,mouse_y:484,frames:1},{buttons:[],frames:2}];
  mkdirSync(name,{recursive:true});
  const child=spawn('node',[program,'--url',url+'?tier=quest','--iterations','1','--pause-ms','250',
    '--screenshot-dir',name,'--actions-json',JSON.stringify(actions)],{stdio:'inherit'});
  const code=await new Promise((ok,no)=>{child.once('error',no);child.once('exit',ok)});
  assert.equal(code,0);
  const n=JSON.parse(readFileSync(name+'/state-0.json','utf8'));
  mark('client click reached office',n.phase==='night'&&n.player?.room==='office',{phase:n.phase,room:n.player?.room});
  mark('no client browser errors',!existsSync(name+'/errors-0.json'));
}
async function test(){
  const browser=await launch(), start=Date.now();
  const dims={width:1280,height:720};
  const page=await browser.newPage({viewport:dims,deviceScaleFactor:1});
  const home=new URL(url);
  const clean=s=>String(s).replace(/https?:\/\/[^\s]+/g,'[url]').slice(0,207);
  page.on('pageerror',e=>summary.errors.push(clean(e.message)));
  page.on('console',m=>{if(m.type()==='error')summary.errors.push(clean(m.text()))});
  page.on('requestfailed',r=>summary.bad.push([r.resourceType(),clean(r.failure()?.errorText)]));
  page.on('response',r=>{
    if(r.status()>=400)summary.bad.push([r.request().resourceType(),r.status(),new URL(r.url()).pathname.split('/').pop()?.slice(0,55)]);
    if(new URL(r.url()).pathname.includes('/packs/'))summary.assets++;
  });
  let game=page;
  const snap=async label=>page.screenshot({path:name+'-'+label+'.jpg',type:'jpeg',quality:92,timeout:90000});
  // Keep an unsuccessful capture for diagnosis. A layout change can reach the
  // compositor later than the DOM, especially with software WebGL in an iframe.
  const confirmShot=async(label,observe)=>{
    const attempts=[];
    // Allow one more composite for the outer frame, independent of film settings.
    for(let i=1;i<=2;i++){
      await present();
      const jpg=await page.screenshot({type:'jpeg',quality:92,timeout:90000});
      const result=await observe(jpg.toString('base64'));
      attempts.push(result);
      writeFileSync(name+'-'+label+(result.ok?'':'-unconfirmed-'+i)+'.jpg',jpg,{flag:'wx'});
      if(result.ok)break;
    }
    return {passed:attempts.at(-1)?.ok===true,attempts};
  };
  const wait=(fn,arg,ms=75000)=>game.waitForFunction(fn,arg,{timeout:ms}).then(()=>true,()=>false);
  // Wait for the actual scene and the outer frame to present a UI change.
  // A state change and a screenshot can otherwise land on adjacent frames.
  const present=async()=>{
    await game.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    if(game!==page)await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  };
  const state=()=>game.evaluate(()=>({night:window.__game.night(),look:window.__game.look(),locked:!!document.pointerLockElement}));
  try{
    if(frame){
      await page.setContent('<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts" style="border:0;width:100vw;height:100vh" src="'+url+'?tier=quest"></iframe></body>',{timeout:90000});
      game=page.frames().find(f=>f!==page.mainFrame());
    }else{
      const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
      console.log('navigation',res?.status(),new URL(page.url()).host===home.host?'same host':'redirected');
    }
    if (external) {
      for(let i=0;i<65;i++){
        const f=page.frames().find(f=>f!==page.mainFrame() && f.url().startsWith('http'));
        if(f && await f.evaluate(()=>!!window.__game).catch(()=>false)){game=f;break}
        if(await page.evaluate(()=>!!window.__game).catch(()=>false))break;
        const wall=await page.locator('body').innerText({timeout:3500}).catch(()=>'');
        if(/please sign in|sign in to|access denied|log in to|not found|not available|verification required/i.test(wall)){
          console.log('Not the game: returned an access page.');break;
        }
        await page.waitForFunction(()=>!!window.__game,null,{timeout:650}).catch(()=>{});
      }
    }
    if(!external && which==='preview' && await game.locator('#opening').count())await snap('loading');
    const api=await wait(()=>!!window.__game,undefined,external?15000:60000);
    if (!api) {
      console.log('API missing, document:',clean(await page.title()),'frames',page.frames().length);
      await snap('access');mark('app booted',false);return;
    }
    const done=await wait(()=>!!window.__game.screen()?.title||document.getElementById('note')?.textContent?.includes('Could not start:'),undefined,140000);
    const ready=await game.evaluate(()=>({title:window.__game.screen()?.title,commit:window.__game.info().commit,
      controls:document.documentElement.dataset.controls,framed:self!==top,
      tier:window.__game.info().tier,note:document.querySelector('#note')?.textContent?.slice(0,140)}));
    mark('title loaded from intended build',done&&!!ready.title&&ready.commit===expected,{...ready,ms:Date.now()-start,assets:summary.assets});
    if(!ready.title){await snap('load-failure');return}
    if(which!=='prod'){
      const expectedInput=process.env.PREVIEW_CONTROLS_SHA256||'committed';
      mark('private pack uses the intended input',ready.controls===expectedInput,{expectedInput,actual:ready.controls});
    }
    await game.evaluate(()=>window.__game.ready);
    const vis=await wait(()=>window.__game.clock().pictures>=1&&!document.querySelector('#opening'));
    assert(vis,'no first frame');
    await snap('title');
    if(which!=='prod'){
      const help=game.locator('#controls-line'), panel=game.locator('#controls-list');
      await help.click({timeout:40000});
      mark('private Controls explain drag',await panel.isVisible() &&
        (await panel.innerText()).includes('Drag with the left mouse button'));
      await help.click({timeout:40000});
    }
    if(mode==='layout'||mode==='full'||mode==='framed'||mode==='stride'){
      await page.setViewportSize({width:375,height:812});
      await present();
      await snap('narrow');
      await game.locator('#settings-line').click({timeout:40000});
      await game.locator('#settings-list').waitFor({state:'visible',timeout:40000});
      const m=await game.evaluate(()=>{
        const panel=document.querySelector('#settings-list'), list=panel.getBoundingClientRect();
        const rgb=s=>s.match(/\d+/g).slice(0,3).map(Number);
        const buttons=[...panel.querySelectorAll('[data-row]')].map(el=>{
          const range=document.createRange();range.selectNodeContents(el);
          const text=range.getBoundingClientRect(),r=el.getBoundingClientRect();
          const active=el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
          // CSS capitalizes these labels. Compare the original button text
          // with the game's labels and check the rendered ink separately.
          return {key:el.textContent,active,rect:[r.left,r.top,r.right,r.bottom],
            box:[text.x,text.y,text.width,text.height].map(Math.round),ink:rgb(getComputedStyle(el).color)};
        });
        const expected=window.__game.screen().settings.rows.flatMap(r=>[r.less,r.more].filter(Boolean));
        const complete=expected.length===buttons.length&&expected.every((label,i)=>buttons[i].key===label);
        return {width:innerWidth,left:list.left,right:list.right,background:rgb(getComputedStyle(panel).backgroundColor),
          buttons,buttonsFit:complete&&buttons.length>0&&list.left>=0&&list.right<=innerWidth&&buttons.every(({active,rect:[l,t,r,b]})=>active&&l>=0&&r<=innerWidth&&t>=0&&b<=innerHeight)};
      });
      mark('all settings controls in narrow viewport',m.buttonsFit,m);
      // A visible child DOM can precede the parent's composite. Test what the
      // screenshot paints inside each label, not just the element's box.
      // Use the midpoint of the actual button ink and panel colours.
      const frameBox=game===page ? {x:0,y:0} : await (await game.frameElement()).boundingBox();
      const settingsShot=await confirmShot('settings',encoded=>page.evaluate(async({encoded,m,frameBox})=>{
        const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
        const pic=await createImageBitmap(new Blob([bytes],{type:'image/jpeg'}));
        const ctx=new OffscreenCanvas(pic.width,pic.height).getContext('2d',{willReadFrequently:true});
        ctx.drawImage(pic,0,0); pic.close();
        const sum=c=>c.reduce((s,n)=>s+n,0);
        const counts=m.buttons.map(({box:[x,y,w,h],ink})=>{
          if(!w||!h)return 0;
          const data=ctx.getImageData(x+Math.round(frameBox.x),y+Math.round(frameBox.y),w,h).data;
          const mid=(sum(ink)+sum(m.background))/2;
          let n=0;for(let j=0;j<data.length;j+=4)if(data[j]+data[j+1]+data[j+2]>mid)n++;
          return n;
        });
        return {ok:counts.length>0&&counts.every(n=>n>0),counts};
      },{encoded,m,frameBox}));
      mark('all button labels have visible ink in the saved frame',
        settingsShot.passed,{labels:m.buttons.map(b=>b.key),attempts:settingsShot.attempts});
      await page.setViewportSize(dims);
      const before=await game.locator('#settings-list').innerText();
      const swap=game.locator('[data-row=swap]');
      await swap.click({timeout:30000});
      const after=await game.locator('#settings-list').innerText();
      await swap.click({timeout:30000});
      await game.locator('#settings-line').click({timeout:30000});
      mark('swap and restore; settings did not start night',before!==after&&await game.evaluate(()=>window.__game.screen().phase==='title'&&!window.__game.screen().settings.open));
      if(mode==='layout')return;
    }
    const bounds=await game.locator('#view').boundingBox();
    const cx=bounds.x+bounds.width/2, cy=bounds.y+bounds.height/2;
    await game.locator('#play-desktop').click({timeout:40000});
    const began=await wait(()=>window.__game.screen()?.phase==='night'&&window.__game.night().step>1);
    mark('started night',began);
    if(!began){await snap('start-failure');return}
    await present();
    await snap('office');
    const baseline=await state();
    mark('start did not pick anything up',baseline.night.player?.holding===null);
    if(!baseline.locked){await page.mouse.move(cx,cy);await page.mouse.down()}
    await page.mouse.move(cx+89,cy-12);
    if(!baseline.locked)await page.mouse.up();
    const turns=await wait(yaw=>Math.abs(window.__game.look().yaw-yaw)>0.001,baseline.look.yaw);
    const end=await state();
    mark('camera responds to horizontal mouse input',turns,{locked:baseline.locked,before:baseline.look,after:end.look});
    if(frame)mark('real drag without a mouse lock',!baseline.locked&&!end.locked&&turns);
    if(which==='prod')mark('native mouse capture',baseline.locked&&end.locked);
    if(mode==='quick'||mode==='turn')return;
    // Use the game's steps as in tools/flow.mjs. A busy software renderer
    // can deliver the next picture after the old 18-second wall timeout.
    // Listen inside the child, but send both real key events to the page.
    const trace=await playing(game);
    const anchor=end.night.player;
    const walkStart=await trace.now();
    let moved;
    await page.keyboard.down('KeyW');
    try{
      moved=await trace.within(([x,z])=>{
        const p=window.__game.night().player;
        return Math.hypot(p.x-x,p.z-z)>.24;
      },[anchor.x,anchor.z],6);
    }finally{await page.keyboard.up('KeyW')}
    const stop=await game.evaluate(()=>{
      const g=window.__game,p=g.night().player;
      return {x:p.x,z:p.z,room:p.room,...g.clock(),pressed:window.__t.down.KeyW,released:window.__t.up.KeyW};
    });
    const metres=Math.hypot(stop.x-anchor.x,stop.z-anchor.z);
    mark('walked with W',moved.ok&&metres>.24&&stop.pressed===1&&stop.released===1,{
      metres,from:[anchor.x,anchor.z],to:[stop.x,stop.z],room:stop.room,
      steps:stop.steps-walkStart.steps,pictures:stop.pictures-walkStart.pictures,
      down:stop.pressed,up:stop.released,observed:moved
    });
    if(mode==='stride'){await present();await snap('walk');return}
    let beforeTablet,selected;
    for(const [key,field,value] of [['f','flashlight',false],['f','flashlight',true],['Tab','tablet',true],['4','cam',3],['Tab','tablet',false]]){
      await page.keyboard.press(key);
      const observed=await trace.within(([k,v])=>window.__game.night().player?.[k]===v,[field,value],2);
      mark(key+': '+field+' '+value,observed.ok,{observed});
      if(field==='flashlight'&&value){
        await present();beforeTablet=(await snap('walk')).toString('base64');
      }
      if(field==='cam'){
        const ready=await wait(()=>{
          const s=window.__game.screen();
          return s.tablet&&s.tabletWords?.camera===4&&s.tabletTiles?.some(t=>t.number===4&&t.shown);
        });
        mark('camera 4 shown on the raised tablet',ready);
        await present();selected=(await snap('camera4')).toString('base64');
      }
    }
    // The key clears player.tablet at once, but the tablet mesh lowers over
    // several body steps. Wait for the actual mesh, then verify the pixels.
    const down=await wait(()=>{
      const s=window.__game.screen();
      return s.phase==='night'&&!s.tablet&&!s.tabletWords&&!s.tabletTiles;
    });
    mark('tablet finished lowering',down);
    if(!down){await snap('lowering-failed');return}
    const lowered=await confirmShot('lowered',after=>page.evaluate(async images=>{
      // No new movement since the walk. The two unobstructed views must be
      // closer to one another than either is to the raised-tablet capture.
      const [a,b,c]=await Promise.all(images.map(async encoded=>{
        const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
        const pic=await createImageBitmap(new Blob([bytes],{type:'image/jpeg'}));
        const {width:w,height:h}=pic;
        const ctx=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});
        ctx.drawImage(pic,0,0);pic.close();
        return ctx.getImageData(0,0,w,h).data;
      }));
      const d=(p,q)=>{
        if(p.length!==q.length)throw Error('viewport changed between tablet frames');
        let total=0;for(let i=0;i<p.length;i++)total+=Math.abs(p[i]-q[i]);return total;
      };
      const walkToCamera=d(a,b),cameraToDown=d(b,c),walkToDown=d(a,c);
      return {ok:walkToDown<Math.min(walkToCamera,cameraToDown),walkToCamera,cameraToDown,walkToDown};
    },[beforeTablet,selected,after]));
    mark('saved view returns to the room after Tab',lowered.passed,{attempts:lowered.attempts});
    const e=await state();
    console.log('end',JSON.stringify({phase:e.night.phase,player:e.night.player}).slice(0,380));
    if(mode==='framed'){
      // Same test-only starting position as tools/flow.mjs, not a new way of
      // moving in the game. From here on the inputs are real mouse events.
      const staged=await game.evaluate(()=>{
        const g=window.__game, m=g.things().makers.find(q=>q.code==='N3'&&q.canThrow);
        if(!m)return false;
        for(let k=0;k<8;k++)if(g.put(m.x+Math.cos(k*Math.PI/4)*.7,m.z+Math.sin(k*Math.PI/4)*.7,m.x,m.z))return true;
        return false;
      });
      // A dock draw can take longer than the old wall-clock timeout in a
      // software-rendered iframe. As for W and Tab, count actual game steps.
      const dockState=()=>game.evaluate(()=>{
        const g=window.__game,s=g.screen(),p=g.night()?.player;
        return {phase:s.phase,room:p?.room,prompt:s.prompt,held:p?.holding,dock:g.things().dock.N3};
      });
      const offer=staged&&await trace.within(()=>window.__game.screen().prompt==='Click: take bottles');
      mark('N3 fixture offers a pickup',staged&&offer.ok,{staged,observed:offer,...await dockState()});
      if(!offer.ok)return;
      await present();await snap('pickup');
      await page.mouse.click(cx,cy);
      const held=await trace.within(()=>window.__game.night().player.holding==='N3');
      mark('one click picks up N3',held.ok,{observed:held,...await dockState()});
      if(!held.ok)return;
      const heldView=await state();
      mark('the held bottles explain the distraction',
        (await trace.within(()=>window.__game.screen().prompt==='Click: throw to distract')).ok);
      await page.mouse.down();
      await page.mouse.move(cx-43,cy+7,{steps:2});
      await page.mouse.up();
      const tick=(await state()).night.step;
      const turn=await trace.within(([yaw,n])=>Math.abs(window.__game.look().yaw-yaw)>.001&&
        window.__game.night().step>n,[heldView.look.yaw,tick]);
      const carry=await dockState();
      mark('drag while carrying does not throw',turn.ok&&carry.held==='N3'&&carry.dock.full,
        {observed:turn,...carry});
      await present();await snap('carrying');
      await page.mouse.click(cx,cy);
      const landed=await trace.within(()=>window.__game.night().player.holding===null&&
        !window.__game.things().dock.N3.full&&window.__game.things().dock.N3.pieces>0);
      mark('one more click throws N3 and the bottles break',landed.ok,{observed:landed,...await dockState()});
      await present();await snap('after-throw');
    }
  }finally{
    mark('clean browser',!summary.errors.length&&!summary.bad.length,{errors:summary.errors.slice(0,3),bad:summary.bad.slice(0,3)});
    await browser.close();
  }
}
try{if(dry)await skill();else await test()}
finally{writeFileSync(name+'.json',JSON.stringify(summary,null,2));if(server)await server.close()}
