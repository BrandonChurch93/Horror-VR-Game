// R578: two choices with the same guard, repair, flashlight and patrol.
// Offline audit only: none of the readings drive the game. Supply the
// directory prefix as in node tools/lib/trolley-xr-check.mjs PREFIX.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './court-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {hz,per,dt,hash,rules,sim,nav,map} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {lenses,crossing} from './court-xr-check.mjs';
import {run as court} from './court-xr-play.mjs';
import {itinerary as workshop} from './scaffold-xr-route.mjs';
import {packets,grips,exit,compare as prior,repair,tablet as before,payments} from './scaffold-xr-check.mjs';
import {load,repeat} from './trolley-xr-live.mjs';
import {itinerary,modes,prefix,seed} from './trolley-xr-route.mjs';
import {run} from './trolley-xr-play.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,deg=180/Math.PI;
const near=(a,b,tol,label)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=tol,label+': '+a+' / '+b);
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const named=(v,p,label)=>{
  const k=p.labels[label],i=p.timeline.findIndex(r=>r.label===label);
  assert(i>=2&&i<v.log.length,label);
  const row=v.log[i];eq([row.i,row.game.steps],[i,k],label);return row;
};
const events=(v,name)=>v.beats.flatMap(b=>b.events.filter(e=>e.type===name).map(e=>[b.witness.t,e]));
const from=224.75,cut=13488,end={rush:[13936,232.25,'travel'],quiet:[17192,286.5,null]};
eq([hz,per,dt,seed],[60,15,.25,19]);
// The guard passed H9 on the way TO the Workshop too. A focus is
// recorded at every body step, a prompt at a sampled display only.
const departureFocus=ref=>ref.offers.find(k=>k>cut);

// Commitments from R577's mixed visit 10df96c6…35e32. These include
// the broken camera, both hands, every attempted grip and every rule
// update. Removing the two new observations does NOT remove gameplay.
export function sameNight(v,p){
  const log=v.log.slice(0,p.cut),beats=v.beats.slice(0,from/dt+1).map(({track,options,...b})=>b);
  const poses=log.map(({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw})=>
    ({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw}));
  const receipt={controls:hash(log.map(r=>r.controls)),callbacks:hash(beats),poses:hash(poses)};
  eq(receipt.controls,prefix);
  eq(receipt.callbacks,'0ad30ff90d4298f859d475c7a48e3a61bc3c46a8058ce6614b2b97142c9ecf8b','R577 rules');
  eq(receipt.poses,'58e16f68e9d11ddddd166b08a0a726759ba34868ba1ac324f09d13bbcab9372d','R577 poses');
  const r=log.at(-1);
  eq([log.length,beats.length,r.game.steps,r.t,r.player.room,r.climate.words,r.game.torch,r.game.tablet,r.pulses],
     [383,900,cut,from,'workshop',null,true,false,2]);
  return {view:{log,beats},receipt};
}
export function drawing(v,p){
  const omitted=repeat(p),sum={omitted:omitted.length,skipped:0,canvas:0,other:0,photos:0};
  eq(omitted,Array.from({length:379},(_,i)=>i+3));
  function audit({draws:q},idle,id){
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[idle,!idle,idle,0],id);
    for(const k of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(q[k])&&q[k]>=0,id);sum[k]+=q[k];
    }
  }
  for(const [i,r] of v.log.entries())audit(r,i>=3&&i<=381,'packet '+i);
  for(const s of v.shots){
    assert(s.index>=383);
    for(const f of s.frames){audit(f,false,s.label);sum.photos++;}
  }
  return sum;
}

// Reuse the earlier assertions on the actual 383 packets, not a
// checkpoint or a new run started at J3. The new replay additionally
// records the three simulated actors on every single callback.
export function history(v,p,ref,old){
  const {view,receipt}=sameNight(v,p),plan=old.plan;
  const earlier=prior(view,plan,old),panel=repair(view,plan);
  exit(view,plan);before(view,plan);payments(view,plan);crossing(view,plan);
  eq(earlier.body,'a1708311a2ddc24443f005ba111691b024573e71943c574cc4733e0095655c57');
  eq(hash(ref.steps.slice(0,cut)),earlier.body);
  eq(hash(ref.beats.slice(0,900)),hash(old.beats));
  eq([ref.summary.tape,ref.summary.steps,ref.summary.t,ref.summary.result?.catchWhile??null],[p.commands,...end[p.mode]]);
  eq(v.interruption?.result??null,ref.publicResult);
  eq([ref.beats.length,v.beats.length,ref.creatures.length],Array(3).fill(Math.ceil(ref.summary.steps/per)));
  eq(ref.frames.length,(v.interruption?.i??p.rows.length-1)-1);
  const residuals={...earlier.residuals},told=[],clipped=[],trace=[],changes=[];
  const point=2**-37,unit=2**-49;
  const check=(val,expect,limit,key,id)=>{
    near(val,expect,limit,id);residuals[key]=Math.max(residuals[key],Math.abs(expect-val));
    return expect;
  };
  for(const [i,b] of v.beats.entries()){
    const {track,options,witness:w}=b,{t}=w,id='rules '+t;
    eq([b.step,t,b.holding,options,b.open],[i*per,i*dt,-1,[0,1,1],[1,0]],id);
    eq(track,ref.creatures[i],id+' creature replay');
    eq(b.awake,track.filter(a=>a[1]).map(a=>a[0]),id+' awake');
    if(t<=from)continue;
    const {step,rule,phase,input,events,sounds,jobs,bucket,open,direct,guardNode,climate}=b;
    const {guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide}=w;
    const a=structuredClone({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,node,by,hide,direct,
      guardNode,events,sounds,input,bucket,open,jobs}),target=ref.beats[i];
    for(const key of ['x','y','fx','fy','fup']){
      const beam=key.startsWith('f');
      a.input[key]=check(a.input[key],target.input[key],beam?unit:point,beam?'beam':'err',id+' '+key);
    }
    for(const j of [0,1])a.guard[j]=check(a.guard[j],target.guard[j],point,'err',id+' guard');
    for(const k of ['direct','dist'])a[k]=check(a[k],target[k],point,'err',id+' '+k);
    eq(a,target,id);
    eq(climate,{...view.beats.at(-1).climate,lamp:input.flash,tablet:input.tablet},id+' Workshop remains fixed');
    eq(jobs,t<285.25?[['J3',222.75]]:[['J3',222.75],['J6',-1]],id+' repairs');
    for(const e of events)told.push({step,t,...e});
    if(b.events.length)trace.push({t,track});
  }
  eq(told,ref.events.filter(e=>e.t>from));
  const markers=[];
  for(const a of ref.frames.slice(p.cut-2)){
    const r=v.log[a.i],g=r.game,id='display '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])check(g[k],a[k],point,'err',id+' '+k);
    for(const k of ['yaw','pitch'])check(g[k],a[k]*deg,2**-44,'angular',id+' '+k);
    if(r.phase!=='night')continue;
    for(const k of ['pulses','last','near','bar','panel','cur','inner'])eq(r[k],a[k],id+' '+k);
    eq(g.prompt??'',a.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt,id);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(a.label)markers.push([a.label,a.k,r.t,r.player.room,g.phase,g.pace,g.x,g.z,r.prompt]);
    if(g.phase!==v.log[a.i-1].game.phase)changes.push([g.steps,r.t,g.phase]);
  }
  const pulses=v.log.flatMap((r,i)=>i>2&&r.pulses>v.log[i-1].pulses?[[r.game.steps,r.game.phase]]:[]);
  const used=p.late?[]:[[14861,'free']];
  eq(pulses,[...earlier.pulses,...used]);eq(ref.summary.uses,[...old.summary.uses,...used]);
  eq(changes,p.late?[]:[[14866,247.75,'entering'],[14941,249,'hidden']]);
  eq(ref.summary.changes,[...old.summary.changes,...changes]);
  if(!p.late){
    // The next input sees the new phase. The browser samples below
    // bracket that step but do not include a picture of it.
    const k=changes.at(-1)[0];
    eq(ref.steps.slice(k-1,k+1).map(s=>[s[5],s[7]]),[['hidden',true],['hidden',false]]);
  }
  eq(v.beats.at(-1).caught,end[p.mode][2]);
  return {receipt,repair:panel.firstGreen,steps:ref.summary.steps,time:ref.summary.t,body:ref.summary.body,
    callbacks:hash(v.beats),actors:hash(ref.creatures),rules:v.beats.length,events:told,trace,markers,
    clipped,pulses,changes,offer:departureFocus(ref),residuals,report:ref.publicResult};
}

// The recording gives us the Listener's last reached node and actual
// interpolated feet, not its target edge. Recover that edge from those
// two observations alone. Never infer it from a recorded hearing result,
// post-move range or pursuit target: that target can change on this tick.
function onLink({node:n,at:[x,z],t}){
  const {indptr,indices,weights}=nav;
  const point=i=>[Math.fround(nav.x[i]),Math.fround(nav.y[i])];
  const [a,b]=point(n),dx=x-a,dz=z-b;
  if(!dx&&!dz)return [n,x,z,null];
  const links=[];
  for(let k=indptr[n];k<indptr[n+1];k++){
    const m=indices[k],[u,v]=point(m),sx=u-a,sz=v-b;
    const f=(sx*dx+sz*dz)/(sx*sx+sz*sz);
    if(f<=0||f>1||Math.hypot(dx-f*sx,dz-f*sz)>2**-44)continue;
    const w=Math.fround(weights[k]);links.push([m,w,w*f]);
  }
  eq(links.length,1,'Listener not on a unique map edge at '+t);
  return [n,x,z,links[0]];
}

// At a footfall, use the prior creature pose and the new guard pose.
// Finishing entry instead emits a sound from the H9 node. The rules
// place the guard there from the request; the view is still sliding.
export function hearing(v,p){
  const ce=rules.listener,radius=p.late?ce.hearRun:ce.hearSneak,pace=p.late?'run':'sneak';
  eq([ce.hearRun,ce.hearSneak,ce.touch,ce.memory,hiddenReach],[20,2.5,.8,2.5,1.2]);
  const steps=[],heard=[],touches=[],starts=[],entries=[],motions=[],aware=[];
  let last=130.5,error=0;
  for(let i=900;i<v.beats.length;i++){
    const b=v.beats[i],w=b.witness,prev=v.beats[i-1].witness;
    const {t,guard,dist,node,at,sound,mode,hidden,entering}=w;
    const moving=b.input.pace!=='still',inside=t>=247.75;
    const feet=guardAt(...guard,inside?8:-1);
    eq([feet[0],b.input.bumps,b.input.throws,b.input.lures,b.input.sw],[b.guardNode,[],[],[],-1],t+' location');
    eq([hidden,entering>0,b.input.hide],[t>=249?8:-1,inside&&t<249,t===247.75?8:-1],t+' hiding');
    eq(b.awake,t>=270?['lamp','listener']:['listener'],t+' active');
    const after=separation(onLink(w),feet),before=separation(onLink(prev),feet);
    const residual=Math.max(Math.abs(after.direct-b.direct),Math.abs(after.path-dist));
    near(residual,0,2**-37,t+' post-move ranges');error=Math.max(error,residual);
    const info={t,guard,at,node,path:dist,direct:b.direct,range:before.path,straight:before.direct};
    motions.push(info);
    if(moving){
      eq([b.input.pace,b.phase,guard],[pace,'free',[b.input.x,b.input.y]],t+' walking');
      eq(sound,[{node:b.guardNode,r:radius,loud:p.late,byPlayer:true,hide:-1,what:pace,self:true}],t+' step');
      steps.push(info);
      if(before.path<=radius){last=t;heard.push(t);}
    }else if(t===249){
      eq(sound,[{node:2121,r:ce.hearSneak,loud:false,byPlayer:true,hide:8}]);
      const path=sim.dist(prev.node,2121);assert(path>ce.hearSneak);entries.push({t,path,node:prev.node,r:ce.hearSneak});
    }else eq(sound,[],t+' extra noise');
    eq([w.heard,w.hide],[last,-1],t+' heard');
    const fresh=['hunt','search'].includes(mode)&&t-last<=ce.memory;
    const got=fresh&&(hidden>=0?w.hide===hidden&&dist<=hiddenReach:entering>0?dist<=ce.touch:
      dist<=ce.touch+hiddenReach&&b.direct<=ce.touch);
    eq(!!b.caught,got,t+' contact');
    if(got)touches.push({...info,heard:last,activity:b.caught});
    for(const e of b.events)if(e.who==='listener'){
      if(e.type==='hunt')starts.push(t);
      if(e.type==='aware')aware.push([t,e.d,e.seen,e.sting]);
    }
    if(!p.late||t<229.75)eq(mode,'patrol');
    else eq(mode,'hunt');
  }
  eq([starts,entries.length,touches.map(r=>r.t)],p.late?[[229.75],0,[232.25]]:[[],1,[]]);
  if(p.late){
    eq([heard[0],heard.at(-1)],[229.75,232.25]);
    eq(heard,steps.filter(r=>r.t>=229.75).map(r=>r.t));
  }else eq(heard,[]);
  const closest=(array,key)=>array.reduce((a,b)=>a[key]<=b[key]?a:b);
  const sheltered=motions.filter(a=>a.t>=249),when=r=>r?.t;
  return {pace,radius,count:steps.length,first:when(steps[0]),last:when(steps.at(-1)),hash:hash(steps),error,
    atHunt:steps.find(r=>r.t===starts[0])??null,beforeHunt:steps.filter(r=>r.t<starts[0]).at(-1)??null,
    foot:closest(steps,'range'),after:closest(steps,'path'),straight:closest(steps,'straight'),
    hidden:sheltered.length?closest(sheltered,'path'):null,
    hiddenDirect:sheltered.length?closest(sheltered,'direct'):null,entries,starts,heard,touches,aware,
    changed:steps.filter(a=>(a.range<=radius)!==(a.path<=radius)).map(r=>r.t)};
}

// The warning music depends on walking distance, not on line of
// sight, detection, or the direct distance in the spatial sound.
// This checks *requests*. The browser made no sound in this visit.
export function requests(v,p,ear){
  const periods=[],singles=[],nearby=[],breaths=[],alarms=[];
  const {stage:{catch:k},music}=rules,hit=+(k.turn/2+k.face*k.lunge).toFixed(3);
  eq([music,v.query.sound],[16,0]);
  const fault=map.jobs.find(j=>j.code==='J6'),alarm=what=>({what,job:'J6',x:fault.x,z:fault.y});
  let previous;
  for(const {sounds,track,input,witness:w} of v.beats.slice(900)){
    const {t,dist,mode,guard,hidden}=w,who='listener',id='requests '+t;
    const list=what=>sounds.filter(q=>q.what===what);
    const tunes=list('music');eq(tunes.length,1);
    const near=tunes[0].near;
    eq(near.filter(a=>a.who===who),dist<=music?[{who,far:+dist.toFixed(2),within:music}]:[],id+' distance');
    if(dist<=music){
      if(previous!==t-dt)periods.push([t,t]);
      periods.at(-1)[1]=previous=t;
    }
    if(near.some(a=>a.who!==who))nearby.push([t,near]);
    const running=mode==='hunt',held=hidden>=0;
    const breath=held?'held':running?'fast':null;
    eq(list('breath'),breath?[{what:'breath',how:breath}]:[],id+' breath');
    if(breath&&breaths.at(-1)?.[2]!==breath)breaths.push([t,t,breath]);
    if(breath)breaths.at(-1)[1]=t;
    eq(list('steps'),input.pace==='still'?[]:[{what:'steps',pace:input.pace,
      x:+guard[0].toFixed(2),z:+guard[1].toFixed(2),wet:false}],id+' feet');
    const keys=['sting','hunt starts','scream','catch hit','wake','knocked','fire door bangs'];
    const one=sounds.filter(a=>keys.includes(a.what)),wanted=[];
    if(ear.starts.includes(t))wanted.push({what:'sting',who},{what:'hunt starts',who});
    if(t===v.interruption?.t)wanted.push({what:'scream',who},{what:'catch hit',who,after:hit});
    if(t===270){
      const [x,z]=track[1][4];wanted.push({what:'wake',who:'lamp',x,z});
    }
    eq(one,wanted,id+' one-shot');if(one.length)singles.push([t,one]);
    const work=sounds.filter(e=>e.job);
    eq(work,t<285.25?[]:t===285.25?[alarm('fault'),alarm('fault starts')]:[alarm('fault')],id+' fault');
    if(work.length)alarms.push(t);
  }
  eq(events(v,'wake').filter(([t])=>t>from),p.late?[]:[[270,{type:'wake',who:'lamp'}]]);
  eq(events(v,'break').filter(([t])=>t>from).map(([t,e])=>[t,e.job]),p.late?[]:[[285.25,'J6']]);
  eq(singles.map(([t])=>t),p.late?[229.75,232.25]:[270]);
  assert(periods.length);
  return {periods,nearby,singles,breaths,alarms,output:false};
}

const invitation='Left grip on the edge: hide in here (Trolley under a dust sheet)';
const leave='Left grip on the edge: get out';
// Distinguish looking at H9 from standing there, gripping it, a use
// delivered on the next rule update, a black slide and a visible exit.
export function grip(v,p){
  const at=k=>named(v,p,k),edge=at(p.late?'last-run':'trolley');
  const a=map.hides.find(h=>h.code==='H9'),mark=[a.ex,rules.hand.crouch-XR.way.hem,a.ey-XR.way.in];
  const seen=v.log.filter(r=>r.i>=p.cut&&r.phase==='night'&&r.prompt===invitation);
  eq([edge.player.room,edge.prompt,edge.cur.code,edge.pulses,edge.game.holding,edge.controls.left.buttons[1]],
    ['corridor',invitation,'H9',2,-1,0]);
  eq([edge.cur.kind,edge.cur.open,edge.cur.mode,edge.cur.way,edge.cur.need],['take',true,'in',null,0]);
  near(gap(edge.cur.rest,mark),0,1e-10,'edge position');
  const offered={step:seen[0].game.steps,mark,words:invitation,whole:seen[0].inside.map(a=>a.whole)};
  eq(offered.step,p.late?13935:14725,'first recorded H9 invitation since the repair');
  const orders=v.beats.slice(900).filter(b=>b.input.hide>=0).map(b=>[b.witness.t,b.input.hide]);
  eq(orders,p.late?[]:[[247.75,8]]);
  eq(events(v,'hide').filter(([t])=>t>from),p.late?[]:[[249,{type:'hide',hide:'H9',forced:true}]]);
  if(p.late){
    const h=v.interruption;
    eq([edge.game.steps,h.i,h.step,h.t,h.catch.steps],[13935,edge.i+1,13936,232.25,6]);
    eq([h.result.jobsFixed,h.result.jobs,h.result.faultsAtEnd,h.result.caughtBy,h.result.hides],
      [1,['J3'],[],'listener',1]);
    eq(v.log.slice(p.cut).some(r=>r.controls.left.buttons[1]),false);
    return {offered,orders,attempted:false,untilContact:h.step-offered.step};
  }
  const rows=[],veil=[];
  for(const [label,mm,down,taken,used] of [
    ['short-h9',160,0,false,false],['miss',160,1,false,false],['closed',0,1,false,false],
    ['release-sheet',0,0,false,false],['grip-sheet',0,1,true,true],['holding-sheet',0,1,true,true],
    ['open-hand',0,0,false,true],['before-in',0,0,false,true]]){
    const r=at(label),c=r.cur,g=r.game,offset=gap(r.hand,mark);
    eq([g.phase,g.crouch,g.torch,g.tablet,g.pace,r.prompt,c.kind,c.code,c.rest,c.handle],
      ['free',true,true,false,'still',invitation,'take','H9',edge.cur.rest,edge.cur.rest],label);
    eq([r.controls.left.buttons[1],c.held,c.spent,r.pulses,r.near],[down,taken,taken,2+Number(used),offset<=XR.way.grip],label);
    near(offset,mm/1000,2e-6,label+' grip');
    if(used)eq(r.last,{code:'H9',mode:'in',kind:'take',open:true,step:p.labels['grip-sheet']-1});
    eq([r.fit.leftShown,r.fit.rightShown],[true,true]);
    rows.push({label,k:g.steps,mm:1000*offset,down,near:r.near,taken,pulses:r.pulses,whole:r.inside.map(e=>e.whole)});
  }
  const start=at('before-in').game,stop=at('hidden-h9'),first=at('view-out');
  const ticks=Math.ceil(rules.player.hideEnter/dt)*per,slide=Math.round(rules.player.hideEnter*hz);
  eq([ticks,slide,stop.game.steps,XR.dark.cut],[75,72,14941,.3]);
  for(const r of v.log.slice(at('in').i)){
    const g=r.game,s=g.steps-start.steps,j=Math.min(1,s/slide),moving=s<=ticks;
    eq([g.phase,g.pace,r.pulses,r.hide.on],[moving?'entering':'hidden','still',3,!moving],g.steps+' shell');
    near(g.x,start.x+(a.x-start.x)*j,1e-10,'entry x');
    near(g.z,start.z+(a.y-start.z)*j,1e-10,'entry z');
    const fade=moving?1:Math.max(0,1-(s-ticks)/(hz*XR.dark.cut));
    near(r.veil.cut,fade,1e-12,g.steps+' entry cut');
    near(r.veil.dark,fade,1e-12,g.steps+' veil');
    if(g.steps<=first.game.steps||r.i===first.i+1)veil.push([g.steps,r.t,g.x,g.z,r.veil.cut]);
    // The light is still on when the rules decide who saw the entry.
    // The controller shuts it off on its next read. The rules do not
    // receive the change until their own next quarter-second tick.
    const lit=g.steps<=stop.game.steps;
    eq([g.torch,r.torch.on,r.player.flashlight],[lit,lit,r.t<=stop.t],g.steps+' flashlight');
    if(!moving){
      eq([r.player.hidden,r.prompt],['H9',leave]);
      near(r.head.yaw,Math.atan2(a.x-a.look[0],a.y-a.look[1])*deg,2e-5,'view out');
    }
  }
  eq([first.game.steps,first.t,first.game.torch,first.player.flashlight],[14955,249,false,true]);
  const updates=v.beats.filter(b=>b.witness.t>=stop.t);
  eq(updates.filter(b=>b.input.flash).map(b=>b.witness.t),[249]);
  eq([updates[1].witness.t,updates[1].input.flash],[249.25,false]);
  eq([first.cur.code,first.cur.mode,first.cur.kind,first.cur.held],['H9','out','take',false]);
  return {offered,orders,attempted:true,rows,veil,out:first.cur.rest,look:first.head.yaw};
}

export function tablet(v,p){
  const toggles=[],rows=[],samples=[],alerts=[],distances=[];
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night')continue;
    const g=r.game,c=r.climate,k=g.steps,j=r.t>=285.25;
    const up=k>=p.labels.read&&k<p.labels.shut;
    if(r.controls.left.buttons[4])toggles.push(k);
    eq([g.tablet,g.cam,r.boardState.shown,c.onHand],[up,0,up?0:-1,true],k+' tablet');
    eq(r.alerts,[{code:'J3',room:'workshop',brokeAt:30,fixedAt:222.75,worked:5,secs:5,loud:false},
      ...(j?[{code:'J6',room:'armour',brokeAt:285.25,fixedAt:-1,worked:0,secs:4,loud:false}]:[])],k+' work');
    if(!up){eq(c.words,null);continue;}
    const clock=clockText(r.t,rules.night),job='Motion sensor (Armour hall)',clear='Nothing broken right now.';
    eq([r.prompt,r.player.hidden,r.game.torch,c.tablet,c.said],[leave,'H9',false,true,'']);
    eq(c.words,{clock,camera:1,cameras:9,name:'Lobby',
      sheet:j?'Broken: The motion sensor keeps tripping (Armour hall)':clear,
      lines:[clock+'    Camera 1 of 9: Lobby',j?'Broken: '+job:clear],
      jobs:j?[{code:'J6',words:job,row:2}]:[],noPicture:null},k+' text');
    eq(c.eyes,r.boardState.eyes);eq(c.eyes.map(e=>e.front),[true,true]);
    if(k!==p.labels.read)assert(c.eyes.every(e=>e.worst>0&&e.worst<1),k+' in both eyes');
    rows.push({k,t:r.t,clock,lines:c.words.lines,corners:c.eyes.map(e=>e.worst),drawn:c.drawn});
  }
  for(let i=900;i<v.beats.length;i++){
    const b=v.beats[i];
    if(b.input.tablet){
      // The hidden-player test uses the H9 node, not the head, and
      // runs before this tick's movement of the Lamplighter.
      const {t,guard,hidden}=b.witness,prior=v.beats[i-1].track[1];
      eq([hidden,...prior.slice(0,3)],[8,'lamp',true,'patrol']);
      const [n,x,z]=guardAt(...guard,hidden),[u,vz]=prior[4];
      eq(n,b.guardNode);
      const d=Math.hypot(x-u,z-vz);
      assert(d>rules.lamp.seeTablet,'tablet in detection range at '+t);
      samples.push(t);distances.push(d);
    }
    if(b.jobs.length===2)alerts.push(b.witness.t);
  }
  eq(toggles,p.late?[]:[17041,17162]);
  eq(rows.map(r=>r.k),p.late?[]:[17041,17101,17116,17161]);
  eq(samples,p.late?[]:Array.from({length:8},(_,i)=>284.25+dt*i));
  eq(alerts,p.late?[]:Array.from({length:6},(_,i)=>285.25+dt*i));
  if(!p.late){
    const a=named(v,p,'ready-out');
    eq([a.climate.tablet,a.player.tablet,a.t,a.player.hidden,v.final.result],[false,false,286.5,'H9',null]);
  }
  return {toggles,rows,samples,alerts,limit:rules.lamp.seeTablet,
    nearest:distances.length?Math.min(...distances):null};
}

// A stationary turn is not travel. Resample the two paths at the
// same distance from the panel, through the final moving step of the
// sprint, independent of how often a stereoscopic view was saved.
export function travel(ref,p){
  const speed=p.late?rules.player.run:rules.player.sneak;
  const path=[],room=[],end=p.late?ref.summary.steps:p.labels.trolley;
  const door=map.doors.find(d=>d.code==='D3');
  eq([door.x,door.y,door.a,door.b,door.w],[36,10,'corridor','workshop',1.4]);
  let err=0;
  for(let k=cut+1;k<=end;k++){
    const [x,z,yaw,,pace,phase,,torch,up,use]=ref.steps[k-1],[a,b]=ref.steps[k-2];
    const step=Math.hypot(x-a,z-b);
    eq([phase,torch,up,!!use],['free',true,false,false],'uninterrupted route '+k);
    if(pace==='still'){eq(step,0,'stationary turn '+k);continue;}
    eq(pace,p.late?'run':'sneak');
    const error=Math.abs(step-speed/hz);near(error,0,1e-11,'stride '+k);
    err=Math.max(err,error);
    if(b<door.y&&z>=door.y){
      const offset=x-door.x;assert(Math.abs(offset)<door.w/2);room.push({k,x,z,offset});
    }
    path.push([x,z,yaw]);
  }
  const offer=departureFocus(ref);
  eq(room.length,1);assert(offer>room[0].k&&offer<=end);
  eq([ref.offers[0],room[0].k,offer],p.late?[11765,13806,13924]:[11765,14400,14689]);
  return {path,proof:{through:room[0],speed,steps:path.length,distance:path.length*speed/hz,
    err,hash:hash(path),offer,arrived:path.at(-1)}};
}
export function samePath(a,b){
  eq([a.plan.mode,b.plan.mode],['rush','quiet']);
  const k=a.plan.labels['face-south'],n=named(a.v,a.plan,'face-south').i+1;
  const until=Math.floor((k-1)/per)+1;
  const poses=x=>x.v.log.slice(0,n).map(({controls,game,player,actors,rig,head,raw,hand})=>
    ({controls,game,player,actors,rig,head,raw,hand}));
  eq(hash(poses(a)),hash(poses(b)),'same point of departure');
  eq(hash(a.v.beats.slice(0,until)),hash(b.v.beats.slice(0,until)),'same calls');
  const first=229.75/dt;
  const patrol=x=>x.v.beats.slice(until,first).map(r=>r.track);
  eq(patrol(a),patrol(b),'different patrol before first audible step');
  eq([a.v.beats[first].witness.mode,b.v.beats[first].witness.mode],['hunt','patrol']);
  const stride=rules.player.run/rules.player.sneak;
  eq(stride,4);
  const path=a.path,other=b.path;
  assert(path.length*stride<other.length);
  let angle=0,position=0;
  for(const [i,row] of path.entries()){
    const q=other[(i+1)*stride-1];
    position=Math.max(position,Math.hypot(row[0]-q[0],row[1]-q[1]));
    angle=Math.max(angle,Math.abs(row[2]-q[2]));
  }
  near(position,0,1e-10,'matched locations');near(angle,0,1e-13,'matched rotations');
  return {packets:n,until:k,callbacks:until,poses:hash(poses(a)),rules:hash(a.v.beats.slice(0,until)),
    patrol:hash(patrol(a)),count:first-until,matched:path.length,position,angle,
    unreached:(other.length-path.length*stride)*rules.player.sneak/hz};
}

// Trace the view to the base of the drawn rig, not the latest tick of
// the AI. Only a plan-view centre line, NOT visibility or a guarantee
// that a head is clear. Compare all three rig transforms independently
// of the two-eye pixel test. screen() rounds root positions to 1 cm.
export function doorway(v,p,ref){
  const d=map.doors.find(x=>x.code===(p.late?'D11':'D3'));
  const plinth=map.creatures.find(c=>c.id==='statue').wake;
  const high=Math.max(0,...map.furn.filter(f=>f.shape==='rect'&&f.x0<=plinth.x&&plinth.x<=f.x1&&
    f.y0<=plinth.y&&plinth.y<=f.y1).map(f=>f.h));
  eq([d.x,d.y,d.wall,d.w,high],p.late?[30,13,'h',1.4,.5]:[36,10,'h',1.4,.5]);
  const lines=[],roots=[],cm=x=>+x.toFixed(2)||0;
  for(const {i,k,shown} of ref.frames.slice(p.cut-2)){
    const r=v.log[i];
    if(r.phase!=='night'){eq(shown,null);continue;}
    const predicted=shown.map(({id,awake,x,z},j)=>({name:id,shown:!j||awake,at:[cm(x),j?0:high,cm(z)]}));
    eq(r.figures,predicted,'rig positions at '+k);roots.push(predicted);
    if(!p.payload.marks.includes(k))continue;
    const {x,z}=r.head,a=shown[2],{at}=v.beats[r.t/dt].witness;
    const u=(d.y-z)/(a.z-z),cross=u>0&&u<1?x+(a.x-x)*u:null;
    lines.push({k,t:r.t,from:[x,z],at,drawn:[a.x,a.z],delta:gap(at,[a.x,a.z]),
      cross,offset:cross===null?null:Math.abs(cross-d.x)-d.w/2});
  }
  if(p.late){
    const prior=lines.find(a=>a.k===13906),emerging=lines.find(a=>a.k===13921);
    assert(prior.offset>0&&prior.drawn[1]>d.y&&prior.at[1]<d.y);
    eq(emerging.cross,null);assert(emerging.drawn[1]<d.y);
  }
  return {door:d.code,roots:hash(roots),count:roots.length*3,lines};
}

// Only paired draws with the original RGB restored can establish a
// screen difference. A head projection is not a visible head, nor is
// a successful catch picture evidence of advance warning.
export function visibility(v,p,photos){
  const hit=v.interruption,night=photos.filter(f=>f.phase==='night');
  eq(night.map(a=>a.step),p.payload.marks);
  const measured=photos.filter(a=>a.eyes);
  for(const f of measured){
    eq(f.eyes.map(a=>a.grid.eye),['left','right']);
    for(const a of f.eyes){
      const g=a.grid;eq(g.clears,g.changed>=12&&g.meanDifference>=16,f.label);
      assert(a.headStrong<=a.inside&&a.inside<=a.projected&&a.headStrong<=a.strong);
    }
  }
  const passes=f=>f.eyes.map(a=>a.headStrong>0&&a.grid.clears);
  const both=night.filter(f=>f.eyes&&passes(f).every(Boolean));
  const partial=night.filter(f=>f.eyes&&new Set(passes(f)).size>1);
  const after=photos.filter(f=>f.phase==='caught');
  eq(after.filter(s=>s.black).map(s=>s.catchStep),hit?[85,120]:[]);
  eq(photos.filter(s=>s.phase==='title').map(s=>s.black),hit?[false,false]:[]);
  if(hit){
    eq([both.map(f=>f.step),partial.length],[[13921,13935],0],'pre-contact evidence');
    eq([after[0].label,hit.catch.steps,after[0].catchStep],['interrupted',6,6]);
    eq(after.map(f=>f.catchStep),[6,...p.after.filter(x=>x>6&&x<3*hz)]);
    eq([night.at(-1).step,hit.t],[13935,232.25]);
    for(const f of after.filter(f=>f.eyes))eq(passes(f),[true,true],f.label+' stereo lunge');
  }else{
    eq([photos.length,after.length],[night.length,0]);
    eq(night.filter(f=>f.body==='entering').map(f=>[f.step,f.black,f.cut]),
      [14866,14901,14940].map(k=>[k,true,1]),'actual entry blackout');
  }
  return {marked:night.length,samples:measured.map(f=>[f.label,...passes(f)]),
    first:both[0]?.step??null,last:both.at(-1)?.step??null,unpaired:partial.map(f=>f.label),
    during:both.map(f=>f.step),contact:hit?.step??null,firstLunge:after[0]?.catchStep??null,
    firstGap:hit&&both.length?hit.step-both[0].step:null,lastGap:hit&&both.length?hit.step-both.at(-1).step:null};
}

// Negative controls, always in memory. Require assertion failures,
// not e.g. exceptions when accessing missing objects. Never rewrite the
// visit, feed, original pictures, expected inputs or installed game.
function rejects(v,p,photos,ear,ref){
  const tests=[];
  const bad=(name,fn)=>{assert.throws(fn,{name:'AssertionError'},name);tests.push(name);};
  const row=(key,edit,fn)=>{
    const i=named(v,p,key).i,log=v.log.slice();
    log[i]=structuredClone(log[i]);edit(log[i]);fn({...v,log},p);
  };
  const beat=(t,edit,fn)=>{
    const i=t/dt,beats=v.beats.slice();
    beats[i]=structuredClone(beats[i]);edit(beats[i]);fn({...v,beats},p);
  };
  const cue=a=>requests(a,p,ear);
  const shot=(id,edit)=>{
    const rows=structuredClone(photos);
    edit(rows.find(a=>a.label===id));visibility(v,p,rows);
  };
  bad('edited first alarm',()=>beat(30,b=>b.events=[],sameNight));
  bad('edited workshop hand',()=>row('half-turn',r=>r.hand[0]+=.01,sameNight));
  bad('changed direction',()=>row('fire-door',r=>r.controls.left.axes[3]*=-1,packets));
  bad('canvas skipped',()=>row('fire-door',r=>r.draws.omit=true,drawing));
  bad('bad pose',()=>row('face-south',r=>r.raw[0]+=.001,grips));
  bad('changed eye pitch',()=>row('face-south',r=>r.head.pitch+=.1,lenses));
  const checkRoots=a=>doorway(a,p,ref);
  bad('missing patrol',()=>row('fire-door',r=>r.figures[2].shown=false,checkRoots));
  bad('moved rig',()=>row('fire-door',r=>r.figures[2].at[0]+=.01,checkRoots));
  bad('missing step',()=>beat(ear.first,b=>b.witness.sound=[],hearing));
  bad('wrong hearing radius',()=>beat(ear.first,b=>b.witness.sound[0].r+=.1,hearing));
  bad('wrong measured range',()=>beat(ear.first,b=>b.witness.dist+=.01,hearing));
  bad('music dropped',()=>beat(ear.after.t,b=>b.sounds.find(e=>e.what==='music').near=[],cue));
  bad('lost earlier repair',()=>row('fire-door',r=>r.alerts[0].fixedAt=-1,tablet));
  bad('inbound focus only',()=>travel({...ref,offers:ref.offers.filter(k=>k<=cut)},p));
  if(p.late){
    bad('rules position as warning',()=>row('closing',r=>{
      const [x,z]=v.beats[r.t/dt].witness.at;
      r.figures[2].at=[+x.toFixed(2),0,+z.toFixed(2)];
    },checkRoots));
    bad('late sting',()=>beat(ear.starts[0],b=>b.sounds=b.sounds.filter(e=>e.what!=='sting'),cue));
    bad('lost contact',()=>beat(v.interruption.t,b=>b.caught=null,hearing));
    bad('early hit',()=>beat(v.interruption.t,b=>b.sounds.find(e=>e.what==='catch hit').after=0,cue));
    bad('no hide offer',()=>row('last-run',r=>r.prompt=null,grip));
    bad('extra hide on report',()=>grip({...v,interruption:{...v.interruption,result:{...v.interruption.result,hides:2}}},p));
    bad('assumed contact picture',()=>packets({...v,interruption:{...v.interruption,catch:{...v.interruption.catch,steps:0}}},p));
    bad('no blackout',()=>shot('end-85',f=>f.black=false));
    for(const i of [0,1]){
      bad('lost warning eye '+i,()=>shot('step-13921',f=>f.eyes[i].headStrong=0));
      bad('lost lunge eye '+i,()=>shot('interrupted',f=>f.eyes[i].headStrong=0));
    }
  }else{
    bad('invented pursuit',()=>beat(239.75,b=>b.witness.mode='hunt',hearing));
    bad('entry too loud',()=>beat(249,b=>b.witness.sound[0].r+=1,hearing));
    bad('early grip',()=>row('miss',r=>r.pulses++,grip));
    bad('drag in with closed hand',()=>row('closed',r=>r.cur.held=true,grip));
    bad('lost release',()=>row('release-sheet',r=>r.controls.left.buttons[1]=1,grip));
    bad('grip missed',()=>row('grip-sheet',r=>r.pulses--,grip));
    bad('repeated use',()=>row('holding-sheet',r=>r.pulses++,grip));
    bad('teleport during entry',()=>row('in-between',r=>r.game.z+=.01,grip));
    bad('entry shown',()=>shot('step-14901',f=>f.black=false));
    bad('light off before input',()=>row('hidden-h9',r=>r.game.torch=false,grip));
    bad('false light',()=>row('view-out',r=>r.torch.on=true,grip));
    bad('light off before rules update',()=>row('view-out',r=>r.player.flashlight=false,grip));
    bad('light left on',()=>beat(249.25,b=>b.input.flash=true,grip));
    bad('lamp at hiding place',()=>beat(284,b=>b.track[1][4]=[32.25,11.45],tablet));
    bad('missing wake',()=>beat(270,b=>b.sounds=b.sounds.filter(e=>e.what!=='wake'),cue));
    bad('missing second alarm',()=>beat(285.25,b=>b.sounds=b.sounds.filter(e=>e.what!=='fault starts'),cue));
    bad('wrong room',()=>row('break-j6',r=>r.climate.words.lines[1]='Workshop',tablet));
    bad('early fix credit',()=>row('warning',r=>r.alerts[1].fixedAt=r.t,tablet));
    bad('stuck tablet',()=>row('ready-out',r=>r.game.tablet=true,tablet));
  }
  return tests;
}

export async function inspect(dir,names=modes){
  const build=await candidate(),results=[],records={};
  try{
    const {api}=await engine(),old=court(api,workshop('mixed'));
    for(const mode of names){
      assert(modes.includes(mode)&&!Object.hasOwn(records,mode));
      const folder=dir+'-'+mode,entry=records[mode]=load(folder,mode);
      const {v,plan:p,visit,observations}=entry;
      eq(p,itinerary(mode));
      const net=network(v,build),timing=packets(v,p),draws=drawing(v,p),hands=grips(v,p),sight=lenses(v);
      const ref=run(api,p),route=history(v,p,ref,old),{path,proof:walk}=travel(ref,p),view=doorway(v,p,ref);
      entry.path=path;
      const ear=hearing(v,p),cues=requests(v,p,ear),cover=grip(v,p),pad=tablet(v,p);
      const photos=await examine(v,folder),warning=visibility(v,p,photos),negative=rejects(v,p,photos,ear,ref);
      results.push({mode,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,timing,draws,hands,sight,route,walk,view,ear,cues,cover,pad,photos,warning,negative});
    }
    const pairs=results.length===2?samePath(records.rush,records.quiet):null;
    return {build:build.summary,results,pairs};
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [dir,...names]=process.argv.slice(2);assert(dir);
  const report=await inspect(dir,names.length?names:modes);
  console.log(JSON.stringify(report));console.log('Verified trolley XR',hash(report));
}
