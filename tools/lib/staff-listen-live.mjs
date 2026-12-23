// Lead 1091. Replay R620 from the title on the locked game. Inputs only.
// Only saved live views are drawn to the colour buffer. A diagnostic
// redraw changes a drawing layer at zero elapsed steps, then restores it.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,existsSync} from 'node:fs';
import {resolve,join,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {tape,fade} from './staff-escape.mjs';
import {hz,per,hash,sha} from './listener-walk.mjs';
import {meter} from './cover-sample.mjs';
import {observe,record,card} from './locker-gap-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {launch} from './harness.mjs';
import {driver,space} from './van-xr-live.mjs';
import {build} from './trolley-right-live.mjs';

const eq=assert.deepStrictEqual,root=resolve('out/work');
export const at=t=>1+hz*t;
export const modes=['quiet','throw','dash','scatter','lit','late'];
export function design(mode,name){
  assert(modes.includes(mode));
  const drop=['throw','scatter'].includes(mode),lamp=['lit','late'].includes(mode);
  const fast=['dash','scatter','lit'].includes(mode);
  const base={name,pace:fast?'run':'sneak',depart:(lamp?298:34)*hz,
    drop,leave:mode==='quiet'?62*hz:null,dark:mode==='late',watch:(lamp?312:54)*hz};
  const more={
    quiet:[45.5,46.5,47.25,47.75,48.5,55,57.75],
    throw:[44.75,45.5,46.25,46.75],dash:[37.75],scatter:[37.75],
    lit:[302.5,303.25,303.75,304],late:[306.25,307.25]
  }[mode].map(at);
  const cfg=tape({...base,extra:more}),m=cfg.marks;
  const contact={quiet:null,throw:46.75,dash:37.75,scatter:37.75,lit:304,late:307.25}[mode];
  const end=contact===null?cfg.rows.at(-1).step:at(contact);
  const photos={
    quiet:[m.lift,m.aisle,m.inclose,m.inpull5,m.inarrive+fade,at(46.5),at(47.25),at(47.75),
      m.outclose,m.outpull5,m.outarrive+fade],
    throw:[m.swing4,m.inclose,m.inarrive+fade,at(45.5),at(46.25),end,end+24],
    dash:[m.corner,m.inpull5,end,end+24],
    scatter:[m.inpull5,end+24],
    lit:[m.inarrive+fade-1,at(302.5),at(303.25),end,end+24],
    late:[m.stand,m.inpull5,at(307.25),end+24].filter(k=>k<=end||k===end+24)
  }[mode];
  const pairs={
    quiet:[at(46.5),at(47.25),at(47.75)],throw:[at(45.5),at(46.25)],
    dash:[end],scatter:[],lit:[at(302.5),at(303.25)],late:[end]
  }[mode];
  return schedule(cfg,{mode,end,photos,pairs,who:lamp?1:2,contact});
}
export function schedule(cfg,{mode,end,photos,pairs,who,contact}){
  eq([per,hz,fade],[15,60,18]);
  const rows=cfg.rows.filter(q=>q.step<=end);
  eq(rows.at(-1).step,end);
  if(contact!==null)rows.push({...rows.at(-1),label:'lunge',step:end+24,n:24});
  const label=k=>'k'+k;
  eq(rows.filter(r=>photos.includes(r.step)).map(r=>r.step),photos);
  assert(new Set(photos).size===photos.length&&pairs.every(k=>photos.includes(k)));
  return {...cfg,mode,rows,end,pairs,who,contact,photos:photos.map(label)};
}
// This function runs inside the sealed page. No game code is replaced.
export async function walk(cfg,draw){
  const {rows,home,query,height,seed,hand,photos,pairs,who,end,contact}=cfg;
  const G=window.__game,X=window.__gameXR,H=window.__headset;
  const C=H.controllers[hand],T=H.controllers[query.xrlight];
  const must=(v,msg)=>{if(!v)throw Error('H6 '+msg);},copy=structuredClone;
  const vec=p=>[p.x,p.y,p.z],first=G.night(),events=[],shots=[],log=[],feed=[];
  const dist=(a,b)=>Math.hypot(...a.map((v,j)=>v-b[j]));
  const fix=x=>Math.round(x*1000)/1000;
  must(first.seed===seed&&first.player.room==='office'&&!first.brain&&!first.faults.length&&
    X.state().game.steps===0&&first.phase==='night','not the fresh office');
  let session;
  G.onSounds((sounds,ev,s)=>{
    must(!session||s===session,'night changed');session=s;
    const b=s.body.state,n=s.night,m=s.body.makers[9];
    const actors=n.C.map(c=>{
      const [x,z]=n.posOf(c);
      return [c.mode,c.awake,c.sees,c.knowsHide,c.heardHide,c.heardAt,c.last,c.node,fix(x),fix(z),fix(c.dP)];
    });
    events.push(copy({step:b.steps,t:n.t,input:s.inputs.at(-1),ev,noise:n.sounds,sounds,actors,
      phase:b.phase,hidden:n.P.hidden,holding:b.holding,object:[m.x,m.y,m.z,m.air,m.broken]}));
  });
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  for(const k of ['left','right']){
    const c=H.controllers[k];c.position.set(...home[k]);c.quaternion.set(0,0,0,1);
    c.updateAxes('thumbstick',0,0);
    for(const b of ['squeeze','trigger','thumbstick'])c.setButtonValueImmediate(b,0);
  }
  X.hold(true,1);must(await X.enter(),'enter');
  let s=await X.after(0);
  const offset=s.hands.inRig.left.map((v,k)=>v-vec(C.position)[k]);
  must(Math.hypot(...offset)<.2&&s.presenting&&s.views===2&&s.game.steps===0,'initial pose');
  const start={head:s.head,light:s.settings.light,source:s.source,clock:s.step,game:s.game};
  function aim(depth,up){
    const [x,y,z]=home[query.xrlight],a=Math.atan2(x,depth+z)/2;
    const b=Math.atan2(up-y,Math.hypot(x,depth+z))/2;
    T.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  const match=(snap,probe)=>{
    for(const a of [snap.state,probe.state])must(a.views===2&&a.step===s.step&&a.game.steps===s.game.steps&&
      a.phase===s.phase&&a.way.pulses===s.way.pulses&&a.game.holding===s.game.holding,'changed display');
    must(snap.state.counts.pictures===probe.state.counts.pictures,'frame count');
    return {url:snap.url,gl:probe.eyes,frame:snap.state.counts.pictures,unlike:probe.unlike};
  };
  let clock=0,priorPhase='';
  for(const row of rows){
    const {label,axes,steer,click,pose,pitch,grip,n,step}=row,tag='k'+step;
    H.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
    C.position.set(...pose.map((v,k)=>v-offset[k]));
    if(label==='ready')aim(1.16,G.things().makers[9].on+.13);
    if(label==='lift')aim(1.3,1.05);
    if(label==='north')aim(3.4,1.1);
    if(label==='inreach1')aim(.55,1.12);
    C.updateAxes('thumbstick',...axes);T.updateAxes('thumbstick',steer,0);
    C.setButtonValueImmediate('thumbstick',Number(click));
    C.setButtonValueImmediate('squeeze',Number(grip));
    C.setButtonValueImmediate('trigger',Number(!!row.trigger));T.setButtonValueImmediate('trigger',Number(!!row.light));
    let left=n,pic,p,details;
    do{
      const count=Math.min(left,60),save=count===left&&photos.includes(tag);
      draw.begin(!save);X.hold(true,count);
      [s,pic,p]=await Promise.all([X.after(count),save&&X.picture('image/png'),save&&X.probe()]);
      details=draw.read();clock+=count;left-=count;
      must(s.presenting&&s.views===2&&s.tier==='quest'&&s.wish.hands===2&&s.settings.light==='right'&&
        s.seen.now==='visible'&&s.source===start.source&&s.step===start.clock+clock,'clock or headset '+clock);
      feed.push([count,s.step,s.game.steps,s.counts.pictures,details]);
    }while(left);
    const R=G.night(),g=s.game,W=s.way,obj=G.things().makers[9],pad=window.__pads(C,hand);
    must(step===clock&&!g.tablet&&obj.code==='N10'&&pad.same&&pad.connected,'device '+step);
    const item=copy({label,step,n,clock:s.step,t:R.t,frame:s.counts.pictures,phase:s.phase,
      gameStep:g.steps,state:g.phase,hidden:g.hidden,spot:R.player?.hidden,room:R.player?.room,pace:g.pace,
      x:g.x,z:g.z,yaw:g.yaw,pitch:g.pitch,holding:g.holding,offered:s.hands.canTake,
      air:obj.air,broken:obj.broken,drawn:obj.drawn,point:[obj.x,obj.y,obj.z],torch:g.torch,lit:s.torch?.on,
      edge:W.cur,near:W.near,pulses:W.pulses,last:W.last,hand:s.hands.left,inRig:s.hands.inRig.left,
      pad:[pad.squeeze,C.inputSource.gamepad.buttons[0].value,T.inputSource.gamepad.buttons[0].value],
      axes:[...C.inputSource.gamepad.axes].slice(2,4),steer:T.inputSource.gamepad.axes[2],
      ask:s.asked,grab:s.intent?.grab,use:s.intent?.use,throw:s.intent?.throw?s.thrown:null,
      head:s.head,rig:s.rig,cut:s.veil.cut,shell:s.hide.on,words:s.words.promptLines,prompt:g.prompt,
      bounds:g.prompt?X.promptIn():null,actors:R.creatures,caught:R.caught,catchStep:s.catch?.steps});
    log.push(item);
    if(pic||s.phase!==priorPhase||label==='stand'||label==='swing4'||label.endsWith('arrive'))
      console.info('Cover',cfg.mode,step,label,s.phase,g.phase,g.holding,W.pulses,item.cut,R.t);
    priorPhase=s.phase;
    must(s.phase===(contact!==null&&step>=end?'caught':'night')&&g.steps===Math.min(step,end),
      'timing '+JSON.stringify([step,g.steps,s.phase,label,R.t,R.result?.reason,W.pulses,W.cur]));
    if(step===1014)must(g.holding===9&&Math.hypot(g.x-45.35,g.z-6.25)<1e-5,'table');
    if(label==='stand')must(Math.hypot(g.x-49.15,g.z-1.45)<1e-5,'walk');
    if(label==='inclose'||label==='outclose')must(W.cur?.code==='H6'&&W.cur.held,'grip '+JSON.stringify(item));
    if(label.endsWith('pull5'))must(W.last?.code==='H6'&&W.last.step===step-1,'request '+JSON.stringify(item));
    if(g.phase==='free'&&s.phase==='night')must(dist(item.inRig,pose)<.0001,'pose '+label);
    if(!pic)continue;
    const shot={label:tag,step,frames:[{...match(pic,p),mask:false,draws:details}]};
    must(shot.frames[0].frame===item.frame,'wrong live picture');shots.push(shot);
    if(pairs.includes(step)){
      const frozen=JSON.stringify(R),rays=X.headIn(who,160,160);shot.head=rays;shot.who=who;
      let absent=false;
      try{
        for(const mask of [true,false]){
          const count=X.leaveOut(who,mask);absent=mask;
          shot.parts??=count;must(count===shot.parts&&count>0,'actor mask');
          draw.begin(false);
          const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
          shot.frames.push({...match(f,p),mask,draws:draw.read()});
        }
      }finally{if(absent)X.leaveOut(who,false);}
      must(frozen===JSON.stringify(G.night()),'time moved');
    }
  }
  return {query,visits:[{id:cfg.mode,log}],first,start,offset,events,feed,shots,stop:null,final:G.night()};
}
export const hook=';('+observe.toString()+')();';
export const code='async config=>('+walk.toString()+')(config,('+meter.toString()+')())';
export function load(dir,cfg,b,program=code,watch=hook){
  eq(dirname(resolve(dir)),root);eq(realpathSync(dir),resolve(dir));eq(basename(dir),cfg.name);
  const bytes=read(join(dir,'visit.json.gz')),v=JSON.parse(gunzipSync(bytes,{maxOutputLength:48e6}));
  eq([v.config,v.summary,v.script,v.card,v.version,v.iwer,v.program,v.hook],
     [cfg,b.summary,b.summary.js,card,'159.0.8154.6',driver,sha(program),sha(watch)]);
  eq([v.query,v.visits.map(q=>q.id),v.shots.map(q=>q.label)],[cfg.query,[cfg.mode],cfg.photos]);
  const info=network(v,b);
  console.log('H6 receipt',cfg.mode,sha(bytes),JSON.stringify(info),v.events.length,v.feed.length,v.shots.length);
  return {dir,visit:sha(bytes),v};
}
export async function run(dir,cfg,b,program=code,watch=hook,post){
  eq(dirname(resolve(dir)),root);eq(realpathSync(dirname(dir)),root);eq(basename(dir),cfg.name);
  assert(!existsSync(dir)&&/^[a-z][a-z0-9-]+$/.test(cfg.name));
  assert(/; [0-9]+xrStaff[A-Za-z0-9]+ /.test(read(join(root,'slot.lock/who.txt'),'utf8')));
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|feedAgain)\(/.test(program));
  space(16*1024*1024);const browser=await launch();
  try{await record(cfg,program,watch,dirname(dir),browser,b,post);}
  finally{await browser.close();}
  return load(dir,cfg,b,program,watch);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['plan','record','read'].includes(op));
  if(op==='plan'){
    for(const m of modes){
      const v=design(m,'test-'+m);console.log(m,hash(v.rows),v.end,v.photos.join(' '));
    }
  }else{
    const cfg=design(mode,basename(dir)),b=await build();
    console.log('H6',cfg.mode,hash(cfg.rows),sha(code),sha(hook));
    if(op==='record')await run(dir,cfg,b);
    else load(dir,cfg,b);
    b.site.clean();process.exit(0);
  }
}
