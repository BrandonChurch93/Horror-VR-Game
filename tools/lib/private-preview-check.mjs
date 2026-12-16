// Post-build and hosted smoke. No data is written into the game or its checks.
// See FLOWS.md. Close this process before taking the same QA port for another run.
import { launch, ROOT } from './harness.mjs';
import { preview } from 'vite';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const [mode,which,expected] = process.argv.slice(2);
const external = process.env.PRIVATE_PREVIEW_URL;
const run = process.env.QA_RUN || 'review';
assert(/^[a-zA-Z0-9-]+$/.test(run) && /^[0-9a-f]{7,40}$/.test(expected));
assert(['prod','preview','hosted'].includes(which));
assert(['client','full','layout','frame','framed','quick','turn'].includes(mode));
assert.equal(!!external,which==='hosted');
if(external)assert(new URL(external).protocol==='https:');
const dry = mode === 'client', frame = ['frame','framed','turn'].includes(mode);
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
  const actions=[{buttons:[],frames:1},{buttons:['left_mouse_button'],frames:1},{buttons:[],frames:2}];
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
      dragHelp:document.body.innerText.includes('Drag with the left mouse button'),
      tier:window.__game.info().tier,note:document.querySelector('#note')?.textContent?.slice(0,140)}));
    mark('title loaded from intended build',done&&!!ready.title&&ready.commit===expected,{...ready,ms:Date.now()-start,assets:summary.assets});
    if(!ready.title){await snap('load-failure');return}
    if(process.env.PREVIEW_CONTROLS_SHA256){
      mark('controls candidate matches recorded input',ready.controls===process.env.PREVIEW_CONTROLS_SHA256);
      if(ready.framed)mark('embedded title explains drag',ready.dragHelp);
    }
    await game.evaluate(()=>window.__game.ready);
    const vis=await wait(()=>window.__game.clock().pictures>=1&&!document.querySelector('#opening'));
    assert(vis,'no first frame');
    await snap('title');
    if(mode==='layout'||mode==='full'||mode==='framed'){
      await page.setViewportSize({width:375,height:812});
      await present();
      await snap('narrow');
      await game.locator('#settings-line').click({timeout:40000});
      await game.locator('#settings-list').waitFor({state:'visible',timeout:40000});
      await present();
      await snap('settings');
      const m=await game.evaluate(()=>{
        const list=document.querySelector('#settings-list').getBoundingClientRect();
        const rects=[...document.querySelectorAll('#settings-list [data-row]')].map(x=>x.getBoundingClientRect());
        return {width:innerWidth,left:list.left,right:list.right,buttonsFit:rects.length>0&&list.left>=0&&list.right<=innerWidth&&rects.every(r=>r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight)};
      });
      mark('all settings controls in narrow viewport',m.buttonsFit,m);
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
    await page.mouse.click(cx,cy);
    const began=await wait(()=>window.__game.screen()?.phase==='night'&&window.__game.night().step>1);
    mark('started night',began);
    if(!began){await snap('start-failure');return}
    await snap('office');
    const baseline=await state();
    mark('start did not pick anything up',baseline.night.player?.holding===null);
    if(!baseline.locked)await page.mouse.down();
    await page.mouse.move(cx+89,cy-12);
    if(!baseline.locked)await page.mouse.up();
    const turns=await wait(yaw=>Math.abs(window.__game.look().yaw-yaw)>0.001,baseline.look.yaw,13500);
    const end=await state();
    mark('camera responds to horizontal mouse input',turns,{locked:baseline.locked,before:baseline.look,after:end.look});
    if(frame)mark('real drag without a mouse lock',!baseline.locked&&!end.locked&&turns);
    if(which==='prod')mark('native mouse capture',baseline.locked&&end.locked);
    if(mode==='quick'||mode==='turn')return;
    await page.keyboard.down('w');
    const moved=await wait(p=>{const q=window.__game.night().player;return Math.hypot(q.x-p.x,q.z-p.z)>.24},baseline.night.player,18000);
    await page.keyboard.up('w');
    mark('walked with W',moved);
    for(const [key,field,value] of [['f','flashlight',false],['f','flashlight',true],['Tab','tablet',true],['4','cam',3],['Tab','tablet',false]]){
      await page.keyboard.press(key);
      const ok=await wait(([k,v])=>window.__game.night().player?.[k]===v,[field,value],25000);
      mark(key+': '+field+' '+value,ok);
      if(field==='cam'){await present();await snap('camera4')}
    }
    await present();
    await snap('walk');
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
      const can=staged&&await wait(()=>window.__game.screen().prompt.startsWith('Click: pick up'),null,20000);
      mark('N3 fixture offers a pickup',can);
      if(!can)return;
      await page.mouse.click(cx,cy);
      const held=await wait(()=>window.__game.night().player.holding==='N3',null,20000);
      mark('one click picks up N3',held);
      if(!held)return;
      const heldView=await state();
      await page.mouse.down();
      await page.mouse.move(cx-43,cy+7,{steps:2});
      await page.mouse.up();
      const turned=await wait(y=>Math.abs(window.__game.look().yaw-y)>.001,heldView.look.yaw,18000);
      const tick=(await state()).night.step;
      const settled=await wait(n=>window.__game.night().step>n,tick,16000);
      mark('drag while carrying does not throw',turned&&settled&&(await state()).night.player.holding==='N3');
      await page.mouse.click(cx,cy);
      mark('one more click throws N3',await wait(()=>window.__game.night().player.holding===null,null,20000));
    }
  }finally{
    mark('clean browser',!summary.errors.length&&!summary.bad.length,{errors:summary.errors.slice(0,3),bad:summary.bad.slice(0,3)});
    await browser.close();
  }
}
try{if(dry)await skill();else await test()}
finally{writeFileSync(name+'.json',JSON.stringify(summary,null,2));if(server)await server.close()}
