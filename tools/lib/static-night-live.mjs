// QA 21 only. Four independent cold loads of the same unaltered dist.
// node tools/lib/static-night-live.mjs GAME root|nested desktop|quest NEW_DIR
// Quest graphics on the same flat page (not a headset). Only the nested
// visits take pictures. Only the root visits ask V8 for executed ranges
// in the original study. Optional final argument for the R449 retest:
// before | native | http | absent | throws. Every retest collects coverage.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {gzipSync} from 'node:zlib';
import {inspect,serve,admit,mounts} from './static-night-package.mjs';
import {sha,size} from './locker-night.mjs';
import {inspectBuild} from './comfort-release.mjs';
import {setup,observe,capture} from './packed-bank-observe.mjs';

const [dir,where,tier,path,scenario,...extra]=process.argv.slice(2);
assert(['root','nested'].includes(where)&&['desktop','quest'].includes(tier)&&path&&!extra.length);
const nested=where==='nested',mount=mounts[+nested],quest=tier==='quest';
const pkg=scenario?inspectBuild(dir):inspect(dir);
const {site,files,summary}=pkg,{launch}=await site.load('tools/lib/harness.mjs');
const {game}=summary,entry=site.asset,study=scenario?setup(pkg,scenario):null;
const dest=resolve(path),small=study?{width:320,height:180}:{width:480,height:270};
const query=quest?'?tier=quest':'',key=study?(quest?'Digit2':'Digit4'):(quest?'Digit6':'Digit3');
const server=await serve(study?.files??files,mount);
let browser,ctx,page,part='play';
const record={where,tier,mount,manifest:summary.manifest,game,query,key,server:server.requests,network:[],allowed:[],
  blocked:[],sockets:[],workers:[],service:[],errors:[],console:[],samples:[],coverage:null,pictures:[],complete:false};
const local=url=>url.startsWith(server.origin+'/')?url.slice(server.origin.length):url;
const checkpoint=()=>{
  const temp=join(dest,'part.gz');
  fs.writeFileSync(temp,gzipSync(JSON.stringify(record),{level:4}),{flag:'wx'});
  fs.renameSync(temp,join(dest,'record.json.gz'));
};
const deadline=async(fn,n=120000)=>page.waitForFunction(fn,null,{timeout:n});

// No hooks in the production code: listen for actual input events on the
// existing canvas and the game's notifications at each rules boundary.
function listen(){
  const g=window.__game,view=document.getElementById('view');
  const trace=window.__qa21={inputs:[],ticks:[],loss:0};
  view.addEventListener('webglcontextlost',()=>trace.loss++);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    const value=type==='mousemove'?[e.movementX,e.movementY]:e.code??e.button;
    trace.inputs.push({type,value,trusted:e.isTrusted,repeat:!!e.repeat,step:g.clock().steps,
      phase:g.screen().phase,locked:document.pointerLockElement===view});
  },true);
  g.onSounds((audio,events,s)=>{
    const b=s.body.state,n=s.night;
    trace.ticks.push({step:n.step,t:n.t,body:b.steps,x:b.x,z:b.z,yaw:b.yaw,pitch:b.pitch,
      pace:b.pace,flash:n.P.flash,tablet:n.P.tablet,brain:!!s.brain,
      locked:document.pointerLockElement===view,cues:audio.map(a=>a.what)});
  });
}

// V8 function entry counts on the exact script, not injected replacements
// for Worker, AudioContext or the bank. Only keep the small relevant span.
function extractCoverage(entries){
  const matches=entries.filter(row=>row.url===server.url+entry);
  assert.equal(matches.length,1);
  const [{source,functions}]=matches;
  const hash=sha(source);assert.equal(hash,files.get(entry).hash);
  const center=source.indexOf('inWorker(t=globalThis.Worker)');
  const start=source.lastIndexOf('async all(',center);
  const end=source.indexOf('i.postMessage({seed:e})',center)+24;
  assert(start>=0&&center>start&&end>center);
  const samples=functions.flatMap(f=>{
    const {startOffset:a,endOffset:b,count}=f.ranges[0];
    return a<start||a>=end?[]:[{a,b,count,name:f.functionName,head:source.slice(a,Math.min(b,a+48))}];
  });
  return {hash,start,end,samples};
}

function snapshot(label){
  const g=window.__game,info=g.info(),n=g.night(),s=g.screen(),f=window.__sound.facts();
  const {on,context,made,cues,takesRead,steps,stopped,rate}=f;
  const canvas=document.getElementById('view');
  return {label,tier:info.tier,mode:info.mode,commit:info.commit,seed:info.seed,three:info.three,
    loc:location.pathname+location.search,phase:s.phase,title:s.title,starts:s.starts,
    page:g.clock(),speed:g.speed(),step:n.step,night:n.night,time:n.t,player:n.player,bots:!!n.brain,locked:g.mouse().locked,
    tablet:s.tablet,words:s.tabletWords,buttons:s.tabletTiles?.map(t=>[t.number,t.shown]),
    sound:{on,context,made,cues,takesRead,steps,stopped,rate},
    viewport:[innerWidth,innerHeight,canvas.width,canvas.height],
    lost:canvas.getContext('webgl2').isContextLost(),gloves:window.__play.hands.facts().loaded,
    elapsed:Math.round(performance.now())};
}
async function sample(label,photo=false){
  if(photo){
    await page.setViewportSize(size);await settled(size);
  }
  const d=await page.evaluate(snapshot,label);record.samples.push(d);
  record.trace=await page.evaluate(()=>window.__qa21);
  if(photo){
    const data=await page.screenshot({type:'jpeg',quality:95,timeout:75000});
    const after=await page.evaluate(snapshot,label);
    fs.writeFileSync(join(dest,label+'.jpg'),data,{flag:'wx'});
    record.pictures.push({label,hash:sha(data),bytes:data.length,before:d.page.steps,after:after.page.steps,
      room:after.player?.room,rule:after.step,pixels:after.viewport});
    await page.setViewportSize(small);await settled(small);
  }
  console.log(label,d.phase,d.step,d.player?.room,d.words?.name,d.sound.context,d.sound.made,d.sound.cues,'cues',d.elapsed,'ms');
  checkpoint();
}
async function settled(v){
  await page.waitForFunction(({width,height})=>{
    const e=document.querySelector('#view');return e.width===width&&e.height===height;
  },v,{timeout:60000});
  await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
}
async function hold(n){
  assert.equal(await page.evaluate(v=>window.__game.holdAt(v),n),n);
  await page.waitForFunction(v=>window.__game.night().step>=v,n,{timeout:120000});
}

async function visit(){
  browser=await launch();record.version=browser.version();
  ctx=await browser.newContext({viewport:small,deviceScaleFactor:1,serviceWorkers:'block'});
  record.fresh=await ctx.storageState({indexedDB:true});
  // Allow only GET on this one loopback mount; never fulfill a request.
  // The server independently accounts for every request, including workers.
  const rows=new Map();
  ctx.on('request',r=>{
    const item={part,url:local(r.url()),method:r.method(),kind:r.resourceType()};
    rows.set(r,item);record.network.push(item);
  });
  ctx.on('response',r=>{
    const item=rows.get(r.request());
    if(!item){record.errors.push('Response without a request: '+local(r.url()));return;}
    const h=r.headers();
    Object.assign(item,{status:r.status(),type:h['content-type'],n:Number(h['content-length']),viaSW:r.fromServiceWorker()});
  });
  ctx.on('requestfinished',r=>{const item=rows.get(r);if(item)item.finished=true;});
  ctx.on('requestfailed',r=>{const item=rows.get(r);if(item)item.failed=r.failure()?.errorText;});
  ctx.on('serviceworker',w=>record.service.push(local(w.url())));
  await ctx.routeWebSocket('**/*',async socket=>{record.sockets.push(local(socket.url()));await socket.close();});
  await ctx.route('**/*',route=>{
    const req=route.request(),url=req.url(),method=req.method(),reason=admit(url,server.origin,mount,method);
    if(reason){record.blocked.push({method,url:local(url),reason});return route.abort('blockedbyclient');}
    record.allowed.push([part,method,local(url)]);
    return route.continue();
  });
  page=await ctx.newPage();
  page.on('worker',w=>record.workers.push(local(w.url())));
  page.on('pageerror',err=>record.errors.push(String(err)));
  page.on('console',m=>{
    if(m.type()==='error')record.console.push([m.text(),local(m.location().url||'')]);
  });
  if(study){
    record.scenario=scenario;
    const {makeBank}=await site.load('src/audio/bank.js');
    await page.addInitScript(observe,{scenario,names:makeBank().names});
  }
  if(study||!nested)await page.coverage.startJSCoverage();
  const response=await page.goto(server.url+query,{waitUntil:'load',timeout:60000});
  assert.equal(response.status(),200);
  await deadline(()=>window.__game?.screen?.()?.starts?.key&&window.__sound?.facts().made);
  await page.evaluate(()=>window.__game.ready);
  if(study)record.bank=await page.evaluate(()=>window.__qaReadCues());
  await page.mouse.move(small.width/2,small.height/2);
  await page.evaluate(listen);
  await sample('start');
  if(study||!nested){
    const entries=await page.coverage.stopJSCoverage();
    record.coverage=study?capture(entries,server.url+entry,files.get(entry).hash):extractCoverage(entries);
    console.log('V8 entries:',record.coverage.samples.map(f=>[f.name,f.count,f.head]));
    if(study){
      const {workers,events,rows,sameObjects}=record.bank;
      console.log(scenario,'workers',workers,'stored',rows.length,'same objects',sameObjects,
        'done',events.done,'errors',events.errors,'exceptions',events.exceptions);
      checkpoint();
      if(scenario!=='native'){
        record.normalEnd={requests:server.requests.length,network:record.network.length,allowed:record.allowed.length};
        return finish();
      }
    }
  }
  await page.evaluate(()=>window.__game.holdAt(0));
  await page.keyboard.press('Enter');
  await deadline(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
  await sample('office');
  await page.keyboard.press(key);await hold(6);
  await sample('camera',nested&&(!study||!quest));
  await page.keyboard.press('Tab');await hold(11);
  await sample('lowered',nested&&!quest&&!study);
  if(nested){
    // Through the west door on the initial heading. The ordinary keyboard
    // and pointer-lock handlers run. No setting a pose or changing a light.
    await page.keyboard.down('ShiftLeft');await page.keyboard.down('KeyW');
    await hold(14);await sample('threshold',!quest);await hold(17);
    await page.keyboard.up('KeyW');await page.keyboard.up('ShiftLeft');
    await sample('door');
    const [dx,dy]=study?[146,-24]:[210,-47];
    await page.mouse.move(small.width/2+dx,small.height/2+dy);
    await page.keyboard.press('KeyF');await hold(20);await sample('moon',!study||quest);
    await page.keyboard.press('KeyF');await hold(23);await sample('beam',!study||quest);
  }
  // End of ordinary play. The two delayed glove models do not load in a
  // flat session. Exercise the shipped loader separately and keep hidden.
  record.normalEnd={requests:server.requests.length,network:record.network.length,allowed:record.allowed.length};
  part='gloves';
  record.gloves=await page.evaluate(async()=>{
    const hands=window.__play.hands;
    const before=hands.facts().loaded;
    const left=await hands.show('left',false),right=await hands.show('right',false);
    return {before,left,right,after:hands.facts().loaded};
  });
  await sample('glove-check');
  return finish();
}
async function finish(){
  record.storage=await ctx.storageState({indexedDB:true});
  record.stores=await page.evaluate(async()=>({
    local:localStorage.length,session:sessionStorage.length,
    idb:(await indexedDB.databases()).length,cache:(await caches.keys()).length
  }));
  record.originCount=new Set(record.network.map(r=>r.url.startsWith('/')?'this mount':'outside')).size;
  record.complete=true;
}

fs.mkdirSync(dest);
try{
  checkpoint();
  await visit();
} catch(e){
  record.exception=String(e);
  if(page)record.lastNote=await page.evaluate(()=>document.querySelector('#note')?.innerText).catch(()=>null);
  console.error(record.exception,record.lastNote);throw e;
} finally {
  try{await browser?.close();}finally{await server.close();}
  checkpoint();
  console.log('Play',record.normalEnd,'total',record.network.length,server.requests.length,'workers',record.workers);
  console.log('Blocked',record.blocked,'sockets',record.sockets,'errors',record.errors,record.console.slice(0,3));
  console.log('HTTP failures',server.requests.filter(r=>r.status!==200).map(r=>[r.url,r.status]));
  console.log('Record SHA-256',sha(fs.readFileSync(join(dest,'record.json.gz'))));
  site.clean();
}
