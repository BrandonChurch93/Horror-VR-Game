// R721. Check a new pair of visits, not a saved game at the Staff door.
// AMBER=out/work/amber561 node tools/lib/turnkey-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,dt,map,rules} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
import {feeds} from './tablet-motion-pixels.mjs';
import {atDoor,onKey} from './egress-case.mjs';
import {prefix as phone} from './catchplate-check.mjs';
import {first,after,linger} from './catchplate-exit.mjs';
import {alarm,approachEnd,contact} from './turnkey-route.mjs';
import {order,schedule,plans,ages,grip,fork,rehearsal} from './turnkey-live.mjs';
import {open} from './turnkey-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b,id,eps=2**-37)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=eps,id+': '+a+' vs '+b);
const vec=(a,b,id,eps)=>{eq(a.length,b.length,id);a.forEach((x,i)=>near(x,b[i],id,eps));};
const at=(v,k)=>{const r=v.log.find(q=>q.game.steps===k);assert(r,v.mode+' missing '+k);return r;};
const wake=rules.wakes[0]+rules.wakeWait,second=rules.wakes[1],third=rules.wakes[2];
const awake=t=>t>=third?['statue','lamp','listener']:t>=second?['statue','lamp']:t>=wake?['lamp']:[];
const {memory,touch}=rules.listener,job=map.jobs.find(x=>x.code==='J7');
const stop=37965,green='#30d060',clear='Nothing broken right now.';
eq([first,after,linger,hz,per,dt,wake,second,third,memory,touch,XR.way.inside.push,job.secs],
   [764,32252,2700,60,15,.25,50,270,510,2.5,.8,.15,3]);

// R720 tracked the Lamplighter at the top level. Both observers have
// the same three-actor table. Compare that table, not the identity of
// the focus of a diagnostic mask or the number of diagnostic draws.
export function previous(v){
  phone(v);
  const head=v.log.slice(0,first),beats=v.beats.filter(b=>b.step<after);
  const packet=hash(head.map(r=>[r.controls,r.game,r.player,r.phase,r.t,r.actors,r.alerts,
    r.cupboard,r.phone,r.tabletWords,r.prompt,r.cur,r.last,r.pulses,r.result]));
  const ticks=hash(beats.map(({witness:w,step,rule,phase,input,sounds,events,jobs,progress,awake})=>
    [step,rule,phase,input,sounds,events,jobs,progress,awake,w.t,w.guard,w.guardNode,
      w.open,w.other,w.staff,w.cast,w.flash,w.tablet,w.sound,w.hidden,w.entering,w.ray]));
  const video=v.cameras.filter(c=>c.step<=after),lobby=hash(video.map(c=>[c.step,c.hash,c.lit]));
  const image=v.shots.find(s=>s.step===32221);
  eq([head.length,head.at(-1).game.steps,beats.length,video.length],[first,after,2151,8]);
  eq(packet,'1fbb24e002a9f55872a0a4d3bb246ce858d2960ebbc56664522d447a154089a0');
  eq(ticks,'f903e31c221f61ebf98c1e7975324ce061e22703715a335035767c0c50d85f07');
  eq(lobby,'465965ab032bff7c85e3595f6a9721bef9ab4fc2bb8ac91d987f9b600f50047b');
  eq(hash(image.draw.eyes),'c097ae605d5410c82eea0241eedcd156e291fb873037bc2177b2b10a550ead8a');
  eq(image.frames[0].rgb,'372fc5cd70afdf59728f0ae84fd052c801784c93178319cfabc8b1d95c9ac63b');
  return {packet,ticks,lobby,screen:image.frames[0].rgb};
}

function push(v,p){
  const l=p.labels,from=l.insideBar,go=l.beginExit,free=l.firstOutside;
  const [take,short,spent]=grip,open=l.letBarGo,need=XR.way.inside.push;
  eq([from,take,short,spent,open,go,free,fork],[34972,34973,34976,34977,34978,34981,35026,35086]);
  const rest=[49.35,1.32,.9],rows=[],aims=[0,0,50,100,149,151,151];
  const use={code:'H6',mode:'out',kind:'shut',open:true,step:spent-1};
  for(const [i,mm] of aims.entries()){
    const k=from+i,r=at(v,k),c=r.cur,id=v.mode+' push '+k;
    const held=k>=take&&k<open,fire=k===spent;
    eq([c.code,c.kind,c.mode,c.need,c.open,c.held,c.spent,r.controls.left.buttons[1],!!r.intent.use],
      ['H6','shut','out',need,true,held,fire,+held,fire],id);
    vec(c.rest,rest,id+' rest');vec(c.way,[0,0,1],id+' line');
    const aim=[rest[0],rest[1],rest[2]+mm/1000];
    vec(r.grasp.grip,aim,id+' hand',2e-7);
    const travel=r.grasp.grip[2]-c.rest[2];
    eq(fire,held&&travel>=need-1e-9,id+' threshold');
    const d=k===open?need-need/(hz*XR.way.back):held?Math.max(0,Math.min(need,travel)):0;
    near(c.d,d,id+' stop',1e-7);
    vec(c.handle,[...rest.slice(0,2),rest[2]+c.d],id+' handle');
    vec(r.inner,c.handle,id+' display',1e-7);
    rows.push([k,mm,round(travel*1000),round(c.d*1000),held,fire,r.pulses,r.prompt]);
  }
  const base=at(v,after),last=base.last;
  const wait=v.log.slice(first,first+linger/hz);
  eq(wait.at(-1).game.steps,after+linger);
  for(const r of wait)eq(r.controls,{...base.controls,n:hz});
  for(const r of v.log.slice(first)){
    const g=r.game,k=g.steps,phase=k<go?'hidden':k<free?'exiting':'free';
    eq([g.phase,r.pulses,r.last],[phase,k<spent?3:4,k<spent?last:use],v.mode+' latch '+k);
    if(k<go)eq([r.player.hidden,g.hidden,g.pace,g.torch,g.tablet],['H6',5,'still',false,false]);
    if(k<=fork)eq(!!r.intent.use,k===spent);
  }
  eq(v.beats.filter(q=>q.input.leave).map(b=>b.step),[17730,go-1]);
  const clear=at(v,fork);
  vec([clear.game.x,clear.game.z,clear.game.yaw],[49.2,1.45,-540],'exit',1e-6);
  // The open hand and exit are consecutive displays, not consecutive
  // movement steps. The callback inside this packet sees the old phase.
  const out=at(v,go),leave=v.beats.find(b=>b.step===go-1);
  eq([out.i-at(v,open).i,out.controls.n,go-open,leave.phase,leave.input.leave,leave.witness.hidden],
    [1,3,3,'hidden',true,5]);
  eq([at(v,open).game.phase,out.game.phase,at(v,free-1).game.phase,at(v,free).game.phase],
    ['hidden','exiting','exiting','free']);
  return {rows,wait:wait.length,leave:[go,at(v,go).t],free:[free,at(v,free).t],fork:[fork,clear.t]};
}

// Check the Listener independently of the choice of actor in each eye
// test. The rule clocks measure its last hearing, not the guard's gaze.
function pursuit(v,ref){
  const contactAt=[],modes=[],heard=[],close=[],nearby=[],trace=[];
  eq(v.beats.length,ref.beats.length);
  for(const [i,b] of v.beats.entries()){
    const {witness:w,step:k}=b,r=ref.beats[i],id=v.mode+' tick '+k;
    eq([w.open,w.other,w.staff,w.flash,w.tablet,w.own,w.grace,w.dockLight,w.cast.length],
      [1,0,1,r.flash,r.tablet,r.own,r.grace,r.dockLight,3],id);
    vec(w.ray,r.ray,id+' coordinates');
    for(const [j,c] of w.cast.entries()){
      const {at,direct,path,fromCover,...flags}=r.actors[j],{at:pos,direct:d,path:p,...state}=c;
      eq(state,flags,id);
      vec(pos,at,id+' position');near(d,direct,id+' direct');near(p,path,id+' walk');
      if(k>=fork&&(!nearby[j]||nearby[j][2]>d))nearby[j]=[c.id,w.t,d,p,c.mode,c.sees];
    }
    const c=w.cast[2];
    eq([w.at,w.mode,w.node,w.sees,w.knows,w.hide,w.heard,w.dist,w.direct],
       [c.at,c.mode,c.node,c.sees,c.knows,c.heardHide,c.heard,c.path,c.direct],id);
    if(k<fork)continue;
    const {t,direct:d,dist:path,mode,player}=w;
    eq([w.hidden,w.entering>0,c.id,c.awake,w.sees],[-1,false,'listener',true,false],id);
    if(modes.at(-1)?.[1]!==mode)modes.push([t,mode,player]);
    if(c.heard===t)heard.push([t,b.input.pace,round(d),round(path)]);
    if(d<4)close.push([t,round(d),round(path),c.heard,mode]);
    const fresh=['hunt','search'].includes(mode)&&t-c.heard<=memory;
    if(fresh&&d<=touch&&path<=touch+1.2)contactAt.push([k+1,t,round(d),round(path),c.heard]);
    trace.push([k,c,w.guard,w.guardNode,b.input.pace,w.sound]);
  }
  const fast=v.mode==='run';
  eq(contactAt.map(([k,t])=>[k,t]),fast?[[contact,591]]:[]);
  eq(v.beats.filter(b=>b.step>=fork&&b.events.some(e=>e.type==='hunt'&&e.who==='listener'))
    .map(b=>b.witness.t),fast?[588.75]:[]);
  if(fast){eq(heard[0].slice(0,2),[588.75,'run']);eq(modes.at(-1)[1],'search');}
  return {trace:hash(trace),modes,heard,close,contactAt,nearby};
}

function ledger(v,ref,p){
  // One earnable input per 60 Hz step is NOT a quarter second of
  // progress. There are two sets of six rule payments separated by
  // a deliberate open hand at the change of part.
  const starts=[stop-195,stop-90],credit=(count,step)=>starts.flatMap(k=>
    Array.from({length:count},(_,i)=>k+(i+1)*step));
  const charges=p.caught?[]:credit(90,1),payments=p.caught?[]:credit(6,per);
  eq(ref.charges.filter(([,j])=>j===2).map(([k])=>k),charges);
  const news=[],paid=[];
  for(const b of v.beats.filter(b=>b.step>=alarm)){
    const k=b.step,work=dt*payments.filter(step=>step<=k).length;
    const fixed=work===job.secs?stop/hz:-1;
    eq([b.input.fix,b.jobs,b.progress],[payments.includes(k)?2:-1,
      [['J2',359.5],['J9',314.5],['J7',fixed]],[['J2',4],['J9',2],['J7',work]]],p.mode+' work '+k);
    if(b.input.fix===2)paid.push([k,b.witness.t,work]);
    for(const e of b.events)news.push([k,b.witness.t,e.type,e.job??e.who??e.hide??null]);
  }
  eq(news.filter(q=>q[2]!=='aware'),[[alarm,528.25,'break','J7'],[35025,583.75,'unhide',null],
    ...p.caught?[[35325,588.75,'hunt','listener'],[contact-1,591,'caught','listener']]:
      [[stop,632.75,'fixed','J7']]]);
  eq(paid.map(q=>q[0]),payments);
  return {news,paid,charges:charges.length};
}

// Adapt the J7 two-part check to this night, including the release
// where the game changes state one movement step after the wrist stops.
function parts(v,p,ref){
  const pose=new Map(ref.cabinet.map(q=>[q.k,q])),motions=[];
  const frames=v.log.filter(r=>r.game.steps>alarm&&r.phase==='night');
  eq(frames.map(r=>r.game.steps),[...pose.keys()]);
  eq(frames[0].game.steps,alarm+1);
  for(const r of frames){
    const k=r.game.steps,q=pose.get(k),a=r.cabinet,j=r.alerts[2],id=v.mode+' J7 '+k;
    const [d,t]=a.parts,[door,key]=q.part.parts;
    eq([j.code,j.room,j.brokeAt,j.secs,j.worked,j.fixedAt,j.loud],['J7','antiq',528.25,3,q.work,q.fixed,false],id);
    eq([r.lampCase.code,r.lampCase.set,a.real,a.adopted,a.drawn,a.told,a.broken,a.use,a.turn],
       ['J7',q.light,true,true,false,true,q.fixed<0,q.part.use,q.part.turn],id);
    eq([d.body,t.body,d.sweep,t.sweep],['case_door@J7','case_key@J7',50,-90],id);
    for(const [got,want] of [[d,door],[t,key]]){
      for(const name of ['kind','role','takes','lets','held'])eq(got[name],want[name],id+' '+name);
      for(const name of ['value','angle'])near(got[name],want[name],id+' '+name,1e-9);
    }
    near(t.turned,key.turned,id+' wrist',3e-5);
    if(k<=stop-195){
      // The fault sets the open pose immediately. Smoothing applies to
      // work earned by hand, not to the initial broken state.
      eq([d.held,t.held,a.use,j.worked,d.takes,t.takes],[false,false,false,0,0,0],id);
      eq([d.value,t.value],[-50,0],id+' untouched case');
    }
    if(k<approachEnd)continue;
    const step=k-stop,closing=step>=-194&&step<=-105,turning=step>=-89&&step<=0;
    eq([r.player.room,r.controls.left.buttons[1],d.held,t.held,a.use,r.game.pace],
      ['antiq',+(closing||turning),closing,turning,closing||turning,'still'],id);
    vec([r.game.x,r.game.z],[job.x,job.y],id+' feet',1e-6);
    if(closing)vec(r.grasp.grip,atDoor(step===-194?0:(step+195)/90),id+' door arc',1e-6);
    if(turning){
      vec(r.grasp.grip,onKey,id+' lock',1e-6);
      near(t.turned,step===-89?0:-90-step,id+' angle',3e-5);
    }
    if(k<=stop){assert(['#400000','#ff2a1a'].includes(r.lampCase.set));assert(j.worked<3);}
    else eq([d.value,t.value,t.takes,t.lets,j.fixedAt,j.worked,r.lampCase.set,r.prompt],
      [0,90,1,1,stop/hz,3,green,null],id);
    if(p.marks.includes(k))motions.push([k,r.t,round(d.value),round(t.value),round(t.turned),
      d.held,t.held,j.worked,r.lampCase.set,r.prompt]);
  }
  if(!p.caught){
    eq(p.caseAt,{ready:stop-195,turn:stop-90,stop});
    const red=at(v,stop),done=at(v,stop+1);
    eq([red.i+1,red.alerts[2].worked,red.lampCase.set,red.cabinet.parts[1].value],
      [done.i,2.75,'#ff2a1a',88.8]);
    eq([done.controls.n,done.alerts[2].worked,done.lampCase.set,done.cabinet.parts[1].value],
      [1,3,green,90]);
  }else eq(motions,[]);
  return motions;
}

function devices(v,p){
  const passes=[],active=v.log.filter(r=>r.phase!=='caught');
  const times=feeds({...v,log:active,cams:v.cameras},passes),screens=[];
  eq(times,p.windows.flatMap(([first,last])=>[first,last-1]));
  const l=p.labels,words='Open case ('+job.place+')';
  for(const r of v.log.filter(q=>q.game.steps>alarm)){
    const k=r.game.steps,broken=k<=stop,show=p.windows.some(([u,d])=>k>=u&&k<d);
    const lit=!p.caught&&k>=l['J7-light']&&k<l['J7-extinguish'];
    eq([r.game.torch,r.game.tablet],[lit,show],v.mode+' devices '+k);
    if(!show){eq(r.tabletWords,null);continue;}
    const q=r.tabletWords,clock=clockText(r.t,rules.night);
    const rows=[clock+'    Camera 1 of 9: Lobby',broken?'Broken: '+words:clear];
    eq([r.player.hidden,r.onGlove,r.game.cam,q.noPicture,q.clock,q.camera,q.cameras,q.name,q.lines,q.jobs],
      [broken?'H6':null,true,0,null,clock,1,9,'Lobby',rows,broken?[{code:'J7',row:2,words}]:[]]);
    eq(q.sheet,broken?'Broken: '+job.what+' ('+job.place+')':clear);
    screens.push([k,r.t,rows]);
  }
  eq(screens.length,p.caught?4:8);
  eq(v.shots.filter(s=>s.draw.drawn).map(s=>[s.step,s.draw.camera,s.draw.strip]),
    [3,...p.caught?[]:[7]].map(i=>[screens[i][0],times.indexOf(screens[i][0]),screens[i][2]]));
  return {times,passes,screens};
}

export async function visit(api,v,p){
  const stats=observe(v,p,current),before=previous(v),edge=push(v,p),screen=devices(v,p);
  const {prior,q:ref,receipt}=await rehearsal(api,p),s=ref.summary;
  eq([s.tape,s.steps,s.t,s.calls,ref.frames.length],[p.commands,p.last,v.final.t,Math.ceil(p.last/per),p.rows.length-2]);
  const [go,free]=[edge.leave[0],edge.free[0]];
  eq([go-1,go,free-1,free].map(k=>ref.steps[k-1][5]),['hidden','exiting','exiting','free']);
  const match=matchPlay(v,p,ref,awake),hunt=pursuit(v,ref),account=ledger(v,ref,p),motion=parts(v,p,ref);
  eq(match.orders,[[3465,57.75,1],[21915,365.25,5]]);
  const last=v.log.at(-1);
  if(p.caught){
    const {step,t,result:r}=v.interruption;
    eq([step,t,r.reason,r.caughtBy,r.hides,r.endT,r.jobsFixed,r.faultsAtEnd,r.win],
      [contact,591,'caught','listener',2,591,2,['J7'],false]);
    for(const [key,val] of Object.entries(r))eq(val,s.result[key],key);
    eq(v.log.slice(v.interruption.i).map(q=>q.catch.steps),[0,...ages]);
    eq([last.caught.black,last.game.phase,last.player.room],[true,'free','antiq']);
  }else{
    eq([v.interruption,last.phase,last.t,last.game.phase,last.player.room,last.game.tablet,last.tablet,last.result],
      [null,'night',634.75,'free','antiq',false,false,null]);
  }
  return {...stats,mode:p.mode,before,receipt,callbacks:s.calls,edge,hunt,prior,account,motion,screen,
    clipped:match.clipped,errors:match.errors,orders:match.orders};
}

export function pair({run:a,sneak:b}){
  const controls=v=>v.log.filter(r=>r.game.steps<=fork).map(r=>[r.controls,r.game,r.player,r.phase,
    r.t,r.actors,r.alerts,r.cabinet,r.lampCase,r.tabletWords,r.prompt,r.cur,r.last,r.pulses,r.result]);
  const rules=v=>v.beats.filter(q=>q.step<fork);
  const head=controls(a.v),ticks=rules(a.v);
  eq(head.at(-1)[1].steps,fork);eq(hash(head),hash(controls(b.v)));eq(hash(ticks),hash(rules(b.v)));
  const common=a.observations.filter(({s})=>s.step<=fork).map(({s,b:rgb},j)=>{
    const other=b.observations[j];
    eq([s.step,s.draw.eyes],[other.s.step,other.s.draw.eyes]);assert(rgb.live.equals(other.b.live));
    return s.step;
  });
  eq(common,[32221,...grip,35026,fork]);
  const left=[a,b].map(x=>x.v.log[head.length].controls.left);
  eq(left.map(x=>x.buttons[3]),[1,0]);
  return {packets:head.length,ticks:ticks.length,through:fork,common,left:left.map(l=>[l.axes,l.buttons[3]])};
}
export async function check({result,store},verbose=false){
  eq(hash(plans()),'bd4e95b54db459b15e6afcd0e287a6c80c8ad995313c80821486dd811e2f0c21');
  const comparison=pair(result),build=await candidate(),nights={};
  try{
    const {api}=await engine();
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode);
      const q=nights[mode]={...await visit(api,v,p),received:network(v,build)};
      if(verbose)console.log('Night',JSON.stringify(q));
    }
    eq(hash(order.map(m=>nights[m].receipt)),'57aea37c117648ff55349c4e0a89d99d0fc390d7dbc9d0ddb113f036b7e609af');
    eq(nights.run.before,nights.sneak.before);eq(nights.run.edge,nights.sneak.edge);
    return {store,nights,comparison};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await check(await open(process.argv[2]),true);
  console.log('Paired',JSON.stringify(r.comparison));console.log('Verified Turnkey',hash(r));
}
