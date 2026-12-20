// R473 release controls. Replay physical inputs in the built game. No
// position setter, synthetic pickup, forced leave or injected game state.
// node tools/lib/held-fallback.mjs CHECKOUT GAME LIGHT OUT.json.gz [--cover]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {launch} from './harness.mjs';
import {admit,serve} from './static-night-package.mjs';
import {listenerReset,heldReturn,stickReturn,pins} from './comfort-release.mjs';
import {local} from './inset-saved.mjs';
import {sha,digest} from './locker-night.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {home} from './xr-door-route.mjs';
import {route} from './mist-route.mjs';
import {reading} from './fault-route.mjs';
import {watch,begin} from './mist-page.mjs';
import {replies} from './mist-check.mjs';
import {title} from './statue-light-frame.mjs';
import {gl} from './xr-edge-pair.mjs';
import {other} from './held-controls.mjs';

const eq=assert.deepEqual,sides=['left','right'],size={width:480,height:240};
const approach={left:'37fe029d4d1df25850ec0e77ed03cb6c468e4ebc69c194b520332e43a7b55d3b',
  right:'d9cb30df7d178ff380b31462a657b2f3aab1c06df5e9637d73b5b9190548dc9b'};

// A step of zero is one observed display with no body read. In particular
// an actual release on such a display must allow the very next pull.
function tape(cover,commands){
  const t=[];
  const at=(tag,n,press='',gap='',photo=false,walk=null)=>t.push({tag,n,press,gap,photo,walk});
  at('join',0);
  if(cover){
    at('read',1);at('rule',14);at('rest',15,'','',true);
    at('down',1,'trigger');at('gone',1,'trigger','gone');
    at('back',1,'trigger');at('waiting',16,'trigger','pose',true);
    at('up',0,'','pose');at('fresh',1,'trigger','pose');
    at('held',1,'trigger','pose');at('leaving',15);at('clear',60,'','',true);
  }else{
    at('title',60);at('start',0,'trigger');at('open',0);
    for(const [j,c] of commands.entries()){
      let n=c.count;
      while(n>60){at('part-'+j,60,'','',false,c);n-=60;}
      at(c.label==='ready'?'ready':'walk-'+j,n,'','',c.label==='ready',c);
    }
    at('gone',1,'squeeze','gone');at('back',1,'squeeze');
    at('waiting',3,'squeeze','',true);at('up',0);at('fresh',1,'squeeze');
    at('held',3,'squeeze');at('missing',1,'squeeze','gone');at('returns',1,'squeeze');
    at('blind',1,'','pose');at('still',6,'squeeze','',true);
    at('drop',1);at('clear',1,'','',true);
  }
  return t;
}

// Evaluated on the QA page. The only override for tracking is to make
// both poses of one input source unreadable. The gamepad stays present.
async function visit({cover,light,actions,home,height}){
  const d=window.__court,h=window.__headset,g=window.__game,x=window.__gameXR,r=d.renderers[0];
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const side=light==='left'?'right':'left',c=h.controllers[side];
  const rows=[],history=cover?d.history:{steps:[],phases:[],keys:[],moves:0};
  if(cover){
    d.stop(1290);check(g.source(null)&&d.state().phase==='entering','approach H20');
    d.stop(1291);check(d.state().phase==='hidden'&&d.state().hidden===19,'not inside H20');
  }else{
    g.onScreen(phase=>history.phases.push(phase));
    g.onSounds((_,__,s)=>history.steps.push(window.__reading(s)));
  }
  h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
  for(const hand of ['left','right']){
    const v=h.controllers[hand];v.position.set(...home[hand]);v.quaternion.set(0,0,0,1);
  }
  const proto=window.XRFrame.prototype,pose=proto.getPose;
  let mask=false,masked=0,ended=false,offset=null;
  proto.getPose=function(k,...args){
    if(mask&&(k===c.inputSource.gripSpace||k===c.inputSource.targetRaySpace)){masked++;return null;}
    return pose.call(this,k,...args);
  };
  x.hold(true,1);d.resumeXR();check(await x.enter(),'entry refused');
  const session=r.xr.getSession();session.addEventListener('end',()=>ended=true);
  for(const {tag,n,press,gap,photo,walk} of actions){
    const before=x.state().counts,j=masked;
    check(session===r.xr.getSession()&&!ended&&!d.calls,'session changed');
    mask=gap==='pose';
    if(c.connected!==(gap!=='gone'))c.connected=gap!=='gone';
    for(const key of ['trigger','squeeze'])c.setButtonValueImmediate(key,+(press===key));
    h.controllers.left.updateAxes('thumbstick',...(walk?.axes??[0,0]));
    h.controllers.left.setButtonValueImmediate('thumbstick',Number(!!walk?.click));
    h.controllers.right.updateAxes('thumbstick',walk?.turn??0,0);
    if(walk){
      c.position.set(...walk.pose[side].map((v,i)=>v-offset[i]));
      h.quaternion.set(Math.sin(walk.pitch/2),0,0,Math.cos(walk.pitch/2));
    }
    x.hold(true,n||1);d.calls++;
    const [s,img,probe]=await Promise.all([x.after(n),photo&&x.picture('image/png'),photo&&x.probe()]);
    check(!d.calls&&!ended&&s.presenting&&s.views===2&&s.source==='VR sticks and hands'&&
      s.settings.light===light&&s.counts.pictures===before.pictures+1&&s.counts.steps===before.steps+n&&
      !r.getContext().isContextLost(),'display '+tag);
    if(!offset&&!cover){
      offset=s.hands.inRig.left.map((v,i)=>v-home[side][i]);
      check(Math.hypot(...offset)<.2,'unrecognised grip');
    }
    if(photo)for(const q of [img.state,probe.state])
      check(q.counts.pictures===s.counts.pictures&&q.game.steps===s.game.steps&&
        q.game.holding===s.game.holding&&q.game.phase===s.game.phase,'picture '+tag);
    const sources=[...session.inputSources],pad=sources.find(p=>p.handedness===side)?.gamepad;
    const v=g.night(),thing=!cover&&s.phase==='night'?g.things():null;
    const o=thing?.makers[30],intent=n&&s.phase==='night'?s.intent:null;
    rows.push(structuredClone({tag,frame:s.counts.pictures,eyes:s.views,k:s.game.steps,reads:s.asked,
      screen:s.phase,starts:s.counts.started,seed:v.seed,room:v.player?.room??null,t:v.t,
      sources:sources.map(a=>a.handedness).sort(),buttons:pad?[pad.buttons[0].value,pad.buttons[1].value]:null,
      masked:masked-j,hand:s.hands.inRig.left,canTake:s.hands.canTake,wish:s.wish,game:s.game,
      intent,beam:s.torch.on,rules:v.player?.flashlight??null,
      shelf:o?{code:o.code,drawn:o.drawn,air:o.air,hand:thing.hand}:null,
      ...(photo?{gl:probe.eyes,url:img.url}:{})}));
  }
  return {device:h.name,side,offset,history,rows};
}

export function checkFallback(a,release,light,cover,pkg){
  const {commands,actions,rows,history}=a,side=other(light),seed=cover?83:425;
  eq([a.release,a.served,a.side,a.query,a.errors,a.device,a.size,a.cover],
    [release,release.js,side,{mode:'live',tier:'quest',seed,xrlight:light,sound:0},[],'Meta Quest 3',size,cover]);
  eq(a.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));replies(a.requests,{release,m:{pkg}});
  eq(history.phases,cover?['night']:['title','night']);eq(history.keys,[]);eq(history.moves,cover?1290:0);
  if(cover)eq(commands,[]);else eq(digest(commands),approach[side]);
  eq(actions,tape(cover,commands));eq(rows.map(r=>r.tag),actions.map(c=>c.tag));
  const by=Object.fromEntries(rows.map(f=>[f.tag,f]));eq(Object.keys(by).length,rows.length);
  const photos=[];let k=cover?1291:0;
  for(const [index,f] of rows.entries()){
    const {tag,n,press,gap,photo,walk}=actions[index],gone=gap==='gone',blind=gap==='pose';
    const night=cover||index>=2;
    if(night)k+=n;
    eq([f.frame,f.eyes,f.screen,f.k,f.masked,f.wish.hands,f.sources,f.buttons],
       [index+1,2,night?'night':'title',k,blind?2:0,gone||blind?1:2,gone?[light]:sides,
        gone?null:[+(press==='trigger'),+(press==='squeeze')]],tag+' physical input');
    eq(!!f.raw,photo);
    if(photo){
      assert(/^[0-9a-f]{64}$/.test(f.raw));eq(f.gl.map(x=>x.eye),sides);
      assert(f.gl.every(v=>v.width===size.height&&v.height===size.height&&v.mean>0),tag+' eyes');
      photos.push([tag,k,f.raw]);
    }
    if(!night)continue;
    eq([f.seed,f.room,f.game.tablet,f.game.crouch],[seed,cover?'paintings':'office',false,false],tag);
    if(walk&&!tag.startsWith('part-')){
      eq([k,f.game.pace],[walk.step,walk.pace]);
      assert(Math.hypot(f.game.x-walk.x,f.game.z-walk.z)<.0001,tag+' walk');
      assert(Math.hypot(...f.hand.map((v,j)=>v-walk.pose[side][j]))<.0001,tag+' reach');
    }
    if(cover){
      const phase=tag==='clear'?'free':tag==='leaving'?'exiting':'hidden';
      eq([f.game.phase,f.game.hidden,f.game.holding,f.wish.grab,f.game.torch,f.beam,f.rules],
        [phase,phase==='free'?-1:19,-1,false,tag==='join',tag==='join',index<2],tag+' cover');
      eq(f.wish.use,['down','fresh','held'].includes(tag),tag+' requested use');
      if(n)eq([!!f.intent.use,!!f.intent.grab,!!f.intent.throw],[tag==='fresh',false,false],tag+' actual use');
    }else{
      const held=['fresh','held','missing','returns','blind','still'].includes(tag);
      eq([f.starts,f.reads,f.game.phase,f.game.holding,f.game.torch,f.beam,f.shelf.code],
        [1,k,'free',held?30:-1,true,true,'N31'],tag+' shelf');
      if(['ready','back','waiting','up'].includes(tag))assert(f.canTake,tag+' not offered');
      if(k>=187)eq(f.wish.grab,held||tag==='back'||tag==='waiting',tag+' grip level');
      if(held&&!gone&&!blind)eq(f.shelf.hand?.carries,'N31',tag+' drawn carrier');
      if(n){
        eq([!!f.intent.use,!!f.intent.grab,f.intent.want??null,!!f.intent.throw],
          [false,tag==='fresh',tag==='fresh'?30:null,tag==='drop'],tag+' applied intent');
        if(tag==='drop')eq(f.intent.throw,{dir:[0,-1,0],speed:0});
      }
    }
  }
  eq(history.steps.map(v=>v[0]),Array.from({length:Math.ceil(k/15)},(_,i)=>15*i));
  if(cover){
    eq([by.waiting.k,by.up.k,by.fresh.k,by.clear.k],[1340,1340,1341,1417]);
    eq(history.steps.filter(q=>q[0]>=1290&&q[0]<=1320).map(q=>q[5]),[true,false,false]);
  }else eq([by.ready.k,by.waiting.k,by.up.k,by.fresh.k,by.drop.k],[187,192,192,193,206]);
  return {side,steps:k,displays:rows.length,rules:history.steps.length,photos,
    inputs:digest(actions),trace:digest(rows),history:digest(history)};
}

async function main(){
  const [dir,id,light,out,opt,...more]=process.argv.slice(2),cover=opt==='--cover';
  assert(!more.length&&(cover||opt===undefined)&&sides.includes(light));local(dir,out);
  const release=pins(id);assert([listenerReset,heldReturn,stickReturn].includes(release));
  const lab=cover?await route(dir,id):await setup(dir,release);
  const {m}=lab,{pkg,hz}=m,side=other(light),height=m.data.rules.hand.eye;
  const seed=cover?83:425,query={mode:'live',tier:'quest',seed,xrlight:light,sound:0};
  try{
    eq([pkg.summary.game,hz,height,m.period],[id,60,1.62,15]);
    let commands=[];
    if(cover)eq(lab.hide.changes.find(v=>v[1]==='hidden')[0],1291);
    else{
      const walk=drive(lab,{method:side,code:'N31',kind:'wall',quiet:false});eq(walk.query,query);
      commands=walk.commands.slice(0,walk.commands.findIndex(v=>v.label==='take'));
      eq(digest(commands),approach[side]);
    }
    const actions=tape(cover,commands),iwer=read('node_modules/iwer/build/iwer.min.js'),errors=[];
    eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
    const srv=await serve(pkg.files,'/'),browser=await launch();
    const a={release,cover,query,size,commands,actions,iwer:sha(iwer),version:browser.version(),errors,requests:srv.requests};
    try{
      const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
      await ctx.route('**/*',c=>{
        const q=c.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return c.continue();errors.push(why);return c.abort();
      });
      await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
      const p=await ctx.newPage();
      p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>errors.push(r.url()));
      p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
      await p.addInitScript(watch);
      await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      const js=p.waitForResponse(srv.url+release.asset,{timeout:90000});
      eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
      a.served=sha(await(await js).body());eq(a.served,release.js);
      await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});await p.evaluate(()=>window.__game.ready);
      const info=await p.evaluate(()=>window.__game.info());a.card=info.gl.card;
      eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),'quest','live',seed]);
      eq(await p.evaluate(title),[true,'statue',true,0]);
      await p.evaluate('window.__reading=('+reading+');void 0');
      if(cover){
        await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
        await p.evaluate(begin,{commands:lab.hide.commands,hz,size,fixture:null,old:false});
      }
      Object.assign(a,await p.evaluate(visit,{cover,light,actions,home,height}));await ctx.close();
    }finally{await browser.close();await srv.close();}
    for(const f of a.rows){
      if(f.url){
        assert(f.url.startsWith('data:image/png;base64,'));
        const png=Buffer.from(f.url.split(',')[1],'base64');delete f.url;
        const {data:rgb,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
        eq([info.width,info.height,info.channels],[size.width,size.height,3]);
        eq(f.gl,[gl(rgb,size.height,0),gl(rgb,size.height,1)]);f.raw=sha(rgb);
      }
      console.log(f.tag,f.k,f.screen,f.buttons,f.wish.grab,f.wish.use,f.game.phase,f.game.holding,
        f.intent?.use,f.intent?.grab,!!f.intent?.throw,f.canTake);
    }
    const raw=JSON.stringify(a)+'\n';write(out,gzipSync(raw,{level:9}),{flag:'wx'});
    const b=read(out);eq(gunzipSync(b).toString(),raw);
    const result=checkFallback(JSON.parse(raw),release,light,cover,pkg);
    console.log('FALLBACK PASS',cover?'H20':'N31',side,id,sha(b),JSON.stringify(result));
  }finally{if(cover)pkg.site.clean();else await lab.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await main();
