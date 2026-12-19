// node tools/lib/mist-live.mjs CHECKOUT FULL_COMMIT desktop|quest|stereo main|open|hide|return OUT
// The main walk always runs with the normal alarm and ordinary actors.
// A masked redraw changes no simulation state, timer, light or camera.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {triggered} from './comfort-release.mjs';
import {reading} from './fault-route.mjs';
import {sha,digest} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {gl} from './xr-edge-pair.mjs';
import {route,names,surfaces} from './mist-route.mjs';
import {watch,begin,eyes,enterEyes} from './mist-page.mjs';
import {store} from './mist-save.mjs';

const [dir,id,view,kind,out,paired,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const stereo=view==='stereo',staged=kind==='open'||kind==='hide',old=id===triggered.game;
assert(!extra.length&&surfaces.includes(view)&&['open','hide','main','return'].includes(kind));
assert(stereo||kind!=='return');assert(!old||!staged);
eq(dirname(resolve(out)),resolve('out/work'));
if(paired)eq(dirname(resolve(paired)),resolve('out/work'));
const plan=await route(dir,id),{m,release,main,facts}=plan,{hz,pkg}=m;
const take=staged?plan[kind]:main,query={mode:'live',tier:stereo?'quest':view,seed:83,sound:0};
const width=stereo?1600:staged?640:view==='desktop'?1280:640;
const size={width,height:stereo?width/2:width*9/16},eye=size.height;
const iwer=read('node_modules/iwer/build/iwer.min.js');eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const fixture=staged?{pose:take.pose,place:take.place,hide:take.hide}:null;
mkdirSync(out);
const storage=store(out,paired),srv=await serve(pkg.files,'/'),errors=[],frames=[],browser=await launch();
const record={release,view,kind,query,fixture,size,version:browser.version(),device:stereo?sha(iwer):null,
  route:digest(facts),walk:take.stats,errors,frames,requests:srv.requests,files:storage.files};
try{
  const ctx=await browser.newContext({viewport:size,serviceWorkers:'block',deviceScaleFactor:1});
  await ctx.route('**/*',a=>{
    const r=a.request(),denied=admit(r.url(),srv.origin,'/',r.method());
    if(!denied)return a.continue();
    errors.push(denied);return a.abort();
  });
  await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
  const p=await ctx.newPage();
  await p.addInitScript(watch);
  if(stereo)await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
  p.on('pageerror',e=>{errors.push(String(e));console.log(String(e));});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text());}});
  p.on('requestfailed',r=>errors.push([r.url(),r.failure()?.errorText]));
  const req=p.waitForResponse(srv.url+release.asset,{timeout:90000});
  eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
  record.served=sha(await(await req).body());eq(record.served,release.js);
  await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});
  await p.evaluate(()=>window.__game.ready);
  const info=await p.evaluate(()=>window.__game.info());record.card=info.gl.card;
  eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),query.tier,'live',83]);
  record.title=await p.evaluate(title);eq(record.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  await p.evaluate('window.__reading=('+reading+');void 0');
  const commands=staged?[...take.commands,...Array(12).fill(take.commands.at(-1))]:take.commands;
  await p.evaluate(begin,{commands,hz,size,fixture,old});
  if(!old&&view==='desktop'&&!staged)await p.evaluate(()=>{
    // Inspect the first picture of each new direction, not only the frame
    // after settling at the Workshop. Do not request extra body steps.
    const d=window.__court,run=d.loops[0];
    d.moves=[];
    d.loops[0]=ms=>{
      run(ms);
      if(d.mist.visible){
        const {k,spot}=d.state();
        d.moves.push({k,spot});
      }
    };
  });
  const stop=k=>p.evaluate(k=>window.__court.stop(k),k);
  const advance=async k=>{
    if(stereo){
      const [prior,after]=await p.evaluate(k=>window.__court.advanceXR(k-window.__game.clock().steps),k);
      eq(after,k);assert(prior<=k);
    }else await stop(k);
  };
  async function photo(tag,base){
    let png,obs;
    if(stereo){
      const {url,...result}=await p.evaluate(eyes);obs=result;
      const prefix='data:image/png;base64,';assert(url.startsWith(prefix));
      png=Buffer.from(url.slice(prefix.length),'base64');
    }else{
      obs={state:await p.evaluate(()=>window.__court.state())};
      png=await p.screenshot({type:'png',timeout:90000});
      eq(await p.evaluate(()=>window.__court.state()),obs.state);
    }
    const {rgb,...im}=await storage.save(tag,png,base);
    eq([im.width,im.height],[width,eye]);eq(errors,[]);
    if(stereo)eq(obs.gl,[gl(rgb,eye,0),gl(rgb,eye,1)]);
    const f={tag,...obs,...im};
    frames.push(f);
    console.log(tag,obs.state.k,obs.state.t,obs.state.phase,obs.state.room,obs.state.fx.haze,im.raw.slice(0,16));
    return f;
  }
  async function mask(what,on){
    await p.evaluate(([what,on,stereo])=>{
      const d=window.__court;d.omit(what,on);if(!stereo)d.redraw();
    },[what,on,stereo]);
  }
  async function gallery(tag){
    const active=await photo(tag,tag==='before'?null:'before');
    if(old||!active.state.fx.haze)return;
    await mask('mist',true);await photo(tag+'-without','before');
    await mask('mist',false);const restored=await photo(tag+'-again','before');
    eq(restored.raw,active.raw,'held redraw '+tag);
  }
  const {shots}=main;
  if(stereo){
    // Enter the emulator after walking to the mark. Test the hand-off,
    // not a forced move to the gallery. Settle the cut before the sample.
    const target=kind==='return'?shots.return:staged?take.at:shots.before;
    const s=target-30;
    if(kind==='return'){
      await stop(shots.ready);eq(await p.evaluate(()=>window.__game.source(null)),true);
      await p.keyboard.down('e');await stop(shots.fixed);await p.keyboard.up('e');
      await stop(shots.green);await p.keyboard.press('Tab');await stop(shots.clear);
      await p.keyboard.press('Tab');await stop(shots.end);
      eq(await p.evaluate(()=>window.__game.source(window.__court.controls)),true);
    }
    await stop(s);
    const b=await p.evaluate(()=>window.__court.state());
    if(staged)eq([b.torch,b.beam],[false,false]);
    record.entry=await p.evaluate(enterEyes,{height:m.data.rules.hand.eye,pitch:b.pose[3],steps:30,dark:staged});
    eq([record.entry.from,record.entry.to],[s,target]);
    if(staged)console.log('XR flashlight handoff',JSON.stringify(record.entry.switch));
  }else if(staged)await stop(take.at);
  if(staged){
    // For each actor and each mist state: draw, remove the meshes only,
    // draw again. Suppress no lights, not even the actor's own lamp.
    await photo('empty');
    for(const [i,name] of names.entries()){
      eq(await p.evaluate(([i,a])=>window.__game.stand(i,...a.place,...a.pose.slice(0,2)),[i,fixture]),true);
      await advance(take.at+2*(i+1));
      for(const clear of [false,true]){
        if(clear)await mask('mist',true);
        const key=name+(clear?'-clear':'-fog');
        const first=clear?name+'-fog':null;
        const a=await photo(key,first);await mask(i,true);await photo(key+'-omit',first??key);
        await mask(i,false);const b=await photo(key+'-again',first??key);
        eq(a.raw,b.raw,'actor restoration '+key);
        if(clear)await mask('mist',false);
      }
      eq(await p.evaluate(i=>window.__game.stand(i),i),true);
    }
  }else if(kind==='return')await photo('return');
  else{
    for(const [name,k] of Object.entries(shots)){
      if(stereo&&name==='alarm')break;
      if(!stereo||name!=='before')await advance(k);
      if(['before','break','one','three','floor','return'].includes(name))await gallery(name);
      else if(!['end','green'].includes(name))await photo(name,null);
      if(name==='ready'){
        eq(await p.evaluate(()=>window.__game.source(null)),true);await p.keyboard.down('e');
      }
      if(name==='fixed')await p.keyboard.up('e');
      if(name==='green'||name==='clear')await p.keyboard.press('Tab');
      if(name==='end')eq(await p.evaluate(()=>window.__game.source(window.__court.controls)),true);
    }
  }
  if(!old&&view==='desktop'&&!staged)record.motion=await p.evaluate(()=>window.__court.moves);
  if(!old&&stereo&&kind==='main'){
    // Same two eyes, body step, room, timer and actors. Change the tracked
    // right wrist only. Capture the first requested XR draw, then put it back.
    record.wrist=await p.evaluate(async pitch=>{
      const x=window.__gameXR,d=window.__court,right=window.__headset.controllers.right;
      const rows=[];
      for(const angle of [-.55,pitch]){
        right.quaternion.set(Math.sin(angle/2),0,0,Math.cos(angle/2));
        d.calls++;
        const z=await x.after(0);
        rows.push({angle,frame:z.counts.pictures,state:d.state()});
      }
      return rows;
    },frames[0].state.pose[3]);
  }
  record.history=await p.evaluate(()=>window.__court.history);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',view,kind,id,frames.length,'draws',Object.keys(record.files).length,'unique',
  record.requests.length,'requests',record.history.steps.length,'rules',sha(b));
