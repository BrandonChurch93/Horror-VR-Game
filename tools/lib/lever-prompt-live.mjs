// R483. Check the new by-hand text on a fresh route. Keep R482 intact.
// node tools/lib/lever-prompt-live.mjs GAME OUT right|left
// Both visits start with the flashlight on the right. To hold it in
// the left hand, change only its row in the VR Settings board.
// The route and the number of steps per grip are those of R482.
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {inspectBuild,breakerGame} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {query,walk,eye} from './plant-xr-steps.mjs';

const [game,out,light,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(game&&out&&!extra.length&&['right','left'].includes(light));
eq(dirname(resolve(out)),resolve('out/work'));
const {site,summary,files}=inspectBuild(game);
eq(summary.game,breakerGame.game);
for(const f of ['config/rules.json','data/nav.json','data/map.json','data/sight.u8','data/free.u8',
  'src/game/session.js','src/xr/settings.js','src/sim/night.js','src/xr/body.js','src/xr/input.js','src/xr/numbers.js'])
  assert(read(f).equals(site.read(f)),f);
// The two changed game files are read from the isolated release,
// not the lead's working tree, which may still be on the control.
eq(sha(site.read('src/game/body.js')),'71bf092d40275b8dcc5e7d955ae133a75ff54e957a4016b7ca619b9052b20874');
eq(sha(site.read('src/game/input.js')),'9206b46f15079ff36de0edbd54839e05c84b79b31af61a138efd25edc80c6d56');
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const plan=walk();
eq([plan.wait,plan.alert.job,plan.seed,plan.predicted],['corridor','J1',query.seed,27]);
const job=JSON.parse(site.read('data/rooms/plant.json')).own_things.find(j=>j.code==='J1');
const [part]=job.move;
eq([job.move.length,part.kind,part.body],[1,'turn','breaker_lever']);
// The loose mesh in the room file is named by its stem. The game
// instantiates it by stem AND job code. Reject an unrelated prop.
const handleId=part.body+'@'+job.code;
// No predicted final positions, encounter clock or result passed to the browser.
const inputs=leg=>leg.map(({label,n,axes,turn,click,button})=>({label,n,axes,turn,click,button}));
const tape={outward:inputs(plan.out),returning:inputs(plan.back),hz:plan.hz,per:plan.per,height:plan.height,
  light,handleId};

async function visit({outward,returning,hz,per,height,light,handleId}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],rows=[],shots=[],menu=[];
  // L and R always name physical controllers. W works, F carries
  // the flashlight. The game's inRig.left is a role, not a serial.
  let W=L,F=R,sign=1,tabletKey='x-button';
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const xyz=p=>[p.x,p.y,p.z],rot=p=>[...xyz(p),p.w];
  const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  check(before.phase==='title'&&!before.night,'not the original title');
  // In the session callback the rules have replied to the previous body
  // step. The new body's phase and position are NOT visible until X.after.
  G.onSounds((sounds,events,s)=>{
    const b=s.body.state,n=s.night,p=n.P;
    beats.push(structuredClone({t:n.t,rule:n.step,step:b.steps,prev:b.phase,x:b.x,z:b.z,
      input:s.inputs.at(-1),room:s.state().player.room,
      fixing:p.fixing,enter:p.entering,hideIdx:p.hideIdx,hidden:p.hidden,exit:p.exiting,
      dark:n.F.dark,jobs:n.jobs,events,sounds,
      awake:n.C.filter(c=>c.awake).map(c=>({id:c.id,mode:c.mode,direct:c.eP,path:c.dP,pos:n.posOf(c)}))}));
  });
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  const pitch=degrees=>{
    const a=degrees*Math.PI/360;H.quaternion.set(Math.sin(a),0,0,Math.cos(a));
  };
  const home=()=>{
    W.position.set(-sign*.21,height-.38,-.27);F.position.set(sign*.25,height-.36,-.24);
    L.quaternion.set(0,0,0,1);R.quaternion.set(0,0,0,1);
  };
  home();
  let t,first,offset,stop=null;
  const ended={};
  function end(reason){
    const n=G.night();
    stop={reason,phase:t.phase,step:t.game.steps,t:n.t,result:n.result,player:n.player};
    throw ended;
  }
  const lever=()=>t.fix.pieces.J1.parts[0];
  const fault=()=>G.night().faults.find(f=>f.code==='J1');
  async function frame(n,label=''){
    check(Number.isInteger(n)&&n>=0&&n<=hz,'duration '+n);
    X.hold(true,n||1);t=await X.after(n);
    const g=t.game,a=G.night(),w=t.way,p=t.fix.pieces.J1;
    const s={n,label,phase:t.phase,source:t.source,eyes:t.views,present:t.presenting,
      count:t.counts.pictures,asked:t.asked,clock:t.step,seen:t.seen.now,
      game:g,rig:t.rig,body:t.body,head:[...xyz(H.position),...rot(H.quaternion)],
      left:pad(L),right:pad(R),wish:t.wish,intent:t.intent,
      raw:t.hands.inRig.left,grip:t.fix.hand?.grip,near:t.hands.near,
      t:a.t,rule:a.step,player:a.player,fault:a.faults?.[0],dark:a.effects?.dark,
      edge:w.cur,drawn:w.drawn,pulses:w.pulses,last:w.last,shell:t.hide.on,veil:t.veil,
      prompt:t.words.prompt,light:t.settings.light,mirrored:t.settings.mirrored,
      lines:t.words.promptLines,litAt:t.hands.inRig.right,
      boardAt:t.words.at.prompt,inside:t.words.prompt?X.promptIn():null,
      piece:p&&{real:p.real,drawn:p.drawn,broken:p.broken,target:p.target,use:p.use,part:p.parts[0]}};
    if(label&&a.player){
      const screen=G.screen();
      Object.assign(s,{words:t.words.promptLines,said:screen.said,
        tablet:screen.tablet,tabletWords:screen.tabletWords,tabletEyes:t.tablet.eyes,
        attached:t.hands.tabletOnHand,hide:t.hide});
      console.log('Lever XR',label,g.steps,s.t,g.phase,s.player.room,s.prompt,
        JSON.stringify([s.fault?.worked,s.piece?.part.held,w.cur?.d,w.pulses,s.player.hidden]));
    }
    if(t.phase==='title'&&label!=='title'&&label){
      const {open,shown,sel,row,now,changes,writes,kept,save}=t.settings;
      menu.push(structuredClone({...s,board:{open,shown,sel,row,now,changes,writes,kept,save}}));
    }else rows.push(structuredClone(s));
    check(t.presenting&&t.views===2&&t.source==='VR sticks and hands'&&t.wish.hands===2,'lost headset '+label);
    if(first&&(a.over||t.phase!=='night'))end('night ended during '+(label||'travel'));
  }
  async function photo(){
    const row=rows.at(-1),{label}=row;
    // Only the changed instruction needs new default-assignment photos.
    // On the changed assignment also keep the tablet and the view from cover.
    if(!['warning','still','lift'].includes(label)&&
       !(light==='left'&&['green','cleared','inside'].includes(label)))return;
    check(label&&!shots.some(v=>v.label===label),'bad photo label');
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    for(const v of [f.state,p.state])check(v.counts.pictures===p.state.counts.pictures&&
      v.game.steps===row.game.steps&&v.phase===row.phase&&v.game.phase===row.game.phase&&
      v.words.prompt===row.prompt&&v.way.pulses===row.pulses&&gap(v.hands.inRig.left,row.raw)<1e-5,
      'drift at '+label);
    shots.push({label,index:rows.length-1,step:f.state.game.steps,frame:f.state.counts.pictures,
      gl:p.eyes,url:f.url,head:f.state.head,rig:f.state.rig,hide:f.state.hide,veil:f.state.veil,
      handle:f.state.fix.pieces.J1.parts[0].handle,edge:f.state.way.drawn});
  }
  function local([x,y,z]){
    const r=t.rig,a=r.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    return [c*(x-r.x)-s*(z-r.z),y-r.y,s*(x-r.x)+c*(z-r.z)];
  }
  function reach(q){W.position.set(...local(q).map((x,i)=>x-offset[i]));}
  function aim(q){
    const [x,y,z]=local(q).map((v,i)=>v-xyz(F.position)[i]);
    const a=Math.atan2(-x,-z)/2,b=Math.atan2(y,Math.hypot(x,z))/2;
    F.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  const grip=v=>W.setButtonValueImmediate('squeeze',v);
  async function travel(leg){
    for(const {label,n,axes,turn,click,button} of leg){
      L.updateAxes('thumbstick',...axes);R.updateAxes('thumbstick',turn,0);
      L.setButtonValueImmediate('thumbstick',+click);W.setButtonValueImmediate(tabletKey,+button);
      if(label==='open-tablet'){W.position.set(-sign*.08,height-.21,-.4);pitch(-14);}
      if(label==='lower'){home();pitch(0);}
      await frame(n,label);
      if(label==='alert'&&fault()?.fixedAt!==-1)end('did not get a live J1 alert');
    }
  }
  try{
    X.hold(true,1);check(await X.enter(),'could not enter VR');
    await frame(0);await frame(hz,'title');
    check(t.phase==='title'&&t.settings.light==='right','title setting');
    if(light==='left'){
      const pulse=async (c,key,tag)=>{
        c.setButtonValueImmediate(key,1);await frame(1,tag);
        c.setButtonValueImmediate(key,0);await frame(1,tag+'-up');
      };
      await pulse(L,'y-button','open');
      check(t.settings.open&&t.settings.sel===0,'settings closed');
      for(let i=1;i<=5;i++){
        L.updateAxes('thumbstick',0,1);await frame(1,'down-'+i);
        L.updateAxes('thumbstick',0,0);await frame(1,'centre-'+i);
        check(t.settings.open&&t.settings.sel===i,'row '+t.settings.sel+' instead of '+i);
      }
      check(t.settings.row.key==='light'&&t.settings.light==='right','not the light row');
      await pulse(R,'trigger','swap');
      check(t.settings.open&&t.settings.light===light,'no hand change');
      W=R;F=L;sign=-1;tabletKey='a-button';home();
      await pulse(R,'b-button','close');
      check(t.phase==='title'&&!t.settings.open&&t.settings.light===light,'still in settings');
      console.log('Lever XR setting',light,t.settings.writes,menu.length,'samples');
    }
    R.setButtonValueImmediate('trigger',1);await frame(0,'start');R.setButtonValueImmediate('trigger',0);
    first=G.night();
    check(first.phase==='night'&&first.night===1&&first.seed===32&&!first.brain&&first.step===0&&
      first.player.room==='office'&&!first.faults.length,'not Night 1, seed 32');
    await travel(outward);
    const j=fault(),p=t.fix.pieces.J1;
    if(!j||j.fixedAt>=0||t.game.focus?.kind!=='job'||t.game.focus.i!==0)end('no J1 offer');
    if(!p.real||p.drawn||lever().body!==handleId||lever().kind!=='lever')end('no room handle');
    // Measure pad-to-grip translation once. Neither the body nor the
    // target is adjusted to make the hand meet a later sample.
    offset=t.hands.inRig.left.map((v,i)=>v-xyz(W.position)[i]);
    check(Math.hypot(...offset)<.2,'unknown pad offset');
    pitch(-32);aim([59.85,1.34,2.6]);await frame(18,'warning');await photo();
    reach(lever().handle);await frame(3,'rest');
    if(gap(t.fix.hand.grip,lever().handle)>.001)end('missed the resting lever');
    // Same sample size on both holds. No repeated closing during either.
    // The room updates its grip once per XR picture; don't batch a full
    // second with a stale lever pose.
    const batch=5,span=hz*j.secs;
    check(Number.isInteger(span/batch),'sample size');
    grip(1);
    for(let i=batch;i<=span;i+=batch){
      await frame(batch,i===batch?'take':i===span?'still':'');
      if(fault().fixedAt>=0){if(i<span)await frame(1,'still-fixed');await photo();end('fixed without lifting');}
    }
    await photo();
    if(!lever().held)end('stationary hold lost');
    grip(0);await frame(per+3,'let-go');
    if(lever().held||!t.fix.pieces.J1.broken)end('not released or no longer broken');
    reach(lever().handle);await frame(3,'reach');grip(1);await frame(1,'retake');
    if(!lever().held)end('missed on retake');
    // Keep only a small lead above the actual moving grip. Never scrub
    // the mesh, the hand pose in the game, or the repair clock.
    let middle=false;
    for(let i=0;i<span+2*per&&fault().fixedAt<0;i+=batch){
      const [x,y,z]=lever().handle;
      reach([x,y+.02,z]);
      const half=!middle&&fault().worked>=j.secs/2;
      await frame(batch,half?'lift':'');
      if(half){middle=true;await photo();}
      if(fault().fixedAt<0&&!lever().held)end('lift interrupted');
    }
    if(fault().fixedAt<0)end('lift did not finish');
    grip(0);await frame(3,'release');
    W.position.set(-sign*.22,1.16,-.19);pitch(-18);
    await frame(2*per,'green');await photo();
    W.position.set(-sign*.08,height-.21,-.4);pitch(-14);
    W.setButtonValueImmediate(tabletKey,1);await frame(1,'check-list');
    W.setButtonValueImmediate(tabletKey,0);await frame(2*per,'cleared');await photo();
    W.setButtonValueImmediate(tabletKey,1);await frame(1,'fold');
    W.setButtonValueImmediate(tabletKey,0);await frame(2*per,'folded');
    home();pitch(0);await travel(returning);
    const edge=t.way.cur;
    if(edge?.code!=='H7'||edge.mode!=='in'||!edge.open||edge.kind!=='soft'||!edge.way)end('no boiler slide offered');
    const {rest,way,need}=edge;
    pitch(-38);aim([rest[0],rest[1]+.10,rest[2]-.15]);
    await frame(6,'offer');await photo();
    reach(rest);await frame(3,'contact');grip(1);await frame(1,'squeeze');
    if(!t.way.cur?.held)end('missed the boiler grip');
    for(const mm of [40,80,120,160,199,202]){
      reach(rest.map((v,i)=>v+way[i]*mm/1000));
      const last=mm/1000>=need;
      await frame(last?1:4,last?'request':mm===199?'short':'slide-'+mm);
      if(mm===199)await photo();
      if(!last&&t.way.pulses)end('early request');
    }
    if(!t.way.pulses)end('no request');
    grip(0);home();pitch(0);
    // No more use or grip input. Sample the final free instant, the
    // rule accepting the request and every subsequent rule up to hiding.
    const restTicks=per-(t.game.steps-1)%per;
    if(restTicks>1)await frame(restTicks-1,'outside');
    await frame(1,'reply');
    if(!G.night().player.gettingIn)end('request refused');
    for(let i=1;i<=8&&t.game.phase==='entering';i++)await frame(per,'in-'+i);
    if(G.night().player.hidden!=='H7'||t.game.phase!=='hidden')end('entry interrupted');
    await frame(2*per,'inside');await photo();
  }catch(e){if(e!==ended)throw e;}
  return {device:H.name,before,first,light,menu,offset,beats,rows,shots,stop,final:G.night()};
}

mkdirSync(out);
const write=(f,data)=>writeFileSync(join(out,f),data,{flag:'wx'});
const server=await serve(files,'/'),failed=[],blocked=[],scripts=[];
let browser;
try{
  browser=await launch();
  const ctx={newPage:async opts=>{
    const p=await browser.newPage({...opts,serviceWorkers:'block'});
    p.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
    p.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
    p.on('console',m=>{if(m.text().startsWith('Lever XR'))console.log(m.text());});
    p.on('pageerror',e=>console.log('page error',String(e)));
    await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
    await p.route('**/*',route=>{
      const r=route.request(),why=admit(r.url(),server.origin,'/',r.method());
      if(!why)return route.continue();
      blocked.push([r.url(),why]);return route.abort();
    });
    return p;
  }};
  const {page,errors,info}=await openGame(ctx,server.url,query,{width:eye*2,height:eye});
  eq(scripts.length,1);
  const script=sha(await scripts[0].body());
  eq([script,info.commit],[breakerGame.js,breakerGame.game.slice(0,7)]);
  const data=await page.evaluate(visit,tape),version=browser.version();
  await browser.close();browser=null;
  console.log('Lever XR result',data.stop??data.final.player,data.beats.length,'ticks',data.shots.length,'pairs');
  for(const s of data.shots){
    const prefix='data:image/png;base64,';assert(s.url.startsWith(prefix));
    const png=Buffer.from(s.url.slice(prefix.length),'base64');delete s.url;
    const rgb=await sharp(png).removeAlpha().raw().toBuffer();
    eq(rgb.length,2*eye*eye*3);eq(s.gl,[0,1].map(k=>gl(rgb,eye,k)));
    const lossless=await sharp(png).removeAlpha().webp({lossless:true,effort:5}).toBuffer();
    assert((await sharp(lossless).removeAlpha().raw().toBuffer()).equals(rgb));
    s.image={raw:sha(png),rgb:sha(rgb),webp:sha(lossless)};
    write(s.label+'.webp',lossless);
  }
  const record={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,plan:digest(plan),
    errors,failed,blocked,requests:server.requests,...data};
  const bytes=gzipSync(JSON.stringify(record)+'\n',{level:9});
  write('visit.json.gz',bytes);site.clean();
  console.log('Saved',sha(bytes),data.rows.length,'batches',errors,failed,blocked);
  if(data.stop||errors.length||failed.length||blocked.length)process.exitCode=2;
}finally{await browser?.close();await server.close();}
