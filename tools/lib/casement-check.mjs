// R531–532. Compare the live browser's title, clocks, grip poses, alert,
// work, hearing and catch against a separate no-display simulation.
// node tools/lib/casement-check.mjs [--original] VISIT.json.gz [...]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {Quaternion,Vector3} from 'three';
import {sha,hash,hz} from './listener-walk.mjs';
import {compile} from './stride-live.mjs';
import {eye,route,offset,modes} from './casement-route.mjs';
import {program,transport} from './casement-live.mjs';
import {replay,words} from './casement-replay.mjs';
import {near,point} from './alarm-replay.mjs';
const eq=assert.deepEqual;
export const previous=Object.freeze({
  "game": "5570f10d6836769bd7c989a2483bce42280c70b8",
  "tree": "56575966388b3f60e375cf428723703b0f1ab540",
  "asset": "assets/index-CjEQ2zrw.js",
  "js": "01caab516f57ccd4716d6029cc627966ff37d7731f68eda3ee3a3abef2fd8e28",
  "html": "563025d4768ed6d9be22deace08ad783723238aea48544a74c93adcc3d0183a9",
  "files": 130,
  "manifest": "aef6404a2765caec3e1af33dac7d4a955b54457d4571cda786f858da430926c9"
});
export const target=Object.freeze({
  "game": "c61be2803b33afff7da183d275ba736f3f374616",
  "tree": "f274f938f3c4e7d97a484b6603b1b0cc5b3051c9",
  "asset": "assets/index-BpAjRqzv.js",
  "js": "de79fc3dd01fe3b8da565f03b32387383124e4049523dc6385ccec2b8083cf2e",
  "html": "4289bb30b85d0bbe8691537c3a1ea70697588634a7bccff70a2e64657b74d0f4",
  "files": 130,
  "manifest": "7fdcb756d79f63fb9f15be93d8514ccf35fe4e6153d65ecb27e3ff155a41fad7"
});
// The independently recorded sprint and the first walk both came from
// the original executable. Never count these as new-build browser visits.
const fromPrevious=mode=>mode==='baseline'||mode==='dash';
export function load(file){
  const p=resolve(file);eq(realpathSync(p),p);
  const stat=lstatSync(p);assert(stat.isFile()&&stat.size>0&&stat.size<32e6);
  const b=read(p),v=JSON.parse(gunzipSync(b,{maxOutputLength:80e6}));
  assert(modes.includes(v.mode));const plan=route(v.mode),old=fromPrevious(v.mode);
  eq([v.summary,v.mode,v.query,v.eye,v.commands,v.program],[old?previous:target,v.mode,plan.query,eye,...program(plan)]);
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);eq(v.shots.map(s=>s.label),plan.photos);
  eq([v.script,v.log.length,v.beats.length,v.redraw!==null],[v.summary.js,plan.rows.length,v.mode==='dash'?258:336,plan.photos.includes('verify')]);
  return {v,plan,digest:sha(b)};
}
// Only continuous positions, angles and transforms may need a tolerance
// for a single precision controller pose. Check discrete facts separately.
function match(a,b,k,stats){
  if(a===b)return;
  if(typeof a==='number'&&typeof b==='number'){
    // Two float32 spacings at the 1.22 m hand height. Compare the
    // quaternion-derived wrist angle in radians, not display degrees.
    // Inputs, events, credit, display counters and actions stay exact.
    const wrist=/^panel \d+\.parts\.1\.turned$/.test(k);
    const d=Math.abs(a-b)*(wrist?Math.PI/180:1);
    assert(d<2**-22,k+' delta '+d);
    if(wrist)stats.turnRad=Math.max(stats.turnRad,d);
    else stats.max=Math.max(d,stats.max);
    return;
  }
  assert(a&&b&&typeof a==='object'&&typeof b==='object',k);
  eq(Array.isArray(a),Array.isArray(b),k);eq(Object.keys(a).sort(),Object.keys(b).sort(),k);
  for(const key of Object.keys(b))match(a[key],b[key],k+'.'+key,stats);
}

function display(r,old,light,dash){
  const {state:n,game:g,label:k}=r,s=g.steps,cam=g.cam+1;
  const up=s>=3076&&s<3287||s>=4968&&s<4999,visible=up||s===3287||s===4999;
  const alarm=s>=3256&&s<4906,job=s>=4563&&s<4906;
  eq([g.tablet,r.tablet,!!r.tabletEyes,n.effects.mask],[up,visible,visible,alarm],k+' tablet');
  if(visible){
    eq(r.tabletEyes.map(x=>x.front),[true,true],k);
    const lifting=k==='verify'||k==='raise';
    for(const x of r.tabletEyes)assert(lifting?x.worst>1:x.worst>0&&x.worst<1,k+' edges');
  }
  const draws=[3076,3097,3113,3129,3145,3161,3255,4968].filter(t=>t<=s).length;
  eq(r.drawn,draws+Number(!old&&s>4968),k+' feed draw');
  const clock=n.clock,name=['Lobby','Great Hall','Armour hall','Sculpture court','Antiquities','Paintings'][cam-1];
  const none=n.faults.length?'Nothing broken right now.':'Nothing broken yet.';
  eq(r.tabletWords,up?{clock,camera:cam,cameras:9,name,
    sheet:alarm?'Broken: A window bangs in the wind (Paintings)':none,
    lines:[clock+'    Camera '+cam+' of 9: '+name,alarm?'Broken: Window (Paintings)':none],
    noPicture:null,jobs:alarm?[{code:'J8',words:'Window (Paintings)',row:2}]:[]}:null,k+' tablet content');
  const text=words(s,n.faults[0]?.worked,old,light,dash);
  eq([g.prompt,r.prompt,r.lines,!!r.inside],[text,text||null,text?[text]:[],!!text],k+' words');
  eq(g.focus,job?{kind:'job',i:7}:s===(dash?3798:4156)?{kind:'hide',i:18}:null,k+' focus');
  if(text){
    eq(r.inside.length,2);
    for(const box of r.inside){
      const whole=g.pitch===0;
      eq([box.ahead,box.whole],[true,whole],k);
      for(const [l,h] of [box.across,box.down])assert(Number.isFinite(l+h)&&h>l&&(!whole||l>=0&&h<=1),k);
      // Record the existing clipped board rather than treating changed
      // words as a fix for it. Do not raise it into the creature's path.
      if(!whole)assert(box.across[0]<0&&box.down[1]>1,k+' clipped');
    }
  }
  return job;
}
const ages=[0,9,27,72,85,120,179,180];
function sequence(r,age,first){
  const n=r.state,k=r.label,title=age===180,black=age>=85&&!title;
  const result={win:false,reason:'caught',caughtBy:'listener',endT:64.25,jobs:['J8'],
    faultsAtEnd:['J8'],jobsFixed:0,hides:0,lightsOn:0,bumps:0,chases:[0,0,1],closeCalls:0};
  eq([n.phase,n.step,n.t,n.over,n.result,n.faults[0].worked,r.game.steps],
    [title?'title':'caught',257,64.25,true,result,0,3856],k+' frozen body');
  const {phase,caught,...other}=n,{phase:p,caught:q,...still}=first.state;
  eq(other,still,k+' frozen night');
  eq(r.reports,[{night:1,seed:38,win:false,reason:'caught',caughtBy:'listener',endT:64.25,
    clock:'12:32 AM',jobs:['J8'],jobsFixed:0,order:['listener','statue','lamp'],
    shut:['H2','H4','H9','H11','H14','H17','H20'],
    line:'Night 1: The Listener caught you at 12:32 AM, with 0 of 3 faults fixed.'}]);
  if(title)eq([r.catch,caught],[null,null]);
  else{
    eq(caught,{who:'listener',name:'The Listener',from:[48.95,37.05],far:.96,
      since:+(age/hz).toFixed(3),k:age===0?0:age===9?.167:1,beam:true,black});
    eq([r.catch.steps,r.catch.shown,r.catch.who],[age,true,2]);
    assert(r.catch.head.every(Number.isFinite));
    if(black)eq(r.catch.aim,null);else eq(r.catch.head,r.catch.aim.head);
  }
  eq(r.veil,{dark:title?17/18:+black,edge:0,cut:title?17/18:0},k+' cut');
  eq([r.game.x,r.game.z,r.game.pace],[first.game.x,first.game.z,'walk'],k+' stop');
}
export function compare(v,tape){
  const {p,frames,a}=tape,old=fromPrevious(p.mode),dash=p.mode==='dash',stats={max:0,turnRad:0};
  const light=p.query.xrlight,work=light==='right'?'left':'right';
  eq([v.mode,v.log.length,v.beats.length],[p.mode,p.rows.length,a.length]);
  eq(v.before,{phase:'title',night:0});eq(v.first,v.log[2].state);eq(v.final,v.log.at(-1).state);
  const clock=v.log[2].clock;assert(Number.isSafeInteger(clock)&&clock>=hz);
  for(const [i,b] of a.entries()){
    const c=v.beats[i];
    for(const key of ['t','step','rule','jobs','mask','fixing','sounds','events','actors','noise','loud'])
      eq(c[key],b[key],key+' '+i);
    eq(c.input.fix,b.input.fix);match(c,b,'tick '+i,stats);
  }
  const prompts=[],contacts=[],lamp=[],caught=p.labels.indexOf('caught');
  for(const [i,r] of v.log.entries()){
    const elapsed=Math.max(0,p.k[i]),s=dash?Math.min(3856,elapsed):elapsed,k=p.labels[i],title=i<2,g=r.game;
    const count=i+1+Number(!old&&s>4968),end=dash&&i>=caught;
    const phase=title||k==='title'?'title':end?'caught':'night';
    eq([r.i,r.label,r.count,r.clock,r.asked,r.nightSteps,g.steps,r.phase],
      [i,k,count,clock+p.k[i],s,s,s,phase],'display '+i);
    eq([r.present,r.views,r.seen,r.light,r.tier,r.source,r.pulses,r.said],
      [true,2,'visible',light,'quest','VR sticks and hands',0,''],k);
    eq({n:r.n,head:r.head,left:r.left,right:r.right},p.rows[i],'inputs '+i);
    eq([r.pads,r.wish.hands,r.wish.grab,r.wish.use,r.tabletOnHand],
      [['left','right'],2,!!r[work].buttons[1],false,true],k);
    const o=offset.map((x,j)=>j===0&&work==='right'?-x:x);
    const moved=new Vector3(...o).applyQuaternion(new Quaternion(...r[work].rot));
    match(r.raw,moved.add(new Vector3(...r[work].pos)).toArray(),'working grip '+i,stats);
    match(r.lightGrip,r[light].pos,'torch grip '+i,stats);
    if(end){
      eq(elapsed-3856,ages[i-caught],k);sequence(r,ages[i-caught],v.log[caught]);
    }else{
      const cover=Number(i===0||i===2);eq(r.veil,{dark:cover,edge:0,cut:cover});
      eq([r.reports,r.catch],[[],null],k);
    }
    if(i)eq([r.glove,r.gloves],['on','gloves']);
    if(title){eq(r.state,v.before);continue;}
    const f=frames[Math.min(i-2,frames.length-1)];
    eq([f.i,f.step,r.state.t,r.state.step],[end?caught:i,s,f.night.t,f.night.step]);
    eq(r.state.faults,f.night.faults,'credit '+i);
    match(r.state,{phase,night:1,caught:null,...f.night,...(end?{phase,caught:r.state.caught}:{})},'night '+i,stats);
    if(display(r,old,light,dash))prompts.push([s,r.prompt,r.inside]);
    if(end&&i>caught)continue; // presentation, not another body update
    for(const key of ['panel','grips','hand','rig'])match(r[key],f[key],key+' '+i,stats);
    if(s)eq([r.intent.grab,r.intent.throw,r.intent.use,r.intent.hand],[false,false,r.panel.use,r.hand.grip],k);
    const tell=t=>t.tell.tells.find(b=>b.code==='J8');eq(tell(r),tell(f),k+' indicator');
    match([g.x,g.z,g.yaw,g.shownX,g.shownZ],[f.x,f.z,f.yaw*180/Math.PI,f.rig.x,f.rig.z],'body '+i,stats);
    point([r.look.x,r.look.y,r.look.z,r.look.eyesApart],[g.shownX,g.eye,g.shownZ,.063],k);
    near((r.look.yaw-r.rig.yaw+540)%360,180,k);near(r.look.pitch,g.pitch,k);
    eq([g.torch,r.torch.on,g.cam,g.crouch,g.holding,g.hidden,g.phase,g.pace],
      [true,true,f.night.player.cam,false,-1,-1,'free',f.pace],k+' body');
    eq(g.prompt,f.prompt,k+' instruction');
    if(s>=4635&&s<=4906){
      const {use,turn,parts:[leaf,latch]}=r.panel;
      if(latch.held)assert(latch.far<.07);
      contacts.push([s,use,turn,leaf.held,leaf.value,latch.held,latch.turned,latch.value,r.state.faults[0].worked]);
      lamp.push([s,tell(r)]);
    }
  }
  const unique=new Set(prompts.map(x=>x[1])).size;
  const clipped=prompts.filter(x=>!x[2][0].whole).length;
  eq([prompts.length,unique,clipped],dash?[0,0,0]:[50,12,43]);
  return {...stats,prompts:prompts.length,unique,clipped,words:hash(prompts),contacts:hash(contacts),
    indicator:hash(lamp),observed:hash([v.log,v.beats,v.shots]),rules:hash(v.beats)};
}
// Mutate copies, not the live scene. Each defect must fail the same
// comparisons used to accept the real recording.
function controls(v,tape){
  const rejected=[];
  function bad(k,fn){
    const log=v.log.slice(),i=tape.p.labels.indexOf(k);assert(i>2);
    log[i]=structuredClone(log[i]);fn(log[i]);
    assert.throws(()=>compare({...v,log},tape),{name:'AssertionError'},k);rejected.push(k);
  }
  bad('office',r=>r.clock++);bad('before',r=>r.left.axes[2]=.75);
  bad('broken',r=>r.state.effects.mask=false);bad('alert',r=>r.tabletWords.jobs=[]);
  bad('view-6',r=>r.drawn++);bad('lower',r=>r.game.tablet=true);
  if(v.mode==='dash'){
    bad('click',r=>r.left.buttons[3]=0);bad('partition',r=>r.game.pace='still');
    bad('caught',r=>r.state.caught.who='lamp');bad('rush',r=>r.catch.steps++);
    bad('face',r=>r.catch.shown=false);bad('end',r=>r.game.steps++);
    bad('black',r=>r.veil.dark=0);bad('last',r=>r.state.t+=.25);
    bad('title',r=>r.reports=[]);
  }else{
    bad('pull-12',r=>r.panel.use=false);bad('pull-24',r=>r.panel.parts[0].held=false);
    bad('release',r=>r.panel.parts[0].value=0);bad('level',r=>r.lines=[]);
    bad('up',r=>r.inside[1].whole=true);bad('latch',r=>r.panel.turn=0);
    bad('hold',r=>r.hand.grip[0]+=.01);bad('regrip',r=>r.intent.use=true);
    bad('reopen',r=>r.state.faults[0].worked=2.5);bad('twist-6',r=>r.panel.parts[1].turned+=.0001);
    bad('fixed',r=>r.tell.tells.find(x=>x.code==='J8').set='#400000');
    bad('off',r=>r.game.prompt='Hold');bad('verify',r=>r.drawn--);
    bad('clear',r=>r.tabletWords.jobs.push({code:'J8'}));
  }
  const beats=v.beats.slice(),i=233;beats[i]=structuredClone(beats[i]);
  beats[i].sounds.push({what:'fixing',job:'J8',loud:false,x:58,z:39.2});
  assert.throws(()=>compare({...v,beats},tape),{name:'AssertionError'});rejected.push('extra repair cue');
  return rejected;
}
export async function audit(paths,old=false){
  const pkg=old?previous:target,built=await compile(pkg.game,pkg.tree);eq(built.summary,pkg);
  const checked=[];
  for(const file of paths){
    const {v,plan,digest}=load(file);eq(fromPrevious(v.mode),old);assert(!checked.includes(v.mode));
    const network=transport(v,plan,built,pkg);
    const tape=await replay(v.mode,old);eq(plan,tape.p);
    const report=compare(v,tape),rejected=controls(v,tape);
    console.log('Compiled',JSON.stringify({mode:v.mode,digest,network,...report,rejected}));checked.push(v.mode);
  }
  built.site.clean();eq(checked,old?['baseline','dash']:['default','swap']);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=process.argv.slice(2),old=a[0]==='--original';if(old)a.shift();
  await audit(a,old);
}
