// Follow-up to VR 244. Check the actual DOM button, not the __gameXR.enter() shortcut.
// node tools/lib/xr-return-click.mjs COMPILED_CHECKOUT FRESH_TAG
// Under IWER the stereo canvas covers the flat Leave button. Use session.end for exits ONLY.
// An exit of 2 is an observed failed first click, even if releasing pointer lock recovers.
// The emulator and browser key events cannot establish what physical Esc or a Quest would do.
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {pack} from './valve-sight-live.mjs';
const [root,tag,...other]=process.argv.slice(2);
assert(root&&tag&&!other.length);
const {open,close,read,json,load,report:r,save}=await fixture(root,tag,'xr');
const {BODY_HZ:hz,BODY_PER_RULE:per}=await load('src/core/time.js');
const {hand:{eye}}=json('config/rules.json'),size=[1280,640],eq=assert.deepStrictEqual;
Object.assign(r,{test:'enter by click',size,iwer:json('node_modules/iwer/package.json').version,
  rows:[],actions:[],ends:[],events:[],shots:{}});
function stereo({browser}){
 return {browser:{newPage:async opts=>{
   const page=await browser.newPage(opts);
   await page.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+
    '\n;{const H=window.__headset=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});H.installRuntime({forceInstall:true});}'});
   return page;
 }}};
}
// Outside the game. Record targets at capture, before the button can stop propagation.
// Do not use .click(), dispatchEvent, focus(), programmatic entry, or event interception.
function listen({eye,per}){
 const H=window.__headset,X=window.__gameXR;
 H.position.set(0,eye,0);H.quaternion.set(0,0,0,1);
 for(const [name,c] of Object.entries(H.controllers)){
   c.position.set(name==='left'?-.23:.23,eye-.39,-.28);c.quaternion.set(0,0,0,1);
 }
 X.hold(true,per);
 const who=e=>e===document?'document':e?.id||e?.nodeName||null;
 const D=window.__buttonTest={events:[],label:'setup'};
 D.read=()=>{
   const g=window.__game,s=X.state(),b=document.getElementById('enter-vr'),bb=b.getBoundingClientRect();
   const xy=[Math.floor(bb.left+bb.width/2),Math.floor(bb.top+bb.height/2)];
   const n=s.phase==='night'?g.night():null;
   return {xr:s.presenting,paused:s.paused,phase:s.phase,source:s.source,views:s.views,step:n?.step,seed:n?.seed,t:n?.t,
    room:n?.player.room,pos:n?[n.player.x,n.player.z]:null,label:b.textContent,box:[bb.x,bb.y,bb.width,bb.height],
    xy,hit:who(document.elementFromPoint(...xy)),focus:who(document.activeElement),
    lock:who(document.pointerLockElement),mouse:g.mouse(),events:D.events.length,visible:document.visibilityState};
 };
 for(const type of ['mousedown','mouseup','click','keydown','keyup','pointerlockchange','pointerlockerror']){
   document.addEventListener(type,e=>D.events.push({type,where:who(e.target),trusted:e.isTrusted,code:e.code,
    point:typeof e.clientX==='number'?[e.clientX,e.clientY]:null,
    lock:who(document.pointerLockElement),label:D.label,active:navigator.userActivation?.isActive}),true);
 }
}
let ok=false;
try{
 const page=await open({tier:'quest'},{width:size[0],height:size[1]},stereo);
 const go=(fn,args)=>page.evaluate(fn,args);
 const until=(fn,args)=>page.waitForFunction(fn,args,{timeout:90000});
 const settle=()=>go(()=>new Promise(y=>requestAnimationFrame(()=>requestAnimationFrame(()=>y(true)))));
 await page.waitForSelector('#enter-vr',{state:'visible',timeout:90000});
 await go(listen,{eye,per});
 const record=async id=>{
   const data=await go(()=>({s:window.__buttonTest.read(),events:window.__buttonTest.events}));
   const row={id,...data.s};r.rows.push(row);r.events=data.events;save();
   eq(row.events,r.events.length);eq(row.visible,'visible');
   eq(row.label,row.xr?'Leave VR':row.paused?'Resume VR':'Enter VR');
   assert(row.box[2]>0&&row.box[3]>0&&row.xy.every((x,i)=>x>=0&&x<size[i]));
   eq(!!row.lock,row.mouse.locked);
   console.log('Read',id,row.phase,row.xr,row.room,row.step,row.label,'at',row.xy,'lock',row.lock,'focus',row.focus);
   return row;
 };
 const flatPhoto=async(id,row)=>{
   assert(!row.xr);const bytes=await page.screenshot({type:'png',timeout:90000});
   const after=await go(()=>window.__buttonTest.read());
   eq([after.xr,after.step,after.lock,after.xy],[row.xr,row.step,row.lock,row.xy]);
   r.shots[id]=await pack(tag,id,bytes,...size);save();
 };
 const eyePhoto=async(id,row)=>{
   assert(row.xr&&row.views===2);
   const f=await go(async()=>{
     const p=await window.__gameXR.picture('image/png');
     return {uri:p.url,cut:p.state.veil.cut,views:p.state.views,step:window.__game.night().step};
   });
   eq([f.views,f.step],[2,row.step]);assert(f.cut<.001,'headset cut at '+id);
   r.shots[id]=await pack(tag,id,Buffer.from(f.uri.split(',')[1],'base64'),...size);save();
 };
 const mark=id=>go(id=>{window.__buttonTest.label=id;},id);
 const end=async(id,from)=>{
   // This is not an attempt to click through the emulated headset.
   assert(from.xr);await mark(id);
   assert(await go(()=>window.__gameXR.leave()));
   await until(night=>!window.__gameXR.state().presenting&&window.__gameXR.state().paused===night,from.phase==='night');
   await settle();
   const to=await record(id);
   eq([to.phase,to.xr,to.step,to.pos],[from.phase,false,from.step,from.pos]);
   r.ends.push({id,from:from.id,how:'session.end',coveredBy:from.hit});save();return to;
 };
 const click=async(id,from)=>{
   assert(!from.xr);
   await mark(id);
   await page.mouse.click(...from.xy);
   await settle();
   const events=await go(()=>window.__buttonTest.events);
   const mine=events.filter(e=>e.label===id),clicks=mine.filter(e=>e.type==='click');
   r.events=events;save();
   eq(clicks.length,1);
   eq(mine.filter(e=>e.type.startsWith('mouse')||e.type==='click').map(e=>[e.type,e.trusted]),
    [['mousedown',true],['mouseup',true],['click',true]]);
   const c=clicks[0],hit=c.where==='enter-vr';
   if(hit){
    await until(want=>window.__gameXR.state().presenting===want&&
     document.getElementById('enter-vr').textContent===(want?'Leave VR':'Enter VR'),!from.xr);
    await go(()=>window.__gameXR.after(0));
   }
   const to=await record(id);
   const action={id,from:from.id,requested:from.xy,point:c.point,lock:c.lock,target:c.where,activated:hit,changed:to.xr!==from.xr};
   r.actions.push(action);save();console.log('Button',JSON.stringify(action));
   eq(action.changed,hit);
   if(!hit)eq(to.phase,from.phase);
   return to;
 };
 const start=await record('title');
 eq([start.phase,start.lock,start.hit,start.xr],['title',null,'enter-vr',false]);
 await flatPhoto('title',start);
 const titleVR=await click('initial',start);assert(titleVR.xr);
 const titleFlat=await end('exitTitle',titleVR);
 eq([titleFlat.phase,titleFlat.lock,titleFlat.xr],['title',null,false]);
 const next=await click('reopenTitle',titleFlat);assert(next.xr);
 const anchor=await go(async({hz,per})=>{
  const X=window.__gameXR,g=window.__game;
  X.hold(true,per);await X.after(Math.ceil(hz*X.numbers.words.startAfter)+per);
  const c=window.__headset.controllers.right;
  c.setButtonValueImmediate('trigger',1);await X.after(1);
  c.setButtonValueImmediate('trigger',0);await X.after(1);
  X.hold(true,hz);await X.after(hz*2);
  const n=g.night();g.holdAt(n.step);return n.step;
 },{hz,per});
 const office=await record('office');eq([office.phase,office.room,office.seed,office.step],['night','office',1,anchor]);
 await eyePhoto('office',office);
 const flat=await end('exitNight',office);
 eq([flat.xr,flat.paused,flat.lock,flat.hit,flat.step,flat.room],[false,true,null,'enter-vr',anchor,'office']);
 await flatPhoto('flat',flat);
 const attempt=await click('ordinary',flat);
 let result=attempt,esc=null,released=null,recovery='not needed';
 if(!attempt.xr){
  eq(attempt.step,anchor);
  await flatPhoto('miss',attempt);
  await mark('escape');
  await page.keyboard.press('Escape');await settle();
  esc=await record('escape');
  eq(r.events.filter(e=>e.label==='escape'&&e.code==='Escape').map(e=>[e.type,e.trusted]),[['keydown',true],['keyup',true]]);
  eq([esc.xr,esc.xy,esc.step],[false,flat.xy,anchor]);
  result=await click('afterEsc',esc);recovery='browser key';
  if(!result.xr&&result.lock){
   // A control for the browser's lock only, never a player instruction.
   await mark('release');
   await go(()=>document.exitPointerLock());
   await until(()=>!document.pointerLockElement);await settle();
   released=await record('release');
   eq([released.xy,released.step,released.lock,released.hit],[flat.xy,anchor,null,'enter-vr']);
   result=await click('free',released);recovery='explicit API release';
  }
 }
 if(result.xr){
  eq([result.phase,result.step,result.room,result.seed,result.source,result.pos],['night',anchor,'office',1,'VR sticks and hands',office.pos]);
  await go(async({hz,per})=>{const X=window.__gameXR;X.hold(true,per);await X.after(2*hz);},{hz,per});
  const back=await record('back');eq([back.room,back.seed,back.pos,back.phase],['office',1,office.pos,'night']);
  assert(back.step>anchor);await eyePhoto('back',back);
 }else recovery='not recovered';
 r.result={title:true,nightFirstClick:attempt.xr,lock:flat.lock,afterEscLock:esc?.lock??null,
  api:!!released,recovery,returned:result.xr,anchor,target:r.actions.find(e=>e.id==='ordinary').target};
 console.log('Observed return',JSON.stringify(r.result));save();ok=true;
 if(!attempt.xr)process.exitCode=2;
}finally{await close(ok);}
