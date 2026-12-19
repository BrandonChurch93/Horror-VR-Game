// node tools/lib/relay-live.mjs CHECKOUT FULL_SHA open|hide right|left OUT
// Same walked approach and ordinary alarm as the R452 visibility visits.
// No actor is put in view, no corrective press, no direct write to the light.
// The first intentional pull is AFTER the entire no-input comparison.
import q from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {reading} from './fault-route.mjs';
import {sha,digest} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {gl} from './xr-edge-pair.mjs';
import {route} from './mist-route.mjs';
import {watch,begin} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {observe} from './relay-page.mjs';
import {cased} from './comfort-release.mjs';

const [dir,id,kind,hand,out,...extra]=process.argv.slice(2),eq=q.deepEqual;
q(!extra.length&&['open','hide'].includes(kind)&&['left','right'].includes(hand));
eq(dirname(resolve(out)),resolve('out/work'));
const plan=await route(dir,id),{m,release,facts}=plan,{hz,pkg}=m,take=plan[kind];
eq([take.at,hz,m.period],[2251,60,15]);
const old=id===cased.game;
const query={mode:'live',tier:'quest',seed:83,sound:0,...(hand==='left'?{xrlight:hand}:{})};
const width=hand==='right'?1600:800,size={width,height:width/2};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const fixture={pose:take.pose,place:take.place,hide:take.hide};
mkdirSync(out);
const storage=store(out),srv=await serve(pkg.files,'/'),errors=[],frames=[],browser=await launch();
const record={release,kind,hand,query,fixture,size,version:browser.version(),device:sha(iwer),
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
  eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),'quest','live',83]);
  record.title=await p.evaluate(title);eq(record.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  await p.evaluate('window.__reading=('+reading+');void 0');
  await p.evaluate(begin,{commands:take.commands,hz,size,fixture,old:false});
  await p.evaluate(()=>window.__court.stop(2221));
  record.before=await p.evaluate(observe,{height:m.data.rules.hand.eye,pitch:take.pose[3],hand});
  eq([record.before.torch,record.before.beam,record.before.spot.on],[false,false,0]);
  console.log('BEFORE',id,kind,hand,record.before.phase,record.before.k,record.before.t,record.before.pose);
  const join=(held=false)=>p.evaluate(v=>window.__court.join(v),held);
  const draw=async(tag,steps,photo=false)=>{
    const {url,...f}=await p.evaluate(arg=>window.__court.draw(arg),{tag,steps,photo});
    const s=f.state,e=f.eyes;
    console.log(tag,s.k,s.t,e.trigger,e.wish,s.torch,e.beam,s.spot.on,e.rules,s.phase);
    eq([e.light,s.room,s.fx.haze,s.phase],[hand,'paintings',true,record.before.phase]);
    if(photo){
      const prefix='data:image/png;base64,';q(url.startsWith(prefix));
      const png=Buffer.from(url.slice(prefix.length),'base64');
      const {rgb,...im}=await storage.save(tag,png);
      eq([im.width,im.height],[width,width/2]);
      eq(f.gl,[gl(rgb,width/2,0),gl(rgb,width/2,1)]);
      Object.assign(f,im);console.log('RGB',tag,im.raw,f.gl.map(a=>a.mean));
    }
    frames.push(f);eq(errors,[]);return f;
  };
  record.entry=await join();console.log('ENTRY',record.entry);
  await draw('joined',0);await draw('first',1);await draw('second',1);
  await draw('rule',13);await draw('settled',15,true);
  if(!old){
    const flat=record.flat=[],back=record.back=[];
    const trigger=value=>p.evaluate(v=>window.__court.pull(v),value);
    const stick=value=>p.evaluate(v=>window.__court.walk(v),value);
    const leave=async()=>{
      q(await p.evaluate(()=>window.__gameXR.leave()));
      await p.waitForFunction(()=>{
        const s=window.__gameXR.state();
        return !s.presenting&&s.source==='keyboard and mouse';
      });
    };
    const keys=async(tag,first=false)=>{
      const r=await p.evaluate(a=>window.__court.flat(a),{tag,steps:15,first,hz});
      const s=r.state;
      console.log('FLAT',tag,s.k,s.t,s.torch,s.beam,s.spot.on,r.rules,s.phase);
      flat.push(r);eq(errors,[]);
    };
    // The emulator resets its pads between sessions. Re-establish a
    // held trigger before the first controller sample on both returns.
    await trigger(1);await draw('fresh',1);await draw('on',14,true);
    await leave();await keys('lit',true);
    back.push(await join(true));await draw('lit-again',0);await draw('lit-held',15);
    // A release lasting just one picture but NO body step must be enough.
    await trigger(0);await draw('lit-up',0);
    await trigger(1);await draw('switch-off',1);await draw('dark',14);
    await leave();await keys('unlit',true);
    back.push(await join(true));await draw('dark-again',0);await draw('dark-held',15);
    await trigger(0);await draw('dark-up',0);
    await trigger(1);await draw('switch-on',1);
    await trigger(0);await draw('steady',14);
    // Same left stick in both mappings. H20 must not eject or walk
    // the hidden guard; the approach in the open must allow real motion.
    await stick(-1);await draw('walk',15);await stick(0);await draw('stop',15);
    await leave();await keys('return',true);
    await p.keyboard.press('KeyF');await keys('F-off');
    await p.keyboard.press('KeyF');await keys('F-on');
  }
  record.history=await p.evaluate(()=>window.__court.history);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',kind,hand,id,frames.length,'draws',record.requests.length,'requests',record.history.steps.length,'rules',sha(b));
for(const [i,{state:s,eyes:e}] of frames.slice(0,5).entries()){
  const light=old&&i!==0;
  eq([e.trigger,e.wish,s.torch,e.torch,s.beam,e.beam,s.spot.on,e.rules],
     [0,old,light,light,light,light,+light,old&&i>=3]);
}
console.log(old?'REPRODUCED R470':'PRESERVED DARK',kind,hand);
