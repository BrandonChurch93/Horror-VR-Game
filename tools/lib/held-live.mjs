// Real title, emulated controllers, production package and read-only
// game probes. No game source replacement or injected storage records.
// node tools/lib/held-live.mjs CHECKOUT GAME right|left OUT play|double|opposite [CONTROL]
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {inspectBuild,pins,listenerReset,heldReturn,stickReturn} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha} from './locker-night.mjs';
import {launch} from './harness.mjs';
import {title} from './statue-light-frame.mjs';
import {watch} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {replies} from './mist-check.mjs';
import {gl} from './xr-edge-pair.mjs';
import {installControls,controls} from './held-controls.mjs';

const [dir,id,hand,out,mode,control,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(['left','right'].includes(hand)&&!extra.length&&['play','double','opposite'].includes(mode));
for(const k of [dir,out])eq(dirname(resolve(k)),resolve('out/work'));
const pkg=inspectBuild(dir),release=pins(id);eq(pkg.summary.game,id);
const {XR}=await pkg.site.load('src/xr/numbers.js'),{BODY_HZ}=await pkg.site.load('src/core/time.js');
const height=JSON.parse(pkg.site.read('config/rules.json')).hand.eye;
const wait=XR.words.startAfter*BODY_HZ;eq([wait,height],[60,1.62]);
const size={width:1280,height:640},query={mode:'live',tier:'quest',seed:83,sound:0,xrlight:hand};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
// A second run must supply its own frame. Only lossless, independently
// captured and byte-identical images may share space after verification.
if(control){
  eq(dirname(resolve(control)),resolve('out/work'));
  // R477 is a regression check against the working R473 controls. Don't
  // treat the earlier broken trigger release as a suitable comparison.
  const expected=release===stickReturn?heldReturn:listenerReset;
  assert.notEqual(id,expected.game);
  const a=JSON.parse(gunzipSync(read(control+'/session.json.gz'),{maxOutputLength:2e6}));
  eq([a.release,a.served,a.hand,a.mode,a.query,a.size,a.actions,a.errors],
     [expected,expected.js,hand,mode,query,size,controls(hand,wait,mode),[]]);
}
mkdirSync(out);
const storage=store(out,control,{reuseIdentical:!!control}),srv=await serve(pkg.files,'/'),browser=await launch();
const frames=[],errors=[],record={release,query,hand,size,version:browser.version(),device:sha(iwer),
  errors,frames,requests:srv.requests,files:storage.files,actions:controls(hand,wait,mode),mode};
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
  await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
  p.on('pageerror',e=>{errors.push(String(e));console.log(String(e));});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text());}});
  p.on('requestfailed',r=>errors.push([r.url(),r.failure()?.errorText]));
  const js=p.waitForResponse(srv.url+release.asset,{timeout:90000});
  eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
  record.served=sha(await(await js).body());eq(record.served,release.js);
  await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});await p.evaluate(()=>window.__game.ready);
  const info=await p.evaluate(()=>window.__game.info());record.card=info.gl.card;
  eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),'quest','live',83]);
  record.title=await p.evaluate(title);eq(record.title,[true,'statue',true,0]);
  record.entry=await p.evaluate(installControls,{height,light:hand});
  console.log('ENTRY',record.entry,release.game,record.version,record.card);
  for(const action of record.actions){
    const {url,...f}=await p.evaluate(a=>window.__court.frame(a),action);
    console.log(f.tag,f.k,f.phase,f.pads[action.side],f.settings.open,f.settings.active,f.settings.writes,
      f.game.steps, [f.wish.tablet,f.game.tablet,f.tab.visible].map(Number).join(''),f.tab.shown,f.tab.tile);
    if(action.photo){
      const prefix='data:image/png;base64,';assert(url.startsWith(prefix));
      const base=mode!=='play'?'select':f.phase==='title'?'leftward':'tab-plain-first';
      const {rgb,...im}=await storage.save(f.tag,Buffer.from(url.slice(prefix.length),'base64'),base);
      eq([im.width,im.height],[1280,640]);eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
      Object.assign(f,im);
    }else eq(url,undefined);
    frames.push(f);eq(errors,[]);
  }
  record.history=await p.evaluate(()=>({screen:window.__court.screen,inks:window.__court.inks}));
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);replies(record.requests,{release,m:{pkg}});
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',hand,id,frames.length,'draws',frames.filter(f=>f.raw).length,'eye pairs',
  record.requests.length,'requests',Object.keys(storage.files).length,'distinct',record.history.screen,sha(b));
