// Lead 943. Paired views of ordinary seeded visits, with the real night,
// deliveries to the sound listener, and the GL probes from each picture.
// No rule override, placed walker, test door, event injection or clock seek.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit,entry} from './static-night-package.mjs';
import {game,js,sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {doorLab,drive,visits,home} from './xr-door-route.mjs';

const eq=assert.deepEqual;
export const eye=640;
export const frames={
  hall:['open','closed','outside','first','swing','wide','return','running','through','behind'],
  workshop:['open','closed','first','swing','wide','shut','running','through','behind'],
  antiquities:['closed','first','wide','through'],dock:['closed','first','wide','through']
};

async function play({test,query,commands,door,eye:height,shots,home}){
  const G=window.__game,X=window.__gameXR,H=window.__headset,C=H.controllers;
  const require=(ok,why)=>{if(!ok)throw Error(why);};
  const keys=['left','right'],vec=p=>[p.x,p.y,p.z],dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  const unit=180/Math.PI,events=[],beats=[],trace=[],views=[];
  const roles={left:query.xrlight==='left'?'right':'left',right:query.xrlight==='left'?'left':'right'};
  const first=G.night();
  require(first.seed===query.seed&&first.player.room==='office'&&X.state().game.steps===0&&
    !first.brain&&!first.faults.length&&!first.effects.fireDoors,'wrong start');
  G.onSounds((sounds,told,session)=>{
    const step=session.body.state.steps+1,t=session.night.t,room=session.roomIds[session.nav?.room?.[session.night.P.node]]??session.state().player.room;
    const p=session.body.state;
    beats.push({step,t,room,x:p.x,z:p.z,fire:session.night.F.fire,
      alarm:told.filter(q=>q.type==='break').map(q=>q.job),bang:told.filter(q=>q.type==='bang').map(q=>q.door)});
    for(const e of sounds)if(['fault starts','fire door bangs','wake'].includes(e.what))
      events.push({step,t,room,...e});
  });
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  for(const key of keys){
    C[key].quaternion.set(0,0,0,1);C[key].position.set(...home[key]);
  }
  const feed=[];
  async function advance(steps){
    let s;
    do{
      const n=Math.min(steps,60);X.hold(true,n||1);
      s=await X.after(n);feed.push([n,s.game.steps,s.counts.pictures]);steps-=n;
    }while(steps>0);
    return s;
  }
  X.hold(true,1);require(await X.enter(),'XR session refused');
  let s=await advance(0);
  const start={first,game:s.game,light:s.settings.light,source:s.source,eyes:s.views,head:s.head};
  require(s.presenting&&s.views===2&&s.wish.hands===2&&s.game.steps===0&&start.light===query.xrlight,'XR start '+JSON.stringify(start));
  // One fixed offset per input, in headset floor coordinates: the left
  // role tracks the grip; the flashlight role tracks the origin of its ray.
  const offsets={};
  for(const k of keys){
    const pad=vec(C[k].position);
    offsets[k]=s.hands.inRig[roles[k]].map((v,i)=>v-pad[i]);
    require(Math.hypot(...offsets[k])<.2,'unexpected offset');
  }
  for(const cmd of commands){
    const label=cmd.label;
    for(const k of keys){
      C[k].position.set(...cmd.pose[k].map((v,i)=>v-offsets[k][i]));
    }
    C.left.updateAxes('thumbstick',...cmd.axes);
    C.left.setButtonValueImmediate('thumbstick',Number(cmd.click));
    C.right.updateAxes('thumbstick',cmd.turn,0);
    s=await advance(cmd.count);
    const g=s.game,n=G.night(),p=n.player;
    require(s.presenting&&s.views===2&&s.wish.hands===2&&s.phase==='night'&&g.phase==='free'&&
      !s.wish.use&&!s.wish.grab&&!s.intent.grab&&!s.intent.use&&!s.intent.throw&&g.holding===-1&&
      !g.tablet&&!n.over&&!n.creatures.some(c=>c.awake)&&g.steps===s.asked,'not free '+label);
    const pair=G.things().leaves.find(q=>q.code===door.code);
    const v={label,step:g.steps,x:g.x,z:g.z,view:s.view,look:s.body.look/unit,pace:g.pace,t:n.t,room:p.room,
      source:s.source,fire:n.effects.fireDoors,shut:n.doors.shut,faults:n.faults,torch:g.torch,
      pads:Object.fromEntries(keys.map(k=>[k,vec(C[k].position)])),inRig:s.hands.inRig,rig:s.rig,
      hand:s.intent.hand,from:s.intent.beam.from,grab:s.wish.grab,use:s.wish.use,eyes:s.views,
      pitch:g.pitch,gloves:s.hands.gloves,point:X.handsDrawn().end,lens:s.hands.torch?.at,pair};
    trace.push(v);
    require(g.steps===cmd.step&&g.pace===cmd.pace&&dist([v.x,v.z],[cmd.x,cmd.z])<.0001&&
      keys.every(k=>dist(v.inRig[roles[k]],cmd.pose[k])<.0001),'movement '+JSON.stringify({cmd,v}));
    if(shots.includes(label)){
      const [f,probe]=await Promise.all([X.picture('image/png'),X.probe()]);
      require(f.state.counts.pictures===probe.state.counts.pictures&&
        f.state.game.steps===g.steps&&probe.state.game.steps===g.steps&&
        dist(f.state.intent.hand,v.hand)<.0001&&dist(f.state.intent.beam.from,v.from)<.0001&&
        JSON.stringify(pair)===JSON.stringify(G.things().leaves.find(q=>q.code===door.code)),'lost frame '+label);
      views.push({label,step:g.steps,url:f.url,gl:probe.eyes,unlike:probe.unlike,
        frame:f.state.counts.pictures,head:f.state.head,rig:f.state.rig,angles:pair.degrees});
    }
    if(['arrival','closed','wide','through'].includes(label))console.info('Door sample',label,g.steps,pair.degrees.join('/'));
  }
  return {start,offsets,events,beats,trace,views,feed,finish:G.night(),glass:G.things().glass,
    pairs:G.things().leaves};
}

async function run(lab,key,out){
  const route=drive(lab,visits[key]),{test,door,eye:height,commands,query}=route;
  const args={test,door,eye:height,commands,query,shots:frames[key],home};
  const dir=join(out,key);
  mkdirSync(dir,{recursive:false});
  const write=(p,b)=>writeFileSync(join(dir,p),b,{flag:'wx'});
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  const init=iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}';
  const site=await serve(lab.m.pkg.files,'/'),bad=[];
  let browser,response;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      p.on('response',r=>{if(r.url()===site.url+entry)response=r;});
      p.on('console',m=>{if(m.text().startsWith('Door sample'))console.log(m.text());});
      p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
      await p.addInitScript({content:init});
      await p.route('**/*',route=>{
        const req=route.request(),why=admit(req.url(),site.origin,'/',req.method());
        if(why){bad.push([req.url(),why]);return route.abort();}
        return route.continue();
      });
      return p;
    }};
    const {page,info,errors}=await openGame(ctx,site.url,query,{width:2*eye,height:eye});
    const served=sha(await response.body());eq(served,js);assert(game.startsWith(info.commit));
    eq(await page.evaluate(()=>window.__game.holdAt(0)),0);
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const result=await page.evaluate(play,args);
    const requests=site.requests;
    eq([bad,errors,requests.filter(v=>v.rejected||v.status!==200)],[[],[],[]]);
    const log={identity:lab.identity,eye,test,key,query,iwer:sha(iwer),served,
      plan:digest(route),bad,errors,requests,...result};
    for(const f of result.views){
      const prefix='data:image/png;base64,';assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');delete f.url;f.png=sha(png);
      const im=sharp(png),meta=await im.metadata();
      eq([meta.format,meta.width,meta.height],['png',2*eye,eye]);
      const rgb=await im.removeAlpha().raw().toBuffer();f.rgb=sha(rgb);
      eq([0,1].map(e=>gl(rgb,eye,e)),f.gl);
      assert(f.unlike>0&&f.gl.every(d=>d.mean>0));
      const store=await sharp(rgb,{raw:{width:eye*2,height:eye,channels:3}}).png({compressionLevel:9,adaptiveFiltering:true}).toBuffer();
      f.stored=sha(store);write(f.label+'.png',store);
      const reread=await sharp(read(join(dir,f.label+'.png'))).raw().toBuffer();
      assert(rgb.equals(reread));
    }
    write('visit.json',JSON.stringify(log)+'\n');
    console.log(key,requests.length,'local replies',result.trace.length,'inputs',result.events,
      result.views.map(f=>[f.label,f.step,f.angles[0],...f.gl.map(e=>+e.mean.toFixed(2))]),digest(log));
  }finally{await browser?.close();await site.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,out,key]=process.argv.slice(2);assert(Object.hasOwn(visits,key));
  const lab=await doorLab(dir);
  try{mkdirSync(out,{recursive:true});await run(lab,key,out);}finally{await lab.close();}
  process.exit(0);
}
