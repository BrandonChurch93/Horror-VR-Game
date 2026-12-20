// R486. Two real controller visits from a fresh title. Playback accepts
// only head pose, controllers, labels and durations from the R485 tape.
// node tools/lib/watch-xr-live.mjs GAME R484 R485-prefix OUT watch|near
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
import {query,walk,eye as full} from './plant-xr-steps.mjs';

import {loadSecond} from './second-xr-replay.mjs';
import {loadVisit} from './stall-xr-pixels.mjs';
import {rules} from './listener-walk.mjs';

const [game,control,previous,out,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(game&&control&&previous&&out&&!extra.length&&['watch','near'].includes(mode));
const eye=full/2;
eq(dirname(resolve(out)),resolve('out/work'));
const {site,summary,files}=inspectBuild(game);
eq(summary.game,breakerGame.game);
for(const f of ['config/rules.json','data/nav.json','data/map.json','data/sight.u8','data/free.u8','data/rooms/rest.json','src/xr/way.js','src/xr/fix.js',
  'src/game/session.js','src/xr/settings.js','src/sim/night.js','src/xr/body.js','src/xr/input.js','src/xr/numbers.js'])
  assert(read(f).equals(site.read(f)),f);
eq(sha(site.read('src/game/body.js')),'71bf092d40275b8dcc5e7d955ae133a75ff54e957a4016b7ca619b9052b20874');
eq(sha(site.read('src/game/input.js')),'9206b46f15079ff36de0edbd54839e05c84b79b31af61a138efd25edc80c6d56');
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const plan=walk();
eq([plan.wait,plan.alert.job,plan.seed,plan.predicted],['corridor','J1',query.seed,27]);


const early=mode==='watch',key=early?'dark':'low';
const {v,proof}=loadVisit(game,loadSecond(game,control),previous+'-'+key,key);
const {hz,per,height}=plan;
eq([hz,per,height,rules.player.sneak,rules.player.walk],[60,15,1.62,1,2]);
const end=v.rows.findIndex(r=>r.label===(early?'stay':'tap-release'))+1;
const intro=v.rows.slice(0,end).map(({n,label,head,left,right})=>({n,label,head,left,right}));
const openingHash=proof.record;
eq([end,digest(intro)],early?
  [615,'06a2396511bf73d8b2255c2f269e8a34c0483aeff58d4e0dbad44d3c1c72a99c']:
  [575,'ac609303783072b56efe46581ded252c966407df83f651c6e42c9bdd553502cd']);
const tape={intro,hz,per,height,eye,mode,deadline:rules.night};

async function visit({intro,hz,per,height,eye,mode,deadline}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],rows=[],shots=[],menu=[];
  const W=L,F=R,light='right',sign=1;
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const xyz=p=>[p.x,p.y,p.z],rot=p=>[...xyz(p),p.w];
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
      dark:n.F.dark,water:n.F.water,jobs:n.jobs,events,sounds,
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


  // In watch mode make 12 separate stereo observations per second
  // across the patrol, keeping one second on either side of the three
  // original projection samples. Don't sample only where a ray hits.
  const marks=new Set(mode==='near'?
    ['tap-release','lights-out','rise','adjusted','turn-90','stall','pull-short','sheltered','near-last']:
    ['alert-now','third-alert','hall-feed','armour-feed','tablet-down']);
  let extended=false;
  async function frame(n,label='',picture=false){
    check(Number.isInteger(n)&&n>=0&&n<=hz,'duration '+n);
    X.hold(true,n||1);t=await X.after(n);
    const g=t.game,a=G.night(),w=t.way,p=t.fix.pieces.J1,j=t.fix.pieces.J12;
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
      faults:a.faults,water:a.effects?.water,torch:t.torch,actors:a.creatures,catch:t.catch,
      tap:j&&{real:j.real,drawn:j.drawn,broken:j.broken,target:j.target,use:j.use,part:j.parts[0]},
      piece:p&&{real:p.real,drawn:p.drawn,broken:p.broken,target:p.target,use:p.use,part:p.parts[0]}};
    if(label&&a.player){
      const screen=G.screen();
      Object.assign(s,{words:t.words.promptLines,said:screen.said,
        tablet:screen.tablet,tabletWords:screen.tabletWords,tabletEyes:t.tablet.eyes,
        attached:t.hands.tabletOnHand,hide:t.hide});
      if((extended&&!label.startsWith('watch-'))||['start','inside','second-alert','tap-release','sheltered','stay'].includes(label))
        console.log('Watch XR',label,g.steps,s.t,g.phase,s.player.room,
          JSON.stringify([s.player.hidden,w.pulses,s.game.torch,s.game.crouch,s.game.cam,
            s.faults.map(f=>[f.code,f.fixedAt]),s.tabletWords?.lines]));
    }
    if(a.player){
      const screen=G.screen();
      s.figures=screen.creatures;
      if(extended||a.caught)Object.assign(s,{caught:a.caught,reports:screen.nights});
      // Projection samples alone know nothing of occluding walls. Keep
      // the actual two eyes as well on a close pass across the view.
      s.rays=a.creatures.map((c,i)=>c.awake&&s.figures[i].shown?
        X.headIn(i,64,64)?.map(v=>v.length)??null:null);
    }
    rows.push(structuredClone(s));
    check(t.presenting&&t.views===2&&t.source==='VR sticks and hands'&&t.wish.hands===2,'lost headset '+label);
    if(picture||marks.has(label))await photo();
    if(extended&&t.phase!=='night')end('night ended during '+label);
  }
  function ranges(hit){
    const runs=[];
    for(const i of hit){
      const r=runs.at(-1);
      if(r&&r[0]+r[1]===i)r[1]++;
      else runs.push([i,1]);
    }
    return runs;
  }
  async function photo(){
    const row=rows.at(-1),{label}=row;
    check(label&&!shots.some(v=>v.label===label),'bad photo label');
    const seen=G.night(),time=t.step;
    const sample={label,index:rows.length-1,clock:time,step:t.game.steps,frames:[]};
    const compare=t.phase==='night'||(t.phase==='caught'&&!seen.caught?.black);
    if(compare)sample.head=X.headIn(0,eye,eye)?.map(ranges)??null;
    let removed=false;
    try{
      for(const mask of compare?[false,true,false]:[false]){
        if(removed!==mask){
          const parts=X.leaveOut(0,mask);removed=mask;
          sample.parts??=parts;check(parts>0&&parts===sample.parts,'mask count');
        }
        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
        for(const v of [f.state,p.state])check(v.counts.pictures===p.state.counts.pictures&&
          v.step===time&&v.game.steps===row.game.steps&&v.phase===row.phase&&v.game.phase===row.game.phase&&
          v.words.prompt===row.prompt&&v.way.pulses===row.pulses,'drift at '+label);
        sample.frames.push({mask,frame:f.state.counts.pictures,gl:p.eyes,url:f.url,
          head:f.state.head,rig:f.state.rig,hide:f.state.hide,veil:f.state.veil,
          edge:f.state.way.drawn,torch:f.state.torch,catch:f.state.catch});
      }
    }finally{if(removed)X.leaveOut(0,false);}
    check(JSON.stringify(seen)===JSON.stringify(G.night()),'night changed between frames');
    shots.push(sample);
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

  function replay(c,k){
    c.position.set(...k.pos);c.quaternion.set(...k.rot);
    c.updateAxes('thumbstick',...k.axes.slice(2));
    for(const [key,i] of [['trigger',0],['squeeze',1],['thumbstick',3],[c===L?'x-button':'a-button',4]])
      c.setButtonValueImmediate(key,k.buttons[i]);
  }
  async function edge(tag,code,mode,kind,mm){
    const e=t.way.cur,pulses=t.way.pulses;
    if(e?.code!==code||e.mode!==mode||e.kind!==kind||!e.open||!e.way)end('not offered '+code+' '+mode);
    const {rest,way}=e;
    reach(rest);await frame(3,tag+'-contact');grip(1);await frame(1,tag+'-grip');
    if(!t.way.cur?.held)end(tag+' missed');
    for(const d of [40,80,120,...(mm===200?[160]:[]),mm-1,mm+2]){
      // On a hinged door the free end also moves sideways. Use the
      // current drawn arc, leading only along the normal to the leaf.
      const cur=t.way.cur,pt=cur.handle.map((x,i)=>x+(d/1000-cur.d)*way[i]);
      reach(pt);
      await frame(d>mm?1:4,tag+(d>mm?'-request':d===mm-1?'-short':'-'+d));
      if(d<mm&&t.way.pulses!==pulses)end('early '+tag);
    }
    if(t.way.pulses!==pulses+1)end('no request '+tag);
    grip(0);home();pitch(0);
    const left=per-(t.game.steps-1)%per;
    if(left>1)await frame(left-1,tag+'-pending');
    await frame(1,tag+'-accepted');
  }
  function set(k){
    H.position.set(...k.head.slice(0,3));H.quaternion.set(...k.head.slice(3));
    replay(L,k.left);replay(R,k.right);
  }

  async function third(){
    // A wait is a sequence of real body steps. Shorten batches
    // around the desktop alert time; never assume its time or job.
    while(G.night().faults.length<3&&G.night().t<deadline){
      if(G.night().player.hidden!=='H23'||t.game.phase!=='hidden')end('lost cover');
      const now=G.night().t;
      await frame(now>=519&&now<523?per:hz);
    }
    const job=G.night().faults[2];
    if(!job)end('no third alert');
    const r=rows.at(-1);
    r.label='alert-now';r.hide=t.hide;
    console.log('Watch XR third break',JSON.stringify(job),r.game.steps,r.t);
    await photo();
    W.position.set(-.08,height-.21,-.4);pitch(-14);
    async function press(button,label,settled){
      W.setButtonValueImmediate(button,1);await frame(1,label);
      W.setButtonValueImmediate(button,0);await frame(2*per,settled);
    }
    await press('x-button','raise-third','third-alert');
    // Find the implicated room using two separate camera advances.
    // No direct camera selection. Keep a different fault if it occurs.
    if(job.code==='J6'){
      await press('y-button','next-hall','hall-feed');
      await press('y-button','next-armour','armour-feed');
    }
    await press('x-button','lower-third','tablet-down');
    home();pitch(0);await frame(per,'ready');
  }
  async function nearer(){
    // The same right trigger edge as the successful standing run.
    // Undo the ordinary 15-step approach while standing with one
    // right stick click. Then walk back to the same two lanes.
    home();pitch(0);R.setButtonValueImmediate('trigger',1);await frame(1,'lights-out');
    R.setButtonValueImmediate('trigger',0);
    L.updateAxes('thumbstick',0,.5);
    R.setButtonValueImmediate('thumbstick',1);await frame(1,'rise');
    R.setButtonValueImmediate('thumbstick',0);await frame(per-1,'adjusted');
    if(t.game.crouch||Math.abs(t.game.z-36.3)>.0001)end('could not stand and retreat');
    L.updateAxes('thumbstick',0,1);await frame(36,'back');
    L.updateAxes('thumbstick',-1,0);await frame(42,'middle');
    if(Math.hypot(t.game.x-36.5,t.game.z-37.5)>.0001)end('aisle blocked');
    L.updateAxes('thumbstick',0,0);R.updateAxes('thumbstick',1,0);
    for(let k=1;k<=8;k++)await frame(per,'turn-'+(k*22.5));
    R.updateAxes('thumbstick',0,0);await frame(1,'near-door');
    L.updateAxes('thumbstick',0,-.5);await frame(27,'approach');
    L.updateAxes('thumbstick',0,0);pitch(-42);if(t.way.cur?.rest)aim(t.way.cur.rest);
    await frame(5,'stall');
    if(!G.night().hides.open.includes('H23'))end('stall locked');
    await edge('pull','H23','in','shut',200);
    if(t.game.phase!=='entering')end('entry refused');
    for(let i=1;i<=8&&t.game.phase==='entering';i++)await frame(per,'enter-stall-'+i);
    if(t.game.phase!=='hidden'||G.night().player.hidden!=='H23')end('interrupted at the stall');
    await frame(2*per,'sheltered');
    for(let i=1;i<=12;i++)await frame(hz,i===12?'near-last':'');
  }
  try{
    X.hold(true,1);check(await X.enter(),'could not enter VR');
    for(const k of intro){
      set(k);
      const at=t?.game?.steps??0;
      if(mode==='watch'&&at+k.n>=23176&&at+k.n<=23416){
        const stride=at<23176?hz:per/3;
        check(k.n===hz&&!k.label,'not a neutral one-second hold');
        for(let i=stride;i<=k.n;i+=stride)await frame(stride,'watch-'+(at+i),true);
      }else await frame(k.n,k.label);
      if(k.label==='start')first=G.night();
      if(k.label==='at-wall')offset=t.hands.inRig.left.map((v,i)=>v-xyz(W.position)[i]);
      if(first&&t.phase!=='night')end('interrupted before '+intro.at(-1).label);
    }
    if(!offset||first?.seed!==32||first.brain)end('different opening');
    if(G.night().faults[1]?.fixedAt!==376)end('different second repair');
    extended=true;
    if(mode==='watch')await third();
    else await nearer();
  }catch(e){
    if(e!==ended)throw e;
    console.log('Watch XR stop',JSON.stringify(stop));
    if(!shots.some(s=>s.index===rows.length-1)){
      const row=rows.at(-1);if(!row.label)row.label='interruption';await photo();
    }
  }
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
    p.on('console',m=>{if(m.text().startsWith('Watch XR'))console.log(m.text());});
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
  console.log('Watch XR result',data.stop??data.final.player,data.beats.length,'ticks',data.shots.length,'samples');
  // Retain observations even if a later colour or compression check
  // fails. A catch is a real result, never a completed stall entry.
  const record={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,plan:digest(plan),
    opening:{record:openingHash,samples:intro.length,controls:digest(intro)},
    errors,failed,blocked,requests:server.requests,...data};
  const pack=o=>gzipSync(JSON.stringify(o)+'\n',{level:9});
  const observations=pack({...record,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...f})=>f)}))});
  write('observations.json.gz',observations);
  console.log('Observations',sha(observations));
  // Omission frames store just a reversible bytewise XOR against
  // the complete frame. Identical repeats need no second file.
  for(const s of data.shots){
    let base;
    for(const [i,f] of s.frames.entries()){
      const prefix='data:image/png;base64,';assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');delete f.url;
      const rgb=await sharp(png).removeAlpha().raw().toBuffer();
      eq(rgb.length,2*eye*eye*3);eq(f.gl,[0,1].map(k=>gl(rgb,eye,k)));
      base??=rgb;
      f.image={raw:sha(png),rgb:sha(rgb)};
      if(i&&base.equals(rgb))continue;
      const pixels=i?Buffer.from(rgb):rgb;
      if(i)for(let k=0;k<pixels.length;k++)pixels[k]^=base[k];
      const bytes=await sharp(pixels,{raw:{width:2*eye,height:eye,channels:3}}).webp({lossless:true,effort:5}).toBuffer();
      assert((await sharp(bytes).removeAlpha().raw().toBuffer()).equals(pixels));
      f.image.webp=sha(bytes);write(s.label+(i?'-xor'+i:'')+'.webp',bytes);
    }
  }
  const bytes=pack(record);
  write('visit.json.gz',bytes);site.clean();
  console.log('Saved',sha(bytes),data.rows.length,'batches',errors,failed,blocked);
  if(data.stop||errors.length||failed.length||blocked.length)process.exitCode=2;
}finally{await browser?.close();await server.close();}
