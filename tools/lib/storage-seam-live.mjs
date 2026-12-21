// R546–548. Guard walks from the office. After the approach, use real key
// events OR the emulated controllers. Never move a character or edit focus.
// node tools/lib/storage-seam-live.mjs original|release.json out/work/NEW left:2 ...
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,existsSync,statfsSync,writeFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {original,museum,walk,edge,target} from './storage-seam-plan.mjs';
import {walkIn} from './storage-cover-page.mjs';
import {serve,admit} from './static-night-package.mjs';
import {launch} from './harness.mjs';
import {sha} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {watch,enterEyes} from './mist-page.mjs';
import {installHand} from '../xrfixdo.mjs';
import {driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,[which,out,...visits]=process.argv.slice(2);
const old=which==='original',release=old?original:JSON.parse(read(which));
eq(dirname(resolve(out)),resolve('out/work'));
assert(existsSync('out/work/slot.lock/who.txt')&&!existsSync(out)&&visits.length);
const {files,summary,m}=await museum(release);
const iwer=read('node_modules/iwer/build/iwer.min.js');eq(sha(iwer),driver);
const near=(a,b)=>assert(a.length===b.length&&Math.hypot(...a.map((x,i)=>x-b[i]))<.0005);
const srv=await serve(files,'/');
let browser;
function controls({hand,hz}){
  const d=window.__court,g=window.__game,X=window.__gameXR,H=window.__headset;
  const {check}=d,xr=hand!=='keys';
  const other=hand==='right'?'left':'right';
  const grab=()=>H.controllers[hand],lamp=()=>H.controllers[other];
  const raw=c=>({xyz:[c.position.x,c.position.y,c.position.z],
    buttons:c.inputSource.gamepad.buttons.map(b=>b.value)});
  const state=()=>{
    const b=d.session.body.state,n=g.night(),u=g.screen();
    check(!d.renderers[0].getContext().isContextLost()&&n.phase==='night'&&g.clock().steps===b.steps,'lost night');
    const a={step:b.steps,phase:b.phase,t:n.t,pose:[b.x,b.z,b.yaw,b.pitch,b.eye],
      focus:b.focus?.o?.code,open:b.focus?.open,torch:b.torch,hidden:n.player.hidden,
      gettingIn:n.player.gettingIn,held:b.holding,prompt:b.prompt,said:b.said,screen:u.prompt};
    if(!xr)return a;
    const s=X.state(),w=s.way,bar=d.scene.getObjectByName('way edge');
    check(s.presenting&&s.views===2&&s.wish.hands===2&&s.source==='VR sticks and hands'&&
      s.seen.now==='visible'&&s.tier==='quest'&&s.game.steps===a.step,'lost eyes');
    return {...a,light:s.settings.light,lightRaw:raw(lamp()),handRaw:raw(grab()),grip:s.fix.hand?.grip,
      way:{cur:w.cur,drawn:w.drawn,near:w.near,pulses:w.pulses,last:w.last},
      words:s.words.prompt,lines:s.words.promptLines,inside:s.words.prompt?X.promptIn():null,
      cut:s.veil.cut,dark:s.veil.dark,beam:s.torch.on,heading:s.head,rig:s.rig,
      marker:bar.visible?[bar.position.toArray(),bar.scale.toArray()]:null};
  };
  d.state=state;
  if(xr){
    const next=X.after;
    X.after=async n=>{
      const step=g.clock().steps;
      X.hold(true,n||1);d.calls++;const result=await next(n);
      check(g.clock().steps===step+n,'emulator drift');
      return result;
    };
  }
  d.act=async ({tag,count,reach,squeeze,light,look})=>{
    if(xr){
      if(look!==undefined)H.quaternion.set(Math.sin(look/2),0,0,Math.cos(look/2));
      if(reach)await window.__fx.hand('grip',...reach);
      if(squeeze!==undefined)grab().setButtonValueImmediate('squeeze',squeeze);
      if(light!==undefined)lamp().setButtonValueImmediate('trigger',light);
    }
    while(count>0){
      const n=Math.min(55,count),to=g.clock().steps+n;
      if(xr)await X.after(n);
      else d.loops[0](d.now=1000+(to+.5)*1000/hz);
      check(g.clock().steps===to,'skipped '+tag);count-=n;
    }
    const packet={tag,...state()};
    d.history.packets.push(structuredClone(packet));return packet;
  };
  d.photo=async ()=>{
    const before=JSON.stringify(state());d.calls++;
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    check(f.state.counts.pictures===p.state.counts.pictures&&before===JSON.stringify(state()),'capture advanced play');
    return {url:f.url,gl:p.eyes};
  };
}
async function visit(name){
  assert(/^(keys|left|right):[12]$/.test(name));
  const [hand,s]=name.split(':'),seed=+s,over=hand==='right',xr=hand!=='keys';
  const {keys,plan}=walk(m,seed),{hz,period,open}=plan;
  eq(open,seed===2);
  const size={width:1280,height:xr?640:720};
  const query={mode:'live',tier:xr?'quest':'desktop',seed,sound:0,...(over?{xrlight:'left'}:{})};
  const path=join(out,hand+s);mkdirSync(path);
  function save(file,b){
    const st=statfsSync('.');
    assert(st.bavail*st.bsize-b.length>2101248*1024);
    writeFileSync(join(path,file),b,{flag:'wx',flush:true});
  }
  const errors=[],shots=[],actions=[],first=srv.requests.length;
  const log={summary,plan,driver:xr?driver:null,query,hand,size,errors,shots,actions,browser:browser.version()};
  const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  await ctx.route('**/*',r=>{
    const q=r.request(),fail=admit(q.url(),srv.origin,'/',q.method());
    if(!fail)return r.continue();
    errors.push(fail);return r.abort();
  });
  await ctx.routeWebSocket('**/*',s=>{errors.push('unexpected socket');return s.close();});
  const p=await ctx.newPage();
  let row;
  const act=async (tag,count=1,extra={})=>{
    const a={tag,count,...extra};actions.push(a);
    row=await p.evaluate(a=>window.__court.act(a),a);
    console.log(name,tag,row.step,row.t,row.phase,row.way?.pulses,row.words??row.prompt);
  };
  const photo=async label=>{
    const shot={label,tag:row.tag,step:row.step};
    if(xr){
      shot.frames=[await p.evaluate(()=>window.__court.photo())];
      await store(shot,save,size.height);
    }else{
      const png=await p.screenshot({type:'png',timeout:90000});
      const im=sharp(png),meta=await im.metadata();
      eq([meta.width,meta.height],[size.width,size.height]);
      const rgb=await im.removeAlpha().raw().toBuffer(),b=await sharp(png).webp({lossless:true}).toBuffer();
      eq(sha(rgb),sha(await sharp(b).removeAlpha().raw().toBuffer()));
      shot.image={raw:sha(png),rgb:sha(rgb),webp:sha(b)};save(label+'.webp',b);
    }
    eq({tag:row.tag,...await p.evaluate(()=>window.__court.state())},row,'state drift during '+label);
    shots.push(shot);
  };
  const hit=async (tag,pressed)=>{
    if(!xr)await p.keyboard[pressed?'down':'up']('e');
    await act(tag,1,xr?{squeeze:+pressed}:{});
  };
  try{
    await p.addInitScript(watch);
    if(xr)await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
    p.on('pageerror',e=>{errors.push(String(e));console.error(String(e));});
    p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.error(e.text());}});
    p.on('requestfailed',r=>errors.push([new URL(r.url()).pathname,r.failure()?.errorText]));
    const js=p.waitForResponse(srv.url+summary.asset,{timeout:90000});
    eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
    eq(sha(await (await js).body()),summary.js);
    await p.waitForFunction(()=>!!window.__game,null,{timeout:90000});await p.evaluate(()=>window.__game.ready);
    const info=await p.evaluate(()=>window.__game.info());log.card=info.gl.card;
    eq([info.commit,info.tier,info.mode,info.seed],[summary.game.slice(0,7),query.tier,'live',seed]);
    assert(log.card.includes('SwiftShader'));
    log.title=await p.evaluate(title);eq(log.title,[true,'statue',true,0]);
    await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
    console.log('START',name,summary.manifest,log.card,plan.start);
    const b=log.flat=await p.evaluate(walkIn,{keys,plan,size});
    eq([b.step,b.torch,b.tablet],[plan.start,true,false]);near(b.pose.slice(0,2),target);
    if(xr){
      log.entry=await p.evaluate(enterEyes,{height:plan.eye,pitch:b.pose[3],steps:20,dark:false});
      eq([log.entry.from,log.entry.to],[plan.start,plan.start+20]);
      await installHand(p,plan.eye,over);
    }else eq(await p.evaluate(()=>window.__game.source(null)),true);
    await p.evaluate(controls,{hand,hz});
    await act('look',period);
    eq([row.focus,row.open,row.phase,row.torch],['H4',open,'free',true]);
    if(xr){
      eq([row.light,row.way.cur?.kind,row.way.cur?.open,row.way.cur?.rest,row.way.pulses],
        [over?'left':'right','take',open,edge,0]);
      eq(row.marker[0],edge);
      if(old)eq([row.way.cur.given,row.way.cur.upright],[false,false]);
    }else eq(row.prompt,plan.prompt);
    await photo('lit');
    if(!xr)await p.keyboard.press('f');
    await act('off',1,{light:1});await act('dark',period,{light:0});
    eq(row.torch,false);await photo('dark');
    if(!xr)await p.keyboard.press('f');
    await act('on',1,{light:1});await act('again',period,{light:0});eq(row.torch,true);
    if(xr){
      await act('outside',1,{reach:[edge[0],edge[1]-.141,edge[2]]});
      eq(row.way.near,false);await hit('miss',true);eq(row.way.pulses,0);
      await act('closed',1,{reach:edge});eq([row.way.pulses,row.way.near],[0,true]);
      await hit('relax',false);near(row.grip,edge);await photo('touch');
    }
    // Put the press early in a rules interval. The game, not the display,
    // must consume the request on the next rule and only once.
    await act('ready',period+2-row.step%period);
    await hit('press',true);eq(row.phase,'free');if(xr)eq(row.way.pulses,1);
    await act('pending',period-row.step%period);eq(row.phase,'free');await photo('press');
    await act('rule');
    eq(row.phase,open?'entering':'free');
    if(open){
      await act('inside',2*hz,xr?{look:0}:{});
      eq([row.phase,row.hidden],['hidden','H4']);
      await photo('hidden');
      if(xr)await act('inside-handle',1,{reach:row.way.cur.rest});
      await act('held',hz);
      eq([row.phase,row.hidden],['hidden','H4']);if(xr)eq(row.way.pulses,1);
      await hit('release',false);await act('released',period);
      await hit('fresh',true);if(xr)eq(row.way.pulses,2);
      await hit('open-hand',false);await act('back',2*hz);
      eq([row.phase,row.hidden],['free',null]);near(row.pose.slice(0,2),[28.4,2.75]);await photo('back');
    }else{
      await act('refused',hz);eq(row.phase,'free');near(row.pose.slice(0,2),target);
      assert(row.prompt.includes('boarded off')||row.said.includes('boarded off'));
      await hit('release',false);if(xr)eq(row.way.pulses,1);
    }
    log.history=await p.evaluate(()=>window.__court.history);
    eq(log.history.moves,plan.start);eq(errors,[]);
    log.requests=srv.requests.slice(first);
    for(const x of log.requests)eq([x.method,x.status,x.hash],['GET',200,files.get(x.key).hash]);
    assert(log.requests.some(x=>x.key.endsWith('/storage.glb')));
    log.completed=true;
  }finally{
    if(!log.history)log.history=await p.evaluate(()=>window.__court.history).catch(()=>null);
    await ctx.close();
    const z=gzipSync(JSON.stringify(log)+'\n');
    save('record.json.gz',z);console.log('RECORD',name,!!log.completed,shots.length,sha(z),JSON.stringify(errors));
  }
}
try{
  browser=await launch();mkdirSync(out);
  for(const v of visits)await visit(v);
}finally{await browser?.close();await srv.close();}
