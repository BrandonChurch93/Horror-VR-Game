// node tools/lib/breaker-live.mjs BUILT_CHECKOUT timer|outage|idle out/work/NEW
// One clean flat visit. holdAt is only for pressing and photographing at
// definite instants. It cannot write position, change rules or skip a tick.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {serve,admit} from './static-night-package.mjs';
import {sha,size,small} from './locker-night.mjs';
import {breakerBuild} from './breaker-build.mjs';
import {routes,seeds,predictions,sample} from './breaker-plan.mjs';

const [dir,which,dest,...args]=process.argv.slice(2),eq=assert.deepEqual;
assert(Object.hasOwn(seeds,which)&&dest&&dirname(resolve(dest))===resolve('out/work')&&!args.length);
const {site,files,summary}=breakerBuild(dir),plan=(await predictions(site))[which];
const {game,js,asset:entry}=site.release;
const {launch}=await site.load('tools/lib/harness.mjs');
const seed=seeds[which],query={mode:'live',tier:'quest',seed},stops=routes[which];
const mount='/';
sharp.cache(false);
fs.mkdirSync(dest);
const server=await serve(files,mount);
const r={game,which,query,plan:plan.head,manifest:summary.manifest,complete:false,frames:[],trace:null,
  started:Date.now(),requests:server.requests,records:[],blocked:[],workers:[],console:[],failed:[],problems:[]};
const local=url=>url.startsWith(server.origin+'/')?url.slice(server.origin.length):url;
function save(){
  const temp=join(dest,'partial.gz');
  fs.writeFileSync(temp,gzipSync(JSON.stringify(r)),{flag:'wx'});
  fs.renameSync(temp,join(dest,'record.json.gz'));
}
let browser,context,page,script,wide=false;

function observeScenes(){
  const scenes=window.__breakerScenes=[],tap=new EventTarget();
  tap.addEventListener('observe',e=>{if(e.detail?.isScene)scenes.push(e.detail);});
  window.__THREE_DEVTOOLS__=tap;
}
function install(measure){
  const g=window.__game,view=document.getElementById('view');
  const trace={loss:0,keys:[],phases:[],beats:[]};
  const d=window.__breaker={trace,read:()=>d.session?measure(d.session):null};
  // See things.js: the 16 consecutive pairs of boxes are plate, band.
  // Read the actual instance and the actual camera, never tint the scene.
  const cameras=window.__breakerScenes.flatMap(s=>s.children.filter(c=>c.isCamera))
    .filter(c=>c.children.some(m=>m.name==='tablet'));
  if(cameras.length!==1)throw Error('main camera count: '+cameras.length);
  const camera=cameras[0],scene=camera.parent;
  d.marker=()=>{
    const group=scene.getObjectByName('night things'),mesh=group?.getObjectByName('night things: boxes');
    if(!mesh||!mesh.instanceColor)return null;
    const i=13*2+1,c=mesh.material.color.clone(),m=mesh.matrixWorld.clone();
    mesh.getColorAt(i,c);mesh.getMatrixAt(i,m);
    const at=camera.position.clone().set(0,0,0).applyMatrix4(m).applyMatrix4(mesh.matrixWorld);
    const p=at.clone().project(camera);
    return {centre:at.toArray(),projected:[(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2,p.z],
      rgb:'#'+c.getHexString(),visible:group.visible&&mesh.visible,glow:mesh.geometry.attributes.glow.getX(i)};
  };
  g.holdAt(0);
  view.addEventListener('webglcontextlost',()=>trace.loss++);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    trace.keys.push({type,value:type==='mousemove'?e.movementX:e.code??e.button,y:e.movementY??0,
      steps:g.clock().steps,phase:g.screen().phase,locked:document.pointerLockElement===view,
      trusted:e.isTrusted,repeat:!!e.repeat});
  },true);
  g.onScreen(p=>trace.phases.push(p));
  g.onSounds((sounds,events,s)=>{
    d.session=s;
    trace.beats.push({...measure(s),sounds,events,seed:s.seed,brain:!!s.brain,speed:g.speed(),
      locked:document.pointerLockElement===view,steps:g.clock().steps});
  });
}
function snapshot(){
  const g=window.__game,n=g.night(),s=g.screen(),d=window.__breaker,v=document.getElementById('view');
  const matches=s.prompt?[...document.querySelectorAll('#screens div')].filter(e=>e.textContent===s.prompt&&e.offsetHeight>0):[];
  const dom=matches.map(e=>{
    const b=e.getBoundingClientRect();
    return {text:e.innerText,rect:[b.x,b.y,b.width,b.height],
      visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true}),
      inside:b.x>=0&&b.y>=0&&b.right<=innerWidth&&b.bottom<=innerHeight};
  });
  return {time:n.t,rule:n.step,seed:n.seed,night:n.night,phase:s.phase,clock:g.clock(),speed:g.speed(),
    brain:!!n.brain,locked:g.mouse().locked,player:n.player,order:n.order,faults:n.faults,tablet:s.tablet,
    lit:n.lit,resting:n.resting,dark:n.effects.dark,events:n.told,sounds:n.sounds,ms:Math.round(performance.now()),
    point:d.read(),prompt:s.prompt,said:s.said,dom,band:d.marker(),viewport:[innerWidth,innerHeight,v.width,v.height]};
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
// Between the two blackout photos, sample each held draw in the page.
// No keys, resizes or photos here. Avoid several round trips per held
// update on a software browser; still stop on, and read, every rule step.
async function watch(rows,read){
  const g=window.__game,states=[];
  let prev=g.clock().pictures;
  for(const {rule} of rows){
    if(g.night().step!==rule-1||g.holdAt(rule)!==rule)throw Error('unexpected step before '+rule);
    do{
      await new Promise(resolve=>requestAnimationFrame(resolve));
      if(g.screen().phase!=='night')throw Error('night ended at '+g.night().step);
    }while(g.night().step<rule);
    const a=read();
    if(a.rule!==rule||a.clock.alpha!==0||a.clock.pictures<=prev)throw Error('no held draw at '+rule);
    prev=a.clock.pictures;states.push(a);
  }
  return states;
}
async function expose(row){
  const {name,a}=row,raw=await page.screenshot({type:'png',timeout:120000});
  const b=row.b=await page.evaluate(snapshot);
  eq([a.point,a.clock.steps,a.prompt,a.dom,a.band],[b.point,b.clock.steps,b.prompt,b.dom,b.band]);
  const shot=sharp(raw).removeAlpha(),meta=await shot.metadata();
  eq([meta.width,meta.height],[size.width,size.height]);row.original=sha(raw);
  const store=(ext,buf)=>{
    const key=name+'.'+ext;
    fs.writeFileSync(join(dest,key),buf,{flag:'wx'});
    return {key,hash:sha(buf),n:buf.length};
  };
  row.jpg=store('jpg',await shot.clone().jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer());
  // Keep a lossless copy around the band and around the real words.
  // Neither fuses a DOM read with the pixels nor reconstructs a picture.
  const [x,y,z]=a.band.projected;
  const crop=async(ext,box)=>{
    const cut=shot.clone().extract(box),rgb=await cut.clone().raw().toBuffer();
    const png=await cut.png().toBuffer();
    assert((await sharp(png).removeAlpha().raw().toBuffer()).equals(rgb));
    return {...store(ext+'.png',png),rgb:sha(rgb),box};
  };
  if(x>=84&&x<size.width-84&&y>=84&&y<size.height-84&&z>=-1&&z<=1)
    row.band=await crop('band',{left:Math.floor(x)-84,top:Math.floor(y)-84,width:168,height:168});
  if(a.dom.length===1&&a.dom[0].inside){
    const [x,y,w,h]=a.dom[0].rect;
    const left=Math.floor(x),top=Math.floor(y);
    row.words=await crop('words',{left,top,width:Math.ceil(x+w)-left,height:Math.ceil(y+h)-top});
  }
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
  page=await context.newPage();await page.addInitScript(observeScenes);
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
  const {mode,tier,seed:chosen,commit}=await page.evaluate(()=>window.__game.info());
  r.info={mode,tier,seed:chosen,commit};eq([mode,tier,chosen],['live','quest',seed]);assert(game.startsWith(commit));
  let x=small.width/2,y=small.height/2;
  await page.mouse.move(x,y);
  await page.evaluate('('+install.toString()+')('+sample.toString()+')');
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked,
    null,{timeout:90000});
  r.base=await page.evaluate(()=>window.__game.clock().steps);
  console.log('Live',r.version,r.info,r.script,'base',r.base);
  const held=[];
  for(const [i,stop] of stops.entries()){
    const {name,events,rule,photo,body}=stop;
    const onlyRead=which==='idle'&&/^wait\d+$/.test(name);
    if(onlyRead){
      assert(wide&&!photo&&!events.length);
      if(!held.length){
        const next=stops.slice(i,i+6);
        assert(next.every(v=>/^wait\d+$/.test(v.name)&&!v.photo&&!v.events.length));
        held.push(...await page.evaluate('('+watch.toString()+')('+JSON.stringify(next)+','+snapshot.toString()+')'));
        eq(held.length,next.length);
      }
    }else if(i){
      eq(held.length,0);
      const gap=rule-stops[i-1].rule;
      if(gap>8)await resize(false);
      eq(await page.evaluate(n=>window.__game.holdAt(n),rule),rule);
      await page.waitForFunction(n=>window.__game.night().step>=n||window.__game.screen().phase!=='night',
        rule,{timeout:240000});
    }
    if(photo)await resize(true);
    const a=onlyRead?held.shift():await page.evaluate(snapshot),row={name,a};r.frames.push(row);
    console.log(name,a.rule,a.time,a.point?.pose.slice(1,3).map(v=>+v.toFixed(3)),a.prompt||'-',
      a.band?.rgb,a.lit,a.events,a.ms,'ms');
    eq([a.phase,a.seed,a.rule,a.night,a.brain,a.speed,a.locked,a.clock.steps-r.base],
      ['night',seed,rule,1,false,1,true,body],name);
    if(rule){
      const u=a.point.pose,v=plan.frames[i].pose;
      eq([u[0],...u.slice(5)],[v[0],...v.slice(5)],name);
      for(let j=1;j<=4;j++)assert(Math.abs(u[j]-v[j])<1e-9,name+' pose '+j+': '+u[j]+' vs '+v[j]);
    }
    if(photo)await expose(row);
    if(!held.length){r.trace=await page.evaluate(()=>window.__breaker.trace);save();}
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
    const tail=await page.evaluate(()=>window.__breaker?.trace).catch(()=>null);
    if(tail)r.trace=tail;
  }
  await context?.close();await browser?.close();await server.close();
  r.elapsed=Date.now()-r.started;save();site.clean();
  console.log('Recorded',r.complete,r.frames.length,'stops',r.trace?.beats.length,'callbacks',
    r.requests.filter(q=>q.status!==200).map(q=>q.key),r.failed,r.problems);
}
