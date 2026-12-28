// R803. Virtual pads; no headset or pixels.
// node --max-old-space-size=3900 tools/dayshift.mjs run|heard left|right [case ...]
// node tools/dayshift.mjs probe
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {XR} from '../src/xr/numbers.js';
import {hash,sha,hz,per,rules} from './lib/listener-walk.mjs';

const eq=assert.deepEqual,near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' != '+b);
const url=f=>new URL(f,import.meta.url).href;
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
function edit(s,a,b){eq(s.split(a).length,2);return s.replace(a,()=>b);}
function virtual(f,code){
  const hook='let d;export function initialize(a){d=a}export function load(u,c,n){return u===d.u?{format:"module",shortCircuit:true,source:d.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook+'//'+f),{data:{u:url(f),code}});
  return url(f);
}
// Settings covers the report while open. The result must not change.
const file='./nightshift-replay.mjs',raw=read(file),canvas='./lib/crosshand-game.mjs';
eq(sha(raw),'27d71b1d7e8c9f1f3b722ac12d46219ec2fed01fa94163e246ba4db2904b2d91');
eq(sha(read(canvas)),'1090afde7f4dabcd504fc089cb475df203b50177dd8e077254dd05a6e9e70eb6');
virtual(canvas,edit(read(canvas),'clearRect:noop','clearRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,closePath:noop,fill:noop'));
let lib=raw.split('const [key,hand,...selection]')[0];
lib=edit(lib,'p.observe(serial,phase,b,s,row)','p.observe(serial,phase,b,s,row,vr.input.wish.snaps)');
lib=edit(lib,'// Night 2 ticks',
  "edit('eq([game.screens.text().last,s.words.screenLines[1]],[line,line]);','eq(game.screens.text().last,line);if(s.settings.open)eq(s.words.screenLines,[]);else eq(s.words.screenLines[1],line);');\n  // Night 2 ticks");
const {plan,driver,reference,take,resetModules}=await import(virtual(file+'?r803',lib+'\nexport {plan,driver,reference,take,resetModules}'));
const pad='../src/xr/input.js',loop='../src/xr/index.js';
eq(sha(read(pad)),'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3');
eq(sha(read(loop)),'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569');
// Preserve the physical down/armed states. An old queued right and a
// fresh left can sum to zero; remember the new contribution, not the sum.
let input=read(pad);
for(const part of ['read(session, frame, space, dt = 0)','reset()','away()']){
  const head='function '+part+' {';
  input=edit(input,head,head+' click = false; snap = 0;');
}
input=edit(input,'running = true;','{ running = click = true; }');
input=edit(input,'wish.snaps += Math.sign(tx);','wish.snaps += (snap = Math.sign(tx));');
input=edit(input,'input.stale?.()','input.stale?.(!handoff)');
input=edit(input,'function stale() {',[
  'let click = false, snap = 0;',
  'function stale(start) {',
  '  if (start) {',
  '    wish.snaps = snap;',
  '    if (running && !click) {',
  '      running = false;',
  '      const t = Math.hypot(wish.move.x, wish.move.y);',
  "      wish.pace = !t ? 'still' : t >= XR.stick.walkAt ? 'walk' : 'sneak';",
  '    }',
  '  }',
  '  click = false; snap = 0;'
].join('\n'));
const trial=virtual(pad+'?edges',input);
assert.notEqual((await import(trial)).makeInput,(await import(pad)).makeInput);
const changed=virtual(loop+'?edges',edit(read(loop),"from './input.js'","from './input.js?edges'"));
const [key,hand,...only]=process.argv.slice(2);
const names=['held','click','smooth','pending','new','opposed'];
eq([XR.turn.mode,XR.turn.snapAt,XR.turn.snapAgain,XR.turn.snap],['smooth',.7,.3,30]);

async function replay(f,name,edge,tail,play){
  const snap=names.indexOf(name)>=3,held=name==='held',opp=name==='opposed';
  const p=plan(take(key,hand),held?'sprint':name==='click'?'lift':'walk',tail);
  const {rows,ages}=p.end,i=rows.length-p.ticks-1;
  const first=rows[i];rows.length=ages.length=i;
  function send(n,x,click,button,tilt=.8){
    const a=structuredClone(first);
    a.n=n;a.left.axes[3]=-tilt;a.right.axes[2]=x;a.left.buttons[3]=+click;
    a[hand].buttons[0]=+(button===0);a[hand].buttons[5]=+(button===5);
    rows.push(a);ages.push(ages.at(-1)+n);
  }
  // Select snap by the real working-hand Settings button and trigger.
  if(snap)for(const b of [5,0,null,5,null])send(1,0,false,b,0);
  if(opp||name==='pending')send(0,.8,false);
  if(opp)send(0,0,false);
  if(name==='smooth')send(0,.8,false);
  const x=opp?-.8:held||name==='click'?0:.8;
  const down=held||name==='click'||opp;
  p.ticks=per+3;
  for(let k=0;k<=per;k++)send(+!!k,x,down,k?null:0);
  send(1,0,false);send(1,1,true);send(1,1,true);
  const seen=[],report=[],seal=hash(p.end);
  p.observe=(serial,phase,b,s,row,q)=>{
    eq([s.wish.hands,s.settings.light],[2,hand==='left'?'right':'left']);
    const w=s.wish;
    if(serial===1){
      if(phase==='title')report.push([row[hand].buttons[0],s.settings.open,q,w.pace]);
      return;
    }
    eq([phase,b.phase,b.torch,b.tablet,b.hidden,w.use,s.body.following,s.settings.open,s.settings.now.turn],
      ['night','free',true,false,-1,false,false,false,snap?'snap':'smooth']);
    seen.push({k:b.steps,x:b.x,z:b.z,pace:b.pace,w:w.pace,q,t:s.body.turned});
  };
  let r;
  try{r=await play(f,p);}finally{XR.turn.mode='smooth';}
  eq(hash(p.end),seal);
  eq([r.stop,r.finish,r.steps,r.beats,hash(key==='run'?r.doors:r.ages)],reference[key]);
  eq([r.report.jobsFixed,r.report.caughtBy,r.calls.length],[3,key==='run'?null:'listener',7]);
  eq(r.writes.map(a=>a[1]),snap?[{turn:'snap'}]:[]);
  eq(report.slice(0,4).map(a=>a[0]),[1,1,1,0]);
  eq(report.filter(a=>a[1]).length,snap?3:0);
  if(opp||name==='pending')eq(report.at(-1)[2],1);
  if(held||name==='click')eq(report.at(-1)[3],'run');
  const pace=down&&(!held||!edge)?'run':'walk';
  const queue=opp?(edge?-1:0):name==='pending'?(edge?0:1):name==='new'?1:0;
  const start=seen[0];
  eq([seen.length,start.k,start.x,start.z,start.q,start.w],[p.ticks+1,0,23,37.4,queue,pace]);
  let degrees=0,metres=0;
  for(let k=1;k<seen.length;k++){
    const a=seen[k-1],b=seen[k],mode=k>per+1?'run':pace;
    eq([b.k,b.pace,b.w,b.q],[k,mode,mode,0]);
    const d=Math.hypot(b.x-a.x,b.z-a.z);
    near(d,rules.player[mode]/hz);
    if(k<=per)metres+=d;
    degrees-=snap?(k===1?queue:k===per+2?1:0)*XR.turn.snap:
      (k<=per?x:k===per+1?0:1)*XR.turn.smooth/hz;
    near(b.t-start.t,degrees);
  }
  console.log(edge?'edges':'stock',name,pace,+metres.toFixed(4),+(seen[per].t-start.t).toFixed(4));
  return hash([r,seal,seen,report]);
}
if(key==='probe'){
  XR.turn.mode='snap';
  for(const [mode,api] of [['stock',await import(pad)],['reset',(await resetModules(true)).api],['edges',await import(trial)]]){
    const log=[];
    for(const held of [true,false]){
      const input=api.makeInput(),src=api.makeSource({input});
      function tick(c,x=0){
        const gamepad={axes:[0,0,0,-.8],buttons:[{},{},{},{pressed:c}]};
        return input.read({inputSources:[{handedness:'left',gamepad},
          {handedness:'right',gamepad:{axes:[0,0,x,0],buttons:[]}}]}).pace;
      }
      src.start(19);tick(false);tick(true,.8);
      input.away();eq(tick(held),'run');
      src.start(19,{phase:'free',flashlight:false});
      eq([input.wish.pace,input.wish.snaps,input.wish.flashlight],['run',1,false]);
      tick(false);tick(held);tick(true,-.8);
      src.start(20);
      const pace=mode==='stock'||mode==='edges'&&!held?'run':'walk';
      eq([input.wish.pace,input.wish.snaps,tick(true),tick(false),tick(true)],[pace,mode==='edges'?-1:0,pace,pace,'run']);
      log.push([held,pace,input.wish.snaps]);
    }
    console.log('R803 probe',mode,JSON.stringify(log));
  }
}else{
  assert(reference[key]&&['left','right'].includes(hand));
  const {fixtures,tail,play}=await driver(),f=await fixtures();
  const list=only.length?only:names,results=[];
  assert(list.every(n=>names.includes(n)));
  for(const edge of [false,true]){
    if(edge)f.stock.lib={...f.stock.lib,installXR:(await import(changed)).installXR};
    for(const n of list)results.push(await replay(f,n,edge,tail,play));
  }
  console.log('R803 suite',key,hand,results.length,hash(results));
}
