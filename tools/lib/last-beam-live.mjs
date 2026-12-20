// R478/479/480. One fresh compiled page per invocation. Choose an input
// recording, never an ending. Use a new directory for the sprint.
// node tools/lib/last-beam-live.mjs GAME OUT 34245|34260|glance|sprint|arc [PREPARED_INPUTS_GZ]
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,digest,size} from './locker-night.mjs';
import {introGame as pin,inspectBuild} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {stamp} from './sunrise-route.mjs';
import {query,schedules,sense,hz,period,seed,speed} from './last-beam-plan.mjs';
import {observeBeam,collectBeam} from './last-beam-page.mjs';
import {glance} from './last-beam-glance.mjs';
import {sprint} from './last-beam-sprint.mjs';
import {arc} from './last-beam-arc.mjs';

const [dir,out,id,prepared,...more]=process.argv.slice(2),eq=assert.deepEqual;
eq(more,[]);eq(dirname(resolve(out)),resolve('out/work'));
const rolling=id==='arc',running=id==='sprint'||rolling,turned=id==='glance'||running;
const tape=rolling?arc():running?sprint(576):turned?glance(prepared):schedules(prepared).find(x=>String(x.off)===id);assert(tape);
if(running)eq(prepared,undefined);
if(id==='sprint'){
  eq([tape.begin,tape.commands.length,digest(tape.commands)],
    [34560,192,'4af2880c5ef13c2fac7fcbe0b3d46f52d96590c05eaf5e0b86c27a61de2c86da']);
}
const pkg=inspectBuild(dir);
eq(pkg.summary.game,pin.game);
const {launch,openGame}=await pkg.site.load('tools/lib/harness.mjs');
const dest=join(out,id),photos=[],frames=[],store=new Map();
mkdirSync(out,{recursive:true});mkdirSync(dest);
const save=(name,b)=>writeFileSync(join(dest,name),b,{flag:'wx'});
const server=await serve(pkg.files,'/'),bad=[],responses=new Map();
let browser;
try{
  browser=await launch();
  const context={async newPage(options){
    const p=await browser.newPage({...options,serviceWorkers:'block'});
    await p.addInitScript(observePage);
    await p.addInitScript({content:'window.__stamp=('+stamp+');window.__sense=('+sense+');'});
    p.on('response',r=>{
      if(!r.ok())bad.push([r.url(),r.status()]);
      const key=new URL(r.url()).pathname.slice(1)||'index.html';
      if(key==='index.html'||key===pin.asset){
        if(responses.has(key))bad.push(['duplicate',key]);
        responses.set(key,r);
      }
    });
    p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
    p.on('websocket',s=>bad.push(['websocket',s.url()]));
    await p.route('**/*',route=>{
      const req=route.request(),why=admit(req.url(),server.origin,'/',req.method());
      if(why){bad.push([req.url(),why]);return route.abort();}
      return route.continue();
    });
    return p;
  }};
  const {page,info,errors}=await openGame(context,server.url,query,size);
  const identity={game:pkg.summary.game,manifest:pkg.summary.manifest,version:browser.version(),
    html:sha(await responses.get('index.html').body()),js:sha(await responses.get(pin.asset).body()),
    commit:info.commit,mode:info.mode,seed:info.seed,tier:info.tier,card:info.gl.card};
  eq([identity.html,identity.js,info.commit,info.mode,info.seed,info.tier,info.gl.webgl2],
    [pin.html,pin.js,pin.game.slice(0,7),query.mode,seed,query.tier,true]);
  console.log('Loaded',identity,'input',id,digest(tape.commands));
  eq(await page.evaluate(title),[true,'statue',true,12]);
  await page.mouse.move(size.width/2,size.height/2);
  const entry=await page.evaluate(observeBeam,{commands:tape.commands,hz,period,seed,speed,...size,
    patchBulb:turned,allowEarlyEnd:running,lookUntil:running?578.75:577.25});
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
  const start=await page.evaluate(()=>{
    const g=window.__game,n=g.night();
    return [g.clock(),n.step,n.brain,n.seed,g.speed(),n.player.room,g.mouse().locked];
  });
  eq(start,[entry.clock,0,null,seed,speed,'office',true]);
  console.log('Enter',start);
  async function shot(name,options={},full=true){
    const f=await page.evaluate(x=>window.__court.inspect(x),{name,...options,full});
    frames.push(f);
    if(full&&!f.small){
      const png=await page.screenshot({type:'png',timeout:60000});
      eq(await page.evaluate(()=>window.__game.clock()),f.clock);
      const im=sharp(png).removeAlpha(),{data:rgb,info:m}=await im.raw().toBuffer({resolveWithObject:true});
      eq([m.width,m.height,m.channels],[size.width,size.height,3]);
      // Full RGB proof for the switching pair. Other pictures: measure
      // native RGB first and retain a high-quality viewing copy only.
      const exact=name==='switch'||name==='black';
      const b=exact?await im.webp({lossless:true,effort:5}).toBuffer():
        await im.jpeg({quality:turned?94:96,chromaSubsampling:'4:4:4'}).toBuffer();
      const filename=name+(exact?'.webp':'.jpg');
      store.set(filename,b);
      const nonzero=rgb.reduce((n,x)=>n+(x!==0),0);
      const p={name,filename,png:sha(png),rgb:sha(rgb),nonzero,bytes:b.length,stored:sha(b)};
      if(turned&&f.phase==='night'&&f.view){
        // Save the exact pre-JPEG pixels at the projected bulb. No paint,
        // visibility, light, camera or draw state is changed for this.
        const {Matrix4,Vector3}=await import('three');
        const vec=new Vector3().setFromMatrixPosition(new Matrix4().fromArray(f.view.matrices[entry.bulb]));
        vec.applyMatrix4(new Matrix4().fromArray(f.view.view));
        if(vec.z<-f.view.near){
          vec.applyMatrix4(new Matrix4().fromArray(f.view.projection));
          const x=Math.round((1+vec.x)*size.width/2),y=Math.round((1-vec.y)*size.height/2);
          if(x>=16&&y>=16&&x+16<=m.width&&y+16<=m.height){
            const px=await sharp(rgb,{raw:m}).extract({left:x-16,top:y-16,width:32,height:32}).raw().toBuffer();
            eq(px.length,3072);
            p.bulb={x,y,data:px.toString('base64')};
          }
        }
      }
      photos.push(p);
      console.log('View',name,f.phase,f.t,f.body,f.clock.steps,f.torch?'lit':'off',
        f.screen.prompt||f.screen.words||f.screen.last||'',f.view?.calls.reduce((a,b)=>a+b,0),
        'mesh calls',f.screen.black,'black',nonzero,'nonzero channels',b.length,'bytes');
    }
    return f;
  }
  // The 25 sampler pictures cover the entire interval from the possible
  // hunt through the last nonterminal rule, irrespective of what it saw.
  await shot('office',{t:0},false);
  await shot('beam',{t:566.75},false);
  await shot('held',{t:570.5},!turned);
  await shot('switch',{t:570.75},!turned);
  const names=new Map([[571,'decision'],[571.5,'fixed'],[575.5,'aisle'],
    ...(turned?[[575.25,'corner'],[576.25,'approach'],[576.75,'near'],[577,'reach']]:[])]);
  let f;
  if(running){
    names.set(576,'break');names.set(576.25,rolling?'sweep':'forward');
    if(rolling)names.set(576.5,'reverse');
    else names.delete(576.75);
    names.set(577,'run');
  }
  for(let i=0;i<=24;i++){
    const t=571+i/4;
    f=await shot(names.get(t)??'sample'+i,{t},names.has(t)&&(!turned||t>=575.25));
    if(f.phase!=='night')break;
    // Finish the current group before the next rules callback sends a
    // single key. These are pictures of the last pose *before* an action.
    if(running&&t===575.75)await shot('before',{tail:true});
  }
  if(f.phase==='night'){
    await shot('last',{tail:true},!running);
    f=await shot('next',{t:577.25},running||!turned);
  }
  if(running){
    for(const [t,name,full=true] of [
      [577.5,'lost'],[577.75,'straight',false],[578,'lane',false],[578.25,'toward',rolling],
      [578.5,'walk'],[578.75,'press'],[579,'enter'],[579.5,'cross'],[580,'flap',false],
      [580.25,'tent'],[580.5,'shelter',false],[588.5,'search',false],[588.75,'quit'],
      [589,'quiet',false],[719.5,'final',false],[719.75,'doors']
    ]){
      if(f.phase!=='night')break;
      f=await shot(name,{t},full);
      if(t===578.5&&f.phase==='night')await shot('offer',{tail:true});
    }
  }else if(f.phase==='night'){
    await shot('offer',{t:586.25});
    await shot('tent',{t:588.5});
    f=await shot('doors',{t:719.75});
  }
  assert(['dawn','caught'].includes(f.phase));
  const last=f.clock.steps,branch=f.phase;
  const views=new Map(branch==='dawn'?[[108,'fall'],[180,'down']]:[[12,'turn'],[24,'impact'],[90,'black']]);
  while(f.phase===branch&&f.clock.steps-last<600){
    const k=f.clock.steps-last+6;
    f=await shot(views.get(k)??'end'+k,{},views.has(k)&&(!turned||running||k===90));
  }
  eq(f.phase,'title');
  const report=await shot('report');
  eq([report.screen.starts.click,report.screen.starts.key],[true,true]);
  const data=Buffer.from(await page.evaluate(collectBeam),'base64');
  await page.close();await browser.close();browser=null;
  const requests=server.requests;
  const rec={id,identity,query,start,entry,frames,photos,requests,errors,bad,commands:digest(tape.commands),archive:sha(data)};
  // Publish nothing. Write once only, after Chromium has released its
  // profile. A failed verification must not overwrite a previous visit.
  save('page.gz',data);
  for(const [name,b] of store)save(name,b);
  const book=gzipSync(JSON.stringify(rec)+'\n',{level:9});
  save('views.gz',book);
  console.log('Saved',id,frames.length,'samples',photos.length,'pictures',requests.length,'replies',
    'page',data.length,sha(data),'views',book.length,sha(book),'errors',errors,bad);
  eq([errors,bad],[[],[]]);
  for(const r of requests){
    const a=pkg.files.get(r.key);assert(a);
    eq([r.rejected,r.method,r.status,r.hash,r.n,r.type],[null,'GET',200,a.hash,a.b.length,a.type]);
  }
  for(const p of photos)eq(sha(readFileSync(join(dest,p.filename))),p.stored);
  pkg.site.clean();
}finally{await browser?.close();await server.close();}
process.exit(0);
