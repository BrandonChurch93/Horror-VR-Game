// R564. Full title-to-title XR input test for the J4/J6/J11 route.
// node tools/lib/tree-xr-dawn-live.mjs plan
// node tools/lib/tree-xr-dawn-live.mjs press|center|fixed out/work/NEW
// A mechanics check, not a performance measurement or continuous footage.
// No game patch, saved state, changes to clocks, or injected action source.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz,per,rules} from './listener-walk.mjs';
import {eye,seed} from './tree-xr-route.mjs';
import {fold} from './tree-xr-fold-live.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {candidate,network,itinerary as opening} from './tree-xr-valve-live.mjs';
import {restart} from './tree-xr-office.mjs';
import {faceStatue} from './tree-xr-face.mjs';

const eq=assert.deepEqual;
// R565. Leave the original press itinerary AND observer byte-for-byte
// intact. Each alternate visit has its own complete, predetermined tape.
function turnItinerary(mode){
  const counter=mode==='center';
  assert(counter||mode==='fixed');
  const p=faceStatue(counter),{rows,timeline}=p;
  const press=itinerary('press');
  eq([p.keep,rows.length,timeline[p.keep-1].k,timeline[1011].k,timeline[1016].k],[1006,1110,37591,37621,37646]);
  eq(rows.slice(0,p.keep),press.rows.slice(0,p.keep));
  eq(p.commands,counter?'f05aac80412d8f641bb8d942d69aa02f5887f4797b427183be22cf9ed5d0d209':
    '3b602f948fe62fc8a1265dc4c52b752b8e26cb43312cd6e862958fe6c7e5836f');
  // Record the one clipped board on the way IN, before we branch.
  // Use the same camera feed without the two test redraws this time.
  const photos={953:'edge',1004:'restored',1005:'lowered',1006:'first-turn',1008:'looking-right',
    1010:'last-safe',1011:counter?'stopped':'caught'};
  if(counter)Object.assign(photos,{952:'before-edge',954:'after-edge',1013:'near-center',
    1016:'at-target',1017:'straight',1108:'last-second',1109:'end-night'});
  const compare=counter?['edge','looking-right','last-safe','stopped','at-target','straight','last-second']:
    ['looking-right','last-safe','caught','lunge','impact'];
  const allow=new Set([0,1,2]);
  for(const k of Object.keys(photos)){allow.add(+k-1);allow.add(+k);}
  const {turn,face,black}=rules.stage.catch;
  eq([(turn+face)*hz,(turn+face+black)*hz],[84,180]);
  const tail=counter?press.payload.tail.map(([k,s])=>[k,['dawn-words','report'].includes(s)?s:'']):
    [[6,'lunge'],[12,'facing'],[18,'impact'],[36,'reach'],[72,'close'],[85,'black'],[120,''],[180,''],[240,'report']];
  const age=timeline[counter?rows.length-1:1011].k-(counter?hz*rules.night-per+1:627*hz+1);
  eq(age,counter?15:0);
  return {...p,turn:mode,payload:{rows,photos,allow:[...allow].sort((a,b)=>a-b),compare,age,tail,eye,seed}};
}
export function itinerary(mode){
  if(mode!=='press')return turnItinerary(mode);
  const p=restart(mode),{rows,timeline,labels:L}=p;
  const prior=opening('ten'),{doors,words}=rules.stage.dawn;
  eq([seed,eye,hz,per,doors,words,rules.night],[666,640,60,15,3.5,3,720]);
  eq([rows.length,prior.rows.length,timeline.at(-1).k],[1100,282,43201]);
  eq(rows.slice(0,prior.rows.length),prior.rows);
  eq(p.commands,'20394590a1eb91bd827c25b977504a51740a7f5d580a6f78e4b5c74b361f8e1a');
  const tags=['end-turn','read-tablet','face-fault',...['1','5','9','enter'].map(k=>'hold-reset_key_'+k+'-2'),
    'lift-reset_key_enter','read-result','stop-at-wheel','read-pad2','before-chairs','past-chairs',
    'to37','stop-at-third','face-recorder','short-restart','restart-1','restart-16','restart-31',
    'restart-32','release-restart','check-recorder','read-recorder'];
  const byStep=new Map(tags.map(q=>[L[q],q.replaceAll('_','-')]));
  const hall=timeline.find(q=>q.k>=591.5*hz+1).k;
  const scans=[[hall,'warning'],[36547,'approach'],[36554,'beam-on'],[36631,'closing-in'],
    [36715,'crossing'],[36775,'turning'],[43171,'last-second'],[43201,'end-night']];
  for(const [k,name] of scans){assert(!byStep.has(k));byStep.set(k,name);}
  const photos=Object.fromEntries(timeline.filter(t=>byStep.has(t.k)).map(t=>[t.i,byStep.get(t.k)]));
  eq(Object.keys(photos).length,byStep.size);
  const compare=['approach','beam-on','closing-in','crossing','turning','stop-at-third','face-recorder','restart-16'];
  for(const label of compare)assert(Object.values(photos).includes(label));
  const allow=new Set([0,1,2]);
  // Also draw the moving picture just before every sampled packet.
  for(const i of Object.keys(photos)){allow.add(+i-1);allow.add(+i);}
  const age=timeline.at(-1).k-(hz*rules.night-per+1);
  eq(age,15);
  const limit=(doors+words)*hz;
  const tail=[[hz,'doors'],[hz*1.5,'falling'],[hz*2,'chain'],[hz*3,'dawn-words'],
    [hz*4,'readout'],[hz*5,'closing-1'],[hz*6,'closing-2'],[limit-1,'last-dawn'],
    [limit,'returned'],[limit+hz,'report']];
  return {...p,payload:{rows,photos,allow:[...allow].sort((a,b)=>a-b),compare,age,tail,eye,seed}};
}

// This entire function runs in the page. Record the same incoming pads,
// guard, jobs and Listener as the full-draw 282-packet control. No branch
// is driven by an actor observation. The full input tape is fixed above.
async function visit({rows,photos,allow,compare,age,tail,eye,seed}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),log=[],beats=[],shots=[];
  let first=null,stop=null,interruption=null,t,session;
  const check=(ok,reason)=>{if(!ok)throw Error(reason);};
  const xyz=q=>[q.x,q.y,q.z],rot=q=>[...xyz(q),q.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  const sample=n=>({n,head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R)});
  function use(c,r){
    c.position.set(...r.pos);c.quaternion.set(...r.rot);
    c.updateAxes('thumbstick',...r.axes.slice(2));
    for(const [name,i] of [['trigger',0],['squeeze',1],['thumbstick',3],[c===L?'x-button':'a-button',4]])
      c.setButtonValueImmediate(name,r.buttons[i]);
  }
  function apply(a){
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));
    use(L,a.left);use(R,a.right);
  }
  function ranges(points){
    const runs=[];
    for(const i of points){
      const p=runs.at(-1);
      if(p&&p[0]+p[1]===i)p[1]++;
      else runs.push([i,1]);
    }
    return runs;
  }

  // IWER uses the canvas as the headset surface here. Keep every
  // offscreen pass including shadow maps and security-camera pictures.
  // Suppress only the unsaved, cleared-on-next-frame canvas color draws.
  // Never read a sample from such a packet. Count skips independently.
  const gl=document.getElementById('view').getContext('webgl2');
  const native={},methods=['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'];
  let bound=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING),omit=false;
  let draws;
  const begin=skip=>{omit=skip;draws={omit,canvas:0,other:0,skipped:0};};
  begin(false);
  native.bindFramebuffer=gl.bindFramebuffer;
  gl.bindFramebuffer=function(target,frame){
    if(target!==gl.READ_FRAMEBUFFER)bound=frame;
    return native.bindFramebuffer.call(this,target,frame);
  };
  for(const key of methods){
    native[key]=gl[key];
    gl[key]=function(...args){
      if(bound==null&&omit){draws.skipped++;return;}
      if(bound==null)draws.canvas++;else draws.other++;
      return native[key].apply(this,args);
    };
  }
  G.onSounds((sounds,events,s)=>{
    const b=s.body.state,n=s.night,c=n.C.find(q=>q.id==='listener'),o=s.body.makers[2],S=n.C[0];
    const witness={t:n.t,mode:c.mode,node:c.node,last:c.last,player:c.ep?.player??false,heard:c.heardAt,
      hide:c.heardHide,at:n.posOf(c),guard:[b.x,b.z],dist:c.dP,air:o.air,
      sound:n.sounds,hidden:n.P.hidden,entering:n.P.entering};
    beats.push(structuredClone({step:b.steps,rule:n.step,phase:b.phase,input:s.inputs.at(-1),
      sounds,events,witness,jobs:n.jobs.map(j=>[j.code,j.fixedAt]),progress:n.jobs.map(j=>[j.code,j.prog]),
      wet:[...(n.F.water??[])],holding:b.holding,jar:[o.x,o.y,o.z],broken:o.broken,
      awake:n.C.filter(v=>v.awake).map(v=>v.id),caught:n.done?n.result.catchWhile:null,
      security:{t:n.t,beam:n.P.flash,lit:S.lit,sees:S.sees,at:n.posOf(S),range:S.dP,lamp:n.C[1].mode,
        listener:c.mode,blind:n.F.nocam,strobe:n.F.strobe}}));
  });
  function shotFrame(f,p,r,mask,refresh){
    const a=f.state;
    for(const v of [a,p.state]){
      check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&v.game.steps===r.game.steps&&
        v.game.phase===r.game.phase&&v.phase===r.phase&&v.views===2&&v.words.prompt===r.prompt&&
        v.way.pulses===r.pulses,'picture drift at '+r.label);
    }
    check(!draws.omit&&!draws.skipped&&draws.canvas>0,'suppressed photo '+r.label);
    return {mask,refresh,url:f.url,gl:p.eyes,frame:a.counts.pictures,head:a.head,rig:a.rig,torch:a.torch,
      veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines,
      feed:G.screen().feed,draws:{...draws},glError:gl.getError()};
  }
  async function photograph(r,f,p){
    const label=r.label,state=G.night();
    const s={index:log.length-1,label,clock:r.clock,step:r.game.steps,frames:[shotFrame(f,p,r,false,false)]};
    shots.push(s);
    const actor=compare.includes(label),refresh=label==='read-recorder';
    if(!actor&&!refresh)return;
    if(actor){
      check(state.creatures[0].id==='statue','wrong actor');
      s.head=X.headIn(0,eye,eye)?.map(ranges)??null;
    }
    let omitted=false;
    try{
      for(const mask of actor?[true,false]:[false,false]){
        if(actor){
          const parts=X.leaveOut(0,mask);omitted=mask;
          s.parts??=parts;check(parts>0&&parts===s.parts,'part count changed');
        }
        if(refresh)check(G.feedAgain(),'camera not available');
        begin(false);
        const [u,q]=await Promise.all([X.picture('image/png'),X.probe()]);
        s.frames.push(shotFrame(u,q,r,mask,refresh));
      }
    }finally{if(omitted)X.leaveOut(0,false);}
    check(JSON.stringify(state)===JSON.stringify(G.night()),'night moved during '+label);
  }
  async function frame(n,i,label=''){
    const save=!!label,omit=i!==null&&!allow.includes(i);
    check(!(omit&&save),'sample schedule');
    begin(omit);X.hold(true,n||1);
    const [time,f,p]=await Promise.all([X.after(n),save?X.picture('image/png'):null,save?X.probe():null]);
    t=time;
    const a=G.night(),screen=G.screen(),w=t.way,b=t.game;
    const things=a.player?G.things():null;
    const r=structuredClone({i,label,controls:sample(n),clock:t.step,count:t.counts.pictures,nightSteps:t.counts.nightSteps,
      phase:t.phase,t:a.t,rule:a.step,player:a.player,actors:a.creatures,figures:screen.creatures,
      caught:a.caught,result:a.result,reports:screen.nights,source:t.source,seen:t.seen.now,present:t.presenting,views:t.views,
      tier:t.tier,light:t.settings.light,game:b,head:t.head,rig:t.rig,torch:t.torch,
      intent:t.intent,asked:t.asked,wish:t.wish,throw:t.thrown,swing:t.swing,
      raw:t.hands.inRig.left,hand:t.hands.left,held:t.hands.heldAt,gloves:t.hands.drawn,
      cur:w.cur,edge:w.drawn,near:w.near,edgeShown:w.shown,
      pulses:w.pulses,last:w.last,panel:w.panel,bar:w.bar,inner:w.inner,
      drawn:X.handsDrawn(),boardState:t.tablet,display:t.words.screenLines,alerts:a.faults,
      water:a.effects?.water,wheel:t.fix.pieces.J4,grasp:t.fix.hand,other:t.fix.right,
      rim:things?things.grips.filter(g=>g.code==='J4'):null,
      tablet:screen.tablet,tabletWords:screen.tabletWords,onGlove:t.hands.tabletOnHand,
      hide:t.hide,veil:t.veil,catch:t.catch,prompt:t.words.prompt,lines:t.words.promptLines,board:t.words.at.prompt,
      inside:t.words.prompt?X.promptIn():null,title:t.words.screenLines,jar:things?.makers[2]??null,
      rays:a.player&&t.phase!=='title'?X.headIn(2,64,64)?.map(v=>v.length)??null:null,
      pads:Array.from(session.inputSources,q=>q.handedness).sort(),draws:{...draws},feed:screen.feed,
      face:screen.tabletFace,glove:t.hands.gloves,out:a.effects?.camerasOut,strobe:a.effects?.strobe,
      sensor:t.fix.pieces.J6,recorder:t.fix.pieces.J11,buttons:things?.grips.filter(g=>g.code==='J6'||g.code==='J11'),
      signals:things?.tellLight?.tells?.filter(g=>g.code==='J6'||g.code==='J11'),
      clockText:a.clock,closing:screen.words,summaryLine:screen.last,isTitle:screen.title,screen:t.words.screen,
      links:(i===null||i>=rows.length-2)?G.boxes()[0][0].slice(-160):null});
    const {inRig,rightAt,leftShown,rightShown,lowest,floor,rest,curls}=t.hands;
    r.fit=structuredClone({inRig,rightAt,leftShown,rightShown,lowest,floor,rest,curls,body:t.body});
    log.push(r);
    check(session===H.activeSession&&r.present&&r.seen==='visible'&&r.views===2&&r.source==='VR sticks and hands'&&
      r.wish.hands===2&&r.tier==='quest'&&r.light==='right','lost headset at packet '+i);
    if(i!==null&&i%50===0||save)console.log('Dawn XR',i,label,b.steps,r.t,r.phase,r.player?.room,
      r.draws.canvas,r.draws.other,r.draws.skipped,screen.feed?.drawn,r.prompt);
    if(save)await photograph(r,f,p);
  }
  try{
    check(before.phase==='title'&&!before.night,'not the first title');
    apply(rows[0]);X.hold(true,1);check(await X.enter(),'could not enter');
    session=H.activeSession;
    for(const [i,a] of rows.entries()){
      apply(a);await frame(a.n,i,photos[i]);
      if(i<2){check(t.phase==='title','left title early');continue;}
      if(i===2){
        first=G.night();
        check(first.phase==='night'&&first.seed===seed&&first.night===1&&first.step===0&&
          !first.brain&&first.player.room==='office'&&!first.faults.length,'different opening');
      }
      if(t.phase!=='night'){
        interruption={i,clock:t.step,step:t.game.steps,phase:t.phase,t:G.night().t,result:G.night().result};
        break;
      }
    }
    check(interruption?.phase==='dawn'&&interruption.i===rows.length-1,'different ending');
    check(t.counts.nightSteps===t.game.steps,'night clock drift');
    for(const [at,label] of tail){
      await frame(at-age,null,label);age=at;
    }
    check(t.phase==='title','no title after dawn');
  }catch(e){
    stop={error:String(e),samples:log.length,clock:t?.step,step:t?.game.steps,phase:t?.phase};
    console.log('Dawn XR STOP',JSON.stringify(stop));
  }finally{for(const key in native)gl[key]=native[key];}
  return {device:H.name,before,first,log,beats,shots,interruption,stop,final:G.night()};
}
export function observer(plan){
  let s=visit.toString();
  if(plan.turn==='fixed'){
    // Only change which interruption to require. A different catch
    // cannot be relabelled as the chosen one, or made to win.
    const end="interruption?.phase==='dawn'&&interruption.i===rows.length-1";
    eq(s.split(end).length,2);
    s=s.replace(end,"interruption?.phase==='caught'&&interruption.i===1011&&t.catch?.steps===age&&interruption.result?.caughtBy==='statue'");
  }
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry)\(/.test(s));
  return '('+s+')('+JSON.stringify(plan.payload)+')';
}
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrDawn[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrDawn slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Dawn',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Dawn XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,fold.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,mode){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary(mode);
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[fold.game,fold.tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(mode==='plan'){
    const p=itinerary('press'),code=observer(p);
    const b=await candidate();b.site.clean();
    console.log(JSON.stringify({build:b.summary,steps:p.timeline.at(-1).k,packets:p.rows.length,
      commands:p.commands,program:sha(code),warmAndRead:p.payload.allow.length,shots:p.payload.photos,tail:p.payload.tail}));
  }else{
    assert(dir);await capture(mode,dir,await candidate());
  }
}
