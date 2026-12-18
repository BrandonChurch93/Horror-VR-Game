// node tools/lib/shelter-live.mjs BUILT_CHECKOUT out/work/NEW court1 court2
// Live, local, flat Quest graphics. Enter starts the game from the title.
// A scripted input source (not a human or a headset) replays one command
// per body step. A hold can pause the simulation, not move anything.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {serve,admit,entry} from './static-night-package.mjs';
import {game,js,sha,digest} from './locker-night.mjs';
import {museum,plan,tours,sample,size} from './shelter-route.mjs';
import {pixels,readFrames,verifyFrames} from './shelter-markers.mjs';

const [dir,dest,...names]=process.argv.slice(2),eq=assert.deepEqual;
assert(dest&&dirname(resolve(dest))===resolve('out/work')&&names.length);
const list=names.map(k=>tours.find(t=>t.name===k));assert(list.every(Boolean));eq(new Set(names).size,names.length);
const m=await museum(dir),{site,files}=m.pkg,{launch}=await site.load('tools/lib/harness.mjs');
sharp.cache(false);
fs.mkdirSync(dest);
let browser;
function observe(){
  const scenes=window.__shelterScenes=[],events=new EventTarget();
  events.addEventListener('observe',e=>{if(e.detail?.isScene)scenes.push(e.detail);});
  window.__THREE_DEVTOOLS__=events;
}
function install(measure){
  const g=window.__game,v=document.getElementById('view'),cams=window.__shelterScenes
    .flatMap(s=>s.children.filter(o=>o.isCamera)).filter(o=>o.children.some(c=>c.name==='tablet'));
  if(cams.length!==1)throw Error('main cameras: '+cams.length);
  const tr={loss:0,phases:[],beats:[],path:[],keys:[]};
  const a=window.__shelter={tr,camera:cams[0],read:()=>measure(a.s)};
  g.holdAt(0);g.onScreen(p=>tr.phases.push(p));
  v.addEventListener('webglcontextlost',()=>tr.loss++);
  for(const event of ['keydown','keyup'])addEventListener(event,e=>tr.keys.push([event,e.code,e.isTrusted]),true);
  g.onSounds((sounds,events,s)=>{
    a.s=s;
    tr.beats.push([measure(s),sounds.filter(v=>v.what.includes('hiding')),events]);
  });
}
function attach(commands){
  const a=window.__shelter,g=window.__game;
  if(g.night().step!==0||g.speed()!==1||g.screen().phase!=='night')return false;
  return g.source({words:'keys',read(b,s){
    const j=a.tr.path.length;
    if(j!==b.steps||!commands[j]||s!==a.s)throw Error('lost step '+j);
    a.tr.path.push([b.steps,b.x,b.z,b.eye,b.phase,b.hidden,b.torch]);
    return commands[j];
  }});
}
function measure(withBoxes){
  const g=window.__game,n=g.night(),scr=g.screen(),a=window.__shelter,c=a.camera;
  const canvas=document.getElementById('view');
  return {pose:a.read(),player:n.player,rule:n.step,phase:scr.phase,brain:!!n.brain,
    clock:g.clock(),night:n.night,speed:g.speed(),prompt:scr.prompt,said:scr.said,
    camera:{position:c.position.toArray(),projection:c.projectionMatrix.toArray(),inverse:c.matrixWorldInverse.toArray()},
    viewport:[innerWidth,innerHeight,canvas.width,canvas.height],inputs:a.tr.path.length,
    ...(withBoxes?{boxes:g.boxes()[0],covers:g.things().covers}:{}),
    msec:Math.round(performance.now())};
}
async function visit(tour){
  const prediction=plan(m,tour),mount='/',server=await serve(files,mount);
  const target=join(dest,tour.name);fs.mkdirSync(target);
  const r={complete:false,head:prediction.head,version:browser.version(),started:Date.now(),frames:[],
    requests:server.requests,records:[],problems:[],console:[],blocked:[],workers:[],failed:[]};
  const local=u=>u.startsWith(server.origin+'/')?u.slice(server.origin.length):u;
  function save(){
    const part=join(target,'new.gz');
    fs.writeFileSync(part,gzipSync(JSON.stringify(r)),{flag:'wx'});
    fs.renameSync(part,join(target,'record.json.gz'));
  }
  let context,page,script;
  try{
    context=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
    r.fresh=await context.storageState({indexedDB:true});
    await context.routeWebSocket('**/*',async s=>{r.blocked.push(local(s.url()));await s.close();});
    await context.route('**/*',route=>{
      const q=route.request(),reason=admit(q.url(),server.origin,mount,q.method());
      if(reason){r.blocked.push([local(q.url()),reason]);return route.abort('blockedbyclient');}
      return route.continue();
    });
    page=await context.newPage();await page.addInitScript(observe);
    page.on('worker',w=>r.workers.push(local(w.url())));
    page.on('pageerror',e=>{r.problems.push(String(e));console.error(String(e));});
    page.on('console',msg=>{if(msg.type()==='error')r.console.push([msg.text(),local(msg.location().url||'')]);});
    page.on('requestfailed',q=>r.failed.push([local(q.url()),q.failure()?.errorText]));
    page.on('response',p=>{if(p.url()===server.url+entry)script=p;r.records.push([local(p.url()),p.status()]);});
    const url=server.url+'?'+new URLSearchParams(tour.query);
    eq((await page.goto(url,{waitUntil:'load',timeout:120000})).status(),200);
    await page.waitForFunction(()=>window.__game?.screen?.()?.starts?.key&&window.__sound?.facts().made,
      null,{timeout:150000});
    await page.evaluate(()=>window.__game.ready);
    r.script=sha(await script.body());eq(r.script,js);
    const {mode,tier,seed,commit}=await page.evaluate(()=>window.__game.info());
    r.info={mode,tier,seed,commit};eq({mode,tier,seed},tour.query);assert(game.startsWith(commit));
    await page.evaluate('('+install.toString()+')('+sample.toString()+')');
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.screen().phase==='night',null,{timeout:90000});
    r.base=await page.evaluate(()=>window.__game.clock().steps);
    assert(await page.evaluate(attach,prediction.commands));
    console.log('Live',tour.name,r.info,r.version,'base',r.base);
    for(const f of prediction.frames){
      eq(await page.evaluate(i=>window.__game.holdAt(i),f.rule),f.rule);
      await page.waitForFunction(i=>window.__game.night().step>=i||window.__game.screen().phase!=='night',
        f.rule,{timeout:135000});
      const a=await page.evaluate(measure,true),{name}=f,boxes=a.boxes;delete a.boxes;
      const row={name,a};r.frames.push(row);
      eq([a.phase,a.rule,a.night,a.brain,a.speed,a.clock.steps-r.base,a.inputs,a.viewport],
        ['night',f.rule,1,false,1,f.pose[0],f.pose[0],[size.width,size.height,size.width,size.height]],name);
      assert(a.camera.position.every((v,i)=>Math.abs(v-f.camera[i])<1e-7),name+' camera');
      eq([a.pose[7],a.pose[8],a.pose[9],a.prompt],[f.pose[7],f.pose[8],f.pose[9],f.pose[11]]);
      const raw=await page.screenshot({type:'png',timeout:120000});
      const b=row.b=await page.evaluate(measure,false);
      eq([a.pose,a.clock.steps,a.prompt,a.said,a.camera],[b.pose,b.clock.steps,b.prompt,b.said,b.camera]);
      const shot=sharp(raw).removeAlpha(),rgb=await shot.clone().raw().toBuffer();
      const buf=await shot.jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
      const file=name+'.jpg';fs.writeFileSync(join(target,file),buf,{flag:'wx'});
      row.jpg={file,bytes:buf.length,sha:sha(buf)};row.raw=sha(rgb);row.png=sha(raw);
      row.markers=readFrames(boxes);
      verifyFrames(m.faces,row.markers,prediction.head.shut,a.player.hidden);
      if(name.endsWith('Beam')||name.endsWith('Dark'))row.samples=pixels(rgb,m.faces[f.code],a.camera);
      console.log(tour.name,name,f.open?'open':'shut',a.rule,a.pose[7],a.prompt,b.msec+'ms',buf.length);
      r.trace=await page.evaluate(()=>window.__shelter.tr);save();
    }
    r.inputHash=digest(prediction.commands);r.complete=true;
  }finally{
    if(page&&!page.isClosed()){
      const last=await page.evaluate(()=>window.__shelter?.tr).catch(()=>null);
      if(last)r.trace=last;
    }
    await context?.close();await server.close();
    r.elapsed=Date.now()-r.started;save();site.clean();
    console.log(tour.name,r.complete,r.elapsed+'ms',r.frames.length,'frames',r.trace?.beats.length,
      'callbacks',r.requests.filter(q=>q.status!==200).map(q=>q.key),r.failed,r.problems);
  }
}
try{
  browser=await launch();
  for(const tour of list)await visit(tour);
}finally{await browser?.close();}
