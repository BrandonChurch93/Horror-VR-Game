// Lead 944. Follow real IWER controllers through a clean built package.
// The pose, axes and buttons below are the only controls of the guard.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {home} from './xr-door-route.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';

const eq=assert.deepEqual;
export const eye=640;
export const visits={
  office:{code:'N31',method:'left',kind:'wall',quiet:false},
  lobby:{code:'N29',method:'right',kind:'drop',quiet:false},
  hall:{code:'N21',method:'right',kind:'open',quiet:false}
};
export const frames={
  office:['ready','held','release','edge','blocked','floor'],
  lobby:['ready','held','early','floor','again'],
  hall:['ready','release','half','floor']
};

async function play({test,query,i,commands,height,shots,home}){
  const G=window.__game,X=window.__gameXR,H=window.__headset;
  const C=H.controllers[test.method],torch=H.controllers[query.xrlight];
  const require=(ok,why)=>{if(!ok)throw Error(why);};
  const vec=p=>[p.x,p.y,p.z],dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  const events=[],ticks=[],trace=[],views=[],feed=[];
  const first=G.night();
  require(first.seed===query.seed&&first.player.room==='office'&&!first.brain&&
    X.state().game.steps===0&&!first.faults.length&&!first.effects.fireDoors,'not an office start');
  G.onSounds((sounds,told,s)=>{
    const b=s.body.state,o=s.body.makers[i],step=b.steps+1,t=s.night.t;
    ticks.push([step,t,b.x,b.z,b.holding,o.air,o.broken,o.x,o.y,o.z]);
    for(const item of sounds.filter(q=>q.thing||q.what==='lure')){
      events.push({step,t,object:item,rule:told.find(e=>e.type==='thrown'),
        loud:s.night.sounds.find(q=>q.what==='thrown')});
    }
  });
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  for(const k of ['left','right']){
    H.controllers[k].quaternion.set(0,0,0,1);H.controllers[k].position.set(...home[k]);
  }
  async function advance(count){
    let s;
    do{
      const n=Math.min(count,60);X.hold(true,n||1);
      s=await X.after(n);feed.push([n,s.game.steps,s.counts.pictures]);count-=n;
    }while(count>0);
    return s;
  }
  X.hold(true,1);require(await X.enter(),'XR refused');
  let s=await advance(0);
  const start={first,source:s.source,light:s.settings.light,eyes:s.views,game:s.game,head:s.head};
  require(s.presenting&&s.views===2&&s.wish.hands===2&&s.game.steps===0&&
    start.light===query.xrlight,'XR start '+JSON.stringify(start));
  const offset=s.hands.inRig.left.map((v,j)=>v-vec(C.position)[j]);
  require(Math.hypot(...offset)<.2,'unrecognised grip');
  // Aim the light by tilting the other controller. It does not carry the
  // object or steer. No view transform, extra light or exposure override.
  function light(depth,up){
    const [x,y,z]=home[query.xrlight],a=Math.atan2(x,depth+z)/2;
    const b=Math.atan2(up-y,Math.hypot(x,depth+z))/2;
    torch.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  let released=false;
  const maker=()=>G.things().makers[i];
  for(const cmd of commands){
    const {label,axes,pose,turn,click,grip,count,pitch}=cmd;
    H.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
    C.position.set(...pose[test.method].map((v,j)=>v-offset[j]));
    if(label==='ready')light(1.16,maker().on+.13);
    if(label==='lift'||label==='aim')light(1.3,1.05);
    if(label==='release')released=true;
    if(released){
      if(test.kind==='wall')light(2.22,label==='floor'||label==='settled'?.07:.62);
      else if(test.kind==='drop')light(.62,Math.max(.12,1.43+pitch*1.15));
      else light(4.4,.18);
    }
    H.controllers.left.updateAxes('thumbstick',...axes);
    H.controllers.left.setButtonValueImmediate('thumbstick',Number(click));
    H.controllers.right.updateAxes('thumbstick',turn,0);
    C.setButtonValueImmediate('squeeze',Number(grip));
    s=await advance(count);
    const g=s.game,n=G.night(),t=G.things(),o=t.makers[i];
    require(s.presenting&&s.views===2&&s.wish.hands===2&&s.phase==='night'&&g.phase==='free'&&
      !s.wish.use&&!s.intent.use&&!g.tablet&&!n.over&&g.steps===s.asked&&o.code===test.code,'interrupted '+label);
    const v={label,step:g.steps,x:g.x,z:g.z,yaw:g.yaw,pitch:g.pitch,pace:g.pace,t:n.t,room:n.player.room,
      views:s.views,source:s.source,awake:n.creatures.filter(v=>v.awake).map(q=>q.id),torch:g.torch,
      inRig:s.hands.inRig.left,pad:vec(C.position),hand:s.intent.hand,held:s.intent.held,gloves:s.hands.gloves,
      beam:s.intent.beam,curl:s.wish.grab,grab:s.intent.grab,want:s.intent.want??null,thrown:s.intent.throw?s.thrown:null,
      prompt:g.prompt,holding:g.holding,carrier:t.hand,tall:o.tall,as:o.as,drawn:o.drawn,air:o.air,pieces:o.pieces,
      point:[o.x,o.drawn==='standing'?o.on:o.y,o.z],offer:s.hands.canTake};
    require(g.steps===cmd.step&&g.pace===cmd.pace&&dist([g.x,g.z],[cmd.x,cmd.z])<.0001&&
      dist(v.inRig,pose[test.method])<.0001,'input '+label+' '+JSON.stringify(v));
    trace.push(v);
    if(shots.includes(label)){
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      require(f.state.counts.pictures===p.state.counts.pictures&&f.state.game.steps===g.steps&&
        p.state.game.steps===g.steps&&f.state.game.holding===g.holding&&
        JSON.stringify(o)===JSON.stringify(maker()),'lost frame '+label);
      views.push({label,step:g.steps,url:f.url,gl:p.eyes,unlike:p.unlike,frame:f.state.counts.pictures,
        head:f.state.head,rig:f.state.rig});
      console.info('Throw sample',label,g.steps,g.holding,o.drawn,o.air);
    }
  }
  return {start,offset,events,ticks,trace,views,feed,finish:G.night()};
}

export async function run(lab,key,out,airCount=null,shots=frames[key],test=visits[key]){
  const {game,js}=lab.identity,entry=lab.m.pkg.site.asset;
  const route=drive(lab,test,null,null,airCount),{row,commands,query}=route;
  assert(shots.length&&shots.every(k=>commands.filter(c=>c.label===k).length===1));
  const args={test,query,i:row.i,commands,height:lab.m.data.rules.hand.eye,shots,home};
  const dir=join(out,key);mkdirSync(dir,{recursive:false});
  const save=(p,b)=>write(join(dir,p),b,{flag:'wx'});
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
      p.on('console',m=>{if(m.text().startsWith('Throw sample'))console.log(m.text());});
      p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
      await p.addInitScript({content:init});
      await p.route('**/*',route=>{
        const req=route.request(),why=admit(req.url(),site.origin,'/',req.method());
        if(why){bad.push([req.url(),why]);return route.abort();}
        return route.continue();
      });return p;
    }};
    const {page,info,errors}=await openGame(ctx,site.url,query,{width:2*eye,height:eye});
    const served=sha(await response.body());eq(served,js);assert(game.startsWith(info.commit));
    eq(await page.evaluate(()=>window.__game.holdAt(0)),0);
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const result=await page.evaluate(play,args);
    await browser.close();browser=null;
    const requests=site.requests;
    eq([bad,errors,requests.filter(v=>v.rejected||v.status!==200)],[[],[],[]]);
    const log={identity:lab.identity,eye,test,key,query,iwer:sha(iwer),served,plan:digest(route),bad,errors,requests,...result};
    eq(result.views.map(f=>f.label),shots);
    for(const f of result.views){
      const prefix='data:image/png;base64,';assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');delete f.url;f.png=sha(png);
      const im=sharp(png),meta=await im.metadata();
      eq([meta.format,meta.width,meta.height],['png',2*eye,eye]);
      const rgb=await im.removeAlpha().raw().toBuffer();f.rgb=sha(rgb);
      eq([0,1].map(e=>gl(rgb,eye,e)),f.gl);
      assert(f.unlike>0&&f.gl.every(d=>d.mean>0));
      const store=await sharp(rgb,{raw:{width:eye*2,height:eye,channels:3}}).webp({lossless:true,effort:6}).toBuffer();
      f.stored=sha(store);save(f.label+'.webp',store);
      assert(rgb.equals(await sharp(read(join(dir,f.label+'.webp'))).raw().toBuffer()));
    }
    save('visit.json.gz',gzipSync(JSON.stringify(log)+'\n',{level:9}));
    console.log(key,requests.length,'local replies',result.trace.length,'inputs',result.events,
      result.views.map(f=>[f.label,f.step,...f.gl.map(e=>+e.mean.toFixed(2))]),digest(log));
  }finally{await browser?.close();await site.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,out,key]=process.argv.slice(2);assert(Object.hasOwn(visits,key));
  const lab=await setup(dir);
  try{mkdirSync(out,{recursive:true});await run(lab,key,out);}finally{await lab.close();}
}
