// R527 matched recordings (hand-play checker). Only writes to a new capture directory.
// The job 414 hold visit on seed 132 (tools/lib/recorder-route.mjs, route('hold')), every input the
// same from the title, with ONE change: the two X presses that lower the tablet after the alert
// ('lower') and raise it after the press ('verify') are left out, so Camera 4 stays up through the
// outage, the walk back and the whole press. No placement or page hooks. Sound off. Only again mode asks for diagnostic redraws.
// It only reads: the headset's two eyes (lossless) and the game's own count of camera pictures drawn.
//   node tools/lib/tablet-outage-record.mjs plan [SEED] [natural|again]
//   node tools/lib/tablet-outage-record.mjs record NEW_DIR [GAME] [SEED] [natural|again]
//        GAME: commit whose game files are checked out (default HEAD). SEED: default 132. On another seed the
//        same inputs are sent; the night is played first in Node (no browser) to learn when J11 breaks, only to
//        choose which draws to keep. It refuses a seed on which J11 does not break on this route.
//        natural (default): nothing but reading. again: straight after the FIRST draw without the card has been
//        read untouched, the game's own test door __game.feedAgain() is asked twice, each followed by ONE held
//        picture with no step of the game (after(0)) and no new input: 'again-1' and 'again-2'. The draws after
//        them are then no longer the natural course of the feed; the report says so.
//   node tools/lib/tablet-outage-record.mjs read DIR
// record needs out/work/slot.lock/who.txt holding 'lead pid PID; NNNxrFeed ' and NEW_DIR under out/work.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,resolve,dirname} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {serve,admit} from '../../tools/lib/static-night-package.mjs';
import {openGame,launch} from '../../tools/lib/harness.mjs';
import {sha,hash} from '../../tools/lib/listener-walk.mjs';
import {space,driver} from '../../tools/lib/van-xr-live.mjs';
import {store} from '../../tools/lib/van-xr-pixels.mjs';
import {compile} from '../../tools/lib/stride-live.mjs';
import {route,query,eye,offset} from '../../tools/lib/recorder-route.mjs';
import {playNight} from '../../tools/lib/night-xr-tape.mjs';

const eq=assert.deepEqual;
const extra=['hall','return-office','metre','short','touch','tick-21'];
async function plan(seed=132,mode='natural'){
  assert(Number.isInteger(seed)&&seed>=0&&['natural','again'].includes(mode));
  const p=route('hold'),{rows,labels,k}=p;
  const at=n=>labels.indexOf(n),X=rows.map((r,i)=>r.left.buttons[4]?labels[i]:null).filter(Boolean);
  eq(X,['raise','lower','verify','put-down']);
  rows[at('lower')].left.buttons[4]=0;rows[at('verify')].left.buttons[4]=0;   // the only change
  // When does J11 break on this seed with these inputs? The rules in Node, no browser, nothing drawn.
  // (That replay ends on a check of its own for other tests; its ticks are complete before it.)
  const ticks=[];
  try{await playNight({seed,offset},rows,null,{tick:q=>ticks.push(q)});}catch(e){assert(e.code==='ERR_ASSERTION',e);}
  eq(ticks.length,210);
  const events=ticks.flatMap(q=>q.events.map(e=>[q.time,e.type,e.job??e.hide??e.who??null]));
  const tick=ticks.find(q=>q.events.some(e=>e.type==='break'&&e.job==='J11'));
  assert(tick,'J11 does not break on this route on seed '+seed+': '+JSON.stringify(events));
  assert(tick.step<=k[at('short')],'J11 breaks too late for the press on seed '+seed);
  const card=k.findIndex(n=>n>=tick.step),pre=card-1;assert(pre>at('view-4'),'J11 breaks before Camera 4 is up');
  const names=labels.map((l,i)=>l||'row-'+i),from=at('tick-31'),to=at('next');
  const want=mode==='again'?['touch','last-32','tick-32','tick-33','switch']
    :['before','break','alert',...extra,...labels.slice(from,to+1)];
  const photos=names.filter((n,i)=>i===pre||i===card||want.includes(n));
  if(seed===132)eq([names[pre],names[card]],['before','break']);
  return {seed,mode,rows,names,photos,events,breaks:[tick.time,tick.step,names[pre],names[card]],commands:hash(rows),original:p.commands};
}
async function play({rows,photos,names,again}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right,log=[],shots=[];
  const check=(v,n)=>{if(!v)throw Error(n);},xyz=q=>[q.x,q.y,q.z];
  function apply(a){
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));
    for(const [c,r] of [[L,a.left],[R,a.right]]){
      c.position.set(...r.pos);c.quaternion.set(...r.rot);c.updateAxes('thumbstick',...r.axes.slice(2));
      for(const [key,i] of [['trigger',0],['squeeze',1],['thumbstick',3],
        [c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]])
        c.setButtonValueImmediate(key,r.buttons[i]);
    }
  }
  let t,stop=null,card=false,done=false;
  const xr=()=>Promise.all([X.probe(),X.picture('image/png')]);
  function reading(i,n,label,p,f,held){
    const s=G.screen(),state=G.night(),things=state.player?G.things():null,w=s.tabletWords;
    const r=structuredClone({i,n,label,held,step:t.game.steps,pictures:t.counts.pictures,t:state.t,room:state.player?.room,
      tablet:s.tablet,camera:w?.camera??null,name:w?.name??null,noPicture:w?.noPicture??null,lines:w?.lines??null,
      drawn:s.feed.drawn,onHand:t.hands.tabletOnHand,drawnIn:t.hands.tabletDrawnIn,tabletAt:t.hands.tabletAt,
      tabletEyes:t.tablet.eyes,head:[...xyz(H.position),...xyz(H.quaternion),H.quaternion.w],left:xyz(L.position),
      body:[t.game.x,t.game.z,t.game.yaw,t.game.pitch],fault:state.faults?.[0]??null,pressed:t.fix.pieces.J11?.pressed,
      lit:things?.boots.find(q=>q.code==='J11')?.lit,prompt:t.words.prompt,
      creatures:s.creatures.map(c=>[c.name,c.shown,c.at]),night:JSON.stringify(state).length});
    log.push(r);
    if(p){
      const dims=v=>[v.counts.pictures,v.step,v.game.steps,v.phase,v.views,v.words.prompt];
      shots.push({index:i,label,step:r.step,frames:[{url:f.url,gl:p.eyes,probe:dims(p.state),frame:dims(f.state),unlike:p.unlike}]});
      console.log('Feed XR',label,r.step,r.t,r.room,'tablet',r.tablet,'cam',r.camera,'card',r.noPicture?1:0,'drawn',r.drawn,
        'worked',r.fault?.worked,'pressed',r.pressed,r.prompt);
    }
    return r;
  }
  try{
    const before=G.night();check(before.phase==='title'&&before.night===0,'not title');
    apply(rows[0]);X.hold(true,1);check(await X.enter(),'no XR');
    const session=H.activeSession;check(session,'no session');
    for(const [i,a] of rows.entries()){
      const {n}=a,label=names[i],save=photos.includes(label);
      apply(a);X.hold(true,n||1);
      const [time,pf]=await Promise.all([X.after(n),save?xr():null]);
      t=time;
      check(H.activeSession===session,'session changed');
      const r=reading(i,n,label,pf?.[0],pf?.[1],false);
      if(r.noPicture)card=true;
      if(again&&card&&!done&&r.tablet&&!r.noPicture){
        // The first draw without the card has been read as it came. Now, with no step and no new input,
        // the camera's picture is asked for again, twice.
        done=true;
        for(const j of [1,2]){
          const ok=G.feedAgain();
          const [time2,pf2]=await Promise.all([X.after(0),xr()]);
          t=time2;reading(i,0,'again-'+j,pf2[0],pf2[1],ok?'feedAgain':'feedAgain refused');
        }
      }
      check(t.presenting&&t.views===2&&t.seen.now==='visible'&&t.wish.hands===2,'lost headset '+i);
      check(t.phase===(i<2?'title':'night'),'interrupted at '+i);
    }
  }catch(e){
    stop={error:String(e),step:t?.game.steps,phase:t?.phase,count:log.length};
    console.log('Feed XR STOP',JSON.stringify(stop));
  }
  return {device:H.name,log,shots,stop,final:G.night()};
}
const scriptFor=p=>'('+play.toString()+')('+JSON.stringify({rows:p.rows,photos:p.photos,names:p.names,again:p.mode==='again'})+')';
const git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trim();

async function record(out,commit='HEAD',seed=132,mode='natural'){
  const p=await plan(seed,mode),code=scriptFor(p),q={...query,seed};
  const owner=read('out/work/slot.lock/who.txt','utf8'),pid=/lead pid ([1-9][0-9]*); [0-9]+xrFeed /.exec(owner)?.[1];
  assert(pid,'Use one xrFeed slot');process.kill(+pid,0);space(16*1024*1024);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const game=git('rev-parse',commit+'^{commit}'),tree=git('rev-parse',game+'^{tree}');
  const {site,files,summary}=await compile(game,tree);     // stops unless the checked-out game files are GAME's
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R527 target',JSON.stringify(summary));
  console.log('R527 seed',seed,mode,'J11 breaks [t, step, last draw before, first card draw]',JSON.stringify(p.breaks),'night in Node',JSON.stringify(p.events));
  console.log('R527 head',git('rev-parse','HEAD'),'commands',p.commands,'(hold route',p.original+')','script',sha(code),'this file',sha(read(process.argv[1])));
  mkdirSync(out);
  const save=(path,bytes)=>{space(bytes.length);writeFileSync(join(out,path),bytes,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Feed XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,q,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,game.slice(0,7)]);assert(card.includes('SwiftShader'));
    const data=await Promise.race([page.evaluate(code),new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(Error('XR page crashed')));
    })]);
    await browser.close();browser=null;
    for(const s of data.shots)await store(s,save,eye);     // lossless WebP 1280x640, checked against the GL readout
    const rec={summary,head:git('rev-parse','HEAD'),script,version,card,iwer:driver,query:q,mode,breaks:p.breaks,eye,commands:p.commands,
      program:sha(code),errors,failed,blocked,photos:p.photos,...data};
    const bytes=gzipSync(JSON.stringify(rec)+'\n',{level:9});save('feed.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),data.log.length,'readings',data.shots.length,'stereo draws',version,card,failed,blocked,errors,data.stop);
    console.log('Result',JSON.stringify(data.final.faults));
    if(data.stop||errors.length||failed.length||blocked.length)process.exitCode=1;   // the record is kept either way
  }finally{await browser?.close();await server.close();}
  await report(out);
}

// Reads a record back. Nothing is drawn again.
async function report(dir){
  const v=JSON.parse(gunzipSync(read(join(dir,'feed.json.gz')))),shot=new Set(v.shots.map(s=>s.label));
  const log=v.log.filter(r=>!r.held),held=v.log.filter(r=>r.held),again=v.mode==='again';
  const say=(...a)=>console.log('FEED',...a),J=JSON.stringify;
  const row=r=>r?`${r.label} step ${r.step} t ${r.t} cam ${r.camera} card ${r.noPicture?1:0} drawn ${r.drawn} picture kept ${shot.has(r.label)}`:'NONE';
  const iCard=log.findIndex(r=>r.noPicture),B=log[iCard-1];
  const iUp=log.findIndex((r,i)=>i>iCard&&iCard>0&&r.tablet&&!r.noPicture),E=log[iUp];
  const iR=again?-1:log.findIndex((r,i)=>i>=iUp&&iUp>0&&r.tablet&&!r.noPicture&&r.drawn>B.drawn),Rf=log[iR];
  const C5=log.find((r,i)=>i>iCard&&r.camera===5&&!r.noPicture);
  const out=log.filter((r,i)=>i>=iCard&&iCard>0&&(iUp<0||i<iUp));
  say('game',v.summary.game,'js',v.summary.js,'html',v.summary.html,'manifest',v.summary.manifest,'seed',v.query.seed,'mode',v.mode??'natural','stop',J(v.stop));
  say('last pre-outage draw:',row(B));
  say('outage:',out.length,'draws with the card, steps',out[0]?.step,'to',out.at(-1)?.step,'; tablet up in all',out.every(r=>r.tablet),
    '; camera',[...new Set(out.map(r=>r.camera))].join(','),'; cumulative camera count under the card',[...new Set(out.map(r=>r.drawn))].join(','),
    '; new pictures under the card',B && out.length ? out.at(-1).drawn-B.drawn : 'UNKNOWN');
  say('first exposed (first draw with no card, as it came):',row(E));
  if(B&&E&&B.creatures)say('creatures [name, shown, at] at the last pre-outage draw',J(B.creatures),'and at first exposed',J(E.creatures),'; moved or changed',J(B.creatures)!==J(E.creatures));
  if(!again)say('first refreshed (first draw whose camera picture was drawn after the outage):',row(Rf));
  else say('first refreshed in the natural course: NOT READ in this mode (the held redraws come first; use mode natural)');
  say('Camera 5:',row(C5));
  if(E)say('OLD PICTURE AT FIRST EXPOSURE BY THE GAME\'S OWN COUNT (no camera picture drawn since before the outage):',E.drawn===B.drawn,
    again?'':'; steps from first exposed to first refreshed '+(Rf?Rf.step-E.step:'UNKNOWN')+' ; draws between '+(Rf?iR-iUp:'UNKNOWN'));
  const px=async n=>sharp(join(dir,n+'.webp')).removeAlpha().raw().toBuffer();
  const keys=['step','t','head','left','body','tabletAt','fault','pressed','lit','prompt','creatures','night','camera','noPicture','lines'];
  async function diff(a,b,what){
    if(!a||!b||!shot.has(a.label)||!shot.has(b.label)){say('pixels',what,'UNKNOWN: a picture is missing');return null;}
    if(a.label===b.label){say('pixels',what,'the same draw ('+a.label+')');return null;}
    const [p,q]=await Promise.all([px(a.label),px(b.label)]),unlike=keys.filter(k=>J(a[k])!==J(b[k]));
    const n=[0,1].map(e=>{let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;
      for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){const o=3*(y*2*eye+e*eye+x);
        if(p[o]!==q[o]||p[o+1]!==q[o+1]||p[o+2]!==q[o+2]){n++;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}
      return [n,(e?'right ':'left ')+n+(n?' px in x '+x0+'-'+x1+' y '+y0+'-'+y1:' px')];});
    say('pixels',what,a.label,'vs',b.label+':',n.map(q=>q[1]).join('; '),'; readings that differ between the two:',unlike.length?unlike.join(','):'none');
    return n[0][0]+n[1][0];
  }
  await diff(log[iUp-1],E,'last card draw vs first exposed');
  if(!again){
    const d=await diff(E,Rf,'first exposed vs first refreshed');
    await diff(Rf,log[iR+1],'first refreshed vs the draw after it');
    if(d===0)say('THE FEED DID NOT CHANGE NATURALLY in this visit (first exposed and first refreshed are equal in every pixel): pixels cannot tell old from new here; the count above is the only sign.');
  }else{
    const [a1,a2]=held;
    for(const h of held)say('held redraw:',row(h),'; asked',h.held,'; steps of the game since first exposed',h.step-E.step,'; headset pictures since',h.pictures-E.pictures);
    const d1=await diff(E,a1,'first exposed (untouched) vs held redraw 1'),d2=await diff(a1,a2,'held redraw 1 vs held redraw 2');
    if(d1!==null&&d2!==null)say(d1>0&&d2===0?'BY PIXELS: the first exposed draw is NOT what a redraw at the same step gives, and the redraw repeats exactly: an old camera picture was exposed.'
      :d1===0&&d2===0?'BY PIXELS: the first exposed draw EQUALS a redraw at the same step, and the redraw repeats exactly: fresh at first exposure, or the scene has not changed (see the creatures line and the count).'
      :'BY PIXELS: the two held redraws are NOT equal to each other ('+d2+' px): the redraw does not repeat exactly, so the first comparison ('+d1+' px) proves nothing by itself.');
  }
}

const [action,dir,...more]=process.argv.slice(2);
if(action==='plan'){
  eq(more.length<=1,true);const p=await plan(dir===undefined?132:+dir,more[0]),code=scriptFor(p);new Function('return '+code);
  console.log('Ready feed',p.seed,p.mode,p.commands,sha(code),p.rows.length,p.photos.length,p.photos.join(','),'J11 breaks',JSON.stringify(p.breaks));
}else if(action==='record'){assert(dir&&more.length<=3);await record(dir,more[0],more[1]===undefined?132:+more[1],more[2]);}
else{eq([action,more],['read',[]]);await report(dir);}
