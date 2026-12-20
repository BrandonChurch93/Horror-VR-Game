// R493. Run ONE route on the compiled game, in the single renderer slot.
// node tools/lib/van-xr-live.mjs GAME NEW_DIRECTORY sprint|run-walk
// A catch ends input playback even if it came before the hand action.
// Keep the actual caught/black/title sequence, including a partial batch.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,statfsSync,realpathSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {inspectBuild,breakerGame} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha} from './locker-night.mjs';
import {schedule,query,eye} from './van-xr-route.mjs';
import {store} from './van-xr-pixels.mjs';
import {right,versions,changed} from './van-right-route.mjs';

const eq=assert.deepEqual;
export const driver='954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844';

// Self-contained for page.evaluate. The only non-input intervention is
// to omit and restore rig 2 for comparison while NO time is passing.
export async function visit({rows,marks,after,eye,handsAndFloor=false}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),log=[],beats=[],shots=[];
  let first=null,stop=null,interruption=null,t;
  const check=(ok,reason)=>{if(!ok)throw Error(reason);};
  const xyz=q=>[q.x,q.y,q.z],rot=q=>[...xyz(q),q.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  const sample=n=>({n,head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R)});
  function use(c,r){
    c.position.set(...r.pos);c.quaternion.set(...r.rot);
    c.updateAxes('thumbstick',...r.axes.slice(2));
    for(const [name,i] of [['trigger',0],['squeeze',1],['thumbstick',3]])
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
  async function photograph(r,label){
    const state=G.night(),s={index:log.length-1,label,clock:r.clock,step:r.game.steps,frames:[]};
    shots.push(s);const compare=t.phase==='night'||(t.phase==='caught'&&!state.caught?.black);
    if(compare){
      check(state.creatures[2].id==='listener','wrong actor');
      s.head=X.headIn(2,eye,eye)?.map(ranges)??null;
    }
    let omitted=false;
    try{
      for(const mask of compare?[false,true,false]:[false]){
        if(omitted!==mask){
          const parts=X.leaveOut(2,mask);omitted=mask;
          s.parts??=parts;check(parts>0&&parts===s.parts,'mesh count changed');
        }
        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
        const a=f.state;
        s.frames.push({mask,url:f.url,gl:p.eyes,frame:a.counts.pictures,head:a.head,rig:a.rig,
          torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines});
        for(const v of [a,p.state])check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&
          v.game.steps===r.game.steps&&v.game.phase===r.game.phase&&v.phase===r.phase&&
          v.views===2&&v.words.prompt===r.prompt&&v.way.pulses===r.pulses,'drift at '+label);
      }
    }finally{if(omitted)X.leaveOut(2,false);}
    check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);
  }
  // As in the game session, the callback follows the rules update and
  // precedes the next body step. Never infer an event time from a photo.
  G.onSounds((sounds,events,s)=>{
    const b=s.body.state,n=s.night,c=n.C.find(q=>q.id==='listener'),o=s.body.makers[2];
    const witness={t:n.t,mode:c.mode,node:c.node,last:c.last,player:c.ep?.player??false,heard:c.heardAt,
      hide:c.heardHide,at:n.posOf(c),guard:[b.x,b.z],dist:c.dP,air:o.air,
      sound:n.sounds,hidden:n.P.hidden,entering:n.P.entering};
    beats.push(structuredClone({step:b.steps,rule:n.step,phase:b.phase,input:s.inputs.at(-1),
      sounds,events,witness,holding:b.holding,jar:[o.x,o.y,o.z],broken:o.broken,
      awake:n.C.filter(v=>v.awake).map(v=>v.id),caught:n.done?n.result.catchWhile:null}));
  });
  async function frame(n,i){
    X.hold(true,n||1);t=await X.after(n);
    const a=G.night(),screen=G.screen(),w=t.way,b=t.game;
    const r=structuredClone({i,controls:sample(n),clock:t.step,count:t.counts.pictures,nightSteps:t.counts.nightSteps,
      phase:t.phase,t:a.t,rule:a.step,player:a.player,actors:a.creatures,figures:screen.creatures,
      caught:a.caught,result:a.result,reports:screen.nights,source:t.source,seen:t.seen.now,present:t.presenting,views:t.views,
      tier:t.tier,light:t.settings.light,game:b,head:t.head,rig:t.rig,torch:t.torch,
      intent:t.intent,asked:t.asked,wish:t.wish,throw:t.thrown,swing:t.swing,
      raw:t.hands.inRig.left,hand:t.hands.left,held:t.hands.heldAt,gloves:t.hands.drawn,
      cur:w.cur,edge:w.drawn,near:w.near,edgeShown:w.shown,
      pulses:w.pulses,last:w.last,hide:t.hide,veil:t.veil,catch:t.catch,
      prompt:t.words.prompt,lines:t.words.promptLines,board:t.words.at.prompt,
      inside:t.words.prompt?X.promptIn():null,title:t.words.screenLines,
      jar:a.player?G.things().makers[2]:null,
      rays:a.player&&t.phase!=='title'?X.headIn(2,64,64)?.map(v=>v.length)??null:null});
    if(handsAndFloor){
      const {inRig,rightAt,leftShown,rightShown,lowest,floor,rest,curls}=t.hands;
      r.fit=structuredClone({inRig,rightAt,leftShown,rightShown,lowest,floor,rest,curls,body:t.body});
    }
    log.push(r);
    check(r.present&&r.seen==='visible'&&r.views===2&&r.source==='VR sticks and hands'&&
      r.wish.hands===2&&r.tier==='quest'&&r.light==='right','lost headset at packet '+i);
    if(i!==null&&i<3)return;
    const active=i!==null;
    const ended=active&&r.phase!=='night';
    if(ended)interruption={i,clock:r.clock,step:b.steps,phase:r.phase,t:r.t,result:a.result,catch:t.catch};
    if(ended||!active||marks.includes(b.steps)){
      const label=ended?'interrupted':active?'step-'+b.steps:'end-'+(r.clock-interruption.clock+interruption.catch.steps);
      console.log('Van XR',label,i,r.phase,b.steps,r.t,b.phase,r.player?.hidden,r.actors?.[2]?.mode,r.prompt);
      await photograph(r,label);
    }
  }
  try{
    check(before.phase==='title'&&!before.night,'not the first title');
    apply(rows[0]);X.hold(true,1);check(await X.enter(),'could not enter');
    for(const [i,a] of rows.entries()){
      apply(a);await frame(a.n,i);
      if(i<2){check(t.phase==='title','left the title early');continue;}
      if(i===2){
        first=G.night();
        check(first.phase==='night'&&first.seed===1&&first.night===1&&first.step===0&&
          !first.brain&&first.player.room==='office'&&!first.faults.length,'different opening');
      }
      if(interruption)break;
    }
    if(interruption){
      check(interruption.phase==='caught'&&t.catch,'not a recorded catch');
      // The rest of this drawing may already contain lunge steps.
      // Do not rewind, or label their first drawn view catch step zero.
      let at=t.catch.steps;
      for(const k of after){
        if(k<=at)continue;
        check(k-at<=60,'closing interval too long');
        await frame(k-at,null);at=k;
      }
      check(t.phase==='title','no return to title');
    }
  }catch(e){
    stop={error:String(e),samples:log.length,clock:t?.step,step:t?.game.steps,phase:t?.phase};
    console.log('Van XR STOP',JSON.stringify(stop));
  }
  return {device:H.name,before,first,log,beats,shots,interruption,stop,final:G.night()};
}

export function space(bytes=0){
  const f=statfsSync('.');
  assert(f.bsize*f.bavail>2101248*1024+bytes+65536,'low disk space');
}
async function record(game,out,mode){
  const turn=Object.hasOwn(versions,mode),route=turn?right(mode):schedule(mode);
  const expected=turn?versions[mode]:breakerGame;
  for(const p of [game,out])eq(dirname(resolve(p)),resolve('out/work'));
  eq(realpathSync(game),resolve(game));eq(realpathSync(dirname(out)),resolve('out/work'));
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const slot=turn?(mode==='right-old'?'rightOld':'rightNew'):'van'+(mode==='sprint'?'Sprint':'Walk');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+slot+' ').exec(owner)?.[1];
  assert(pid,'Run under the exclusive '+slot+' renderer slot');
  process.kill(+pid,0);
  space(16*1024*1024);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq(sha(iwer),driver);eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  const {site,files,summary}=inspectBuild(game);
  eq(summary.game,expected.game);
  for(const file of ['config/rules.json','data/map.json','data/nav.json','data/free.u8','data/sight.u8',
    'src/xr/body.js','src/xr/input.js','src/xr/way.js','src/xr/hide.js','src/xr/numbers.js',
    'src/xr/index.js','src/xr/hands.js','src/xr/words.js','src/xr/veil.js','src/game/game.js',
    'src/game/body.js','src/game/session.js','src/sim/night.js']){
    if(mode==='right-new'&&Object.hasOwn(changed,file))eq(sha(site.read(file)),changed[file],file);
    else assert(read(file).equals(site.read(file)),file);
  }
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body());
    eq([script,info.commit],[expected.js,expected.game.slice(0,7)]);
    const data=await page.evaluate(visit,route.payload);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,tape:route.tape,
      commands:route.commands,errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),data.interruption,data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'samples',data.beats.length,'rules',
      data.shots.length,'stereo checkpoints',failed,blocked,errors);
    if(data.stop||errors.length||failed.length||blocked.length)process.exitCode=2;
  }finally{await browser?.close();await server.close();}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,out,mode,...rest]=process.argv.slice(2);
  assert(game&&out&&mode&&!rest.length);
  await record(game,out,mode);
}
