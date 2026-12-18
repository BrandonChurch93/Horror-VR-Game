// node tools/lib/patrol-live.mjs BUILT_CHECKOUT out/work/NEW
// QA 11. Hold only to inspect a frame or give the next trusted input.
// Never modify the scene, camera, position, rules, wake time or speed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspect,serve,admit,entry} from './static-night-package.mjs';
import {game,js,sha,size,small} from './locker-night.mjs';
import {world} from './tablet-watch-plan.mjs';
import {query,stops,predict,sample,limits} from './patrol-trip.mjs';

const [dir,dest,...args]=process.argv.slice(2),eq=assert.deepEqual;
assert(dest&&dirname(resolve(dest))===resolve('out/work')&&!args.length);
const {site,files,summary}=inspect(dir),plan=predict(await world(site));
limits(plan);
const {launch}=await site.load('tools/lib/harness.mjs');
const mount='/';
sharp.cache(false);
fs.mkdirSync(dest);
const server=await serve(files,mount);
const r={game,query,plan:plan.head,manifest:summary.manifest,complete:false,frames:[],trace:null,
  started:Date.now(),requests:server.requests,records:[],blocked:[],workers:[],console:[],failed:[],problems:[]};
const local=url=>url.startsWith(server.origin+'/')?url.slice(server.origin.length):url;
function save(){
  const temp=join(dest,'partial.gz');
  fs.writeFileSync(temp,gzipSync(JSON.stringify(r)),{flag:'wx'});
  fs.renameSync(temp,join(dest,'record.json.gz'));
}
let browser,context,page,script,wide=false;

function observe(){
  const scenes=window.__patrolScenes=[],tap=new EventTarget();
  tap.addEventListener('observe',e=>{if(e.detail?.isScene)scenes.push(e.detail);});
  window.__THREE_DEVTOOLS__=tap;
}
function install(measure){
  const g=window.__game,canvas=document.getElementById('view');
  const trace={loss:0,keys:[],phases:[],beats:[]};
  const cams=window.__patrolScenes.flatMap(s=>s.children.filter(c=>c.isCamera))
    .filter(c=>c.children.some(m=>m.name==='tablet'));
  if(cams.length!==1)throw Error('main camera count: '+cams.length);
  const camera=cams[0];
  const d=window.__patrol={trace,read:()=>d.session?measure(d.session):null,
    eye:()=>camera.position.toArray(),floors:()=>{
      const names=[];
      camera.parent.traverseVisible(m=>{if(m.isMesh&&m.name.endsWith('_floor'))names.push(m.name);});
      return names.sort();
    }};
  g.holdAt(0);
  canvas.addEventListener('webglcontextlost',()=>trace.loss++);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    trace.keys.push({type,value:type==='mousemove'?e.movementX:e.code??e.button,y:e.movementY??0,
      steps:g.clock().steps,phase:g.screen().phase,locked:document.pointerLockElement===canvas,
      trusted:e.isTrusted,repeat:!!e.repeat});
  },true);
  g.onScreen(p=>trace.phases.push(p));
  g.onSounds((sounds,events,s)=>{
    d.session=s;
    trace.beats.push({...measure(s),sounds,events,seed:s.seed,brain:!!s.brain,speed:g.speed(),
      locked:document.pointerLockElement===canvas,steps:g.clock().steps});
  });
}
function snapshot(){
  const g=window.__game,n=g.night(),s=g.screen(),d=window.__patrol,v=document.getElementById('view');
  return {time:n.t,rule:n.step,seed:n.seed,night:n.night,phase:s.phase,clock:g.clock(),speed:g.speed(),
    brain:!!n.brain,locked:g.mouse().locked,player:n.player,order:n.order,faults:n.faults,tablet:s.tablet,
    events:n.told,sounds:n.sounds,ms:Math.round(performance.now()),point:d.read(),camera:d.eye(),
    floors:d.floors(),prompt:s.prompt,said:s.said,viewport:[innerWidth,innerHeight,v.width,v.height]};
}
async function resize(full){
  if(wide===full)return;
  const next=full?size:small;
  await page.setViewportSize(next);
  await page.waitForFunction(({width,height})=>{
    const c=document.getElementById('view');return c.width===width&&c.height===height;
  },next,{timeout:90000});
  await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
  wide=full;
}
async function expose(row){
  const {name,a}=row,raw=await page.screenshot({type:'png',timeout:120000});
  const b=row.b=await page.evaluate(snapshot);
  eq([a.point,a.clock.steps,a.prompt,a.camera,a.floors],[b.point,b.clock.steps,b.prompt,b.camera,b.floors]);
  const shot=sharp(raw).removeAlpha(),meta=await shot.metadata();
  eq([meta.width,meta.height],[size.width,size.height]);row.original=sha(raw);
  const buf=await shot.jpeg({quality:94,chromaSubsampling:'4:4:4'}).toBuffer();
  const key=name+'.jpg';
  fs.writeFileSync(join(dest,key),buf,{flag:'wx'});
  row.jpg={key,hash:sha(buf),n:buf.length};
}
async function visit(){
  browser=await launch();r.version=browser.version();
  context=await browser.newContext({viewport:small,deviceScaleFactor:1,serviceWorkers:'block'});
  r.fresh=await context.storageState({indexedDB:true});
  await context.routeWebSocket('**/*',async socket=>{r.blocked.push(local(socket.url()));await socket.close();});
  await context.route('**/*',route=>{
    const q=route.request(),reason=admit(q.url(),server.origin,mount,q.method());
    if(reason){r.blocked.push([local(q.url()),reason]);return route.abort('blockedbyclient');}
    return route.continue();
  });
  page=await context.newPage();await page.addInitScript(observe);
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
  await page.waitForFunction(()=>window.__game?.screen?.()?.starts?.key&&window.__sound?.facts().made,
    null,{timeout:150000});
  await page.evaluate(()=>window.__game.ready);
  r.script=sha(await script.body());eq(r.script,js);
  const {mode,tier,seed,commit}=await page.evaluate(()=>window.__game.info());
  r.info={mode,tier,seed,commit};eq({mode,tier,seed},query);assert(game.startsWith(commit));
  let x=small.width/2,y=small.height/2;
  await page.mouse.move(x,y);
  await page.evaluate('('+install.toString()+')('+sample.toString()+')');
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked,
    null,{timeout:90000});
  r.base=await page.evaluate(()=>window.__game.clock().steps);
  console.log('Live',r.version,r.info,r.script,'base',r.base);
  for(const [i,stop] of stops.entries()){
    const {name,events,rule,photo,body}=stop;
    if(i){
      if(rule-stops[i-1].rule>=2)await resize(false);
      eq(await page.evaluate(n=>window.__game.holdAt(n),rule),rule);
      await page.waitForFunction(n=>window.__game.night().step>=n||window.__game.screen().phase!=='night',
        rule,{timeout:120000});
    }
    if(photo)await resize(true);
    const a=await page.evaluate(snapshot),row={name,a};r.frames.push(row);
    console.log(name,a.rule,a.time,a.camera.map(v=>+v.toFixed(4)),a.point?.pose[6],a.floors.length,a.ms,'ms');
    eq([a.phase,a.seed,a.rule,a.night,a.brain,a.speed,a.locked,a.clock.steps-r.base],
      ['night',seed,rule,1,false,1,true,body],name);
    if(rule){
      const u=a.point.pose,v=plan.frames[i].pose;
      eq([u[0],...u.slice(5)],[v[0],...v.slice(5)],name);
      for(let j=1;j<=4;j++)assert(Math.abs(u[j]-v[j])<1e-9,name+' pose '+j+': '+u[j]+' vs '+v[j]);
    }
    if(photo)await expose(row);
    r.trace=await page.evaluate(()=>window.__patrol.trace);save();
    for(const [type,v,dy] of events){
      if(type==='mousemove'){x+=v;y+=dy;await page.mouse.move(x,y);}
      else if(type==='keydown')await page.keyboard.down(v);
      else await page.keyboard.up(v);
    }
  }
  r.complete=true;
}
try{await visit();}
finally{
  if(page&&!page.isClosed()){
    const tail=await page.evaluate(()=>window.__patrol?.trace).catch(()=>null);
    if(tail)r.trace=tail;
  }
  await context?.close();await browser?.close();await server.close();
  r.elapsed=Date.now()-r.started;save();site.clean();
  console.log('Recorded',r.complete,r.frames.length,'stops',r.trace?.beats.length,'callbacks',
    r.requests.filter(q=>q.status!==200).map(q=>q.key),r.failed,r.problems);
}
