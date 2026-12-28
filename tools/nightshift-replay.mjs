// R802. One continuous title -> Night 1 -> report -> Night 2 per case.
// node --max-old-space-size=3900 tools/nightshift-replay.mjs [--reset] [--tilted] run|heard left|right [case ...]
// --tilted: sprint and lift only. Release then re-click, never center.
// node tools/nightshift-replay.mjs probe
// Installed XR loop by default. Virtual controllers, no pixels or headset timing.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {metaQuestTouchPlus as kit} from 'iwer/lib/device/configs/controller/meta.js';
import {map,hz,per,hash,sha,rules} from './lib/listener-walk.mjs';
import {take,dawn,seed} from './lib/firstlight-input.mjs';
import {XR} from '../src/xr/numbers.js';

const eq=assert.deepStrictEqual,near=(x,y)=>assert(Math.abs(x-y)<.00001,x+' != '+y);
const round=x=>+x.toFixed(6),rad=Math.PI/180;
const cases=['walk','sprint','lift','center','crouch','stand','grip','open'];
const args=process.argv.slice(2);
const trial=args[0]==='--reset',tilted=args[+trial]==='--tilted';
const reference={
  run:[dawn,'dawn','f8e2fa925703a6a1129d2471d02d33524b9f3e08fd792c09a690068c4ecc5352',
    'adaa944c9c872fb5d2dabbde668ef72f691712b9d5d18d8f98bb7866ebc4338e',
    '802549bc9f58594ce587217c956fbccccb6607ef3cffd0fb6d492609cee8773f'],
  heard:[35896,'caught','8d82f8bddeb0c77079f57b596d329411461148f94ac5cff0ac10e75693350181',
    '3253faeb504d8b205a68b37eecfec0e409150fcec061ff277e63441b094e63dc',
    '4642466036ee30867be6f117519a6301a56f39b936f1dc8ebec0d48bfd368c2b']
};
eq([seed,dawn,hz,per,XR.words.startAfter,XR.turn.smooth,XR.stick.walkAt],[19,43186,60,15,1,90,.7]);
eq([map.start.x,map.start.y,map.noise[30].code],[23,37.4,'N31']);

// A trial only. Two separate URLs, never the installed modules. A night
// starts *after* the controller read, so clearing just the latch can leave
// one running step. Reclassify that read too. Keep the button's down state
// so another picture of the same press does not latch sprint again.
async function resetModules(inputOnly=false){
  const input=new URL('../src/xr/input.js?nightshift',import.meta.url);
  const index=new URL('./index.js?nightshift',input);
  const a=readFileSync(input,'utf8'),b=readFileSync(index,'utf8');
  eq(sha(a),'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3');
  eq(sha(b),'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569');
  function edit(s,from,to){eq(s.split(from).length,2);return s.replace(from,()=>to);}
  const change=`function stale(newNight) {
    if (newNight && running) {
      running = false;
      const tilt = Math.hypot(wish.move.x, wish.move.y);
      wish.pace = !tilt ? 'still' : tilt >= XR.stick.walkAt ? 'walk' : 'sneak';
    }
   `;
  const data={
    [input.href]:edit(edit(a,'input.stale?.()','input.stale?.(!handoff)'),'function stale() {',change),
    [index.href]:edit(b,"from './input.js'","from './input.js?nightshift'")
  };
  const hook='let d;export function initialize(x){d=x}export function load(u,c,n){'+
    'return Object.hasOwn(d,u)?{format:"module",shortCircuit:true,source:d[u]}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data});
  const api=await import(input.href);
  assert.notEqual(api.makeInput,(await import('../src/xr/input.js')).makeInput);
  // The direct check has no museum loader. Only the full-night fixtures
  // supply the sight-map and room assets required by the XR scene.
  if(inputOnly)return {api};
  const lib=await import(index.href);
  assert.notEqual(lib.installXR,(await import('../src/xr/index.js')).installXR);
  return {api,installXR:lib.installXR};
}

// Direct source controls (not simulated nights). Check the very first
// read, no recenter between clicks, both sides of walkAt, dead zone,
// headset menu and switching input sources within a running night.
function probe(api,reset){
  const inputs=[[0,.8,'walk'],[-.7,0,'walk'],[.69,0,'sneak'],[0,-.5,'sneak'],
    [.5,-.5,'walk'],[.15,.15,'sneak'],[.14,.14,'still'],[0,0,'still']];
  const records=[];
  for(const [x,y,base] of inputs)for(const held of [true,false]){
    const input=api.makeInput(),source=api.makeSource({input});
    function read(pressed){
      const gamepad={axes:[0,0,x,-y],buttons:[{},{},{},{pressed}]};
      return input.read({inputSources:[{handedness:'left',gamepad}]},null,null,1/hz).pace;
    }
    const fast=base==='still'?base:'run',want=reset?base:fast;
    source.start(seed);eq(read(false),base);eq(read(true),fast);eq(read(held),fast);
    source.start(seed,{phase:'free',flashlight:false});
    eq([input.wish.pace,input.wish.flashlight,read(held)],[fast,false,fast]);
    input.away();eq(read(held),fast);
    // Re-arm after the menu to test a genuinely held button at start.
    eq(read(false),fast);eq(read(true),fast);eq(read(held),fast);
    source.start(seed+1);
    const row=[input.wish.pace,input.wish.flashlight,read(held),read(false),read(true),read(false)];
    eq(row,[want,true,want,want,fast,fast]);
    records.push([x,y,held,row]);
  }
  console.log('R802 probe',reset?'trial':'stock',records.length,hash(records));
}

// Change only the pinned *test driver*: keep its per-frame clock, view
// count, gameplay checks, both screens, teardown and input integrity.
async function driver(){
  const url=new URL('./lib/firstlight-run.mjs?nightshift',import.meta.url);
  let code=readFileSync(url,'utf8');
  eq(sha(code),'a3543d7216ff9e819faa52c09c74ae88eda4bd7b8e6f76788e939328de36c9e1');
  eq(sha(readFileSync('src/xr/input.js')),'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3');
  function edit(a,b){eq(code.split(a).length,2);code=code.replace(a,()=>b);}
  edit('end=tail(last,finish)','end=p.end');
  edit('if(serial!==1)return;\n      session',
    'if(serial===2||serial===1&&k>=p.contact-2)p.observe(serial,phase,b,s,row);\n      if(serial!==1)return;\n      session');
  // Night 2 ticks the rules on body steps 1, 16, 31, ... just like Night 1.
  edit('Math.ceil(stop/per),1,1','Math.ceil(stop/per),Math.ceil(p.ticks/per),1');
  edit("['night',per,'free'","['night',p.ticks,'free'");
  const load='let d;export function initialize(x){d=x}export function load(u,c,n){return u===d.url?{format:"module",shortCircuit:true,source:d.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(load),{data:{url:url.href,code:code+'\nexport {tail};'}});
  return import(url.href);
}

// Walk the first half metre back to the desk, turn with the other stick,
// then approach N31 as in locker-carry-live. Compute all packets up front,
// including both controller offsets. Neither hand tracks the game at run time.
function shelf(hand,push){
  for(let i=0;i<per;i++)push(-.8);
  const x=map.start.x,z=map.start.y,m=map.noise[30];
  const door=map.doors.find(d=>d.a==='office'&&d.b==='sculpture');
  const yaw=Math.atan2(x-m.x,z-m.y),start=Math.atan2(x-door.x,z-door.y);
  const delta=(yaw-start+3*Math.PI)%(2*Math.PI)-Math.PI;
  const n=Math.ceil(Math.abs(delta)*hz/(rad*XR.turn.smooth));
  for(let i=0;i<n;i++)push(0).right.axes[2]=-delta*hz/(n*rad*XR.turn.smooth);
  const pitch=-28*rad/2;
  function look(t){
    const row=push(t);row.head.splice(3,4,Math.sin(pitch),0,0,Math.cos(pitch));return row;
  }
  const steps=119;
  for(let i=0;i<steps;i++)look(.5);
  const c=Math.cos(yaw),s=Math.sin(yaw),d=steps*rules.player.sneak/hz;
  const dx=m.x-.19-x+s*d,dz=m.y-.19-z+c*d;
  const offset=kit.layout[hand].gripOffsetMatrix.slice(12,15);
  const pos=[c*dx-s*dz,1.19,s*dx+c*dz].map((v,i)=>v-offset[i]);
  for(let i=0;i<4;i++){
    const pad=look(0)[hand];
    pad.pos=pos.slice();pad.rot=[0,0,0,1];
    if(i)pad.buttons[1]=+(i>=2); // unchanged, open, squeeze, keep
  }
}

function plan(p,name,tail){
  const {key,out,rows}=p,[contact,finish]=reference[key];
  const run=['sprint','lift','center'].includes(name),down=['crouch','stand'].includes(name);
  const grip=['grip','open'].includes(name),held=['sprint','crouch','grip'].includes(name);
  const press=(r,on)=>{
    if(run)r.left.buttons[3]=+on;
    if(down)r.right.buttons[3]=+on;
    if(grip)r[out].buttons[1]=+on;
  };
  let k=0;
  const j=rows.findIndex((r,i)=>i>=2&&(k+=r.n)>=contact);
  eq(k,contact);assert(j>4);
  const last=structuredClone(rows[j]);
  for(const r of rows.slice(j-1,j+1)){
    eq(r.n,1);
    for(const pad of [r.left,r.right])assert(!pad.buttons.some(Boolean)&&!pad.axes.some(Boolean));
    r.left.axes[3]=-.8;press(r,true);
  }
  const end=tail(last,finish),a=end.ages.at(-3);
  eq(a,(key==='run'?390:180)+hz);
  end.rows.splice(-2);end.ages.splice(-2);
  // Hold a trigger from the first ending frame. Sample the ready
  // title again to rule out a restart on a held level, not just a
  // pull during the lockout. Release for one tick, then pull afresh.
  for(const r of end.rows){
    r.left.axes[3]=-.8;press(r,true);r[out].buttons[0]=1;
  }
  let ticks=0;
  function append(r,n){
    r.n=n;end.rows.push(r);end.ages.push(end.ages.at(-1)+n);return r;
  }
  append(structuredClone(end.rows.at(-1)),0);
  function packet(tilt,on,n){
    const r=append(structuredClone(last),n);
    r.left.axes[3]=-tilt;press(r,on);return r;
  }
  packet(name==='center'?0:.8,held,1);
  packet(.8,held,0)[out].buttons[0]=1;
  function push(t,on=held){ticks++;return packet(t,on,1);}
  for(let i=0;i<per;i++)push(.8);
  if(grip)shelf(out,push);
  else if(tilted){
    push(.8,false);
    for(let i=0;i<per;i++)push(.8,i===0);
  }else{
    // Release the click but keep the stick tilted, re-centre, walk
    // again, then give one deliberate new click on the moving stick.
    push(.8,false);push(0,false);push(.8,false);
    for(let i=0;i<per;i++)push(.8,i===0);
  }
  return {...p,inputs:hash(rows),contact,end,ticks,run,down,grip,held,name};
}

async function check(f,p,play){
  const {name,key,hand,contact,grip,run,down,held}=p;
  const report=[],next=[],before=[];
  const seal=hash(p.end);
  p.observe=(serial,phase,b,s,row)=>{
    eq([s.wish.hands,s.settings.light],[2,hand==='left'?'right':'left']);
    const sample={k:b.steps,phase,x:b.x,z:b.z,pace:b.pace,eye:s.body.eye,low:b.crouch,
      click:row.left.buttons[3],tilt:-row.left.axes[3],trigger:row[hand].buttons[0],
      grab:s.wish.grab,request:!!s.intent?.grab,offer:b.offer,pick:b.holding,can:s.hands.canTake,
      want:s.wish.pace,duck:s.wish.crouch};
    if(serial===2){
      eq([phase,b.phase,b.hidden,b.torch,b.tablet,s.hide.on],['night','free',-1,true,false,false]);
      assert(!s.wish.use&&!s.body.following);next.push(sample);
    }else (phase==='title'?report:before).push(sample);
  };
  // A stick crouch one step before the outcome adds a cloth cue on
  // the final rules update (session.js). Check that exact event and
  // compare every other byte, including all preceding cues, to the
  // neutral run. Only remove the event from a detached copy.
  let beatLog;
  const r=await play(f,p,{capture({beats}){
    const end=beats.at(-1),cues=end[9];
    // session.step notifies the rules listeners before body.step:
    // each row names the previous body tick, including the final one.
    eq([beats[0][0],end[0],end.length],[0,contact-1,10]);
    const isCrouch=q=>q.what==='cloth'&&q.why==='crouch';
    eq(cues.filter(isCrouch),down?[{what:'cloth',why:'crouch'}]:[]);
    const comparison=beats.slice();
    comparison[beats.length-1]=[...end.slice(0,9),cues.filter(q=>!isCrouch(q))];
    beatLog=hash(comparison);
  }});
  if(process.env.NIGHTSHIFT_TRACE==='1'){
    for(const [id,samples] of Object.entries({before:before.slice(0,3),report,
      after:[next[0],next[1],...next.slice(15,20),...next.slice(-4)]}))
      console.log(id,JSON.stringify(samples));
    console.log('first',r.steps,r.beats,hash(key==='run'?r.doors:r.ages),r.report,r.calls.length);
  }
  eq(hash(p.end),seal);
  eq([r.stop,r.finish,r.steps,beatLog,hash(key==='run'?r.doors:r.ages)],reference[key]);
  eq(r.beats!==beatLog,down);
  eq([r.report.seed,r.report.jobsFixed,r.report.clock,r.report.caughtBy,r.calls.length,r.writes],
    [19,3,key==='run'?'6:00 AM':'4:59 AM',key==='run'?null:'listener',7,[]]);
  eq(r.jobs,[['J3',30,124.75,5],['J6',285.25,342.25,4],['J11',532.25,560,8]]);
  eq(r.events.filter(e=>e[1]==='caught'),key==='run'?[]:[[35895,'caught','listener']]);
  eq(before.slice(0,3).map(a=>a.k),[contact-2,contact-1,contact]);
  for(const a of [...before.slice(1),...report.slice(0,-1)]){
    eq([a.tilt,a.want,a.duck,a.grab],[.8,run?'run':'walk',down,grip]);
  }
  eq(report.map(a=>a.trigger),[1,1,1,0]);
  eq(r.verdict.slice(-4).map(a=>a[1]),Array(4).fill(r.report.line));
  eq(next.length,p.ticks+1);
  const start=next[0],pace=!trial&&['sprint','lift'].includes(name)?'run':'walk';
  eq(start.want,pace);
  eq([start.k,start.x,start.z,start.trigger,start.low,start.duck,start.grab,start.pick],
    [0,23,37.4,1,false,false,held&&grip,-1]);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  const stride=(i,mode,low=false)=>{
    const q=next[i];
    eq([q.k,q.pace,q.low,q.duck,q.tilt,q.trigger,q.pick],[i,mode,low,low,.8,0,-1]);
    near(distance(next[i-1],q),rules.player[mode]/hz);
  };
  for(let i=1;i<=per;i++)stride(i,pace);
  const metres=round(distance(next[per],start));near(metres,per*rules.player[pace]/hz);
  let fresh;
  if(grip){
    near(distance(next[per*2],start),0);
    const offer=next.slice(-4);
    eq(offer.map(q=>[q.grab,q.request,q.pick]),[[held,false,-1],[false,false,-1],[true,true,30],[true,false,30]]);
    for(const q of offer.slice(0,2))eq([q.offer,q.can],[30,true]);
    for(const q of next.slice(1,-4))eq([q.grab,q.request,q.pick],[held,false,-1]);
    for(const q of next.slice(-123,-4))eq(q.pace,'sneak');
    fresh='N31@'+offer[2].k;
  }else if(tilted){
    eq(next.map(a=>a.click),[...Array(per+1).fill(+held),0,1,...Array(per-1).fill(0)]);
    stride(16,pace);
    for(let i=17;i<=p.ticks;i++)stride(i,'run');
    near(distance(next.at(-1),next[16]),per*rules.player.run/hz);
    fresh='run-without-centering';
  }else{
    stride(16,pace);eq([next[17].tilt,next[17].pace],[0,'still']);stride(18,'walk');
    fresh=run?'run':down?'sneak':'walk';
    for(let i=19;i<=p.ticks;i++)stride(i,fresh,down);
    near(next.at(-1).eye,next[15].eye*(down?rules.hand.crouch/rules.hand.eye:1));
  }
  const digest=hash([r,seal,report,next]);
  console.log(trial?'R802 trial':'R802 pass',key,hand,name,pace,metres,'m, fresh',fresh,'eye',round(next.at(-1).eye),digest);
  return digest;
}

const [key,hand,...selection]=args.slice(+trial + +tilted);
if(key==='probe'){
  const installed=await import('../src/xr/input.js');
  probe(installed,false);
  probe((await resetModules(true)).api,true);
  probe(installed,false);
}else{
assert(Object.hasOwn(reference,key)&&['left','right'].includes(hand));
const valid=tilted?['sprint','lift']:cases;
const list=selection.length?selection:valid;
assert(list.every(s=>valid.includes(s))&&new Set(list).size===list.length);
const {fixtures,tail,play}=await driver(),f=await fixtures();
if(trial){
  const {installXR}=await resetModules();
  eq(f.stock.lib.installXR,(await import('../src/xr/index.js')).installXR);
  f.stock={...f.stock,lib:{...f.stock.lib,installXR}};
}
const base=take(key,hand);eq(base.out,hand);
const passed=[];
for(const name of list)passed.push(await check(f,plan(structuredClone(base),name,tail),play));
console.log(trial?'R802 reset':'R802 suite',key,hand,passed.length,hash(passed));
}
