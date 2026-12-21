// R539–540. Replay checks on *recorded inputs*, not on a reconstructed
// picture of the night. Preserve the game's distinct rule and body clocks.
// node tools/lib/storage-cover-check.mjs NEW.json LAMP-RUN LAMP-SNEAK EAR-RUN EAR-SNEAK
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,readdirSync,realpathSync,statfsSync,writeFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {game,tree,prepare,approach,nights} from './storage-cover-plan.mjs';
import {sha,digest} from './locker-night.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {apart,contrast} from './xr-booth-meter.mjs';
import {driver} from './van-xr-live.mjs';
import {replay} from './storage-cover-rules.mjs';
import {lineTest} from './storage-cover-sight.mjs';
import {steer} from './storage-turn-input.mjs';
import {inspect} from './storage-turn-meter.mjs';
import * as mix from './storage-paced-input.mjs';

const eq=assert.deepEqual,near=(x,y)=>assert(Math.abs(x-y)<1e-5,x+' != '+y);
const xy=(v,w)=>{near(v.x,w.x);near(v.z,w.z);};
const take=(a,k)=>{const b=a.filter(x=>x.tag===k);eq(b.length,1,k);return b[0];};
const at=(v,k)=>take(v.history.packets,k);
const one=(v,k)=>{const a=v.shots.filter(s=>s.label===k);eq(a.length,1,k);return a[0];};
const n=640;
function load(p){
  eq(realpathSync(p),resolve(p));const t=lstatSync(p);assert(t.isFile()&&t.size>0);return read(p);
}
export function open(dir){
  const b=load(join(dir,'record.json.gz')),v=JSON.parse(gunzipSync(b));
  return {v,id:sha(b)};
}
export async function pixels(dir,s){
  return unpack(s,name=>load(join(dir,name)),n);
}
async function pictures(v,dir){
  const files=new Set(['record.json.gz']),frames=[],labels=new Set();
  const get=f=>{assert(!files.has(f));files.add(f);return load(join(dir,f));};
  let last=-1,parts;
  for(const s of v.shots){
    const {label,index,clock,step}=s;
    assert(!labels.has(label));labels.add(label);
    assert(Number.isSafeInteger(index)&&index>last);last=index;
    const q=v.history.packets[index];
    eq([q.clock,q.game.steps],[clock,step]);
    const triple=s.frames.length===3;
    eq(s.frames.map(f=>f.mask),triple?[false,true,false]:[false]);
    const a=s.frames[0];
    for(const [i,f] of s.frames.entries()){
      eq([f.clock,f.index,f.frame],[clock,index,q.frame+i+1]);
      eq([f.head,f.rig,f.veil,f.eyes],[q.head,q.rig,q.veil,a.eyes]);
      eq(f.actor[0],v.plan.name);
      if(f.mask){parts??=f.parts;assert(parts>0);eq(f.parts,parts);}
      else eq(f.parts,0);
    }
    const rgb=await unpack(s,get,n),[seen,removed,restored]=rgb;
    const o={label,index,clock,step,t:q.t,phase:q.phase,body:q.game.phase,mode:q.actor.mode,
      headGrid:a.eyes,shown:q.drawn?.at,rgb:a.image.rgb,count:s.frames.length};
    if(triple){
      assert(seen.equals(restored),label+' did not restore');
      o.meshes=parts;
      // Whole-mesh differences include limbs and shadows. Neither they
      // nor head projection alone prove a readable face.
      o.pixels=apart(seen,removed,n).map(e=>e.changed);
      o.cells=contrast(seen,removed,n).map(({changed,meanDifference,bounds,clears})=>({changed,meanDifference,bounds,clears}));
      if(v.lookBack||v.pace==='ease'){
        o.view=await inspect(s,q,rgb,get,n);
        o.count+=s.text?.frames.length??0;
        eq(o.pixels,o.view.eyes.map(a=>a.strong));
      }
    }
    if(!(v.lookBack||v.pace==='ease')||!triple)eq([s.text,s.headPixels],[undefined,undefined]);
    frames.push(o);
  }
  eq(readdirSync(dir).sort(),[...files].sort());return frames;
}
function clocks(v){
  const {rules,packets,phases,moves}=v.history,p=v.plan;
  eq(moves,p.start);eq(phases[0],['night',0]);
  let k=p.ready;const commands=[];
  for(const [i,r] of packets.entries()){
    assert(Number.isSafeInteger(r.n)&&r.n>=(i?1:0)&&r.n<=p.hz);k+=r.n;
    eq([r.clock,r.source,r.views,r.wish.hands,r.seen],[k,'VR sticks and hands',2,2,'visible']);
    eq([r.light,r.actor.id],['right',p.name]);
    if(r.phase==='night')eq(r.game.steps,k);
    else eq([r.phase,r.game.steps],['caught',v.interruption.step]);
    if(!i){eq([r.tag,r.n],['ready',0]);continue;}
    if(r.tag!=='align')commands.push([r.tag,r.n]);
    const shot=v.shots.find(s=>s.index===i-1);
    eq(r.frame,packets[i-1].frame+1+(shot?.frames.length??0)+(shot?.text?.frames.length??0));
  }
  eq(commands,v.actions.map(a=>[a.tag,a.n]));
  eq(rules.length,Math.ceil(packets.at(-1).game.steps/p.period));
  for(const [i,r] of rules.entries()){
    // night.tick returns through finish() BEFORE step++ at a catch.
    const end=i===rules.length-1&&!!v.interruption;
    eq([r.step,r.rule,r.t,r.actor,r.end],[i*p.period,end?i:i+1,i*p.period/p.hz,p.name,end?p.name:null]);
    eq(r.events.some(e=>e.type==='caught'),end);
    assert(r.path+1e-7>=r.gap);
  }
  for(const r of packets){
    const tick=rules[Math.floor((r.game.steps-1)/p.period)];
    eq([r.t,r.rule,r.actor.mode,r.actor.sees],[tick.t,tick.rule,tick.mode,tick.sees]);
    eq([r.job.code,r.job.worked,r.job.fixedAt],tick.job);
  }
  eq(v.history.keys,[]);
}
function wheel(v){
  const {plan:p,flat:b,entry:e}=v;
  eq([b.step,b.room,b.torch,b.tablet,b.hide,b.order[0]],[p.start,'storage',true,false,p.open,p.name]);
  assert(b.hide.open.includes('H4')&&b.hide.shut.includes('H3'));
  eq([e.device,e.from,e.to],['Meta Quest 3',p.start,p.start+20]);
  near(e.pose.x,b.pose[0]);near(e.pose.z,b.pose[1]);near(e.pose.y,p.eye);
  const ready=at(v,'ready'),last=at(v,'green');
  eq([ready.job.code,ready.job.worked,ready.job.fixedAt,ready.water],['J4',0,-1,['storage','corridor']]);
  eq([last.job.fixedAt,last.job.worked,last.water,last.game.torch,last.game.tablet],
    [p.name==='lamp'?103.75:125.75,6,[],true,false]);
  near(v.wheel.r,.146);eq(v.wheel.sweep,120);
  const a=['take','arc-12','release','retake','still','arc-22','green'].map(tag=>at(v,tag));
  eq(a.map(q=>q.job.worked),[0,3,3,3,3.5,6,6]);
  eq(a.map(q=>q.raw.left.buttons[1]),[1,1,0,1,1,1,0]);
  eq(a[3].raw.left,a[4].raw.left);
  eq(a[4].clock-a[3].clock,p.hz);
  for(const q of a){eq(q.wheel.real,true);xy(q.game,ready.game);}
  const fixed=v.history.rules.filter(r=>r.events.some(e=>e.type==='fixed'&&e.job==='J4'));
  eq(fixed.map(r=>r.t),[last.job.fixedAt]);
  const start=at(v,'east');eq([start.clock,start.game.torch,start.game.tablet],[v.depart,false,false]);
  near(start.game.yaw,-90);xy(start.game,last.game);
  eq([at(v,'extinguish').raw.right.buttons[0],start.raw.right.buttons[0]],[1,0]);
  return {on:b.job.brokeAt,fixed:last.job.fixedAt,depart:v.depart};
}
function changing(v){
  const p=v.plan,first=at(v,'east'),moving=v.history.packets.filter(a=>a.tag==='first'||a.tag.startsWith('leg-'));
  let x=first.game.x,z=first.game.z,k=v.depart,metres=0;
  const by=[0,0,0],beats={walk:0,sneak:0};
  eq([p.name,k,v.lookBack],['listener',mix.depart,undefined]);
  for(const q of moving){
    const j=mix.stops.findIndex(s=>s>k);
    const cmd=mix.control(k,j);
    eq(q.tag,k===v.depart?'first':'leg-'+j+'-'+q.clock);
    eq([q.phase,q.game.pace,q.wish.pace,q.wish.crouch,q.wish.turn,q.clock],
       ['night',cmd.pace,cmd.pace,false,0,k+q.n]);
    eq([q.raw.left.buttons,q.raw.right.buttons],[Array(7).fill(0),Array(7).fill(0)]);
    eq(q.raw.right.axes.slice(2),[0,0]);
    const [right,down]=q.raw.left.axes.slice(2),h=q.raw.head;
    near(right,cmd.move[0]);near(down,cmd.move[1]);
    near(h[4],Math.sin(cmd.look*Math.PI/360));near(h[6],Math.cos(cmd.look*Math.PI/360));
    near(q.head.pitch,0);near(q.rig.yaw,-90);
    const yaw=q.head.yaw*Math.PI/180,expect=(cmd.look-90)*Math.PI/180;
    near(Math.sin(yaw),Math.sin(expect));near(Math.cos(yaw),Math.cos(expect));
    near(q.game.speed,p.speed[cmd.pace]);
    const d=q.n*q.game.speed/p.hz,len=Math.hypot(right,down);
    x+=d*(Math.sin(yaw)*down+Math.cos(yaw)*right)/len;
    z+=d*(Math.cos(yaw)*down-Math.sin(yaw)*right)/len;
    metres+=d;beats[cmd.pace]+=q.n;k+=q.n;by[j]+=q.n;
    assert(k<=Math.min(cmd.next,mix.stops[j]));
    xy(q.game,{x,z});
    if(k===mix.stops[j])xy(q.game,p.routes[j]);
    eq([q.game.torch,q.game.tablet,q.way.pulses],[false,false,0]);
  }
  eq(by,[464,108,96]);eq(beats,{walk:160,sneak:508});near(metres,13.8);
  return {requested:by,beats,walked:k-v.depart,metres};
}
function travel(v){
  if(v.pace==='ease')return changing(v);
  const p=v.plan,run=v.pace==='run',tilt=run?1:.5;
  const moving=v.history.packets.filter(a=>a.tag==='first'||a.tag.startsWith('leg-'));
  let walked=0;const by=[0,0,0];let k=v.depart;
  for(const q of moving){
    const j=q.tag==='first'?0:Number(q.tag.split('-')[1]);
    const turn=v.lookBack?steer(k,j):null;
    eq([q.clock,q.raw.left.buttons[3],q.raw.right.axes.slice(2)],
      [k+q.n,Number(run&&q.tag==='first'),[0,0]]);
    if(turn){
      eq([p.name,run],['listener',true]);assert(k+q.n<=turn.next);
      const [x,y]=q.raw.left.axes.slice(2);
      near(x,turn.move[0]);near(y,turn.move[1]);near(Math.hypot(x,y),1);
      near(q.raw.head[4],Math.sin(turn.look*Math.PI/360));
      near(q.raw.head[6],Math.cos(turn.look*Math.PI/360));
      near(q.head.yaw,turn.look-90);near(q.head.pitch,0);near(q.rig.yaw,-90);
    }else eq(q.raw.left.axes.slice(2),j===1?[tilt,0]:[0,-tilt]);
    k+=q.n;by[j]+=q.n;
    eq([q.game.torch,q.game.tablet,q.way.pulses],[false,false,0]);
    // The session samples the rules and then advances the body. Keep
    // the final request separate from distance *at* the catch decision.
    if(q.phase!=='night'){eq([q.tag,q.n],[v.interruption.tag,1]);continue;}
    eq(q.game.pace,v.pace);near(q.game.speed,p.speed[v.pace]);near(q.game.yaw,(turn?.look??0)-90);
    const end=p.routes[j],left=end.length-by[j]*p.speed[v.pace]/p.hz;
    xy(q.game,{x:end.x-(j===1?0:left),z:end.z-(j===1?left:0)});
    walked+=q.n;
  }
  const end=moving.at(-1);
  if(end.phase==='night')eq(by,p.routes.map(l=>l.counts[v.pace]));
  return {requested:by,walked,metres:walked*p.speed[v.pace]/p.hz};
}
function observations(v){
  const a=v.history.rules.filter(r=>r.step>=v.depart),r=v.history.rules;
  const times=(a,f)=>a.filter(f).map(q=>q.t);
  const log=r.flatMap(q=>q.events.map(e=>[q.t,e.type,e.who??e.hide??e.job??e.what]));
  const changes=a.filter((q,i)=>!i||q.mode!==a[i-1].mode).map(q=>[q.t,q.mode]);
  const seen=times(a,q=>q.sees),heard=times(a,q=>q.t===q.heard);
  const noise=times(a,q=>q.noise.some(e=>e.self&&e.byPlayer&&e.what==='run'));
  const closest=a.reduce((x,y)=>x.gap<y.gap?x:y);
  const delta=a.map(q=>q.heard>=0?q.t-q.heard:null);
  return {log,changes,seen,heard,noise,closest:[closest.t,closest.gap],end:a.at(-1).t,
    age:delta.at(-1),finalGap:a.at(-1).gap,finalPath:a.at(-1).path};
}
export async function measure(dir,pack=null,partial=false){
  const {id,v}=open(dir),{name,seed}=v.plan;
  assert(Object.hasOwn(nights,name)&&['run','sneak','ease'].includes(v.pace));
  eq([v.summary.game,v.summary.tree,v.driver,v.query,v.size,v.title,v.errors],
    [game,tree,driver,{mode:'live',tier:'quest',seed,sound:0},{width:1280,height:640},[true,'statue',true,0],[]]);
  if(pack){
    eq(v.summary,pack.summary);eq(v.plan,approach(pack,name).plan);
    eq(v.requests[0].url,'/?'+new URLSearchParams(v.query));
    assert(v.requests.some(r=>r.key===pack.summary.asset&&r.hash===pack.summary.js));
    for(const q of v.requests){
      const file=pack.files.get(q.key);eq([q.status,q.rejected,q.method,q.hash,q.n],[200,null,'GET',file.hash,file.b.length]);
    }
  }
  if(!partial)eq(v.completed,true);
  clocks(v);
  const result={id,name,pace:v.pace,seed,browser:v.browser,card:v.card,
    sequence:v.plan.sequence,replies:v.requests.length,packets:v.history.packets.length,rules:v.history.rules.length,
    valve:wheel(v),motion:travel(v),signals:observations(v),frames:await pictures(v,dir)};
  return {v,result};
}

// The route selector is an input, not a verdict. Check all common
// controls and state *including* the turn before changing stick tilt.
function prefix(v){
  const {history:h,depart,actions,shots}=v;
  const i=h.packets.findIndex(q=>q.tag==='first');
  const k=actions.findIndex(x=>x.tag==='first');
  assert(i>0&&k>0);
  eq([h.packets[i-1].tag,h.packets[i-1].clock,actions[k-1].tag],['east',depart,'east']);
  const frames=shots.filter(f=>f.index<i);
  eq(frames.map(f=>f.label),['half','green']);
  return {game:v.summary,device:v.driver,build:v.browser,card:v.card,query:v.query,
    plan:v.plan,flat:v.flat,handoff:v.entry,wheel:v.wheel,depart,
    actions:actions.slice(0,k),packets:h.packets.slice(0,i),
    rules:h.rules.filter(q=>q.step<depart),frames};
}
export function common(run,sneak){
  eq([run.pace,sneak.pace],['run','sneak']);
  const a=prefix(run),b=prefix(sneak);
  for(const k of Object.keys(a))eq(digest(a[k]),digest(b[k]),'mismatch before departure: '+k);
  eq([at(run,'first').game.pace,at(sneak,'first').game.pace],['run','sneak']);
  return {until:a.depart,packets:a.packets.length,rules:a.rules.length,actions:a.actions.length,
    prefix:digest(a),stereo:a.frames.map(x=>x.frames[0].image.rgb)};
}
function capture(v){
  const {plan:p,interruption:x,history:h}=v;
  const last=h.rules.at(-1),q=h.packets.find(r=>r.phase==='caught');
  const t=p.name==='lamp'?110.25:131.75,step=t*p.hz+1;
  eq([x.clock,x.step,x.t,x.catch.who,x.catch.steps],[step,step,t,p.who,0]);
  eq([q.tag,q.n,q.clock,q.result,q.catch],[x.tag,1,step,x.result,x.catch]);
  eq([x.result.reason,x.result.caughtBy,x.result.hides,x.result.jobs],['caught',p.name,0,['J4']]);
  eq(h.phases,[['night',0],['caught',step-1]]);
  eq([last.step,last.t,last.end,last.body,last.hidden],[step-1,t,p.name,'free',-1]);
  eq(last.events.filter(e=>e.type==='caught'),[{type:'caught',who:p.name}]);
  const prev=h.packets.at(h.packets.indexOf(q)-1);
  eq([prev.clock,prev.phase,prev.game.steps],[step-1,'night',step-1]);
  near(prev.game.x,last.pos[0]);near(prev.game.z,last.pos[1]);
  eq(h.packets.filter(r=>r.phase==='caught').map(r=>[r.catch.steps,r.game.steps,r.clock]),
    [0,4,10,18].map(k=>[k,step,step+k]));
  eq(one(v,'contact').clock,step);
  assert(!h.packets.some(r=>r.way.pulses||r.player.gettingIn));
  return {step,t,who:last.end,place:last.pos,straight:last.gap,path:last.path,
    lastHeard:last.heard>=0?last.heard:null,seen:last.sees};
}
export function refuge(v){
  const {plan:p,history:h}=v,held=p.name==='listener';
  eq(v.interruption,undefined);eq(h.phases,[['night',0]]);
  const [offer,edge,squeeze,pending,cut,inside]=['offer','at-edge','squeeze','pending','inside-cut','inside'].map(k=>at(v,k));
  eq([offer.way.cur.code,offer.way.cur.mode,offer.way.cur.open,offer.way.cur.kind,
    edge.way.near,edge.raw.left.buttons[1],squeeze.raw.left.buttons[1],squeeze.use],['H4','in',true,'take',true,0,1,true]);
  eq(edge.raw.left.pos,squeeze.raw.left.pos);
  const due=Math.ceil(squeeze.clock/p.period)*p.period;
  eq([one(v,'last-free').clock,pending.clock,pending.way.pulses,pending.game.phase,
    pending.player.gettingIn,cut.clock,cut.game.phase,cut.player.gettingIn,cut.veil.cut],
    [due,due,1,'free',false,due+1,'entering',true,1]);
  const entry=h.rules.filter(r=>r.input?.hide===3);
  eq(entry.map(r=>r.step),[due]);
  const hide=h.rules.filter(r=>r.events.some(e=>e.type==='hide'&&e.hide==='H4'));
  eq(hide.length,1);
  const hidden=hide[0],end=due+Math.ceil(p.hiding*p.hz/p.period)*p.period;
  eq([hidden.step,hidden.hidden,inside.clock,inside.game.phase,inside.player.hidden],
    [end,3,end+1,'hidden','H4']);
  const sound=hidden.noise.filter(e=>e.hide===3&&e.byPlayer);
  eq(sound.length,1);eq([sound[0].loud,sound[0].r],[false,2.5]);
  const j=one(v,'first-clear').index,clear=h.packets[j],prior=h.packets[j-1];
  eq([clear.game.phase,clear.player.hidden,clear.clock-prior.clock],['hidden','H4',1]);
  assert(prior.veil.cut>1e-8&&clear.veil.cut<=1e-8&&clear.veil.dark<=1e-8);
  const watch=h.packets[one(v,'held').index];
  eq([watch.game.phase,watch.player.hidden,watch.way.pulses],['hidden','H4',1]);
  const a=h.rules.filter(r=>r.step>=due&&r.step<watch.clock);
  assert(a.length&&a.every(q=>!q.end&&q.knows!==3&&q.heardHide!==3));
  assert(!h.rules.some(r=>r.events.some(e=>e.type==='found')));
  const signals=h.packets.filter((r,i)=>r.way.pulses>(h.packets[i-1]?.way.pulses??0));
  eq(signals.map(s=>s.tag),held?['squeeze','fresh']:['squeeze']);
  const cover={grip:squeeze.clock,pending:due,enter:cut.clock,hidden:hidden.t,noise:sound[0].r,
    clear:clear.clock,through:watch.clock,firstView:clear.prompt,lastView:pending.prompt,
    pulses:signals.map(s=>s.clock),sealedThrough:watch.t};
  if(held){
    const [out,letGo,fresh,black,back,free]=['at-out','release-edge','fresh','out-cut','back','back-clear'].map(k=>at(v,k));
    const closed=h.packets.slice(h.packets.indexOf(squeeze),h.packets.indexOf(letGo));
    assert(closed.every(q=>q.raw.left.buttons[1]===1&&q.way.pulses===1));
    eq([out.way.cur.mode,out.way.near,watch.clock-out.clock],['out',true,(v.pace==='ease'?mix.watch:4)*p.hz]);
    for(const q of [out,watch,letGo,fresh])eq(q.raw.left.pos,out.raw.left.pos);
    eq([letGo.way.pulses,letGo.raw.left.buttons[1],fresh.way.pulses,fresh.raw.left.buttons[1]],[1,0,2,1]);
    eq([letGo.game.phase,fresh.game.phase,black.game.phase,black.veil.cut,back.game.phase,free.game.phase,free.veil.dark],
      ['hidden','hidden','exiting',1,'free','free',0]);
    eq(h.rules.filter(r=>r.input?.leave).map(r=>r.step),[black.clock-1]);
    cover.exit={bar:out.clock,still:watch.clock,release:letGo.clock,fresh:fresh.clock,
      exiting:black.clock,back:back.clock,uncovered:free.clock,point:[free.game.x,free.game.z]};
  }
  return cover;
}
export function outcome({v,result:r}){
  const {name,pace,signals:s}=r,run=pace==='run';
  const a=v.history.rules.filter(q=>q.step>=v.depart);
  assert(a.length&&a.every(q=>q.awake.length===1&&q.awake[0]===name));
  const exit=name==='lamp'?run:!run;
  eq(!!v.interruption,!exit);
  if(exit){
    near(r.motion.metres,13.8);r.cover=refuge(v);
    eq(r.cover.hidden,name==='lamp'?112.25:144.5);
  }else r.contact=capture(v);
  if(name==='lamp'){
    eq(s.heard,[]);
    eq(s.seen,run?[108,108.25,108.5]:[109.25,109.5,109.75,110,110.25]);
    if(run)eq(s.changes,[[106.5,'patrol'],[108,'chase'],[108.75,'goto'],[109,'search'],[119,'patrol']]);
  }else{
    eq(s.seen,[]);
    if(run)assert(s.heard.length>0&&s.age<=2.5);
  }
  return r;
}

// R539. A rear catch is not proof that a visible enemy disappeared.
// Test the actual sampled head and the rendered control separately. This
// says nothing about unrecorded steps or about recognition on a headset.
function pursuitView(v,r){
  const shot=label=>{
    const a=r.frames.find(f=>f.label===label);
    assert(a,'missing stereo sample '+label);
    return [a,v.history.packets[a.index]];
  };
  if(r.name==='lamp'){
    const [a]=shot(r.cover?'step-7200':'contact');
    assert(a.pixels.length===2&&a.pixels.every(x=>x>0));
    assert(a.headGrid.length===2&&a.headGrid.every(x=>x>0));
    if(r.cover)eq([a.t,a.body,a.mode],[119.75,'hidden','patrol']);
    return;
  }
  if(r.cover){
    eq(r.signals.changes,[[128.5,'hunt'],[133,'search'],[143,'patrol']]);
    eq(r.signals.heard,[]);eq(r.signals.end,150.5);
    return;
  }
  eq(r.signals.heard,r.signals.noise);eq(r.signals.heard.length,14);
  for(const label of ['step-7890','step-7904','step-7905']){
    const [,p]=shot(label);
    eq([p.way.cur.code,p.way.cur.mode,p.way.pulses,p.raw.left.buttons[1]],['H4','in',0,0]);
    assert(p.inside.length===2&&p.inside.every(z=>z.ahead&&z.whole));
  }
  for(const [label,ahead] of [['contact',false],['lunge-4',false],['lunge-10',true],['lunge-18',true]]){
    const [a,p]=shot(label),h=p.head,[x,,z]=p.catch.head;
    near(h.pitch,0);near(h.yaw,-90);
    const yaw=h.yaw*Math.PI/180;
    const depth=-(x-h.x)*Math.sin(yaw)-(z-h.z)*Math.cos(yaw);
    assert(Number.isFinite(depth)&&Math.abs(depth)>h.eyesApart);
    eq(depth>0,ahead);
    eq(a.headGrid.map(hits=>hits>0),[ahead,ahead]);
    if(label==='contact')eq(a.pixels,[0,0]);
  }
}

// Require both the visible steps and their zero-time actor controls; an
// incomplete visit, including the initial lamp pilot, cannot pass as an escape.
function required(r){
  const lamp=r.name==='lamp',fast=r.pace==='run';
  const path=lamp?(fast?[6480,6495,6504,6510,6525]:[6480,6555,6570,6585,6600,6614,6615]):
    (fast?[7710,7800,7845,7860,7875,7890,7904,7905]:[7710,7800,7890,7920,7980,8040,8220,8460]);
  const masks=lamp?(fast?[6480,6495,6510]:[6555,6585,6600,6614]):(fast?[7860,7904]:[7890,7980]);
  const checks=[],steps=a=>a.map(x=>'step-'+x);
  const names=['half','green',...steps(path)];
  checks.push(...steps(masks));
  if(r.contact){
    names.push('contact','lunge-4','lunge-10','lunge-18');
    checks.push('contact');
  }else{
    names.push('offer','last-free','first-clear');checks.push('first-clear');
    if(lamp){
      names.push(...steps([6960,7020,7065,7080,7110,7140,7185,7200,7245]));
      checks.push(...steps([7020,7080,7140,7185,7200]));
    }
    names.push('held');
    if(!lamp)names.push('out');
  }
  eq(r.frames.map(f=>f.label),names);
  eq(r.frames.filter(f=>f.count===3).map(f=>f.label),checks);
  for(const f of r.frames)if(f.label.startsWith('step-'))eq(f.clock,+f.label.slice(5));
}
export async function compare(dirs){
  eq(dirs.length,4);eq(new Set(dirs.map(d=>realpathSync(d))).size,4);
  const pack=await prepare(),results=[],pairs=[],lamps=[];
  let previous;
  for(const [i,dir] of dirs.entries()){
    const visit=await measure(dir,pack),{v}=visit;
    eq(v.lookBack,undefined); // A turned chase is not the R539 control.
    const r=outcome(visit);required(r);pursuitView(v,r);
    eq([r.name,r.pace],[i<2?'lamp':'listener',i%2?'sneak':'run']);
    if(r.name==='lamp')lamps.push(v);
    const fetched=v.requests.map(q=>[q.key,q.hash,q.n]).sort((x,y)=>x[0].localeCompare(y[0]));
    r.assets=digest(fetched);
    r.confirm=replay(v,pack.m.data);
    eq(r.confirm.rules,r.rules);
    eq(r.confirm.ears.map(a=>a[0]),r.signals.heard);
    if(results.length){
      const a=results[0];eq([r.assets,r.browser,r.card],[a.assets,a.browser,a.card]);
    }
    if(i%2){
      const match=common(previous,v);
      eq(r.confirm.valve,results.at(-1).confirm.valve);
      pairs.push({name:r.name,...match});
    }
    results.push(r);previous=v;
  }
  eq(new Set(results.map(r=>r.id)).size,4);
  const frames=results.flatMap(r=>r.frames);
  return {game,tree,package:pack.summary,pairs,results,sight:await lineTest(lamps,pack.m.data),stills:frames.length,
    masks:frames.filter(f=>f.count===3).length,images:frames.reduce((s,f)=>s+f.count,0)};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [out,...dirs]=process.argv.slice(2);
  eq(dirname(resolve(out)),resolve('out/work'));assert(out.endsWith('.json'));
  const audit=await compare(dirs);
  const b=Buffer.from(JSON.stringify(audit)+'\n'),st=statfsSync('.');
  assert(st.bavail*st.bsize-b.length>2101248*1024);
  writeFileSync(out,b,{flag:'wx',flush:true});assert(load(out).equals(b));
  for(const r of audit.results){
    console.log(r.name,r.pace,r.id,r.rules,'rules',r.packets,'packets',
      r.frames.length,'stills',JSON.stringify(r.cover??r.contact));
  }
  for(const p of audit.pairs)console.log(p.name,'same through',p.until,p.prefix);
  console.log('STORAGE',sha(b),audit.stills,'stereo samples',audit.masks,'mask controls',audit.images,'pairs of eyes');
}
