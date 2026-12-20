// R489. Fresh Quest 3 emulation: can the closer crouch lead to a win?
// node tools/lib/early-xr-live.mjs GAME R486_NEAR R488_TENT OUT
// Keep a refusal or a loss. Captures are confined to the retreat and
// stall. Never restore a game state, actor location, repair or clock.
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
import {rules} from './listener-walk.mjs';
import {local as insideWork} from './inset-saved.mjs';

import {annotated,marks} from './early-xr-route.mjs';
import {visit as saved} from './night-xr-tape.mjs';

const [game,slow,win,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(game&&slow&&win&&out&&!extra.length);
insideWork(slow,win,out);
const eye=full/2,mode='early';
eq(dirname(resolve(out)),resolve('out/work'));
const {site,summary,files}=inspectBuild(game);
eq(summary.game,breakerGame.game);
for(const f of ['config/rules.json','data/nav.json','data/map.json','data/sight.u8','data/free.u8','data/rooms/rest.json','data/rooms/armour.json','src/xr/way.js','src/xr/fix.js',
  'src/game/game.js','src/game/things.js','src/game/session.js','src/xr/settings.js','src/sim/night.js','src/xr/body.js','src/xr/input.js','src/xr/numbers.js'])
  assert(read(f).equals(site.read(f)),f);
eq(sha(site.read('src/game/body.js')),'71bf092d40275b8dcc5e7d955ae133a75ff54e957a4016b7ca619b9052b20874');
eq(sha(site.read('src/game/input.js')),'9206b46f15079ff36de0edbd54839e05c84b79b31af61a138efd25edc80c6d56');
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const plan=walk();
eq([plan.wait,plan.alert.job,plan.seed,plan.predicted],['corridor','J1',query.seed,27]);

const a=saved(slow),b=saved(win),intro=annotated(a,b);
eq([rules.night,plan.hz,plan.per,plan.height],[720,60,15,1.62]);
const tape={intro,eye,marks,hz:plan.hz,height:plan.height};
async function visit({intro,eye,marks:tags,hz,height}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],rows=[],shots=[],menu=[];
  const knowledge=[],phases=[];
  let extended=false,closing=false;
  const W=L,F=R,light='right',sign=1;
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const xyz=p=>[p.x,p.y,p.z],rot=p=>[...xyz(p),p.w];
  const gap=(a,b)=>a&&b?Math.hypot(...a.map((x,i)=>x-b[i])):a===b?0:Infinity;
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  check(before.phase==='title'&&!before.night,'not the original title');
  // In the session callback the rules have replied to the previous body
  // step. The new body's phase and position are NOT visible until X.after.
  G.onScreen(phase=>phases.push({phase,t:G.night().t??null,step:G.clock().steps}));
  G.onSounds((sounds,events,s)=>{
    const b=s.body.state,n=s.night,p=n.P;
    knowledge.push({time:n.t,step:b.steps+1,
      actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees])});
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

  const sensor=()=>G.night().faults?.[2],panel=()=>t.fix.pieces.J6;
  const marks=new Set(tags);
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
    if(extended){
      const q=panel(),f=t.fix;
      s.tip=f.hand?.tip;
      s.strobe=a.effects.strobe;
      s.pad=q&&{real:q.real,told:q.told,drawn:q.drawn,broken:q.broken,use:q.use,target:q.target,
        turn:q.turn,pressed:q.pressed,parts:q.parts};
      s.result=a.result;s.clockText=a.clock;
    }
    if(extended){
      s.cloth={panel:w.panel,bar:w.bar,inner:w.inner};
      // Read the transforms of the nine links and lock from the game's
      // box mesh. No extra hook, test door, position or animation input.
      if(closing||label==='before-dawn')s.links=G.boxes()[0][0].slice(-160);
    }
    if(label&&a.player){
      const screen=G.screen();
      Object.assign(s,{words:t.words.promptLines,said:screen.said,
        tablet:screen.tablet,tabletWords:screen.tabletWords,tabletEyes:t.tablet.eyes,
        attached:t.hands.tabletOnHand,hide:t.hide});
      if(marks.has(label)||['start','inside','tap-release','sheltered','third-alert','ready','free','court','panel','reset-done'].includes(label))
        console.log('Early XR',label,g.steps,t.phase,g.phase,s.t,s.player.room,g.x.toFixed(3),g.z.toFixed(3),
          JSON.stringify([s.player.hidden,w.pulses,sensor()?.worked,s.pad?.turn,s.pad?.pressed,s.pad?.use,
            s.actors.filter(c=>c.awake&&c.mode!=='patrol').map(c=>[c.id,c.mode])]));
    }
    if(a.player){
      const screen=G.screen();
      s.figures=screen.creatures;
      if(extended||a.caught)Object.assign(s,{caught:a.caught,reports:screen.nights,closing:screen.words,
        title:screen.title,summaryLine:screen.last,board:t.words});
      s.rays=a.creatures.map((c,i)=>c.awake&&s.figures[i].shown&&t.phase==='night'?
        X.headIn(i,64,64)?.map(v=>v.length)??null:null);
    }
    rows.push(structuredClone(s));
    check(t.presenting&&t.views===2&&t.source==='VR sticks and hands'&&t.wish.hands===2,'lost headset '+label);
    if(first&&!closing&&t.phase!=='night'){
      if(!label)rows.at(-1).label='interruption';
      await photo();end('night ended during '+(label||'travel'));
    }
    if(marks.has(label)||picture)await photo();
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

  function replay(c,k){
    c.position.set(...k.pos);c.quaternion.set(...k.rot);
    c.updateAxes('thumbstick',...k.axes.slice(2));
    for(const [key,i] of [['trigger',0],['squeeze',1],['thumbstick',3],[c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]])
      c.setButtonValueImmediate(key,k.buttons[i]);
  }

  const grip=v=>W.setButtonValueImmediate('squeeze',v);
  const center=()=>L.updateAxes('thumbstick',0,0);
  try{
    X.hold(true,1);check(await X.enter(),'could not enter VR');
    for(const k of intro){
      if(k.label==='end-night')closing=true;
      H.position.set(...k.head.slice(0,3));H.quaternion.set(...k.head.slice(3));
      replay(L,k.left);replay(R,k.right);await frame(k.n,k.label);
      if(k.label==='start')first=G.night();
      if(k.label==='at-wall')offset=t.hands.inRig.left.map((v,i)=>v-xyz(W.position)[i]);
      if(k.label==='ready')extended=true;
      if(k.label==='end-night'&&t.phase!=='dawn')end('different outcome');
      if(k.label==='report'&&t.phase!=='title')end('missing report');
    }
  }catch(e){
    if(e!==ended)throw e;
    console.log('Early XR stop',JSON.stringify(stop));
    if(!shots.some(s=>s.index===rows.length-1)){
      const row=rows.at(-1);if(!row.label)row.label='interruption';await photo();
    }
    if(t.phase==='caught'){
      closing=true;center();home();grip(0);pitch(0);
      L.setButtonValueImmediate('thumbstick',0);R.updateAxes('thumbstick',0,0);
      for(const k of [18,36,60,84]){
        if(t.phase==='caught'&&t.catch.steps<k)await frame(k-t.catch.steps,'lunge-'+k,true);
      }
      for(let k=0;k<5&&t.phase==='caught';k++)await frame(hz,'black-'+k);
      if(t.phase==='title')await frame(hz,'report');
    }
  }
  return {device:H.name,before,first,light,menu,offset,beats,knowledge,phases,rows,shots,stop,final:G.night()};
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
    p.on('console',m=>{if(m.text().startsWith('Early XR'))console.log(m.text());});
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
  console.log('Early XR result',data.stop??data.final.player,data.beats.length,'ticks',data.shots.length,'pairs');
  // Retain observations even if a later colour or compression check
  // fails. A catch is a real result, never a win.

  const record={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,plan:digest(plan),
    opening:{record:a.record,standing:b.record,samples:intro.length,controls:digest(intro)},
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
  if(!data.stop)eq(digest(data.rows.map(({n,label,head,left,right})=>({n,label,head,left,right}))),digest(intro));
  if(data.stop||errors.length||failed.length||blocked.length)process.exitCode=2;
}finally{await browser?.close();await server.close();}
