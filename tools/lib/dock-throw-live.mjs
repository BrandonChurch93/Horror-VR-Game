// node tools/lib/dock-throw-live.mjs GAME OUT swing|hold|drop|late|tins|tins-held|cart|cart-held
// One clean page per experiment. Only IWER poses, axes and buttons
// drive the game. Save stopped visits, never rewind or substitute a win.
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,writeFileSync as write} from 'node:fs';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {local} from './inset-saved.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {open,plan,eye,query,photos,target as select,hmd} from './dock-throw-route.mjs';

const [game,out,mode,...rest]=process.argv.slice(2),eq=assert.deepEqual;
const {i:index,code}=select(mode);
eq(rest,[]);local(game,out);
const target=join(out,mode),iwer=read('node_modules/iwer/build/iwer.min.js');
eq(sha(iwer),'954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const lab=await open(game),route=plan(lab,mode),{identity}=lab,{site,files}=lab.m.pkg;
const payload={commands:route.commands,marks:photos[mode],hmd,index,code,seed:query.seed};
async function visit({commands,marks,hmd,index,code,seed}){
  const X=window.__gameXR,G=window.__game,H=window.__headset,L=H.controllers.left,R=H.controllers.right;
  const initial=G.night(),rows=[],beats=[],views=[],menu=[];
  let first=null,stop=null;
  const xyz=v=>[v.x,v.y,v.z],quat=v=>[...xyz(v),v.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:quat(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  const controls=()=>({head:quat(H.quaternion),height:H.position.y,left:pad(L),right:pad(R)});
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  G.onSounds((sounds,events,s)=>{
    // b.steps is the number of COMPLETED body updates. A rule event
    // recorded here can observe a landing, but it cannot cause it.
    const b=s.body.state,o=s.body.makers[index],n=s.night;
    beats.push(structuredClone({step:b.steps,t:n.t,rule:n.step,x:b.x,z:b.z,
      room:s.state().player.room,holding:b.holding,hand:b.hand,held:b.held,
      item:[o.x,o.y,o.z],air:o.air,broken:o.broken,moved:o.moved,
      input:s.inputs.at(-1),sounds,events,loud:n.sounds.filter(e=>e.what==='thrown')}));
  });
  H.position.set(0,hmd,0);H.quaternion.set(0,0,0,1);
  L.position.set(-.2,1,-.1);R.position.set(.2,1.3,-.25);
  L.quaternion.set(0,0,0,1);R.quaternion.set(0,0,0,1);
  const next=n=>{X.hold(true,n||1);return X.after(n);};
  async function title(label,n){
    const t=await next(n);
    menu.push({label,n,step:t.game.steps,clock:t.step,phase:t.phase,presenting:t.presenting,
      light:t.settings.light,views:t.views,source:t.source,controls:controls()});
  }
  async function picture(row){
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    for(const q of [p.state,f.state])
      check(q.counts.pictures===p.state.counts.pictures&&q.step===row.clock&&
        q.game.steps===row.game.steps&&q.game.holding===row.game.holding&&
        q.phase===row.phase&&q.views===2,'advance during '+row.label);
    const {makers,hand}=G.things();
    check(JSON.stringify([makers[index],hand])===JSON.stringify([row.item,row.carrier]),'item drift');
    views.push({label:row.label,row:rows.length-1,step:row.game.steps,frame:p.state.counts.pictures,
      clock:p.state.step,gl:p.eyes,unlike:p.unlike,url:f.url,head:f.state.head,rig:f.state.rig});
  }
  try{
    check(initial.phase==='title'&&!initial.night,'not first title');
    X.hold(true,1);check(await X.enter(),'could not enter');
    await title('enter',0);await title('title',60);
    R.setButtonValueImmediate('trigger',1);await title('start',0);R.setButtonValueImmediate('trigger',0);
    first=G.night();
    check(first.phase==='night'&&first.night===1&&first.seed===seed&&!first.brain&&
      first.step===0&&first.player.room==='office'&&!first.faults.length,'wrong night');
    for(const a of commands){
      const {label,n}=a;
      H.quaternion.set(...a.look);
      L.position.set(...a.left);R.position.set(...a.right);R.quaternion.set(...a.ray);
      L.updateAxes('thumbstick',...a.axes);R.updateAxes('thumbstick',a.turn,0);
      L.setButtonValueImmediate('thumbstick',Number(a.click));
      L.setButtonValueImmediate('squeeze',Number(a.closed));
      // Install the move and grip before asking for the SAME drawing.
      const t=await next(n),g=t.game,night=G.night(),h=t.hands;
      const {makers,hand}=G.things(),item=makers[index],room=night.player?.room;
      const row=structuredClone({label,n,game:g,clock:t.step,asked:t.asked,frame:t.counts.pictures,
        phase:t.phase,rig:t.rig,head:t.head,light:t.settings.light,tier:t.tier,controls:controls(),
        source:t.source,views:t.views,presenting:t.presenting,visible:t.seen.now,wish:t.wish,
        prompt:t.words.promptLines,drawn:h.drawn,curls:h.curls,left:h.left,inRig:h.inRig.left,
        heldAt:h.heldAt,canTake:h.canTake,carrier:hand,item,room,t:night.t,rule:night.step,
        intent:t.intent,thrown:t.thrown,swing:t.swing});
      rows.push(row);
      if(marks.includes(label))await picture(row);
      if(marks.includes(label)||['office','far','refused','level','aim-3','settled'].includes(label))
        console.log(code,label,g.steps,room,g.x.toFixed(5),g.z.toFixed(5),g.holding,
          item.drawn,item.air,[item.x,item.y,item.z].map(v=>v.toFixed(6)).join(' '));
      check(g.steps===a.step&&t.presenting&&t.views===2&&t.wish.hands===2&&t.phase==='night'&&
        g.phase==='free'&&item.code===code,'interrupted '+label);
      check(Math.hypot(g.x-a.x,g.z-a.z)<.0001&&g.pace===a.pace,
        'route deviation '+JSON.stringify([label,a.step,g.x,g.z,g.yaw,g.pace,a.x,a.z,a.yaw,a.pace]));
      if(label==='taken')check(g.holding===index,'target not taken');
    }
  }catch(e){
    stop={reason:String(e),rows:rows.length,step:X.state().game.steps};
    console.log(code+' STOP',JSON.stringify(stop));
  }
  return {device:H.name,initial,menu,first,rows,beats,views,stop,final:G.night()};
}

const failed=[],blocked=[],scripts=[];
const server=await serve(files,'/');
let browser;
try{
  mkdirSync(out,{recursive:true});mkdirSync(target);
  const save=(p,b)=>write(join(target,p),b,{flag:'wx'});
  const pack=o=>gzipSync(JSON.stringify(o)+'\n',{level:9});
  browser=await launch();
  const ctx={newPage:async opts=>{
    const p=await browser.newPage({...opts,serviceWorkers:'block'});
    p.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
    p.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
    p.on('console',m=>{if(m.text().startsWith(code+' '))console.log(m.text());});
    p.on('pageerror',e=>console.log('page error',String(e)));
    await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
    await p.route('**/*',route=>{
      const r=route.request(),why=admit(r.url(),server.origin,'/',r.method());
      if(!why)return route.continue();
      blocked.push([r.url(),why]);return route.abort();
    });return p;
  }};
  const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
  eq(scripts.length,1);
  const served=sha(await scripts[0].body());
  eq([served,info.commit],[identity.js,identity.game.slice(0,7)]);
  const data=await page.evaluate(visit,payload),version=browser.version();
  await browser.close();browser=null;
  const log={identity,query,mode,eye,plan:digest(route),iwer:sha(iwer),served,version,
    card:info.gl.card,failed,blocked,errors,requests:server.requests,...data};
  save('observations.json.gz',pack({...log,views:data.views.map(({url,...q})=>q)}));
  for(const v of data.views){
    const prefix='data:image/png;base64,';assert(v.url.startsWith(prefix));
    const png=Buffer.from(v.url.slice(prefix.length),'base64');delete v.url;
    const s=sharp(png),meta=await s.metadata();eq([meta.width,meta.height],[2*eye,eye]);
    const pixels=await s.removeAlpha().raw().toBuffer();
    eq(v.gl,[0,1].map(i=>gl(pixels,eye,i)));
    const b=await sharp(pixels,{raw:{width:2*eye,height:eye,channels:3}}).webp({lossless:true,effort:5}).toBuffer();
    assert((await sharp(b).raw().toBuffer()).equals(pixels));
    v.image={png:sha(png),rgb:sha(pixels),webp:sha(b)};save(v.label+'.webp',b);
  }
  const bytes=pack(log);save('visit.json.gz',bytes);
  console.log('Saved',mode,sha(bytes),data.rows.length,'frames',data.beats.length,'rule reads',data.views.length,'pairs',
    JSON.stringify(data.stop),failed,blocked,errors);
  if(data.stop||errors.length||failed.length||blocked.length)process.exitCode=2;
}finally{await browser?.close();await server.close();await lab.close();}
