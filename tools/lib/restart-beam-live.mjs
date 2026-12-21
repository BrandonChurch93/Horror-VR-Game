// R500. One compiled game; a new browser context for each independent visit.
// node tools/lib/restart-beam-live.mjs GAME TREE MANIFEST NEW_DIR CASE [CASE ...]
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {hz,per,rules,sha,hash} from './listener-walk.mjs';
import {compile} from './stride-live.mjs';
import {driver,space} from './van-xr-live.mjs';
import {eye} from './van-xr-route.mjs';
import {store} from './van-xr-pixels.mjs';
import {observe,watchDisplay} from './restart-beam-page.mjs';
const eq=assert.deepEqual;
export const old=['07d79ea88cc83de3125b38fb27ede7410f67080b','34e9ae10c3f55b9ded783c4ef8cc75f2df5f0084',
  '12c12764c584463f81165d6fce2aec99c43634d33b6596bf9203bdd44f6fb522'];
export const cases={
  switch:['right','keys',0],right:['right','right',0],left:['left','left',1],keys:['keys','keys',0],
  flat:['fresh','keys',0],glove:['fresh','right',0],other:['fresh','left',1],
};
export function route(name){
  assert(Object.hasOwn(cases,name));
  const [from,to,first]=cases[name],seed=8,height=rules.hand.eye;
  const walk=5*hz/rules.player.walk,release=(rules.wakes[0]+rules.wakeWait+rules.wakeTell+1)*hz;
  const late=release+6*per,c=rules.stage.catch;
  const black=Math.round((c.turn+c.face)*hz),end=Math.round((c.turn+c.face+c.black)*hz);
  eq([hz,per,eye,walk,release,late,black,end],[60,15,320,150,3360,3450,84,180]);
  const setup={hz,per,seed,from,to,first,eye,height,walk,release,late,black,end};
  const query={mode:'live',tier:'quest',seed:from==='fresh'?seed+1:seed,
    xrlight:from==='left'||to==='left'?'left':'right',sound:0};
  return {setup,query};
}
export function verifyAssets(v,{files,summary,site}){
  eq([v.summary,v.script,v.failed,v.blocked,v.errors,v.iwer],[summary,summary.js,[],[],[],driver]);
  const keys=new Set();
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[url,'GET',200,null,f.type,f.b.length,f.hash]);
    keys.add(r.key);
  }
  const wanted=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...keys].sort(),[...files.keys()].filter(wanted).sort());
  eq(v.requests.filter(r=>r.key===site.asset).map(r=>r.hash),[summary.js]);
  return keys.size;
}
async function storeFlat(s,save){
  const {width,height}=s,meta={width,height,channels:3};
  eq([width,height],[1280,720]);
  assert(s.url.startsWith('data:image/png;base64,'));
  const png=Buffer.from(s.url.split(',')[1],'base64');
  const pixels=await sharp(png).removeAlpha().raw().toBuffer();
  eq(pixels.length,width*height*3);
  const corner=3*(height-1)*width,centre=3*((height/2-1)*width+width/2);
  eq([[...pixels.subarray(corner,corner+3)],[...pixels.subarray(centre,centre+3)]],[s.corner,s.centre]);
  const webp=await sharp(pixels,{raw:meta}).webp({lossless:true,effort:4}).toBuffer();
  assert((await sharp(webp).raw().toBuffer()).equals(pixels));
  save(s.label+'.webp',webp);
  s.image={raw:sha(png),rgb:sha(pixels),webp:sha(webp)};delete s.url;
}
async function act(page,setup){
  const {from,to,walk,release}=setup;
  await page.evaluate(observe,setup);
  if(from==='keys'){
    await page.evaluate(()=>window.__nightTest.title(true));
    await page.keyboard.press('Enter');await page.evaluate(()=>window.__nightTest.flatFirst());
    await page.keyboard.down('w');
    eq(await page.evaluate(k=>window.__nightTest.flatWalk(k),walk),[walk,'night']);
    await page.keyboard.up('w');
    eq(await page.evaluate(k=>window.__nightTest.flatWalk(k),release),[release,'night']);
    await page.keyboard.press('f');
    console.log('Report',await page.evaluate(()=>window.__nightTest.flatEnd()));
  }else if(from!=='fresh'||to!=='keys'){
    await page.evaluate(()=>window.__nightTest.enter());
    if(from!=='fresh')console.log('Report',await page.evaluate(()=>window.__nightTest.previousXR()));
    if(to==='keys'){
      await page.evaluate(()=>window.__nightTest.leave());
      await page.waitForFunction(()=>!window.__gameXR.state().presenting);
    }
  }
  if(to==='keys'){
    await page.evaluate(()=>window.__nightTest.title(false));
    await page.keyboard.press('Enter');
    await page.evaluate(()=>window.__nightTest.nextFlat());
    await page.keyboard.down('w');await page.evaluate(()=>window.__nightTest.nextWalk());
    await page.keyboard.up('w');
  }else await page.evaluate(()=>window.__nightTest.nextXR());
}
async function visit(browser,build,iwer,dir,name){
  const {summary,site,files}=build,{setup,query}=route(name);
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  const save=(file,b)=>{space(b.length);writeFileSync(join(dir,file),b,{flag:'wx',flush:true});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  let page;
  try{
    mkdirSync(dir);
    const ctx={newPage:async opts=>{
      const p=await browser.newPage({...opts,serviceWorkers:'block'});
      p.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      p.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      p.on('console',m=>{if(m.text().startsWith('Restart '))console.log(name,m.text());});
      p.on('pageerror',e=>console.log('Page error',String(e)));
      await p.addInitScript(watchDisplay);
      await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await p.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return p;
    }};
    const opened=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    page=opened.page;
    const {info,errors}=opened;
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,summary.game.slice(0,7)]);assert(card.includes('SwiftShader'));
    let stop=null;
    try{await act(page,setup);}catch(e){stop=String(e);console.error(e);}
    const data=await page.evaluate(()=>window.__nightTest.finish?.()??window.__nightTest.rec);
    await page.close();page=null;
    const v={summary,script,version,card,iwer:sha(iwer),query,setup,name,errors,failed,blocked,
      requests:server.requests,stop,...data};
    const noImages=JSON.parse(JSON.stringify(v,(k,b)=>k==='url'&&b.startsWith('data:')?undefined:b));
    save('observations.json.gz',pack(noImages));
    for(const s of v.shots)if(s.kind==='xr')await store(s,save,eye);else await storeFlat(s,save);
    const bytes=pack(v);save('visit.json.gz',bytes);
    console.log('Saved',name,sha(bytes),v.rows.length,v.beats.length,v.shots.length,'errors',errors,failed,blocked,stop);
    eq(stop,null);const distinct=verifyAssets(v,build);
    const first=v.beats.find(b=>b.seed===setup.seed+1);
    console.log('Restart input',name,distinct,JSON.stringify(first.input),
      'last',v.last.t,'signature',hash(v.beats.map(b=>b.input)));
  }finally{await page?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,tree,pin,out,...names]=process.argv.slice(2);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const id=owner.match(/lead pid ([1-9][0-9]*); [0-9]+xrBeam[A-Za-z]+ /);assert(id);process.kill(+id[1],0);
  space(16*1024*1024);
  if(game===old[0])eq([game,tree,pin],old);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  assert(names.length>0&&new Set(names).size===names.length);names.forEach(route);
  const build=await compile(game,tree);eq(build.summary.manifest,pin);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R500',JSON.stringify(build.summary),names);
  mkdirSync(out);
  const browser=await launch();
  try{
    for(const name of names)await visit(browser,build,iwer,join(out,name),name);
    build.site.clean();
  }finally{await browser.close();}
}
