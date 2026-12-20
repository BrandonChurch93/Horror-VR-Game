// R477. One uninterrupted visit per flashlight hand to the compiled Play
// package. Local only. The observer and delivery checks follow held-live.
// node tools/lib/stick-live.mjs CHECKOUT GAME right|left OUT [CONTROL]
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {inspectBuild,pins,heldReturn} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha} from './locker-night.mjs';
import {launch} from './harness.mjs';
import {title} from './statue-light-frame.mjs';
import {watch} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {replies} from './mist-check.mjs';
import {gl} from './xr-edge-pair.mjs';
import {install,route,photos} from './stick-route.mjs';

const [dir,id,hand,out,control,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(['left','right'].includes(hand)&&!extra.length);
for(const k of [dir,out])eq(dirname(resolve(k)),resolve('out/work'));
const pkg=inspectBuild(dir),release=pins(id);eq(pkg.summary.game,id);
const {XR}=await pkg.site.load('src/xr/numbers.js'),{BODY_HZ}=await pkg.site.load('src/core/time.js');
const height=JSON.parse(pkg.site.read('config/rules.json')).hand.eye;
const wait=XR.words.startAfter*BODY_HZ;eq([BODY_HZ,wait,height],[60,60,1.62]);
const size={width:1280,height:640},query={mode:'live',tier:'quest',seed:83,sound:0,xrlight:hand};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
// A second run must supply its own frame. Only lossless, independently
// captured and byte-identical images may share space after verification.
if(control){
  eq(dirname(resolve(control)),resolve('out/work'));
  assert.notEqual(id,heldReturn.game);
  const a=JSON.parse(gunzipSync(read(control+'/session.json.gz'),{maxOutputLength:4e6}));
  eq([a.release,a.hand,a.query,a.size,a.actions,a.errors],
     [heldReturn,hand,query,size,route(hand,BODY_HZ),[]]);
}
mkdirSync(out);
const storage=store(out,control,{reuseIdentical:!!control}),srv=await serve(pkg.files,'/'),browser=await launch();
const frames=[],errors=[],record={release,query,hand,size,version:browser.version(),device:sha(iwer),
  errors,frames,requests:srv.requests,files:storage.files,actions:route(hand,BODY_HZ)};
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
  record.entry=await p.evaluate(install,{height,light:hand});
  console.log('ENTRY',record.entry,release.game,record.version,record.card);
  for(const action of record.actions){
    const {url,...f}=await p.evaluate(a=>window.__court.frame(a),action);
    console.log(f.tag,f.k,f.phase,[f.pads.left?.slice(1),f.pads.right?.slice(1)],f.masked,
      f.wish.pace,+f.wish.crouch,f.game.steps,f.game.pace,+f.game.crouch,
      [f.game.x,f.game.z,f.head.y,f.game.speed].map(t=>t.toFixed(4)).join(' '),f.player?.room);
    if(action.photo){
      const prefix='data:image/png;base64,';assert(url.startsWith(prefix));
      const base=photos[hand][0];
      const {rgb,...im}=await storage.save(f.tag,Buffer.from(url.slice(prefix.length),'base64'),base);
      eq([im.width,im.height],[1280,640]);eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
      Object.assign(f,im);
    }else eq(url,undefined);
    frames.push(f);eq(errors,[]);
  }
  record.history=await p.evaluate(()=>window.__court.history);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);replies(record.requests,{release,m:{pkg}});
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',hand,id,frames.length,'displays',frames.filter(f=>f.raw).length,'stereo pairs',
  record.requests.length,'requests',Object.keys(storage.files).length,'distinct',record.history.screen,
  record.history.rules.length,'rule callbacks',sha(b));
