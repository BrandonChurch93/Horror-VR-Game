// R484. Take the default R483 controller samples back to a fresh title,
// not to a saved player. Only controls, duration and a label go back in.
// node tools/lib/second-xr-live.mjs GAME R483_RIGHT OUT [trace]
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

import {load} from './lever-prompt-check.mjs';
import {rules} from './listener-walk.mjs';

const [game,control,out,mode='pictures',...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(game&&control&&out&&!extra.length&&['pictures','trace'].includes(mode));
const eye=mode==='trace'?full/5:full;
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

const {v,record:openingHash}=load(game,control,'right');
eq(v.rows.at(-1).label,'inside');
eq(v.final.player.hidden,'H7');
const {hz,per,height}=plan;
const {sneak}=rules.player;
eq([hz,per,height,sneak],[60,15,1.62,1]);
const intro=v.rows.map(({n,label,head,left,right})=>({n,label,head,left,right}));
const tape={intro,hz,per,height,sneak,mode};

async function visit({intro,hz,per,height,sneak,mode}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],rows=[],shots=[],menu=[];
  const W=L,F=R,light='right',sign=1;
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

  const track=()=>G.night().faults[1];
  const knob=()=>t.fix.pieces.J12?.parts[0];
  const sights=new Set();
  const marks=new Set(['second-alert','exit-short','outside-clear','west','return-hall',
    'rest-door','tap-dark','tap-light','wrist','tap-done','list-empty','stall','pull-short','sheltered']);
  // Check the two turns immediately before the open stall, even if
  // the player never gets the chance to take its edge.
  marks.add('toward-stalls');marks.add('toward-door');
  let extended=false;
  async function frame(n,label=''){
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
      console.log('Second XR',label,g.steps,s.t,g.phase,s.player.room,s.prompt,
        JSON.stringify([track()?.worked,s.tap?.part.held,w.cur?.d,w.pulses,s.player.hidden,s.player.flashlight]));
    }
    if(a.player){
      const screen=G.screen();
      s.figures=screen.creatures;
      // Projection samples alone know nothing of occluding walls. Keep
      // the actual two eyes as well on a close pass across the view.
      s.rays=a.creatures.map((c,i)=>c.awake&&s.figures[i].shown?
        X.headIn(i,64,64)?.map(v=>v.length)??null:null);
      if(extended&&g.phase==='free'){
        const pass=a.creatures.find((c,i)=>c.awake&&s.rays[i]?.some(Boolean)&&
          Math.hypot(c.x-g.x,c.z-g.z)<12&&!sights.has(c.id));
        if(pass){
          sights.add(pass.id);
          if(!s.label)s.label='pass-'+pass.id;
          marks.add(s.label);
        }
      }
    }
    rows.push(structuredClone(s));
    check(t.presenting&&t.views===2&&t.source==='VR sticks and hands'&&t.wish.hands===2,'lost headset '+label);
    if(extended&&(a.over||t.phase!=='night')){
      if(!s.label)rows.at(-1).label='ended';
      await photo();end('night ended during '+(label||'travel'));
    }
    if(extended&&marks.has(s.label))await photo();
  }
  async function photo(){
    const row=rows.at(-1),{label}=row;
    check(label&&!shots.some(v=>v.label===label),'bad photo label');
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    for(const v of [f.state,p.state])check(v.counts.pictures===p.state.counts.pictures&&
      v.game.steps===row.game.steps&&v.phase===row.phase&&v.game.phase===row.game.phase&&
      v.words.prompt===row.prompt&&v.way.pulses===row.pulses&&gap(v.hands.inRig.left,row.raw)<1e-5,
      'drift at '+label);
    shots.push({label,index:rows.length-1,step:f.state.game.steps,frame:f.state.counts.pictures,
      gl:p.eyes,url:f.url,head:f.state.head,rig:f.state.rig,hide:f.state.hide,veil:f.state.veil,
      tap:f.state.fix.pieces.J12?.parts[0],edge:f.state.way.drawn,torch:f.state.torch});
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
  async function list(tag){
    W.position.set(-.08,height-.21,-.4);pitch(-14);
    W.setButtonValueImmediate('x-button',1);await frame(1,tag+'-raise');
    W.setButtonValueImmediate('x-button',0);await frame(2*per,tag);
    W.setButtonValueImmediate('x-button',1);await frame(1,tag+'-lower');
    W.setButtonValueImmediate('x-button',0);await frame(2*per,tag+'-down');
    home();pitch(0);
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
  const center=()=>L.updateAxes('thumbstick',0,0);
  async function turn(dir,tag){
    center();R.updateAxes('thumbstick',dir,0);
    await frame(hz,tag);
    R.updateAxes('thumbstick',0,0);
    await frame(1,tag+'-settled');
  }
  async function to(x,z,tag){
    const dx=x-t.game.x,dz=z-t.game.z,a=t.body.look*Math.PI/180;
    const c=Math.cos(a),s=Math.sin(a),axis=v=>Math.abs(v)<.0001?0:.5*Math.sign(v);
    const u=axis(c*dx-s*dz),v=axis(s*dx+c*dz);
    if(Math.abs(u)+Math.abs(v)!==.5)end('not an axial route '+tag);
    L.updateAxes('thumbstick',u,v);
    const n=Math.round(Math.hypot(dx,dz)*hz/sneak);
    for(let k=n;k>0;k-=hz)await frame(Math.min(hz,k),k>hz?'':tag);
    center();
    if(Math.hypot(t.game.x-x,t.game.z-z)>.0001)end('blocked at '+tag);
  }
  // The hand starts at the live handle. Its six-centimetre offset
  // rotates about the vertical axis, as does the controller's own
  // grip offset. Keep the contact point on the actual moving part.
  function wrist(cw){
    const {axis,at}=knob();
    check(axis[0]===0&&axis[1]===1&&axis[2]===0,'unexpected tap axis');
    const h=-cw*Math.PI/360,c=Math.cos(2*h),s=Math.sin(2*h),[x,y,z]=offset;
    W.quaternion.set(0,Math.sin(h),0,Math.cos(h));
    const pivot=[c*x+s*z,y,-s*x+c*z];
    W.position.set(...local(at).map((v,i)=>v-pivot[i]));
  }
  try{
    X.hold(true,1);check(await X.enter(),'could not enter VR');
    for(const k of intro){
      H.position.set(...k.head.slice(0,3));H.quaternion.set(...k.head.slice(3));
      replay(L,k.left);replay(R,k.right);await frame(k.n,k.label);
      if(k.label==='start')first=G.night();
      if(k.label==='at-wall')offset=t.hands.inRig.left.map((v,i)=>v-xyz(W.position)[i]);
      if(first&&t.phase!=='night')end('interrupted on opening route');
    }
    if(!offset||first?.seed!==32||first.brain||G.night().player.hidden!=='H7'||t.game.torch)
      end('did not reach dark cover');
    extended=true;
    // No skipping time, changing the seed, placing a player, or
    // replacing the alarm with the one in the desktop recording.
    let waited=0;
    while(!track()&&t.phase==='night'){
      await frame(hz,++waited%30===0?'watch-'+waited:'');
      if(t.game.phase!=='hidden'||t.game.torch)end('lost dark cover');
    }
    await list('second-alert');
    if(track()?.code!=='J12')end('different alert');
    pitch(-36);await frame(6,'exit-offer');
    await edge('exit','H7','out','soft',150);
    if(t.game.phase!=='exiting')end('exit refused');
    for(let i=1;i<=4*per&&t.game.phase==='exiting';i++){
      const label=i===3*per?'first-free':i===3*per-1?'last-exit':i%per===0?'exiting-'+i:'';
      await frame(1,label);
    }
    if(t.game.phase!=='free')end('still exiting');
    await frame(2*per,'outside-clear');
    L.updateAxes('thumbstick',0,-.5);await frame(1,'first-step');center();
    await to(53.6,5.8,'plant-aisle');await to(55,5.8,'door-line');await to(55,11.8,'service');
    await turn(1,'west');await to(30,11.8,'hall-door');await turn(-1,'south');
    await to(30,15.6,'plinth');await to(26,15.6,'return-hall');await to(26,24.6,'aisle');
    await to(29.4,24.6,'south-aisle');await to(29.4,30.6,'return-lobby');
    await to(32,30.6,'skirt');await to(32,37.5,'lobby-cross');await turn(-1,'east');
    await to(34,37.5,'rest-door');await to(37.9,37.5,'basin');await turn(-1,'north-again');
    await to(37.9,36.3,'sink');
    pitch(-37);await frame(2*per,'tap-dark');
    if(t.game.focus?.kind!=='job'||t.game.focus.i!==11||!t.fix.pieces.J12?.real||
       knob()?.body!=='tap_handle@J12'||knob().kind!=='knob')end('no room tap offered');
    aim(knob().at);R.setButtonValueImmediate('trigger',1);await frame(1,'relight');
    R.setButtonValueImmediate('trigger',0);await frame(2*per,'tap-light');
    reach(knob().at);await frame(4,'tap-contact');
    const span=track().secs*hz,batch=5,sw=knob().sweep;
    grip(1);await frame(1,'tap-grip');
    if(!knob().held)end('missed tap');
    let half=false;
    for(let k=batch;k<=span+3*per&&track().fixedAt<0;k+=batch){
      wrist(sw*Math.min(1,k/span));
      const middle=!half&&k>=span/2;
      await frame(batch,middle?'wrist':k===span?'end-turn':'');
      if(middle)half=true;
      if(!knob().held&&track().fixedAt<0)end('wrist interrupted');
    }
    if(track().fixedAt<0)end('tap not shut');
    grip(0);home();aim(knob().at);await frame(1,'tap-release');
    await frame(2*per,'tap-done');
    await list('list-empty');
    await to(37.9,37.5,'back');await to(36.5,37.5,'middle');
    await turn(1,'toward-stalls');await turn(1,'toward-door');
    await to(36.5,37.95,'near-stall');
    pitch(-42);if(t.way.cur?.rest)aim(t.way.cur.rest);
    await frame(2*per,'stall');
    if(!G.night().hides.open.includes('H23'))end('stall locked');
    await edge('pull','H23','in','shut',200);
    if(t.game.phase!=='entering')end('stall refused');
    for(let i=1;i<=8&&t.game.phase==='entering';i++)await frame(per,'enter-stall-'+i);
    if(t.game.phase!=='hidden'||G.night().player.hidden!=='H23')end('stall interrupted');
    await frame(2*per,'sheltered');
  }catch(e){
    if(e!==ended)throw e;
    console.log('Second XR stop',JSON.stringify(stop));
    if(extended&&!shots.some(s=>s.index===rows.length-1)){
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
    p.on('console',m=>{if(m.text().startsWith('Second XR'))console.log(m.text());});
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
  console.log('Second XR result',data.stop??data.final.player,data.beats.length,'ticks',data.shots.length,'pairs');
  // Retain observations even if a later colour or compression check
  // fails. A catch is a real result, never a completed stall entry.
  const record={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,plan:digest(plan),
    opening:{record:openingHash,samples:intro.length,controls:digest(intro)},
    errors,failed,blocked,requests:server.requests,...data};
  const pack=o=>gzipSync(JSON.stringify(o)+'\n',{level:9});
  const observations=pack({...record,shots:data.shots.map(({url,...s})=>s)});
  write('observations.json.gz',observations);
  console.log('Observations',sha(observations));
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
  const bytes=pack(record);
  write('visit.json.gz',bytes);site.clean();
  console.log('Saved',sha(bytes),data.rows.length,'batches',errors,failed,blocked);
  eq(digest(data.rows.slice(0,intro.length).map(({n,label,head,left,right})=>({n,label,head,left,right}))),digest(intro));
  if((data.stop&&data.stop.phase!=='caught')||errors.length||failed.length||blocked.length)process.exitCode=2;
}finally{await browser?.close();await server.close();}
