// R471: an ordinary walk to H20, then a trigger already down at the
// first XR pose. No stand(), no scripted light, no changes to the game.
// node tools/lib/grip-relay-live.mjs CHECKOUT SHA left|right out/work/VISIT
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,statfsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {route} from './mist-route.mjs';
import {reading} from './fault-route.mjs';
import {watch,begin} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {gl} from './xr-edge-pair.mjs';
import {stickReturn} from './comfort-release.mjs';

// Evaluated in the running page. Use the same points and source change
// as relay-hide, not the later, staged walk in the mist.
async function arrive({hand,k,height,hz}){
  const d=window.__court,g=window.__game,x=window.__gameXR,h=window.__headset;
  const r=d.renderers[0],check=d.check,pad=h.controllers[hand],inputs=d.history.inputs=[];
  const flat=tag=>({tag,state:d.state(),source:x.state().source,rules:g.night().player.flashlight});
  d.stop(k-1);check(g.source(null),'missing keyboard');
  const approach=flat('approach');
  d.stop(k);
  const inside=flat('inside');
  h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
  for(const side of ['left','right']){
    const c=h.controllers[side];
    c.position.set(side==='left'?-.22:.22,height-.30,-.33);
    c.quaternion.set(0,0,0,1);
  }
  x.hold(true,1);d.resumeXR();check(await x.enter(),'entry failed');
  const u=x.state(),entry={k:g.clock().steps,source:u.source,device:h.name,frame:u.counts.pictures};
  check(!d.calls&&u.presenting&&entry.k===k&&entry.frame===0,'unexpected pose before the hold');
  d.press=value=>{
    const b=pad.inputSource.gamepad.buttons[0],steps=g.clock().steps;
    check(!d.calls&&x.state().presenting&&b.value===1-value,'unexpected trigger state');
    pad.setButtonValueImmediate('trigger',value);
    check(b.pressed===!!value&&b.value===value,'trigger did not change');
    inputs.push([hand,value,steps,x.state().counts.pictures]);
  };
  d.press(1);
  d.draw=async({tag,n,photo})=>{
    const k=g.clock().steps,frame=x.state().counts.pictures;
    check(!d.calls&&x.state().presenting&&n>=0&&n<=hz,'not ready '+tag);
    x.hold(true,n||1);d.calls++;
    const [t,f,p]=await Promise.all([x.after(n),photo&&x.picture('image/png'),photo&&x.probe()]);
    for(const a of photo?[t,f.state,p.state]:[t]){
      check(a.counts.pictures===frame+1&&a.game.steps===k+n&&a.views===2&&a.wish.hands===2,'frame drift '+tag);
      check(a.presenting&&a.source==='VR sticks and hands'&&a.torch.on===t.torch.on,'unexpected state '+tag);
    }
    const down=[...r.xr.getSession().inputSources].map(q=>[q.handedness,q.gamepad.buttons[0].value]).sort();
    const eyes={views:t.views,frame:t.counts.pictures,source:t.source,light:t.settings.light,down,
      head:t.head,rig:t.rig,veil:t.veil,wish:t.wish.flashlight,torch:t.game.torch,beam:t.torch.on,
      rules:g.night().player.flashlight,grab:t.wish.grab,use:t.wish.use};
    return {tag,n,state:d.state(),eyes,...(photo?{gl:p.eyes,url:f.url}:{})};
  };
  d.home=({tag,steps,first})=>{
    const k=g.clock().steps;
    check(!d.calls&&!x.state().presenting,'still in VR');
    if(first){
      d.loops[0](d.flatTime=1);
      check(g.clock().steps===k&&g.clock().alpha===0,'flat origin drift');
    }
    d.loops[0](d.flatTime+=(steps+(first ? .25 : 0))*1000/hz);
    check(g.clock().steps===k+steps,'flat step drift');
    return flat(tag);
  };
  return {approach,inside,entry};
}

const eq=assert.deepEqual,[dir,id,hand,out,...extra]=process.argv.slice(2);
assert(!extra.length&&['left','right'].includes(hand));eq(dirname(resolve(out)),resolve('out/work'));
const {m,hide,release}=await route(dir,id),{hz,pkg,period}=m;
const k=hide.changes.find(x=>x[1]==='hidden')[0];
eq([release,k,hz,period,m.data.rules.stage.hide.lightOff],[stickReturn,1291,60,15,true]);
const size={width:1280,height:640},query={mode:'live',tier:'quest',seed:83,sound:0,...(hand==='left'?{xrlight:hand}:{})};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const room=statfsSync('.');assert(room.bavail*room.bsize>2117632*1024);
mkdirSync(out);
const archive=store(out),errors=[],frames=[],back=[],srv=await serve(pkg.files,'/'),browser=await launch();
const record={release,hand,query,size,version:browser.version(),iwer:sha(iwer),route:hide.stats.commands,
  errors,frames,back,requests:srv.requests,files:archive.files};
try{
  const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  await ctx.route('**/*',a=>{
    const r=a.request(),why=admit(r.url(),srv.origin,'/',r.method());
    if(!why)return a.continue();errors.push(why);return a.abort();
  });
  await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
  const p=await ctx.newPage();
  p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>errors.push(r.url()));
  p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
  await p.addInitScript(watch);
  await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
  const req=p.waitForResponse(srv.url+release.asset,{timeout:90000});
  eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
  record.served=sha(await(await req).body());eq(record.served,release.js);
  await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});await p.evaluate(()=>window.__game.ready);
  const info=await p.evaluate(()=>window.__game.info());record.card=info.gl.card;
  eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),'quest','live',83]);
  record.title=await p.evaluate(title);eq(record.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  await p.evaluate('window.__reading=('+reading+');void 0');
  await p.evaluate(begin,{commands:hide.commands,hz,size,fixture:null,old:false});
  Object.assign(record,await p.evaluate(arrive,{hand,k,height:m.data.rules.hand.eye,hz}));
  console.log('Joined',hand,record.entry);
  const draw=async(tag,n,photo=false)=>{
    const {url,...f}=await p.evaluate(v=>window.__court.draw(v),{tag,n,photo});
    const {eyes:e,state:s}=f;
    if(photo){
      const prefix='data:image/png;base64,';assert(url.startsWith(prefix));
      const {rgb,...im}=await archive.save(tag,Buffer.from(url.slice(prefix.length),'base64'),'held');
      eq([im.width,im.height],[size.width,size.height]);eq(f.gl,[gl(rgb,size.height,0),gl(rgb,size.height,1)]);
      Object.assign(f,im);
    }
    console.log(tag,s.k,s.t,e.down,e.wish,s.torch,e.beam,e.rules,e.veil.dark,f.raw??'');
    frames.push(f);eq(errors,[]);
  };
  await draw('joined',0);await draw('read',1);await draw('rule',period-1);
  await draw('held',period,true);
  await p.evaluate(()=>window.__court.press(0));await draw('up',0,true);
  await p.evaluate(()=>window.__court.press(1));await draw('pull',1);await draw('on',period-1,true);
  assert(await p.evaluate(()=>window.__gameXR.leave()));
  await p.waitForFunction(()=>!window.__gameXR.state().presenting&&window.__gameXR.state().source==='keyboard and mouse');
  for(const tag of ['return','off','lit']){
    if(tag!=='return')await p.keyboard.press('KeyF');
    const f=await p.evaluate(v=>window.__court.home(v),{tag,steps:period,first:tag==='return'});
    console.log(tag,f.state.k,f.state.t,f.state.torch,f.state.beam,f.rules);
    back.push(f);
  }
  record.history=await p.evaluate(()=>window.__court.history);await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
archive.add('session.json.gz',b);
console.log('Stored',hand,sha(b),record.history.inputs,record.requests.length,'requests');
