// One unaltered local production build; a flat page, not a headset.
// node tools/lib/tablet-watch-live.mjs BUILT_CHECKOUT out/work/NEW_DIR
// The result reader is separate. Recording a run is not a passing verdict.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspect,serve,admit,entry} from './static-night-package.mjs';
import {game,js,sha,size,digest} from './locker-night.mjs';
import {stops,seed,world,forecast,edges} from './tablet-watch-plan.mjs';

const [dir,dest,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(!extra.length&&dest&&dirname(resolve(dest))===resolve('out/work'));
const {site,files,summary}=inspect(dir),plan=forecast(await world(site));
const {launch}=await site.load('tools/lib/harness.mjs');
eq(plan.head.stops,'8f51311d88bb9d5919df6f1503af275bf699cc0098705a317a36006f42b23d52');
eq(plan.head.callbacks,'8229d0b2de0cbeda8338114fc3060a0ab310ec521755ad6f30ceefd35785cad4');
const query={mode:'live',tier:'quest',seed},mount='/',small={width:480,height:270};
const full=new Set(['lobby','hall','corridor','before','down4','down9','lowered']);
sharp.cache(false);fs.mkdirSync(dest);
const server=await serve(files,mount);
const r={complete:false,game,query,plan:plan.head,manifest:summary.manifest,frames:[],requests:server.requests,
  problems:[],console:[],blocked:[],records:[],failed:[],workers:[],trace:null,started:Date.now()};
const save=()=>{
  const tmp=join(dest,'writing.gz');
  fs.writeFileSync(tmp,gzipSync(JSON.stringify(r),{level:4}),{flag:'wx'});
  fs.renameSync(tmp,join(dest,'record.json.gz'));
};
const local=url=>url.startsWith(server.origin+'/')?url.slice(server.origin.length):url;
let browser,context,page,script;

// Listen for three.js scene creation, then observe only the actual draws
// that went to the render target bound to the in-game tablet. Its active
// lens and the submitted panel, not the menu selection, identify the feed.
function listen(){
  const scenes=[],tap=new EventTarget();
  tap.addEventListener('observe',e=>{if(e.detail?.isScene)scenes.push(e.detail);});
  window.__THREE_DEVTOOLS__=tap;window.__watchScenes=scenes;
}
function install(){
  const g=window.__game,view=document.getElementById('view');
  const trace={keys:[],beats:[],lenses:[],loss:0,phases:[]};
  const cameras=window.__watchScenes.flatMap(s=>s.children.filter(m=>m.isCamera))
    .filter(c=>c.children.some(m=>m.name==='tablet'));
  if(cameras.length!==1)throw Error('main camera: '+cameras.length);
  const camera=cameras[0],group=camera.children.find(m=>m.name==='tablet'),scene=camera.parent;
  const [slab,picture,strip,card,tiles]=group.children;
  if(!picture.material.map.isRenderTargetTexture||!strip.material.map.isCanvasTexture||
    !card.material.map.isCanvasTexture||tiles.name!=='camera tiles')throw Error('tablet mesh identity');
  const after=scene.onAfterRender;
  scene.onAfterRender=function(renderer,world,lens){
    const v=after.apply(this,arguments);
    const target=renderer.getRenderTarget();
    if(target?.texture===picture.material.map){
      const m=lens.matrixWorld.elements;
      trace.lenses.push({at:g.clock().pictures,step:g.night().step,body:g.clock().steps,
        origin:m.slice(12,15),forward:m.slice(8,11).map(n=>-n),p00:lens.projectionMatrix.elements[0],
        size:[target.width,target.height],visible:group.visible});
    }
    return v;
  };
  const snap=m=>{
    const {width,height}=m.geometry.parameters;
    return [[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>{
      const p=m.position.clone().set(x*width/2,y*height/2,0).applyMatrix4(m.matrixWorld).project(camera);
      return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2,p.z];
    });
  };
  const pose=b=>[b.steps,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace,b.tablet,b.cam,b.torch];
  const d=window.__qaWatch={trace,pose:()=>d.session?pose(d.session.body.state):null};
  const ink=(c,width=184,height=32)=>{
    const b=c.getContext('2d').getImageData(0,0,width,height).data;
    let text='';for(let i=1;i<b.length;i+=4)text+=String.fromCharCode(b[i]);
    return btoa(text);
  };
  // Detached reference alphabet for the independent check. This canvas is
  // never in the document, game, renderer or a status picture.
  const alphabet=[];
  for(let i=0;i<10;i++){
    const c=document.createElement('canvas');c.width=1024;c.height=128;
    const x=c.getContext('2d');
    x.fillStyle='#020403';x.fillRect(0,0,1024,128);
    x.font='30px ui-monospace, Menlo, Consolas, monospace';x.textBaseline='middle';
    x.fillStyle='#bfe8c8';x.fillText('12:1'+i+' AM',18,16);alphabet.push(ink(c));
  }
  d.panel=()=>{
    const origin=strip.material.map.image;
    return {corners:[slab,picture,strip,card,tiles].map(snap),
      visible:[group,slab,picture,strip,card,tiles].map(m=>m.visible),
      strip:[origin.width,origin.height,strip.material.map.version],
      ink:ink(origin),lenses:trace.lenses.length};
  };
  g.holdAt(0);view.addEventListener('webglcontextlost',()=>trace.loss++);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    const value=type==='mousemove'?e.movementX:e.code??e.button;
    trace.keys.push({type,value,y:e.movementY??0,repeat:!!e.repeat,trusted:e.isTrusted,
      locked:document.pointerLockElement===view,phase:g.screen().phase,steps:g.clock().steps});
  },true);
  g.onScreen(phase=>trace.phases.push(phase));
  g.onSounds((sounds,events,s)=>{
    d.session=s;
    const n=s.night;
    trace.beats.push({step:n.step,t:n.t,pose:pose(s.body.state),tablet:n.P.tablet,clock:s.clock,
      jobs:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]),out:n.F.nocam,haze:n.F.haze,
      awake:n.C.filter(c=>c.awake).map(c=>c.id),events,seed:s.seed,brain:!!s.brain,
      speed:g.speed(),locked:document.pointerLockElement===view,steps:g.clock().steps});
  });
  return alphabet;
}
function observe(){
  const g=window.__game,s=g.screen(),n=g.night(),d=window.__qaWatch;
  const canvas=document.getElementById('view'),clock=g.clock();
  return {phase:s.phase,night:n.night,rule:n.step,time:n.t,seed:n.seed,word:n.clock,brain:!!n.brain,
    speed:g.speed(),locked:g.mouse().locked,clock,pose:d.pose(),player:n.player,order:n.order,jobs:n.faults,
    effects:n.effects,tablet:s.tablet,words:s.tabletWords,buttons:s.tabletTiles,feed:s.feed,
    viewport:[innerWidth,innerHeight,canvas.width,canvas.height],ms:Math.round(performance.now()),
    panel:s.tablet&&s.tabletWords?d.panel():null};
}
async function put(name,b){
  fs.writeFileSync(join(dest,name),b,{flag:'wx'});
  const {width,height,format}=await sharp(b).metadata();
  return {name,sha:sha(b),n:b.length,width,height,format};
}
async function expose(row){
  const {name,a}=row,raw=await page.screenshot({type:'png',timeout:120000});
  const b=row.b=await page.evaluate(observe);
  eq([a.rule,a.phase,a.clock.steps,a.word,a.pose,a.words],[b.rule,b.phase,b.clock.steps,b.word,b.pose,b.words]);
  const shot=sharp(raw);row.whole=sha(raw);
  const meta=await shot.metadata();eq([meta.width,meta.height],[size.width,size.height]);
  if(full.has(name))row.view=await put(name+'.jpg',await shot.clone().jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer());
  if(a.panel){
    // Save losslessly, before status scaling or JPEG. The thin strip only
    // for the nine boundary samples. No legends are written into the game.
    const thin=edges.includes(a.rule),corners=a.panel.corners[thin?2:0];
    const x=corners.map(v=>v[0]),y=corners.map(v=>v[1]),pad=thin?4:10;
    const left=Math.floor(Math.min(...x))-pad,top=Math.floor(Math.min(...y))-pad;
    const box=row.box={left,top,width:Math.ceil(Math.max(...x))+pad-left,height:Math.ceil(Math.max(...y))+pad-top};
    const cut=shot.clone().extract(box).removeAlpha();
    const rgb=await cut.clone().raw().toBuffer(),copy=await cut.webp({lossless:true,effort:3}).toBuffer();
    assert((await sharp(copy).removeAlpha().raw().toBuffer()).equals(rgb));
    row.rgb=sha(rgb);row.crop=await put(name+'.webp',copy);
  }
}
async function visit(){
  browser=await launch();r.version=browser.version();
  context=await browser.newContext({viewport:small,deviceScaleFactor:1,serviceWorkers:'block'});
  r.fresh=await context.storageState({indexedDB:true});
  await context.routeWebSocket('**/*',async socket=>{r.blocked.push(local(socket.url()));await socket.close();});
  await context.route('**/*',route=>{
    const req=route.request(),reason=admit(req.url(),server.origin,mount,req.method());
    if(reason){r.blocked.push([local(req.url()),reason]);return route.abort('blockedbyclient');}
    return route.continue();
  });
  page=await context.newPage();await page.addInitScript(listen);
  page.on('worker',w=>r.workers.push(local(w.url())));
  page.on('pageerror',e=>r.problems.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')r.console.push([m.text(),local(m.location().url||'')]);});
  page.on('requestfailed',q=>r.failed.push([local(q.url()),q.failure()?.errorText]));
  page.on('response',p=>{
    if(p.url()===server.url+entry)script=p;
    r.records.push([local(p.url()),p.status()]);
  });
  const url=server.url+'?'+new URLSearchParams(query);
  eq((await page.goto(url,{waitUntil:'load',timeout:120000})).status(),200);
  await page.waitForFunction(()=>window.__game?.screen?.()?.starts?.key&&window.__sound?.facts().made,null,{timeout:150000});
  await page.evaluate(()=>window.__game.ready);
  r.script=sha(await script.body());eq(r.script,js);
  const {mode,tier,seed:chosen,commit}=await page.evaluate(()=>window.__game.info());
  r.info={mode,tier,seed:chosen,commit};eq([mode,tier,chosen],['live','quest',seed]);assert(game.startsWith(commit));
  let x=small.width/2;const y=small.height/2;
  await page.mouse.move(x,y);
  r.alphabet=await page.evaluate(install);save();
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked,null,{timeout:90000});
  r.base=await page.evaluate(()=>window.__game.clock().steps);
  console.log('Live',r.version,r.info,'base',r.base,'observed',r.script);
  for(const stop of stops){
    const {rule,name,events,body}=stop;
    if(rule){
      eq(await page.evaluate(n=>window.__game.holdAt(n),rule),rule);
      await page.waitForFunction(n=>window.__game.night().step>=n||window.__game.screen().phase!=='night',rule,{timeout:150000});
    }
    if(rule===7){
      await page.setViewportSize(size);
      await page.waitForFunction(({width,height})=>{
        const c=document.getElementById('view');return c.width===width&&c.height===height;
      },size,{timeout:90000});
      await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
    }
    const a=await page.evaluate(observe),row={name,a};r.frames.push(row);
    console.log(name,a.rule,a.time,a.word,a.player?.room,a.pose?.slice(1,3).map(n=>+n.toFixed(3)),
      a.words?.name??'-',a.words?.noPicture?'no feed':a.feed.drawn,a.panel?.lenses??'-',a.ms,'ms');
    eq([a.phase,a.seed,a.rule,a.night,a.brain,a.speed,a.locked,a.clock.steps-r.base],
      ['night',seed,rule,1,false,1,true,body],name);
    if(rule){
      // Node and Chromium's atan2 differ by one ULP on the initial
      // heading. Keep integer steps and every discrete field exact.
      const target=plan.points.find(p=>p.name===name).pose;
      eq([a.pose[0],...a.pose.slice(5)],[target[0],...target.slice(5)],name);
      for(const k of [1,2,3,4])assert(Math.abs(a.pose[k]-target[k])<1e-9,
        name+' pose '+k+': '+a.pose[k]+' vs '+target[k]);
    }
    if(a.panel||full.has(name))await expose(row);
    r.trace=await page.evaluate(()=>window.__qaWatch.trace);save();
    for(const [type,v] of events){
      if(type==='mousemove'){x+=v;await page.mouse.move(x,y);}
      else if(type==='keydown')await page.keyboard.down(v);
      else await page.keyboard.up(v);
    }
  }
  r.complete=true;
}
try{await visit();}
finally{
  if(page&&!page.isClosed()){
    const tail=await page.evaluate(()=>window.__qaWatch?.trace).catch(()=>null);
    if(tail)r.trace=tail;
  }
  await context?.close();await browser?.close();await server.close();
  r.elapsed=Date.now()-r.started;save();site.clean();
  console.log('Recorded',r.complete,r.frames.length,'stops',r.trace?.beats.length,'callbacks',
    r.trace?.lenses.length,'feed renders',r.requests.filter(q=>q.status!==200).map(q=>q.key),
    r.problems,r.failed,digest(r.frames.map(f=>f.whole)));
}
