// node tools/lib/torch-live.mjs CHECKOUT SHA left|right OUT [--steady]
// R472. Night one, normal title and keyboard, then one continuous
// emulated session. No game-state setter, forced creature or hand warp.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {inspectBuild,pins,mounted} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha} from './locker-night.mjs';
import {launch} from './harness.mjs';
import {title} from './statue-light-frame.mjs';
import {watch} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {reading} from './fault-route.mjs';
import {gl} from './xr-edge-pair.mjs';
import {install,tape,steady} from './torch-return.mjs';

const [dir,id,hand,out,control,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(['left','right'].includes(hand)&&!extra.length);
if(control!==undefined)eq([control,id],['--steady',mounted.game]);
for(const key of [dir,out])eq(dirname(resolve(key)),resolve('out/work'));
const pkg=inspectBuild(dir),release=pins(id);
eq(pkg.summary.game,id);
const query={mode:'live',tier:'quest',seed:83,sound:0,...(hand==='left'?{xrlight:hand}:{})};
const size={width:1280,height:640},height=JSON.parse(pkg.site.read('config/rules.json')).hand.eye;
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
mkdirSync(out);
const storage=store(out),srv=await serve(pkg.files,'/'),browser=await launch();
const frames=[],errors=[],record={release,query,hand,size,version:browser.version(),device:sha(iwer),
  errors,frames,requests:srv.requests,files:storage.files,actions:control?steady():tape()};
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
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  await p.evaluate('window.__reading=('+reading+');void 0');
  record.entry=await p.evaluate(install,{height,hand});console.log('ENTRY',record.entry,hand,release.game);
  for(const action of record.actions){
    const {url,...f}=await p.evaluate(a=>window.__court.frame(a),action);
    console.log(f.tag,f.k,f.t,'pad',f.trigger,'hands',f.wish.hands,'wish/body/beam/rules',
      [f.wish.flashlight,f.game.torch,f.beam,f.rules].map(Number).join(''));
    if(action.photo){
      const prefix='data:image/png;base64,';assert(url.startsWith(prefix));
      const {rgb,...im}=await storage.save(f.tag,Buffer.from(url.slice(prefix.length),'base64'),'dark');
      eq([im.width,im.height],[1280,640]);eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
      Object.assign(f,im);
    }
    frames.push(f);eq(errors,[]);
  }
  record.history=await p.evaluate(()=>window.__court.counts);eq(record.history.sessions,1);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',hand,id,frames.length,'draws',record.requests.length,'requests',record.history.rules.length,'rules',sha(b));
