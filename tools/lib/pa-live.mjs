// node tools/lib/pa-live.mjs CHECKOUT quest|desktop|left|right OUT [GAME PAIRED_VISIT|--wide]
// Compare the actual J9 repair to the tablet and the solid cupboard.
// A controller name is the working hand, not the flashlight hand.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {relayed,swung,mounted,pins} from './comfort-release.mjs';
import {reading,run,visits} from './fault-route.mjs';
import {museum} from './shelter-route.mjs';
import {sha,digest} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {gl} from './xr-edge-pair.mjs';
import {watch,eyes,enterEyes} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {installHand} from '../xrfixdo.mjs';
import {paPage,operate} from './pa-page.mjs';
import {grips} from './plug-path.mjs';
import {swing,arcShots} from './arc-path.mjs';
import {observeSleeves} from './inset-skin.mjs';
import {attachHatch,hatchCode} from './inset-page.mjs';
import {dip,lowShots,observeHold} from './inset-dip.mjs';

const [dir,view,out,id=relayed.game,peer,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const wide=peer==='--wide',paired=wide?null:peer;
const stereo=['left','right'].includes(view),hand=stereo?view:null,release=pins(id);
const trial=extra[0]==='--hatch',low=extra[0]==='--dip';
const skin=low||extra[0]==='--gloves'||(trial&&stereo);
if(trial){eq(extra.length,3);eq(release,mounted);}
else if(skin){eq(extra,[low?'--dip':'--gloves']);eq([release,stereo],[mounted,true]);}
else eq(extra,[]);
assert(['desktop','quest','left','right'].includes(view));
const arc=stereo&&[swung,mounted].includes(release);
if(wide)eq([view,release],['quest',mounted]);
else if(release!==swung)eq(!!paired,id!==relayed.game);
for(const path of [dir,out,paired].filter(Boolean))eq(dirname(resolve(path)),resolve('out/work'));
const m=await museum(dir,release),{hz,pkg}=m;
const script=trial?await hatchCode(...extra.slice(1)):null;
m.xr=(await pkg.site.load('src/xr/numbers.js')).XR;
const {commands,row}=run(m,visits.find(v=>v.code==='J9')),{shots}=row;
eq(digest(row),'69e727c774c0fb76fcda9797440c88c8a38d8df535ceca427ed01005f839c6b5');
eq(digest(commands),'ae4510163f521d53a74b8a7419191b292e1405c09b7d39b88960de9e44bb6506');
const query={mode:'live',tier:stereo?'quest':view,seed:row.seed,sound:0,...(hand==='right'?{xrlight:'left'}:{})};
const width=stereo||wide?1280:640,size={width,height:stereo?640:wide?720:360};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
eq(sha(read('tools/xrfixdo.mjs')),sha(pkg.site.read('tools/xrfixdo.mjs')));
mkdirSync(out);
// Pair the grainy desktop frames to their originals. For the other views
// keep this visit's red frame as the self-contained, single-hop base.
// An already compressed difference must not itself back another one.
// Optional: on the unchanged control, deduplicate lossless RGB against
// the earlier arc run. A fresh readback and exact byte match are required.
const reuse=!!(arc&&release===swung&&paired);
const storage=store(out,view==='desktop'||reuse||skin?paired:null,{reuseIdentical:reuse||skin});
const srv=await serve(pkg.files,'/'),errors=[],frames=[],browser=await launch();
const record={release,view,query,size,version:browser.version(),device:stereo?sha(iwer):null,
  row,commands:digest(commands),errors,frames,requests:srv.requests,files:storage.files};
console.log('PA walk',view,release.game,row.seed,row.shots,row.stats.metres);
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
  eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),query.tier,'live',row.seed]);
  record.title=await p.evaluate(title);eq(record.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  await p.evaluate('window.__reading=('+reading+');void 0');
  await p.evaluate(paPage,{commands:commands.slice(0,shots.ready),hz,size,seed:row.seed,stereo,hand,wall:release===mounted});
  if(trial)await attachHatch(p,script);
  const stop=k=>p.evaluate(k=>window.__court.stop(k),k);
  const step=n=>p.evaluate(n=>window.__court.advanceXR(n),n);
  async function photo(tag){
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
    const action=arc&&Object.keys(arcShots).find(name=>arcShots[name]===tag);
    const name=reuse&&action?action:tag;
    const base=low?'low':action?(reuse?'park':'take'):(view==='desktop'?null:'red');
    const {rgb,...im}=await storage.save(name,png,base);
    eq([im.width,im.height],[width,size.height]);eq(errors,[]);
    if(stereo)eq(obs.gl,[gl(rgb,size.height,0),gl(rgb,size.height,1)]);
    const f={tag,...obs,...im},s=f.state;
    eq([s.room,s.torch,s.tablet,s.job.code,s.views.length],['sculpture',true,tag==='clear','J9',stereo?2:1]);
    frames.push(f);
    if(trial){
      const u=await p.evaluate(tag=>window.__inset.sample(tag),tag);
      const angle=90*(s.xr?s.xr.travel[0]:Math.min(1,s.job.worked));
      assert(Math.abs(u.deg-angle)<.00001,'visible swing '+u.deg+' expected '+angle);
      eq([u.old,u.seen],[stereo?false:null,true]);
      console.log('HATCH',tag,u.deg,u.draws);
    }
    console.log(tag,s.k,s.t,s.job.worked,s.piece.colour,s.message,s.xr?.kinds??'flat',
      s.calls,'calls',s.programs,'programs',im.raw.slice(0,16));
    if(!stereo&&view==='quest')assert(s.calls<195,'Quest cost at '+tag);
    return f;
  }
  const head=m.data.rules.hand.eye;
  if(stereo){
    const s=shots.red-20;await stop(s);
    const b=await p.evaluate(()=>window.__court.state());
    record.entry=await p.evaluate(enterEyes,{height:head,pitch:b.pose[3],steps:20,dark:false});
    eq([record.entry.from,record.entry.to],[s,shots.red]);
    await installHand(p,head,hand==='right');
  }
  for(const tag of ['red','dim','ready']){
    if(!stereo)await stop(shots[tag]);
    else if(tag!=='red')await step(m.period);
    if(low)eq(await p.evaluate(()=>window.__game.clock().steps),shots[tag]);
    else{const f=await photo(tag);eq(f.state.k,shots[tag]);}
  }
  if(arc){
    // Keep the full miss, still grip, reversal and retake sequence from
    // the motion check. Sample the blink BEFORE either hand arrives.
    record.hand=hand;record.test=low?'dip':'arc';
    if(skin)await p.evaluate(observeSleeves);
    if(low)await p.evaluate(observeHold);
    record.path=await p.evaluate(grips,{hand,period:m.period});
    record.inputs=low?dip():swing();
    const targets=low?lowShots:arcShots;
    for(const action of record.inputs){
      const move=await p.evaluate(a=>window.__court.act(a),action);
      if(!Object.hasOwn(targets,action.tag))continue;
      const {state:s}=await photo(targets[action.tag]);
      eq([s.k,s.xr.worked,s.xr.grip],[move.k,move.worked,move.grip]);
      if(low)console.log('MEASURED GRIP',move.k,move.grip,move.held,move.grab,move.use,move.travel,move.worked);
      assert(s.calls<195);
    }
    if(skin){
      record.skin=await p.evaluate(()=>window.__court.skin);
      eq(record.skin.rows.length,low?65:37);
      if(low)record.counters=await p.evaluate(()=>window.__court.counters);
      console.log('CONTROLLERS',record.skin.rows.length,'samples,',record.skin.shapes.length,'distinct world meshes');
    }
  }else if(stereo){
    await p.evaluate(operate,{per:3,hand});
    record.rest=await p.evaluate(()=>window.__court.retake());
    await photo('take');
    record.travel=[];
    for(const [tag,work] of [['swing',.5],['half',1],['pull',1.5],['fixed',2]]){
      record.travel.push(await p.evaluate(w=>window.__court.travel(w),work));await photo(tag);
    }
    await p.evaluate(()=>window.__court.finish());await step(hz);await photo('green');
  }else{
    eq(await p.evaluate(()=>window.__game.source(null)),true);
    await p.keyboard.down('e');
    for(const [tag,k] of [['swing',shots.half-2*m.period],['half',shots.half],['pull',shots.half+2*m.period],['fixed',shots.fixed]]){
      await stop(k);await photo(tag);
    }
    await p.keyboard.up('e');await stop(shots.green);await photo('green');
    await p.keyboard.press('Tab');await stop(shots.clear);await photo('clear');
    await p.keyboard.press('Tab');await stop(shots.end);await photo('end');
  }
  record.history=await p.evaluate(()=>window.__court.history);
  if(trial)record.hatch=await p.evaluate(()=>window.__inset.trial);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',view,id,frames.length,'draws',Object.keys(record.files).length,'unique',
  record.requests.length,'requests',record.history.steps.length,'rules',sha(b));
