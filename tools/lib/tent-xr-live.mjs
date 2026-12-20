// R488. Compare departure times at the last repair, in a fresh night.
// Start from the title in the same game as R487. The page gets only
// durations, annotations, headset poses and controller inputs. No saved
// state or hand-authored rule requests. Keep any refusal or loss.
// node tools/lib/tent-xr-live.mjs GAME R487_RESET OUT
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {inspectBuild,breakerGame} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {query,walk,eye as full} from './plant-xr-steps.mjs';
import {rules} from './listener-walk.mjs';
import {local as insideWork} from './inset-saved.mjs';

const [game,control,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(game&&control&&out&&!extra.length);
insideWork(control,out);
const eye=full/2,mode='tent';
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

const bytes=read(join(control,'visit.json.gz')),openingHash=sha(bytes);
eq(openingHash,'aa9d3f0ea3582c9a7bacfa9754874ca045886cee5e8feed7a6768a91c92317a1');
const {rows}=JSON.parse(gunzipSync(bytes));
const intro=rows.slice(0,rows.findIndex(r=>r.label==='reset-done')+1)
  .map(({n,label,head,left,right})=>({n,label,head,left,right}));
eq([intro.length,intro.at(-1).label,digest(intro)],
  [1013,'reset-done','9571d44acf5ccaa5763b75c9ecd8c0e3bd83dcf6bd0cba4d94e734defc0b06e6']);
const {hz,per,height}=plan,{player:speed,night:deadline}=rules;
eq([hz,per,height,speed.sneak,speed.walk,speed.run,deadline],[60,15,1.62,1,2,4,720]);
const dawn=rules.stage.dawn;
const tape={intro,hz,per,height,speed,deadline,dawn,delaySeconds:30};

async function visit({intro,hz,per,height,speed,deadline,dawn,delaySeconds}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],rows=[],shots=[],menu=[];
  const knowledge=[],phases=[];
  let extended=false,branch=false,closing=false;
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
    if(branch)knowledge.push({t:n.t,step:b.steps+1,
      actors:n.C.map(c=>[c.id,c.knowsHide,c.heardHide,c.heardAt,c.sees,c.node])});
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
  const marks=new Set(['back-to-hall','turn-east','flight','past-case','gauntlet','helmets','tent',
    'flap-contact','flap-grip','flap-80','flap-short','flap-request','flap-accepted',
    'enter-tent-1','enter-tent-3','enter-tent-5','shelter','safe-list','last-second',
    'doors','falling','chain','dawn-words','readout','report']);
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
    if(branch){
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
      if(branch||['start','inside','tap-release','sheltered','third-alert','ready','free','court','panel','reset-done'].includes(label))
        console.log('Tent XR',label,g.steps,t.phase,g.phase,s.t,s.player.room,g.x.toFixed(3),g.z.toFixed(3),
          JSON.stringify([s.player.hidden,w.pulses,sensor()?.worked,s.pad?.turn,s.pad?.pressed,s.pad?.use,
            s.actors.filter(c=>c.awake&&c.mode!=='patrol').map(c=>[c.id,c.mode])]));
    }
    if(a.player){
      const screen=G.screen();
      s.figures=screen.creatures;
      if(extended)Object.assign(s,{caught:a.caught,reports:screen.nights,closing:screen.words,
        title:screen.title,summaryLine:screen.last,board:t.words});
      s.rays=a.creatures.map((c,i)=>c.awake&&s.figures[i].shown&&t.phase==='night'?
        X.headIn(i,64,64)?.map(v=>v.length)??null:null);
    }
    rows.push(structuredClone(s));
    check(t.presenting&&t.views===2&&t.source==='VR sticks and hands'&&t.wish.hands===2,'lost headset '+label);
    if(extended&&!closing&&t.phase!=='night'){
      if(!label)rows.at(-1).label='interruption';
      await photo();end('night ended during '+(label||'travel'));
    }
    if(branch&&(marks.has(label)||picture))await photo();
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
      pad:f.state.fix.pieces.J6?.parts,edge:f.state.way.drawn,torch:f.state.torch});
  }
  function local([x,y,z]){
    const r=t.rig,a=r.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    return [c*(x-r.x)-s*(z-r.z),y-r.y,s*(x-r.x)+c*(z-r.z)];
  }
  function reach(q){W.position.set(...local(q).map((x,i)=>x-offset[i]));}
  const grip=v=>W.setButtonValueImmediate('squeeze',v);

  function replay(c,k){
    c.position.set(...k.pos);c.quaternion.set(...k.rot);
    c.updateAxes('thumbstick',...k.axes.slice(2));
    for(const [key,i] of [['trigger',0],['squeeze',1],['thumbstick',3],[c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]])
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
      // Both the inner push and the cloth edge move on a straight line.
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
  // Hold the click on the first step only. The game latches a sprint
  // while the stick stays tilted. There must be a neutral frame before
  // switching back to walking or sneaking.
  async function to(x,z,tag,pace='sneak',click=false){
    const dx=x-t.game.x,dz=z-t.game.z,a=t.body.look*Math.PI/180;
    const c=Math.cos(a),s=Math.sin(a),tilt=pace==='sneak'?.5:1;
    const axis=v=>Math.abs(v)<.0001?0:tilt*Math.sign(v);
    const u=axis(c*dx-s*dz),v=axis(s*dx+c*dz);
    if(Math.abs(u)+Math.abs(v)!==tilt)end('not an axial route '+tag);
    const n=Math.round(Math.hypot(dx,dz)*hz/speed[pace]);
    L.updateAxes('thumbstick',u,v);
    if(click){
      L.setButtonValueImmediate('thumbstick',1);await frame(1,tag+'-click');
      L.setButtonValueImmediate('thumbstick',0);
    }
    const stride=pace==='run'?per:hz;
    for(let k=n-Number(click);k>0;k-=stride){
      const last=k<=stride,at=t.game.steps+Math.min(k,stride);
      const path=pace==='run'?'stride-'+at:tag==='helmets'?'gauntlet':'';
      await frame(Math.min(k,stride),last?tag:path,pace==='run'&&!last);
      if(t.game.pace!==pace)end('wrong pace at '+tag);
    }
    if(Math.hypot(t.game.x-x,t.game.z-z)>.0001)end('blocked at '+tag);
  }
  async function delay(){
    // Keep the precise controller and head state at withdrawal. Let
    // 120 rules ticks pass, with all creatures still active.
    for(let k=1;k<=delaySeconds;k++)await frame(hz,'linger-'+k);
  }
  async function escape(){
    pitch(0);await turn(1,'back-to-hall');await turn(1,'turn-east');
    await to(8.5,23.3,'flight','run',true);await to(8.5,27.9,'past-case','run');
    center();await frame(1,'brake');
    await to(8.5,28,'line-up','walk');await to(12.5,28,'helmets','walk');
    center();pitch(-43);await frame(5,'tent');
    await edge('flap','H12','in','soft',200);
    if(t.game.phase!=='entering')end('tent refused');
    for(let i=1;i<=8&&t.game.phase==='entering';i++)await frame(per,'enter-tent-'+i);
    if(t.game.phase!=='hidden'||G.night().player.hidden!=='H12')end('lost the tent');
    await frame(2*per,'shelter');
    const last=deadline*hz-per+1;
    // Stop for the tablet near the end, not at a known monster position.
    // Photograph a changing threat in cover, if one crosses the opening.
    let seen=0;
    for(let j=1;last-t.game.steps>4*hz;j++){
      await frame(hz);
      const r=rows.at(-1);
      if(G.night().player.hidden!=='H12')end('lost cover');
      if(seen<3&&r.rays.some(e=>e?.some(Boolean))&&
         beats.at(-1).awake.some(a=>a.direct<10)&&j%3===0){
        r.label='gap-'+j;await photo();seen++;
      }
    }
    await list('safe-list');
    while(last-t.game.steps>hz)await frame(Math.min(hz,last-t.game.steps-hz));
    if(t.game.steps===last-hz)await frame(per,'last-second');
    if(last>t.game.steps+1)await frame(last-t.game.steps-1,'before-dawn');
    closing=true;await frame(1,'end-night',true);
    if(t.phase!=='dawn')end('different ending');
    const duration=Math.round((dawn.doors+dawn.words)*hz);
    let prev=0;
    for(const [age,label] of [[hz,'doors'],[hz*1.5,'falling'],[hz*2,'chain'],[hz*3,'dawn-words'],
        [hz*4,'readout'],[hz*5,'closing-1'],[hz*6,'closing-2'],[duration-1,'last-dawn'],[duration,'returned']]){
      await frame(age-prev,label);prev=age;
    }
    if(t.phase!=='title')end('no return to title');
    await frame(hz,'report');
  }
  try{
    X.hold(true,1);check(await X.enter(),'could not enter VR');
    for(const k of intro){
      H.position.set(...k.head.slice(0,3));H.quaternion.set(...k.head.slice(3));
      replay(L,k.left);replay(R,k.right);await frame(k.n,k.label);
      if(k.label==='start')first=G.night();
      if(k.label==='at-wall')offset=t.hands.inRig.left.map((v,i)=>v-xyz(W.position)[i]);
      if(k.label==='ready')extended=true;
      if(first&&t.phase!=='night')end('interrupted before leaving the keypad');
    }
    if(!extended||!offset||first?.seed!==32||first.brain||t.game.steps!==37145||
       sensor()?.code!=='J6'||sensor().fixedAt<0||panel().broken||G.night().effects.strobe||
       t.game.phase!=='free'||t.game.torch||t.game.tablet)end('different opening');
    branch=true;
    await delay();await escape();
  }catch(e){
    if(e!==ended)throw e;
    console.log('Tent XR stop',JSON.stringify(stop));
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
    p.on('console',m=>{if(m.text().startsWith('Tent XR'))console.log(m.text());});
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
  console.log('Tent XR result',data.stop??data.final.player,data.beats.length,'ticks',data.shots.length,'pairs');
  // Retain observations even if a later colour or compression check
  // fails. A catch is a real result, never a win.
  const record={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,plan:digest(plan),
    delay:tape.delaySeconds,opening:{record:openingHash,samples:intro.length,controls:digest(intro)},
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
  const saved=pack(record);
  write('visit.json.gz',saved);site.clean();
  console.log('Saved',sha(saved),data.rows.length,'batches',errors,failed,blocked);
  eq(digest(data.rows.slice(0,intro.length).map(({n,label,head,left,right})=>({n,label,head,left,right}))),digest(intro));
  if((data.stop&&data.stop.phase!=='caught')||errors.length||failed.length||blocked.length)process.exitCode=2;
}finally{await browser?.close();await server.close();}
