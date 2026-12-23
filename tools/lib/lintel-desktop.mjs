// R602. Walk to H14 on desktop and leave by the same entrance. Both
// packages have the same thin slat. The changed XR code should have no
// effect on the keyboard, prompt, camera or the desktop picture.
// node tools/lib/lintel-desktop.mjs plan|capture|read [out/work/NEW]
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync as write,realpathSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import sharp from 'sharp';
import {makeBody} from '../../src/game/body.js';
import {makeKeyboardMouse} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {hash,sha,hz,per,world,rules,map,nav,sim} from './listener-walk.mjs';
import {atBody} from './locker-night.mjs';
import {sample} from './patrol-trip.mjs';
import {framesCtx} from '../play-lib.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {room,changed,stockIntact} from './slat-live.mjs';
import {copies,control} from './lintel-live.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,query={mode:'live',tier:'desktop',sound:0,seed:29};
const [op,out,...args]=process.argv.slice(2);
eq(args,[]);assert(op==='plan'?!out:['capture','read'].includes(op)&&out);
const size={width:960,height:540},mx=820,my=260;
const down=code=>['keydown',code],up=code=>['keyup',code],w='KeyW',e='KeyE',f='KeyF';
// Apply each event AFTER its row. These are page inputs, not world
// coordinates. The first E and second E are distinct physical presses.
const stops=[
  [0,'office',[down(f),up(f),down(w)]],
  [14,'walk',[up(w),['mousemove',-699,0]]],
  [15,'offer',[down(e)],true],
  [16,'use',[up(e)]],
  [17,'enter'],
  [24,'shelter',[],true],
  [26,'leave',[down(e)]],
  [27,'push',[up(e)]],
  [28,'exit'],
  [32,'free',[],true],
  [35,'settled',[],true]
].map(([rule,id,events=[],picture=false])=>({id,rule,k:atBody(rule),events,picture}));
const finite=(a,b,tag)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-8,tag+' '+a+' '+b);
const serial=x=>JSON.parse(JSON.stringify(x));
function plan(){
  eq([hz,per],[60,15]);
  const canvas={requestPointerLock(){},addEventListener(){}},hooks={},beats=[],frames=[],edges=[];
  assert(!globalThis.document&&!globalThis.addEventListener);
  try{
    globalThis.addEventListener=(k,fn)=>(hooks[k]??=[]).push(fn);
    globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    const body=makeBody({nav,map,rules,free:new Uint8Array(read('data/free.u8')),sight:world.sight});
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,turn:()=>rules.stage.hide.turn,
      lightOff:()=>rules.stage.hide.lightOff,seconds:()=>rules.player.hideEnter}});
    const s=openSession({map,nav,rules,sim,seed:query.seed,body,source}),b=body.state;
    s.onStep((sounds,events)=>beats.push(serial({...sample(s),sounds,events})));
    for(const {id,rule,k,events} of stops){
      while(b.steps<k){
        const last=b.phase,prior=b.steps,a=b.x,z=b.z;
        s.step();assert(!s.over&&b.steps===prior+1);
        if(last!==b.phase)edges.push([b.steps,b.phase]);
        if(b.phase==='free')assert(body.ok(b.x,b.z));else eq(b.hidden,13);
        if(b.steps<=atBody(14))finite(Math.hypot(b.x-a,b.z-z),rules.player.walk/hz,'walk');
        if(b.steps>1)eq([b.torch,b.tablet],[false,false]);
      }
      const q=serial(sample(s));eq([q.rule,q.pose[0]],[rule,k]);frames.push(q);
      console.log('Keyboard',id,...q.pose.slice(0,7),q.room,q.prompt);
      for(const [name,value,y] of events){
        assert(hooks[name]?.length);
        for(const fn of hooks[name])fn(name==='mousemove'?{movementX:value,movementY:y,buttons:0}:
          {code:value,repeat:false,preventDefault(){}});
      }
    }
    eq(edges.map(r=>r[1]),['entering','hidden','exiting','free']);
    const get=id=>frames[stops.findIndex(t=>t.id===id)];
    assert(get('offer').prompt.includes('The crate the bronze came in'));
    for(const key of ['shelter','leave']){
      const q=get(key);eq(q.pose.slice(1,3),[16.2,39]);eq(q.pose[5],'hidden');assert(q.prompt.includes('get out'));
    }
    for(const key of ['free','settled'])eq(get(key).pose.slice(1,3),[16.2,37.65]);
    return {stops,edges,frames,beats};
  }finally{delete globalThis.document;delete globalThis.addEventListener;}
}
const ref=plan(),inputs=hash(stops),route=hash(ref);
console.log('Desktop tape',inputs,route,JSON.stringify(ref.edges));
// Capture exactly the observations in patrol-trip.sample in each page.
function monitor(take){
  const g=window.__game,f=window.__frames;
  const cams=f.scenes.flatMap(s=>s.children.filter(c=>c.isCamera)).filter(c=>c.children.some(m=>m.name==='tablet'));
  if(cams.length!==1)throw Error('main camera count: '+cams.length);
  const t=window.__walk={keys:[],beats:[],phases:[],loss:0,eye:()=>cams[0].position.toArray(),take:()=>t.session?take(t.session):null};
  document.getElementById('view').addEventListener('webglcontextlost',()=>t.loss++);
  g.onScreen(p=>t.phases.push(p));
  g.holdAt(0);
  for(const type of ['keydown','keyup','mousemove'])addEventListener(type,e=>{
    if(g.night().phase!=='night'||e.code==='Enter')return;
    t.keys.push({k:t.session?.body.state.steps??0,event:type==='mousemove'?[type,e.movementX,e.movementY]:[type,e.code],
      locked:g.mouse().locked,trusted:e.isTrusted,repeat:!!e.repeat});
  },true);
  g.onSounds((sounds,events,s)=>{t.session=s;t.beats.push(structuredClone({...take(s),sounds,events}));});
}
// As in office-keys-live.mjs: drive only the animation timestamp.
// The live clock runs all body steps. Only at a hold is the frame seed
// independent of the amount of time that the title screen was open.
function settle({rule,k}){
  const g=window.__game,f=window.__frames,t=window.__walk;
  g.holdAt(rule);f.inc=.75;
  return new Promise((done,no)=>{
    let waits=0;
    function next(){
      const n=g.night(),step=t.session?.body.state.steps??0;
      if(++waits>40||n.phase!=='night'||!g.mouse().locked||step>k||n.seed!==29||n.night!==1||n.brain||g.speed()!==1)
        return no(Error('wrong playback at '+rule));
      if(n.step<rule)return requestAnimationFrame(next);
      f.inc=0;
      if(n.step!==rule||step!==k||g.clock().alpha!==0)return no(Error('not held at '+k));
      done({sample:t.take(),eye:t.eye(),player:n.player,utterance:g.screen().prompt,clock:g.clock().steps,phase:n.phase});
    }
    requestAnimationFrame(next);
  });
}
async function visit(browser,build,tag){
  const {files,summary,site}=build,srv=await serve(files,'/'),requests=srv.requests;
  const failed=[],blocked=[],scripts=[],models=[],shots=[],frames=[];
  let page;
  try{
    const launchPage=framesCtx({browser:{newPage:async opts=>{
      page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push(r.failure()?.errorText));
      page.on('response',r=>{
        if(r.url()===srv.url+site.asset)scripts.push(r);
        if(r.url()===srv.url+room)models.push(r);
      });
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();blocked.push(why);return r.abort();
      });
      await page.routeWebSocket('**/*',r=>{blocked.push('socket');return r.close();});
      return page;
    }}}).browser;
    const {info,errors}=await openGame(launchPage,srv.url,query,size);
    eq([info.commit,info.mode,info.tier,info.seed,models.length,scripts.length],
      [summary.game.slice(0,7),'live','desktop',query.seed,1,1]);
    eq([sha(await models[0].body()),sha(await scripts[0].body())],[changed,summary.js]);
    assert(info.gl.card.includes('SwiftShader'));
    await page.waitForFunction(()=>window.__game.screen().starts.key);
    let x=mx,y=my;await page.mouse.move(x,y);
    await page.evaluate('('+monitor.toString()+')('+sample.toString()+')');
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night().phase==='night'&&window.__game.mouse().locked,null,{timeout:90000});
    for(const stop of stops){
      const row=await page.evaluate(settle,stop);frames.push(row);
      console.log(tag,stop.id,row.sample?.pose[0]??0,row.sample?.pose[5]??row.phase,row.utterance);
      if(stop.picture){
        const b=await page.screenshot({type:'png',timeout:60000});
        const name=tag+'-'+stop.id+'.png';
        space(b.length);write(join(out,name),b,{flag:'wx'});
        shots.push({name,id:stop.id,sha:sha(b)});
      }
      for(const [type,a,b] of stop.events){
        if(type==='mousemove')await page.mouse.move(x+=a,y+=b);
        else if(type==='keydown')await page.keyboard.down(a);
        else await page.keyboard.up(a);
      }
    }
    const trace=await page.evaluate(()=>{const {beats,keys,phases,loss}=window.__walk;return {beats,keys,phases,loss};});
    for(const r of requests)eq([r.method,r.status,r.hash],['GET',200,files.get(r.key).hash]);
    const rec={tag,inputs,route,summary,version:browser.version(),card:info.gl.card,
      requests,errors,failed,blocked,frames,shots,...trace};
    const b=Buffer.from(JSON.stringify(rec));space(b.length);write(join(out,tag+'.json'),b,{flag:'wx'});
    console.log('Recorded',tag,sha(b),requests.length,errors,failed,blocked);
  }finally{await page?.close();await srv.close();}
}
function verify(r){
  eq([r.inputs,r.route,r.errors,r.failed,r.blocked,r.summary.copy.changed],[inputs,route,[],[],[],changed]);
  eq([r.phases,r.loss],[['title','night'],0]);
  eq(r.requests.filter(a=>a.key===room).map(a=>a.hash),[changed]);
  eq(r.requests.filter(a=>a.key===r.summary.asset).map(a=>a.hash),[r.summary.js]);
  eq(r.keys,stops.flatMap(t=>t.events.map(event=>({k:t.k,event,locked:true,trusted:true,repeat:false}))));
  eq([r.frames.length,r.beats.length],[ref.frames.length,ref.beats.length]);
  const norm=q=>({
    ...q,pose:q.pose.map(v=>typeof v==='number'?+v.toFixed(8):v),drawn:q.drawn.map(v=>+v.toFixed(8))
  });
  for(const [i,x] of r.frames.entries()){
    const q=ref.frames[i];
    if(i)eq(norm(x.sample),norm(q),stops[i].id);
    else eq([x.sample,x.player.x,x.player.z,x.player.room],[null,map.start.x,map.start.y,'office']);
    eq(x.eye.length,3);
    x.eye.forEach((v,k)=>finite(v,q.drawn[k],stops[i].id+' camera'));
    eq([x.clock-r.frames[0].clock,x.phase,x.utterance],[stops[i].k,'night',q.prompt]);
  }
  for(const [i,x] of r.beats.entries())eq(norm(x),norm(ref.beats[i]),'beat '+i);
  eq(r.shots.map(s=>[s.name,s.id]),stops.filter(s=>s.picture).map(s=>[r.tag+'-'+s.id+'.png',s.id]));
  return {...r,summary:undefined,tag:undefined,requests:r.requests.filter(q=>q.key!=='index.html'&&q.key!==r.summary.asset)
    .map(q=>JSON.stringify(q)).sort(),shots:undefined,frames:r.frames.map(q=>({...q,clock:q.clock-r.frames[0].clock}))};
}
async function report(){
  const pair=['before','after'].map(tag=>JSON.parse(read(join(out,tag+'.json'))));
  const [a,b]=pair,ledger=pair.map(verify);
  eq([a.tag,b.tag,a.summary.manifest,b.summary.control],['before','after',control,control]);
  assert(a.summary.js!==b.summary.js);eq(ledger[0],ledger[1]);
  const rgb=[];
  for(const [i,row] of a.shots.entries()){
    const both=await Promise.all([row,b.shots[i]].map(async s=>{
      const data=read(join(out,s.name));eq(sha(data),s.sha);
      const {info,data:bytes}=await sharp(data).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[size.width,size.height,3]);return bytes;
    }));
    assert(both[0].equals(both[1]),'desktop RGB differs at '+row.id);rgb.push([row.id,sha(both[0])]);
  }
  console.log('Desktop matched',JSON.stringify({route,manifest:b.summary.manifest,version:b.version,keys:b.keys.length,
    beats:b.beats.length,frames:b.frames.length,steps:b.frames.at(-1).sample.pose[0],requests:pair.map(v=>v.requests.length),
    edges:ref.edges,trace:hash(ledger[0]),rgb}));
}
if(op!=='plan'){
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  if(op==='capture'){
    const pid=/lead pid (\d+); \d+webDesk\w* /.exec(read('out/work/slot.lock/who.txt','utf8'))?.[1];
    assert(pid);process.kill(+pid,0);assert(!existsSync(out));space(8*1024*1024);
    const {base,trial}=await copies();mkdirSync(out);
    const browser=await launch();
    try{await visit(browser,base,'before');await visit(browser,trial,'after');}
    finally{await browser.close();trial.site.clean();}
  }
  eq(realpathSync(out),resolve(out));await report();stockIntact();
  // openGame has a 90 second fallback timer after a successful load.
  if(op==='capture')process.exit(0);
}
