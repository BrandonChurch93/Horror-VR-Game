// node tools/lib/plug-live.mjs CHECKOUT left|right late|snap|arc OUT [REVISION [CONTROL_DIR]]
// R454. Live title, walk and XR input. Only read game state; drive IWER,
// not the player's body, the job, the level, or the drawing of its pieces.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {signalled,pulled,pins} from './comfort-release.mjs';
import {reading} from './fault-route.mjs';
import {plan} from './pa-check.mjs';
import {sha,digest} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {gl} from './xr-edge-pair.mjs';
import {watch,eyes,enterEyes} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {installHand} from '../xrfixdo.mjs';
import {paPage} from './pa-page.mjs';
import {grips,sequence} from './plug-path.mjs';
import {swing} from './arc-path.mjs';

const [dir,hand,test,out,id=signalled.game,original,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const release=pins(id);
assert(!extra.length&&['left','right'].includes(hand)&&['late','snap','arc'].includes(test));
if(test==='arc')assert(id!==signalled.game);
for(const path of [dir,out])eq(dirname(resolve(path)),resolve('out/work'));
const {m,row,commands}=await plan(dir,release),{hz,pkg,period}=m,{shots}=row;
eq([hz,period,row.seed,row.code],[60,15,54,'J9']);
const query={mode:'live',tier:'quest',seed:row.seed,sound:0,...(hand==='right'?{xrlight:'left'}:{})};
const size={width:1280,height:640};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
eq(sha(read('tools/xrfixdo.mjs')),sha(pkg.site.read('tools/xrfixdo.mjs')));
// For the same glove, the two earliest frames should be identical.
// Save a second copy only of changed bytes. All frames are still read
// from the new framebuffer, and all RGB hashes checked independently.
let reuseIdentical=false;
if(original){
  eq(dirname(resolve(original)),resolve('out/work'));
  const b=JSON.parse(gunzipSync(read(resolve(original,'session.json.gz'))));
  if(b.release.game===pulled.game){
    eq([b.test,b.hand,b.release,b.errors,b.query,b.size],[test,hand,pulled,[],query,size]);
    assert(id!==pulled.game);reuseIdentical=true;
  }else{
    assert(test!=='arc');
    eq([b.test,b.hand,b.release,b.errors,b.query,b.size],['late',hand,signalled,[],query,size]);
    eq(Object.values(b.files).filter(f=>!f.from).map(f=>f.path),['swing2.webp','open.webp']);
  }
}
mkdirSync(out);
const storage=store(out,original,{reuseIdentical}),srv=await serve(pkg.files,'/'),errors=[],frames=[],browser=await launch();
const record={release,hand,test,query,size,version:browser.version(),device:sha(iwer),
  row,commands:digest(commands),errors,frames,requests:srv.requests,files:storage.files};
console.log('Plug walk',test,hand,release.game,row.seed,row.shots,row.stats.metres);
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
  await p.evaluate(paPage,{commands:commands.slice(0,shots.ready),hz,size,seed:row.seed,stereo:true,hand});
  const from=shots.red-20;
  await p.evaluate(k=>window.__court.stop(k),from);
  const b=await p.evaluate(()=>window.__court.state());
  const height=m.data.rules.hand.eye;
  record.entry=await p.evaluate(enterEyes,{height,pitch:b.pose[3],steps:20,dark:false});
  eq([record.entry.from,record.entry.to],[from,shots.red]);
  await p.evaluate(n=>window.__court.advanceXR(n),shots.ready-shots.red);
  await installHand(p,height,hand==='right');
  record.path=await p.evaluate(grips,{hand,period});
  record.inputs=test==='arc'?swing():sequence(test);
  for(const action of record.inputs){
    const move=await p.evaluate(a=>window.__court.act(a),action);
    if(!action.photo)continue;
    const {url,...obs}=await p.evaluate(eyes),prefix='data:image/png;base64,';
    assert(url.startsWith(prefix));
    const {rgb,...im}=await storage.save(action.tag,Buffer.from(url.slice(prefix.length),'base64'),
      test==='arc'?'grip':'open');
    eq([im.width,im.height],[size.width,size.height]);eq(errors,[]);
    eq(obs.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
    const s=obs.state,x=s.xr;
    eq([s.room,s.torch,s.tablet,s.job.code,s.views.length],['sculpture',true,false,'J9',2]);
    eq([x.k,x.worked,x.grip],[move.k,move.worked,move.grip]);
    frames.push({tag:action.tag,...obs,...im});
    console.log(action.tag,x.k,s.t,x.worked,s.piece.colour,x.held,x.grab,x.grip.map(n=>+n.toFixed(5)),s.message,
      s.calls,'calls',s.programs,'programs',im.raw.slice(0,16));
  }
  record.history=await p.evaluate(()=>window.__court.history);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const bytes=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',bytes);
console.log('STORED',test,hand,id,frames.length,'draws',Object.keys(record.files).length,'unique',
  record.requests.length,'requests',record.history.steps.length,'rules',sha(bytes));
