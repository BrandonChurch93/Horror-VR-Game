// R402b/R410. node tools/lib/valve-handoff-live.mjs ROOT TAG left|right first|between
// First: use E before the first VR squeeze. Between: leave a stationary
// squeeze, then use E. Start the measured turn at identical work, with
// a fresh grip. Same live night across session exit/entry; no job edits.
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {pack} from './valve-sight-live.mjs';
const [root,tag,hand,route,...etc]=process.argv.slice(2);
assert(['left','right'].includes(hand)&&['first','between'].includes(route)&&!etc.length);
const light=hand==='left'?'right':'left',between=route==='between';
const {open,close,load,read,json,save,report:r}=await fixture(root,tag,'xr');
const {installHand}=await load('tools/xrfixdo.mjs');
const {BODY_HZ:hz,BODY_PER_RULE:per,RULES_DT:dt}=await load('src/core/time.js');
const {XR}=await load('src/xr/numbers.js');
const rules=json('config/rules.json'),asset=json('data/props.json').valve_wheel;
const job=json('data/map.json').jobs.find(j=>j.code==='J4');
const {x,y,z}=asset.place.find(p=>p.code===job.code),eye=rules.hand.eye;
const angle=XR.fix.jobs.J4.turn,back=XR.fix.behind,one=dt*angle/job.secs;
const allowance=Math.ceil(back/one)*dt,target=job.secs/2+allowance;
const eq=assert.deepEqual;
eq([hz,per,dt,job.secs,job.loud,angle,back,target,x,y,z],[60,15,.25,6,true,120,8,3.5,16.4,1.25,.39]);
eq(asset.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
const size=[1280,640];
const trial={light,hand,route,eye,hz,per,hub:[x,y,z],size,first:2,wakes:rules.wakes.map(()=>rules.night+1),
  stand:[job.x,job.y,0,Math.atan2(y-eye,job.y-z)*180/Math.PI]};
Object.assign(r,{test:'VR keyboard VR',trial,rows:[],shots:{},asset:asset.sha256,iwer:json('node_modules/iwer/package.json').version});
function stereo({browser}){
  return {browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+
      '\n;{const H=window.__headset=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});H.installRuntime({forceInstall:true});}'});
    return p;
  }}};
}
async function start({first,hand,light,hub,hz,eye,per,stand,wakes}){
  const X=window.__gameXR,H=window.__headset,F=window.__fx,g=window.__game;
  const C=H.controllers[hand],B=H.controllers[light],k='J4';
  const T=window.__switchTest={events:[],keys:[]};
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  X.hold(true,per);X.rules.wakes=wakes;Object.assign(X.rules.jobs,{first,jitter:0});
  H.position.set(0,eye,0);H.quaternion.set(0,0,0,1);
  for(const side of ['left','right']){
    const c=H.controllers[side];
    c.position.set(side==='left'?-.24:.24,eye-.42,-.24);c.quaternion.set(0,0,0,1);
  }
  g.onSounds((sounds,events,session)=>{
    const j=session.night.jobs.find(j=>j.code===k);if(!j)return;
    T.night??=session.night;check(T.night===session.night,'replaced night');
    T.events.push({step:session.body.state.steps,at:session.night.t,work:j.prog,done:j.fixedAt,
      sounds:sounds.filter(x=>x.job===k).map(x=>[x.what,x.loud??null]),fixed:events.some(x=>x.type==='fixed'&&x.job===k)});
  });
  for(const type of ['keydown','keyup'])addEventListener(type,e=>{
    if(e.code==='KeyE'&&!e.repeat)T.keys.push([type,e.isTrusted,F.fault(k)?.worked]);
  },true);
  const title=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+per);
  check(title.presenting&&title.phase==='title'&&title.views===2,'cannot enter title');
  B.setButtonValueImmediate('trigger',1);await X.after(1);
  B.setButtonValueImmediate('trigger',0);const begun=await X.after(1);
  check(begun.phase==='night'&&begun.settings.light===light&&begun.game.torch,'assignment');
  X.hold(true,hz);await X.after(first*hz);
  check(F.fault(k)?.fixedAt<0&&g.night().faults.length===1,'wrong first fault');
  X.hold(true,1);check(await F.stand(...stand),'stand');
  F.light(...hub);
  const point=by=>{const p=F.piece(k);return F.rim(p,p,(hand==='left'?-90:90)+by);};
  T.look=id=>{
    const n=g.night(),s=X.state(),a=F.piece(k,s),f=F.fault(k),h=a.left;
    const grips=g.things().grips.filter(x=>x.code===k);
    check(grips.length===1&&grips[0].body==='valve_wheel@J4','wheel count');
    return {id,step:s.game.steps,at:n.t,rule:n.step,seed:n.seed,room:n.player.room,awake:n.creatures.filter(x=>x.awake).length,
      pos:[n.player.x,n.player.z],faults:n.faults.length,work:f.worked,done:f.fixedAt,mesh:grips[0].value,phase:s.phase,
      present:s.presenting,source:s.source,views:s.views,side:s.settings.light,screen:g.screen().prompt,ink:s.words.promptLines,
      held:h.held,takes:h.takes,lets:h.lets,travel:h.travel,paid:a.paidTo,lag:a.lag,along:a.along,angle:a.angle,
      real:a.real,drawn:a.drawn,hand:s.fix.hand?.grip,grab:s.wish.grab,use:!!s.intent?.use};
  };
  T.advance=async({id,by,n,grip})=>{
    const before=X.state().game.steps;
    if(by!==null)F.put('grip',...point(by));
    C.setButtonValueImmediate('squeeze',Number(grip));X.hold(true,n);await X.after(n);
    const s=T.look(id);check(s.step===before+n,'body step '+id);
    return {...s,by,goal:by===null?null:point(by)};
  };
  T.align=async id=>{
    F.light(...hub);X.hold(true,1);await F.hand('grip',...point(0));
    return T.advance({id,by:0,n:per*2,grip:false});
  };
  return T.align('ready');
}
let ok=false;
try{
  const page=await open({tier:'quest',xrlight:light},{width:size[0],height:size[1]},stereo);
  await installHand(page,eye,light==='left');
  const go=(fn,arg)=>page.evaluate(fn,arg),until=fn=>page.waitForFunction(fn,null,{timeout:120000});
  const record=s=>{
    r.rows.push(s);save();
    console.log(s.id,s.step,s.work,s.held,'angle',s.mesh,'travel',s.travel,'lag',s.lag,s.screen);
    eq([s.phase,s.room,s.seed,s.awake,s.faults],['night','storage',1,0,1]);
    assert(Math.hypot(s.pos[0]-job.x,s.pos[1]-job.y)<1e-6);
    if(s.present){
      eq([s.source,s.views,s.side,s.real,s.drawn],['VR sticks and hands',2,light,true,false]);
      if(s.goal)assert(Math.hypot(...s.goal.map((v,i)=>v-s.hand[i]))<.0005);
      assert(Math.abs(s.angle+s.mesh)<1e-6);
    }else eq(s.source,'keyboard and mouse');
    return s;
  };
  const advance=async(id,by,n,grip)=>record(await go(a=>window.__switchTest.advance(a),{id,by,n,grip}));
  const snap=async id=>{
    const p=await go(()=>window.__gameXR.picture('image/png'));eq(p.state.game.steps,r.rows.at(-1).step);
    assert(p.state.veil.cut<.001);r.shots[id]=await pack(tag,id,Buffer.from(p.url.split(',')[1],'base64'),...size);save();
  };
  await page.click('#enter-vr');await until(()=>window.__gameXR.state().presenting);
  eq(record(await go(start,trial)).work,0);
  const prior=between?allowance:0;
  const stop=await advance('stationary',0,hz,between);eq([stop.held,stop.work],[between,prior]);
  const free=await advance('open',0,per*2,false);eq([free.held,free.work],[false,prior]);
  assert(await go(()=>{const g=window.__game;g.holdAt(g.night().step);return window.__gameXR.leave();}));
  await until(()=>!window.__gameXR.state().presenting&&window.__gameXR.state().source==='keyboard and mouse');
  const flat=record(await go(()=>window.__switchTest.look('flat')));eq([flat.step,flat.work],[free.step,prior]);
  const keys=async(id,count)=>{
    const to=await go(n=>{const g=window.__game;return g.holdAt(g.night().step+n);},count);
    await page.waitForFunction(n=>window.__game.night().step>=n,to,{timeout:120000});
    const s=record(await go(id=>window.__switchTest.look(id),id));eq(s.rule,to);return s;
  };
  const input=await keys('keyready',2);eq(input.work,prior);assert(input.screen.startsWith('E, held: Turn the wheel valve shut'));
  await page.keyboard.down('KeyE');const on=await keys('down',(target-prior)/dt);eq(on.work,target);
  await page.keyboard.up('KeyE');const after=await keys('up',4);eq(after.work,target);
  const pose=record(await go(async()=>{
    const X=window.__gameXR;X.hold(true,1);
    if(!await X.enter())throw Error('VR return unavailable');
    await X.after(0);return window.__switchTest.align('back');
  }));
  eq([pose.held,pose.work,pose.takes],[false,target,Number(between)]);
  const grip=await advance('take',0,1,true);eq([grip.work,grip.held],[target,true]);
  eq(grip.screen,'Turn the wheel valve shut (2.5 s)');await snap('take');
  const turns=[];
  for(let i=1;i<=24;i++){
    const by=i*one,s=await advance('arc'+i,by,per,true);turns.push(s);
    if(s.done<0){assert(s.held&&s.grab);assert(Math.abs(s.travel-by)<.001);}
    if(i===6||i===12)await snap(i===6?'thirty':'sixty');
  }
  const end=await advance('finished',angle,per*2,false);await snap('end');
  Object.assign(r,await go(()=>{const t=window.__switchTest;return {keys:t.keys,events:t.events};}));save();
  eq(r.keys,[['keydown',true,prior],['keyup',true,target]]);
  eq(r.payload[asset.file],asset.sha256);
  const loud=r.events.filter(e=>e.sounds.some(([k,b])=>k==='fixing'&&b));
  eq([loud.length,r.events.filter(e=>e.fixed).length,end.work,end.mesh,end.held,end.screen],[24,1,job.secs,0,false,'']);
  eq(end.takes,end.lets);eq(end.takes,1+Number(between));
  const firstAt=turns.find(s=>s.work>target)?.by;
  r.result={route,prior,keyTime:target-prior,atReturn:grip.work,lag:grip.lag,firstAt,
    after30:turns[5].work,after60:turns[11].work,work:end.work,done:end.done,loud:loud.length};
  console.log('Outcome',JSON.stringify(r.result));save();
  // Keep an intact record even on failure. A pre-existing half second
  // of lag is possible; E time is never an additional wrist rotation.
  // Compare the exact share difference, not an integer rounding of it:
  // (3.5/6 - 3/6) * 120 and (0.5/6) * 120 differ in binary arithmetic.
  const credited=(target-prior)/job.secs;
  eq(grip.paid,credited*angle,'wrong keyboard contribution');
  eq(grip.lag,(target/job.secs-credited)*angle,'keyboard progress charged to the returning hand');
  assert(firstAt<=back+2*one,'moving hand did not resume promptly');
  ok=true;
}finally{await close(ok);}
