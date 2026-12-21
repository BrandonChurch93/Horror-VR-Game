// R529–530. Verify one saved Workshop visit against a local compile and
// the independent no-display replay. No changes of clock, placement,
// enemy state, camera choice or hand state in the game under test.
// node tools/lib/climate-check.mjs [--original] VISIT.json.gz [...]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {Quaternion,Vector3} from 'three';
import {sha,hash,hz} from './listener-walk.mjs';
import {compile} from './stride-live.mjs';
import {eye,route,offset,modes} from './climate-route.mjs';
import {program,transport} from './climate-live.mjs';
import {replay,words} from './climate-replay.mjs';
import {near,point} from './alarm-replay.mjs';
const eq=assert.deepEqual;
export const previous=Object.freeze({
  game:'f38de66e7a0f1bc9124cf11b4bfd20aa5c65b3e1',tree:'e6ccd479db38cebdb5d975840acccc2e58009374',
  asset:'assets/index-DasHGvkr.js',js:'65c9083a2f63350d030970d99879ef5e1ac3b732a0c582d0552b4597304c5b3b',
  html:'0c9dfe4ee8117a340b948035c86cb717a20ba5c1515511debe888e133372f704',files:130,
  manifest:'8546c310de824c298370283a2ad13f2d013d293121ad471900b7844d7ce5c185'
});
export const target=Object.freeze({
  game:'5570f10d6836769bd7c989a2483bce42280c70b8',tree:'56575966388b3f60e375cf428723703b0f1ab540',
  asset:'assets/index-CjEQ2zrw.js',js:'01caab516f57ccd4716d6029cc627966ff37d7731f68eda3ee3a3abef2fd8e28',
  html:'563025d4768ed6d9be22deace08ad783723238aea48544a74c93adcc3d0183a9',files:130,
  manifest:'aef6404a2765caec3e1af33dac7d4a955b54457d4571cda786f858da430926c9'
});
export function load(file){
  const p=resolve(file);eq(realpathSync(p),p);
  const stat=lstatSync(p);assert(stat.isFile()&&stat.size>0&&stat.size<32e6);
  const b=read(p),v=JSON.parse(gunzipSync(b,{maxOutputLength:80e6}));
  assert(modes.includes(v.mode));const plan=route(v.mode),old=v.mode==='baseline';
  eq([v.summary,v.mode,v.query,v.eye,v.commands,v.program],[old?previous:target,v.mode,plan.query,eye,...program(plan)]);
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);eq(v.shots.map(s=>s.label),plan.photos);
  eq([v.script,v.log.length,v.beats.length,v.redraw!==null],[v.summary.js,plan.rows.length,249,!old]);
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
function display(r,old,light){
  const {state:n,game:g,label:k}=r,s=g.steps,cam=n.player.cam+1;
  const up=s>=1801&&s<2042||s>=3633&&s<3695,visible=up||s===2042||s===3695;
  const alarm=s>=2011&&s<3571,job=s>=3165&&s<3571;
  eq([g.tablet,r.tablet,!!r.tabletEyes,n.effects.haze],[up,visible,visible,alarm],k+' tablet');
  if(visible){
    eq(r.tabletEyes.map(x=>x.front),[true,true],k);
    const lifting=k==='verify'||k==='raise';
    for(const x of r.tabletEyes)assert(lifting?x.worst>1:x.worst>0&&x.worst<1,k+' edges');
  }
  // Feed draw counts are separate from XR frames and from the night.
  const draws=[1801,1832,1848,1864,1999,3633,3664].filter(t=>t<=s).length;
  eq(r.drawn,draws+Number(!old&&s>3633),k+' feed draw');
  const clock=n.clock,name=['Lobby','Great Hall','Armour hall','Sculpture court','Antiquities'][cam-1];
  const none=n.faults.length?'Nothing broken right now.':'Nothing broken yet.';
  eq(r.tabletWords,up?{clock,camera:cam,cameras:9,name,
    sheet:alarm?'Broken: The climate alarm goes off (Workshop)':none,
    lines:[clock+'    Camera '+cam+' of 9: '+name,alarm?'Broken: Climate alarm (Workshop)':none],
    noPicture:alarm?['No picture.','The cameras see only haze.']:null,
    jobs:alarm?[{code:'J3',words:'Climate alarm (Workshop)',row:2}]:[]}:null,k+' tablet content');
  const text=words(s,n.faults[0]?.worked,old,light);
  eq([g.prompt,r.prompt,r.lines,!!r.inside],[text,text||null,text?[text]:[],!!text],k+' words');
  eq(g.focus,job?{kind:'job',i:2}:k==='threshold'?{kind:'switch',i:12}:null,k+' focus');
  if(text){
    eq(r.inside.length,2);
    for(const box of r.inside){
      eq([box.ahead,box.whole],[true,true],k);
      for(const [l,h] of [box.across,box.down])assert(l>=0&&h>l&&h<=1,k);
    }
  }
  return job;
}
export function compare(v,tape){
  const {p,frames,a}=tape,old=p.mode==='baseline',stats={max:0,turnRad:0};
  const light=p.query.xrlight,work=light==='right'?'left':'right';
  eq([v.mode,v.log.length,v.beats.length],[p.mode,p.rows.length,a.length]);
  eq(v.before,{phase:'title',night:0});eq(v.first,v.log[2].state);eq(v.final,v.log.at(-1).state);
  const clock=v.log[2].clock;assert(Number.isSafeInteger(clock)&&clock>=hz);
  for(const [i,b] of a.entries()){
    const c=v.beats[i];
    for(const key of ['t','step','rule','jobs','haze','fixing','sounds','events','actors'])eq(c[key],b[key],key+' '+i);
    eq(c.input.fix,b.input.fix);match(c,b,'tick '+i,stats);
  }
  const prompts=[],contacts=[],lamp=[];
  for(const [i,r] of v.log.entries()){
    const s=Math.max(0,p.k[i]),k=p.labels[i],title=i<2,g=r.game;
    const count=i+1+Number(!old&&s>3633);
    eq([r.i,r.label,r.count,r.clock,r.asked,r.nightSteps,g.steps,r.phase],
      [i,k,count,clock+p.k[i],s,s,s,title?'title':'night'],'display '+i);
    eq([r.present,r.views,r.seen,r.light,r.tier,r.source,r.pulses,r.said],
      [true,2,'visible',light,'quest','VR sticks and hands',0,''],k);
    eq({n:r.n,head:r.head,left:r.left,right:r.right},p.rows[i],'inputs '+i);
    eq([r.pads,r.wish.hands,r.wish.grab,r.wish.use,r.tabletOnHand],
      [['left','right'],2,!!r[work].buttons[1],false,true],k);
    const o=offset.map((x,j)=>j===0&&work==='right'?-x:x);
    const moved=new Vector3(...o).applyQuaternion(new Quaternion(...r[work].rot));
    match(r.raw,moved.add(new Vector3(...r[work].pos)).toArray(),'working grip '+i,stats);
    match(r.lightGrip,r[light].pos,'torch grip '+i,stats);
    const cover=Number(i===0||i===2);eq(r.veil,{dark:cover,edge:0,cut:cover});
    if(i)eq([r.glove,r.gloves],['on','gloves']);
    if(title){eq(r.state,v.before);continue;}
    const f=frames[i-2];
    eq([f.i,f.step,r.state.t,r.state.step],[i,s,f.night.t,f.night.step]);
    eq(r.state.faults,f.night.faults,'credit '+i);
    match(r.state,{phase:'night',night:1,caught:null,...f.night},'night '+i,stats);
    for(const key of ['panel','grips','hand','rig'])match(r[key],f[key],key+' '+i,stats);
    if(s)eq([r.intent.grab,r.intent.throw,r.intent.use,r.intent.hand],[false,false,r.panel.use,r.hand.grip],k);
    const tell=t=>t.tell.tells.find(b=>b.code==='J3');eq(tell(r),tell(f),k+' indicator');
    match([g.x,g.z,g.yaw,g.shownX,g.shownZ],[f.x,f.z,f.yaw*180/Math.PI,f.rig.x,f.rig.z],'body '+i,stats);
    point([r.look.x,r.look.y,r.look.z,r.look.eyesApart],[g.shownX,g.eye,g.shownZ,.063],k);
    near((r.look.yaw-r.rig.yaw+540)%360,180,k);near(r.look.pitch,g.pitch,k);
    eq([g.torch,r.torch.on,g.cam,g.crouch,g.holding,g.hidden,g.phase,g.pace],
      [true,true,f.night.player.cam,false,-1,-1,'free',f.pace],k+' body');
    eq(g.prompt,f.prompt,k+' instruction');
    if(display(r,old,light))prompts.push([s,r.prompt,r.inside]);
    if(s>=3180&&s<=3632){
      const {use,pressed,parts:[b,d]}=r.panel;
      if(pressed===0)near(.35-r.hand.tip[2],b.fromRest);
      if(d.held)point(r.hand.grip,d.at);
      contacts.push([s,use,pressed,b.fromRest,b.push,d.held,d.turned,d.wanted,d.value,r.state.faults[0].worked]);
      lamp.push([s,tell(r)]);
    }
  }
  eq([prompts.length,new Set(prompts.map(x=>x[1])).size],[44,20]);
  return {...stats,prompts:prompts.length,unique:20,words:hash(prompts),contacts:hash(contacts),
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
  bad('mammoth',r=>r.clock++);bad('doors',r=>r.left.axes[2]=.75);
  bad('mist',r=>r.state.effects.haze=false);bad('alert',r=>r.tabletWords.noPicture=null);
  bad('hover',r=>r.panel.pressed=0);bad('reset-start',r=>r.hand.tip[2]+=.01);
  bad('reset-last',r=>r.panel.use=false);bad('away',r=>r.lines=[]);
  bad('still-open',r=>r.state.faults[0].worked=3);bad('regrip',r=>r.intent.use=true);
  bad('take',r=>r.panel.parts[1].takes++);bad('twist-12',r=>r.inside[1].whole=false);
  bad('twist-20',r=>r.panel.parts[1].turned+=.0001);
  bad('fixed',r=>r.tell.tells.find(x=>x.code==='J3').colour='#400000');
  bad('release',r=>r.game.prompt='Hold');bad('verify',r=>r.drawn--);
  bad('clear',r=>r.tabletWords.jobs.push({code:'J3'}));bad('next',r=>r.tabletWords.camera=4);
  const beats=v.beats.slice(),i=238;beats[i]=structuredClone(beats[i]);
  beats[i].sounds.push({what:'fixing',job:'J3',loud:false,x:40.2,z:1});
  assert.throws(()=>compare({...v,beats},tape),{name:'AssertionError'});rejected.push('extra repair cue');
  return rejected;
}
export async function audit(paths,old=false){
  const pkg=old?previous:target,built=await compile(pkg.game,pkg.tree);eq(built.summary,pkg);
  const checked=[];
  for(const file of paths){
    const {v,plan,digest}=load(file);eq(v.mode==='baseline',old);assert(!checked.includes(v.mode));
    const network=transport(v,plan,built,pkg);
    const tape=await replay(v.mode);eq(plan,tape.p);
    const report=compare(v,tape),rejected=controls(v,tape);
    console.log('Compiled',JSON.stringify({mode:v.mode,digest,network,...report,rejected}));checked.push(v.mode);
  }
  built.site.clean();eq(checked,old?['baseline']:['default','swap']);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=process.argv.slice(2),old=a[0]==='--original';if(old)a.shift();
  await audit(a,old);
}
