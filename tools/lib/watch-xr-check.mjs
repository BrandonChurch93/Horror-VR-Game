// R486. Check the two controller visits separately. In particular, a
// projected head, a change to the eye picture and a person noticing it
// through the door are three different statements.
// node tools/lib/watch-xr-check.mjs GAME R484 R485-prefix PREFIX REPORT write|read
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {clockText} from '../../src/game/session.js';
import {hz,per,dt,map,rules,sim} from './listener-walk.mjs';
import {near,point} from './plant-xr-replay.mjs';
import {sample as at,span,runPads} from './second-xr-replay.mjs';
import {edge,reach} from './second-xr-check.mjs';
import {source,prefix,low,shelter} from './stall-xr-check.mjs';
import {loadVisit,measure} from './stall-xr-pixels.mjs';
import {digest} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const key=({n,label,head,left,right})=>({n,label,head,left,right});
const stamp=r=>({step:r.game.steps,t:r.t});
const spot=map.hides.find(h=>h.code==='H23'),sensor=map.jobs.find(j=>j.code==='J6');
const xy=r=>[r.game.x,r.game.z],sticks=r=>[...r.left.axes.slice(2),...r.right.axes.slice(2)];
const zeros=[0,0,0,0],from=23176,until=23416,stride=per/3;
const watchSteps=Array.from({length:1+(until-from)/stride},(_,i)=>from+i*stride);
const earlier={near:'low',watch:'dark'};
const labels={
  near:['tap-release','lights-out','rise','adjusted','turn-90','stall','pull-short','sheltered','interruption'],
  watch:[...watchSteps.map(i=>'watch-'+i),'alert-now','third-alert','hall-feed','armour-feed','tablet-down']
};

export function controls(game,base,previous){
  local(game,base,previous);
  const loss=source(game,base);
  const control={loss};
  for(const mode of Object.values(earlier)){
    const {v,proof}=loadVisit(game,loss,previous+'-'+mode,mode);
    prefix(v,loss.v);
    const route=mode==='low'?low(v,loss):shelter(v);
    control[mode]={v,route,record:proof.record};
  }
  return control;
}
export function match(v,old){
  const watching=v.mode==='watch',end=watching?'stay':'tap-release';
  eq(old.v.mode,earlier[v.mode]);
  const top=old.v.rows,controls=top.slice(0,top.indexOf(at(old.v,end))+1);
  eq(controls.length,watching?615:575);
  eq(v.opening,{record:old.record,samples:controls.length,controls:digest(controls.map(key))});
  // Subdivide only four silent one-second holds. Match player and rule
  // observations at the *original* endpoints too. Photographing adds
  // draws, but must not move the physics clock or a pad transition.
  let i=0;
  for(const p of controls){
    const step=p.game.steps,a=watching&&step>=from&&step<=until;
    const count=a&&step>from?hz/stride:1;
    if(a)eq([p.n,p.label,sticks(p),p.left.buttons.some(Boolean),p.right.buttons.some(Boolean)],
      [hz,'',zeros,false,false]);
    let q;
    for(let n=1;n<=count;n++){
      q=v.rows[i++];assert(q);
      const t=step-p.n+n*p.n/count;
      eq(key(q),{...key(p),n:p.n/count,label:a?'watch-'+t:p.label},'input '+t);
      eq(q.game.steps,t);
      eq(q.clock-v.rows[0].clock,p.clock-old.v.rows[0].clock-(step-t));
    }
    for(const name of Object.keys(p)){
      if(['n','label','clock','count','caught','reports'].includes(name))continue;
      eq(q[name],p[name],'endpoint '+step+' '+name);
    }
    assert(!q.caught&&!q.reports?.length);
  }
  const endRow=v.rows[i-1],beats=v.beats.slice(0,endRow.rule);
  eq(digest(beats),digest(old.v.beats.slice(0,endRow.rule)));
  eq(i,controls.length+(watching?44:0));
  return {...v.opening,through:end,...stamp(endRow),ticks:endRow.rule,extra:i-controls.length,rules:digest(beats)};
}

export function verifyMotion(v,base){
  const watch=v.mode==='watch';
  const entries=[];
  const a=runPads(v,{from:base.v.opening.samples,walk:true,crouch:!watch,cameras:watch,caughtInCover:!watch,
    entryStep:e=>entries.push(e)});
  eq(a.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),[['J1',46],['J12',376]]);
  eq(a.events.filter(e=>['hunt','caught','found'].includes(e.type)),watch?[]:[
    {t:382,step:22921,type:'found',who:'statue',hide:'H23',how:'saw you get in'},
    {t:382,step:22921,type:'hunt',who:'statue'},
    {t:384,step:23041,type:'caught',who:'statue'}
  ]);
  eq(a.events.filter(e=>e.type==='hide').map(e=>e.hide),['H7','H23']);
  eq(entries.map(e=>e.code),['H7','H23']);
  const e=entries[1],r=at(v,'enter-stall-5');
  eq([e.step,e.at,e.awake,e.lit,e.mode],[r.game.steps,r.t,true,r.player.lit,'patrol']);
  const radius=e.lit?rules.statue.seeLit:rules.statue.seeDark;
  const distance=sim.eu(e.actor,e.stall),clear=sim.los(e.actor,e.stall);
  const witness={...e,radius,metres:round(distance),inRange:distance<=radius,clear,
    found:distance<=radius&&clear};
  eq([witness.lit,witness.found],[false,!watch]);
  eq([a.walked,a.ran],[78,base.night.ran]);
  eq([v.final.seed,v.final.phase,v.final.over,v.final.player.hidden,v.final.faultsToCome],
    [32,watch?'night':'caught',!watch,'H23',watch?0:1]);
  return {steps:a.steps,ticks:a.ticks,t:a.t,rooms:a.rooms,metres:round(a.runMetres+a.walkMetres+a.sneakMetres),
    ran:a.ran,sneaked:a.sneaked,walked:a.walked,near:a.nearest,events:a.events,actions:a.actions,
    input:a.input,poses:a.poses,controls:digest(v.rows.map(key)),witness};
}
function inside(r){
  eq([r.phase,r.game.phase,r.game.hidden,r.shell,r.player.hidden,r.player.room,r.pulses,r.player.gettingOut],
    ['night','hidden',22,true,'H23','rest',3,false],r.label);
  eq([r.game.speed,r.game.torch,r.torch.on,r.game.crouch,r.veil.dark,r.veil.cut,r.intent.use,sticks(r)],
    [0,false,false,false,0,0,false,zeros]);
  point(xy(r),[spot.x,spot.y]);point([r.rig.x,r.rig.z,r.rig.yaw],[spot.x,spot.y,0]);
  if(r.hide)eq([r.hide.on,r.hide.i,r.hide.byBand],[true,22,true]);
  assert(!r.caught&&!r.reports?.length);
}
export function combined(v,control){
  const close=control.low.route,early=control.dark,base=early.route;
  const release=at(v,'tap-release'),off=at(v,'lights-out'),rise=at(v,'rise'),adjusted=at(v,'adjusted');
  const held=span(v,'tap-grip','tap-release').slice(0,-1);
  const drawn=reach(held,rules.hand.crouch);
  eq(drawn,close.turn.reach);
  eq(v.beats.filter(b=>b.input.fix===1).map(b=>b.t),close.turn.work);
  eq([release.game.steps,release.game.crouch,release.tap.part.held,release.faults[1].fixedAt,
    release.faults[1].worked,release.game.torch,release.right.buttons[0]],[22562,true,false,376,2,true,0]);
  eq(span(v,'tap-release','adjusted').map(r=>[r.label,r.n,r.game.crouch,r.right.buttons[0],r.right.buttons[3],
    r.game.torch,sticks(r)]),[
    ['tap-release',1,true,0,0,true,zeros],['lights-out',1,true,1,0,false,zeros],
    ['rise',1,false,0,1,false,[0,.5,0,0]],['adjusted',per-1,false,0,0,false,[0,.5,0,0]]
  ]);
  eq(v.rows.filter(r=>r.right.buttons[3]).map(stamp),[close.click,stamp(rise)]);
  point(xy(off),close.position);point(xy(adjusted),xy(at(early.v,'lights-out')));
  near(adjusted.game.z-off.game.z,close.forward);near(adjusted.body.eye,rules.hand.eye);
  // A matching destination alone does not prove the escape. Check
  // each input and step all the way down the two lanes and around the
  // leaf, and re-solve the new grip contact against its own live arc.
  const leg=span(v,'back','interruption').slice(0,-1),old=span(early.v,'back','stay');
  eq(leg.at(-2).label,'sheltered');eq(leg.at(-1).n,hz);
  assert(old.length>leg.length);
  for(const [i,r] of leg.entries()){
    const p=old[i];
    eq([r.n,r.game.steps,r.t,r.phase,r.game.phase,r.game.pace,r.pulses,r.game.torch,r.torch.on,
      r.game.tablet,r.game.crouch,sticks(r)],[p.n,p.game.steps+per,p.t+dt,'night',p.game.phase,
      p.game.pace,p.pulses,false,false,false,false,sticks(p)],r.label);
    for(const hand of ['left','right']){
      eq(r[hand].buttons,p[hand].buttons);point(r[hand].pos,p[hand].pos);point(r[hand].rot,p[hand].rot);
    }
    point(r.head,p.head);point(xy(r),xy(p));
    point([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],[p.rig.x,p.rig.y,p.rig.z,p.rig.yaw]);
    eq([r.faults,r.player.hidden,r.player.gettingIn,r.shell],[release.faults,p.player.hidden,p.player.gettingIn,p.shell]);
    assert(!r.caught&&!r.reports.length);
  }
  const pull=edge(v,'pull',false),entry=leg.find(r=>r.player.hidden==='H23'),clear=at(v,'sheltered');
  eq([pull.request.step,pull.accepted.step,entry.game.steps,clear.game.steps],
    [base.pull.request.step,base.pull.accepted.step,base.inside.step,base.settled.step].map(i=>i+per));
  eq(entry.game.steps-pull.accepted.step,Math.ceil(rules.player.hideEnter/dt)*per);
  const signal=v.beats.filter(b=>b.sounds.some(s=>s.what==='in hiding'&&s.spot==='H23'));
  eq(signal.map(b=>[b.step+1,b.t]),[[entry.game.steps,entry.t]]);
  const rest=span(v,'sheltered','interruption');eq(rest.length,3);
  const last=rest.at(-1);
  for(const r of rest.slice(0,-1))inside(r);
  for(const r of rest){
    eq([r.left,r.right,r.head,r.pulses,r.actors[0].mode,r.player.hidden,r.game.phase],
      [clear.left,clear.right,clear.head,3,'open','H23','hidden']);
    eq([sticks(r),r.game.tablet,r.game.torch,r.player.gettingOut],[zeros,false,false,false]);
  }
  const seen=v.beats.filter(b=>b.t>=entry.t),first=seen[0],end=seen.at(-1);
  // H7's completed exit can leave a non-positive residual. A new
  // countdown or a change of that residual is not the same observation.
  const previous=v.beats.at(v.beats.indexOf(first)-1);
  assert(Number.isFinite(previous.exit)&&previous.exit<=0);
  eq([previous.hidden,previous.prev,previous.t],[-1,'entering',entry.t-dt]);
  eq(first.events,[{type:'found',who:'statue',hide:'H23',how:'saw you get in'},
    {type:'hide',hide:'H23',forced:true},{type:'hunt',who:'statue'}]);
  eq(end.events,[{type:'caught',who:'statue'}]);
  eq([first.prev,first.step+1,first.t,end.step+1,end.t],['entering',entry.game.steps,entry.t,last.game.steps,last.t]);
  const approach=seen.map((b,i)=>{
    eq(b.exit,previous.exit);
    eq([b.hidden,b.exit>0,b.input.leave,b.input.flash,b.input.tablet,b.input.hide,b.input.fix,b.t],
      [22,false,false,false,false,-1,-1,entry.t+i*dt]);
    const c=b.awake.find(x=>x.id==='statue');eq(c.mode,'open');
    if(i)eq(b.prev,'hidden');
    return {step:b.step+1,t:b.t,metres:round(c.direct),path:round(c.path)};
  });
  assert(approach.every((p,i)=>!i||p.metres<approach[i-1].metres));
  eq([last.phase,last.n,last.catch.who,last.catch.shown,last.catch.steps,last.shell,last.caught.who,
    last.caught.black,last.caught.since,last.caught.beam,last.t-entry.t,last.game.steps-entry.game.steps],
    ['caught',hz,0,true,hz/2,false,'statue',false,.5,false,2,2*hz]);
  eq([v.stop.t,v.stop.step,v.stop.result,v.stop.player],[last.t,last.game.steps,v.final.result,v.final.player]);
  const line='Night 1: The Statue caught you at '+clockText(last.t,rules.night)+', with 2 of '+rules.jobs.count+' faults fixed.';
  eq([last.reports.length,last.reports[0].line],[1,line]);
  eq([v.final.result.jobs,v.final.result.hides,v.final.result.chases,v.final.result.win],
    [['J1','J12'],2,[1,0,0],false]);
  const earlier=early.v.beats.find(b=>b.step+1===base.inside.step);
  eq(earlier.events.map(e=>e.type),['hide']);
  const guard=earlier.awake.find(c=>c.id==='statue');
  eq([guard.mode,entry.t-earlier.t],['patrol',dt]);
  return {release:stamp(release),off:stamp(off),rise:stamp(rise),adjusted:stamp(adjusted),reach:drawn,
    retreat:close.forward,extra:per,entry:stamp(entry),clear:stamp(clear),last:stamp(last),hiddenFor:last.t-entry.t,pull,
    earlier:{...base.inside,metres:round(guard.direct),path:round(guard.path)},approach,
    loss:{line,events:first.events,steps:last.catch.steps,seconds:last.caught.since,beam:last.caught.beam,
      exitCountdown:previous.exit}};
}

// Use the existing xrhides.mjs brightness calculation on the native
// buffer, before any crop, JPEG or enlargement. This is a diagnostic:
// this moving 320-pixel encounter is not its staged 800-pixel test.
export const bar={width:4,change:12,cells:12,mean:16};
export function contrast(whole,omitted,n,eye){
  eq([whole.length,omitted.length,n%bar.width],[n*n*6,n*n*6,0]);assert(eye===0||eye===1);
  const w=bar.width,size=(n/w)**2;
  const grid=image=>{
    const a=new Float64Array(size);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const j=3*(2*n*y+eye*n+x);
      a[Math.floor(y/w)*(n/w)+Math.floor(x/w)]+=
        (.2126*image[j]+.7152*image[j+1]+.0722*image[j+2])/(w*w);
    }
    return a;
  };
  const a=grid(whole),b=grid(omitted);
  let count=0,sum=0,high=0;
  for(let k=0;k<size;k++){
    const d=Math.abs(a[k]-b[k]);high=Math.max(high,d);
    if(d>bar.change){sum+=d;count++;}
  }
  const mean=count?+(sum/count).toFixed(1):0;
  return {count,mean,peak:+high.toFixed(1),over:count>=bar.cells&&mean>=bar.mean};
}
export async function pictures(v,dir){
  eq(v.shots.map(s=>s.label),labels[v.mode]);
  // Only these three open-tablet samples are observations, not tests of
  // what can be seen through the stall. In particular, neither adjoining
  // sample (tablet down) may bypass the exact restoration requirement.
  const feeds=v.mode==='watch'?['third-alert','hall-feed','armour-feed']:[];
  const grid=new Map();
  const pixels=await measure(v,dir,(s,a,b,n)=>grid.set(s.label,[0,1].map(i=>contrast(a,b,n,i))),
    s=>feeds.includes(s.label));
  eq([pixels.masked,pixels.images,pixels.n],[grid.size,v.shots.length*3,320]);
  eq(pixels.photos.filter(f=>!f.compare).map(f=>f.label),feeds);
  eq(pixels.masked+feeds.length,v.shots.length);
  for(const p of pixels.photos){
    const loss=v.mode==='near'&&p.label==='interruption';
    eq([p.phase,p.black,p.compare,p.catchStep],[loss?'caught':'night',false,!feeds.includes(p.label),loss?hz/2:null],p.label);
    if(loss)assert(p.eyes.every(e=>e.strong>0&&e.headStrong>0));
    if(!p.compare){
      eq(p.screenChange.length,2);assert(!grid.has(p.label));
      for(const [i,{changed,box}] of p.screenChange.entries()){
        assert(changed>0&&box);
        const [x,y,x1,y1]=box;
        assert(x>=(i?44:75)&&x1<=(i?162:188)&&y>=115&&y1<=181,'outside the recorded tablet area '+p.label);
      }
    }else{
      p.grid=grid.get(p.label);eq(p.grid.length,2);
    }
  }
  return pixels;
}

function intervals(rows,pred){
  const groups=[];
  for(const p of rows){
    if(!pred(p))continue;
    const g=groups.at(-1);
    if(g&&g.last+stride===p.step){g.last=p.step;g.samples++;}
    else groups.push({first:p.step,last:p.step,samples:1});
  }
  return groups;
}
export function patrol(v,old,pixels){
  const rows=span(v,'watch-'+from,'watch-'+until),p=pixels.photos.slice(0,rows.length);
  eq([p.map(r=>r.step),rows.map(r=>r.game.steps)],[watchSteps,watchSteps]);
  const shell=at(old.v,'sheltered').hide;
  eq(pixels.parts,old.v.shots.find(s=>s.label==='sheltered').parts);
  for(const [i,r] of rows.entries()){
    inside(r);
    const f=p[i],s=v.shots[i];
    eq([f.compare,f.screenChange,f.grid?.length],[true,undefined,2]);
    eq([r.n,r.label,r.t,r.hide,r.game.tablet,r.prompt,r.actors[0].id,r.actors[0].mode,r.actors[0].lit,
      r.actors[0].sees,r.figures[0].shown],[i?stride:hz,f.label,f.t,shell,false,at(old.v,'stay').prompt,
      'statue','patrol',false,false,true]);
    eq(f.eyes.map(e=>e.coarse),r.rays[0]);
    eq(s.frames.map(q=>q.hide),[shell,shell,shell]);
    eq([f.pose,f.torch,f.yaw,f.step-r.game.steps],['hidden',false,0,0]);
    if(i)eq(r.clock-rows[i-1].clock,stride);
  }
  const checkpoints=old.route.crossing.map(c=>{
    const i=watchSteps.indexOf(c.step),r=rows[i];assert(r);
    eq([r.t,r.rays[0],r.figures[0].at],[c.t,c.projected,c.drawn]);
    return {step:c.step,t:r.t,projected:c.projected,drawn:c.drawn};
  });
  const both=(k,q)=>intervals(p,f=>f[k].every(e=>e[q]>0));
  return {from,until,stride,hz,samples:p.length,checkpoints,
    any:intervals(p,f=>f.eyes.some(e=>e.changed)),both:both('eyes','changed'),
    strong:both('eyes','strong'),inHead:both('eyes','inside'),headStrong:both('eyes','headStrong'),
    over:both('grid','over'),projected:both('eyes','projected'),
    strongest:p.reduce((a,b)=>Math.min(...a.grid.map(e=>e.count))>=Math.min(...b.grid.map(e=>e.count))?a:b).step,
    nearest:p.reduce((a,b)=>a.horizontal<=b.horizontal?a:b).step};
}

export function follow(v,pixels){
  const last=at(v,'stay'),alarm=at(v,'alert-now'),wait=span(v,'stay','alert-now').slice(1);
  const b=v.beats.find(f=>f.jobs.length===3);assert(b);
  const item=b.jobs[2],start=b.step+1;
  const breaks=v.beats.flatMap(f=>f.events.filter(e=>e.type==='break').map(e=>[f.t,e.job]));
  const heard=v.beats.flatMap(f=>f.sounds.filter(s=>s.what==='fault starts').map(s=>[f.t,s.job]));
  eq(breaks,[[27,'J1'],[288.25,'J12'],[b.t,'J6']]);eq(heard,breaks);
  eq([item.code,item.brokeAt,item.secs,item.prog,b.prev,b.hidden,b.input.flash,b.input.tablet,b.input.fix],
    [sensor.code,b.t,sensor.secs,0,'hidden',22,false,false,-1]);
  assert(start>last.game.steps&&start>alarm.game.steps-alarm.n&&start<=alarm.game.steps);
  eq(alarm.t,b.t);
  for(const [i,r] of wait.entries()){
    inside(r);const q=wait[i-1]??last;
    eq([r.n,r.head,r.left,r.right,r.game.tablet,r.faults.length],
      [q.t>=519&&q.t<523?per:hz,last.head,last.left,last.right,false,r===alarm?3:2]);
  }
  const ticks=v.beats.filter(b=>b.step>=last.game.steps);
  for(const f of ticks)eq([f.prev,f.hidden,f.input.hide,f.input.leave,f.input.fix,f.input.pace,f.input.flash],
    ['hidden',22,-1,false,-1,'still',false]);
  const after=span(v,'raise-third','ready');
  eq(after.map(r=>r.label),['raise-third','third-alert','next-hall','hall-feed','next-armour',
    'armour-feed','lower-third','tablet-down','ready']);
  eq(v.rows.at(-1),after.at(-1));
  const pages=[];
  for(const [i,r] of after.entries()){
    inside(r);
    const x=i===0||i===6,y=i===2||i===4,up=i<6,cam=Math.min(2,Math.floor(i/2));
    eq([r.n,r.left.buttons,r.right.buttons,r.wish.tablet,r.game.tablet,r.intent.tablet,
      r.game.cam,r.player.cam,r.intent.cam,r.faults],[i===8?per:i%2?2*per:1,[0,0,0,0,+x,+y,0],
      last.right.buttons,up,up,up,cam,cam,y?cam:-1,alarm.faults],r.label);
    if(![1,3,5,7,8].includes(i))continue; // allow time for the screen to settle
    eq([r.player.tablet,r.tablet],[up,up]);
    if(!up){eq([r.tabletWords,r.tabletEyes],[null,null]);continue;}
    const a=r.tabletWords,c=map.cams[cam],w='Motion sensor ('+sensor.place+')',time=clockText(r.t,rules.night);
    eq(a,{clock:time,camera:cam+1,cameras:map.cams.length,name:c.name,
      sheet:'Broken: '+sensor.what+' ('+sensor.place+')',lines:[
        time+'    Camera '+(cam+1)+' of '+map.cams.length+': '+c.name,'Broken: '+w],
      noPicture:null,jobs:[{code:sensor.code,words:w,row:2}]});
    eq([r.attached,r.tabletEyes.length],[true,2]);
    for(const e of r.tabletEyes)assert(e.front&&e.worst>0&&e.worst<1,r.label);
    const f=pixels.photos.find(q=>q.label===r.label);assert(f);
    eq([f.compare,f.grid,f.screenChange?.length],[false,undefined,2]);
    eq([f.step,f.pose,f.torch],[r.game.steps,'hidden',false]);
    pages.push({...stamp(r),camera:a.camera,feed:a.name,lines:a.lines,eyes:r.tabletEyes,hashes:f.eyes.map(e=>e.rgb)});
  }
  eq(new Set(pages.flatMap(p=>p.hashes)).size,pages.length*2);
  eq(v.final.faults[2],{code:sensor.code,room:sensor.room,brokeAt:b.t,fixedAt:-1,worked:0,secs:sensor.secs,loud:sensor.loud});
  const ready=after.at(-1);
  eq([ready.head,ready.left,ready.right],[last.head,last.left,last.right]);
  return {broke:{step:start,t:b.t},observed:stamp(alarm),walk:item.walk,wait:wait.length,ticks:ticks.length,
    pages,down:stamp(after[7]),ready:stamp(ready),hiddenFor:ready.t-at(v,'enter-stall-5').t,
    pending:v.final.faults[2]};
}

export async function inspectOne(game,control,root,mode){
  const previous=control[earlier[mode]];
  const live=loadVisit(game,previous,root+'-'+mode,mode,{caughtInCover:mode==='near'}),{v}=live;
  const opening=match(v,previous),run=verifyMotion(v,control.loss),pixels=await pictures(v,live.dir);
  const route=mode==='near'?combined(v,control):
    {patrol:patrol(v,previous,pixels),alert:follow(v,pixels)};
  return {...live.proof,opening,run,pixels,route,batches:v.rows.length};
}
export async function inspect(game,base,previous,root){
  const c=controls(game,base,previous),v=c.loss.v;
  const report={game:v.summary,script:v.script,card:v.card,version:v.version,query:v.query,iwer:v.iwer,bar,
    prior:{loss:c.loss.record,low:c.low.record,dark:c.dark.record}};
  for(const k of Object.keys(earlier))report[k]=await inspectOne(game,c,root,k);
  const {near,watch}=report;
  eq(near.pixels.parts,watch.pixels.parts);
  eq([near.run.sneaked-watch.run.sneaked,round(near.run.metres-watch.run.metres)],[2*per,2*c.low.route.forward]);
  eq(near.route.entry.t-c.dark.route.inside.t,dt);
  return report;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [game,base,previous,root,out,mode,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await inspect(game,base,previous,root);
  receipt(mode,out,a,'Watch VR audit');
  for(const k of Object.keys(earlier)){
    const q=a[k];
    console.log(k,q.record,q.run.steps,q.run.ticks,q.pixels.photos.length,q.pixels.masked,q.pixels.eyes);
  }
  console.log('Crossing',JSON.stringify(a.watch.route.patrol));
  console.log('Alert',JSON.stringify(a.watch.route.alert));
}
