// R666. Fixed inputs, not game state launch points. Compare the installed
// browser to a fresh title replay. In particular a grip button level is
// neither a new squeeze nor evidence of an actual pull.
import assert from 'node:assert/strict';
import {verifyVisit} from './daybreak-check.mjs';
import {replay as probe} from './relay-office-check.mjs';
import {split,packets,dawn} from './daybreak-route.mjs';
import {ends,order,isolated,managed} from './shrine-live.mjs';
import {game,manifest} from './stoop-id.mjs';
import {hash,sha,hz,per,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const close=(x,y,note,d=1e-7)=>assert(Number.isFinite(x)&&Math.abs(x-y)<d,note+': '+x+' / '+y);
const at=(v,k)=>{const r=v.log.find(a=>a.game.steps===k);assert(r,v.mode+' '+k);return r;};
const h=map.hides[17],fade=hz*XR.dark.cut,span=rules.player.hideEnter*hz;
eq([hz,per,rules.dt,fade,span,h.code,h.x,h.y,XR.way.pull,XR.way.grip],
   [60,15,.25,18,72,'H18',57.6,17,.2,.14]);
// [first offer, first near, squeeze, spent, first entering, first hidden, hunt callback]
export const times={
  early:[41891,41892,41892,41907,41911,null,41805],
  miss: [41891,41896,41907,41922,41926,null,41805],
  save: [41657,41674,41685,41700,41701,41776,null],
  seen: [41657,41674,41685,41701,41716,41791,41790]
};
export function course(v,p,ref,jobs,next,entryCheck=null){
  const m=p.mode,[offer,near,grab,spent,entry,inside,hunt]=times[m];
  const {summary,steps,observed}=ref,one=k=>at(v,k),end=v.log.at(-1);
  const free=entry-1,was=steps[free-1],height=1.05;
  eq([p.last,summary.steps,p.door.grab,p.door.full+Number(p.door.lag),free],
     [ends[m],ends[m],grab,spent,Math.ceil(spent/per)*per]);
  const expected=[[entry,'entering']];
  if(inside)expected.push([inside,'hidden']);
  eq(ref.offers.find(k=>k>split),offer);
  eq(summary.uses.filter(([k])=>k>split),[[spent,'free']]);
  eq(summary.changes.filter(([k])=>k>split).map(([k,,s])=>[k,s]),expected);
  const beats=v.beats.filter(a=>a.step>split);
  eq(beats.filter(a=>a.input.hide>=0).map(a=>[a.step,a.input.hide]),[[free,17]]);
  for(const {input:a} of beats){
    eq([a.leave,a.flash,a.tablet,a.sw,a.fix,a.bumps,a.throws,a.lures],[false,false,false,-1,-1,[],[],[]]);
    assert(['still','sneak'].includes(a.pace));
  }
  const events=ref.events.filter(a=>a.step>split&&a.type!=='aware')
    .map(({step,type,who,how,hide})=>[step,type,who??hide,how??null]);
  const want=[];
  if(m==='seen')want.push([hunt,'found','statue','saw you get in']);
  if(inside)want.push([inside-1,'hide','H18',null]);
  if(hunt)want.push([hunt,'hunt','statue',null],[p.last-1,'caught','statue',null]);
  eq(events,want,m+' pursuit');
  const change=observed.filter((r,i)=>r.k>split&&r.who[0][1]!==observed[i-1].who[0][1])
    .map(r=>[r.k,r.who[0][1]]);
  eq(change,hunt?[[hunt,m==='seen'?'open':'chase']]:[]);
  if(inside)eq(inside-entry,Math.ceil(rules.player.hideEnter/rules.dt)*per);
  let walk=0,moving=0,maximum=0;
  for(let i=split;i<steps.length;i++){
    const [x,z,,,pace,phase,index,torch,tablet,use]=steps[i],k=i+1;
    const [a,b]=steps[i-1],d=Math.hypot(x-a,z-b);
    const outside=k<entry,hidden=inside!==null&&k>=inside;
    eq([phase,index,torch,tablet,!!use],[outside?'free':hidden?'hidden':'entering',outside?-1:17,false,false,k===spent]);
    if(outside){
      assert(pace==='sneak'||pace==='still');
      assert(d<=(pace==='still'?0:rules.player.sneak)/hz+1e-7);
      walk+=d;moving+=+(pace==='sneak');maximum=Math.max(maximum,d*hz);
    }else{
      eq(pace,'still');const u=Math.min(1,(k-free)/span);
      close(x,was[0]+u*(h.x-was[0]),'entry x '+k);
      close(z,was[1]+u*(h.y-was[1]),'entry z '+k);
    }
  }
  const start=p.door.start,release=grab-2;
  const now=v.log.slice(packets-1);
  eq(now.find(r=>r.cur?.code==='H18'&&r.cur.mode==='in').game.steps,offer+1);
  eq(now.find(r=>r.cur?.code==='H18'&&r.near).game.steps,near);
  eq(now.find(r=>r.cur?.code==='H18'&&r.cur.held).game.steps,grab);
  for(const r of now){
    const k=r.game.steps;
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),jobs);
    eq([r.game.torch,r.game.tablet,r.outage,r.game.holding,r.pulses],
       [false,false,false,-1,k<spent?6:7],m+' hand '+k);
    if(k>=spent)eq(r.last,{step:spent-1,code:'H18',mode:'in',kind:'shut',open:true});
    if(r.phase!=='night')continue;
    if(k<entry){
      eq([r.hide.on,r.veil.dark,r.veil.cut],[false,0,0]);
    }else if(inside===null||k<inside){
      eq([r.hide.on,r.veil.dark,r.veil.cut,r.game.hidden],[false,1,1,17]);
    }else{
      eq([r.hide.on,r.hide.i,r.game.hidden,r.player.hidden],[true,17,17,'H18']);
      close(Math.abs(r.head.yaw),180,'outward look '+k,1e-4);
      close(r.veil.dark,r.veil.cut,'no extra cut '+k);
    }
  }
  const grip=one(grab);
  eq([one(grab-1).controls.left.buttons[1],grip.controls.left.buttons[1],grip.near,grip.cur.held],[0,1,true,true]);
  if(p.door.miss){
    eq([one(start-1).controls.left.buttons[1],one(start).near],[0,false]);
    for(let k=start;k<grab;k++){
      const r=one(k);
      eq([r.controls.left.buttons[1],r.near,r.cur.held,r.cur.d,r.pulses],[+(k<release),k>=near,false,0,6],m+' miss '+k);
    }
  }
  const pull=[];
  for(let k=grab;k<=spent;k++){
    const r=one(k),a=r.cur,wide=2*XR.way.aside;
    eq([a.code,a.mode,a.kind,a.rest,a.way,a.need,a.held,a.spent,r.controls.left.buttons[1]],
       ['H18','in','shut',[57.6,height,17.6],[0,0,1],XR.way.pull,true,k===spent,1]);
    eq([r.bar,r.edge,r.panel.wide],[a.handle,a,wide]);
    close(a.handle[1],height,'height');
    close(a.handle[2],a.rest[2]+a.d,'travel');
    close(Math.hypot(a.handle[0]-a.rest[0]-wide,a.handle[2]-a.rest[2]),wide,'hinge');
    assert(a.d>=0&&a.d<=a.need);
    if(k<spent)assert(a.d<a.need);else eq(a.d,a.need);
    pull.push([k,round(a.d),round(r.grasp.grip[2]-a.rest[2])]);
  }
  let clear=null;
  if(inside){
    eq([one(inside-1).game.phase,one(inside-1).veil.dark,one(inside).controls.n],['entering',1,1]);
    const view=now.filter(r=>r.phase==='night'&&r.game.phase==='hidden');
    clear=view.find(r=>r.veil.dark<.001).game.steps;
    // The motion has settled by the last entering step. It is the
    // game's own turn under the cut, not a second controller turn.
    const before=one(inside-1);
    eq(view[0].fit.body.lift,before.fit.body.lift);
    close(before.head.yaw,0,'facing door until black');
    eq(view[0].controls.head,before.controls.head);
    eq([view[0].cur,one(inside+1).cur.mode],[null,'out']);
    eq(clear,inside-1+fade);
    for(let k=inside;k<=clear+1;k++){
      const r=one(k);
      eq(r.controls.n,1);
      close(r.veil.cut,Math.max(0,1-(k-inside+1)/fade),'fade '+k);
    }
    eq([one(clear).cur.code,one(clear).cur.mode,one(clear).cur.held],['H18','out',false]);
    assert(one(clear).prompt.endsWith('get out'));
  }
  eq([end.game.phase,end.game.hidden,end.phase,end.result.win],
     [inside?'hidden':'entering',17,m==='save'?'dawn':'caught',m==='save']);
  if(m==='save')eq([p.last,end.actors[0].mode],[dawn,'patrol']);
  else if(inside===null&&entryCheck)entryCheck(one(p.last-1),end,next);
  else{
    // Separate the initial rig-height cut from a blocked head and the
    // later blackout at the end of the catch. The emulated standing
    // height is a float; even the tiny residual is a real lift change.
    const previous=one(p.last-1),inDoor=inside===null;
    eq([next.i,next.phase,next.game.steps,next.catch.steps],[end.i+1,'caught',p.last,22]);
    const lift=end.fit.body.lift;
    eq([end.caught.who,end.caught.black,end.catch.steps,end.fit.body.dark,end.veil.cut,end.veil.dark],
      ['statue',false,0,0,+inDoor,+inDoor]);
    eq([end.fit.body.hideEye,end.head.y,lift],[1.62,1.62,1.62-Math.fround(1.62)]);
    eq([previous.fit.body.lift,previous.veil.dark],[inDoor?0:lift,0]);
    eq([next.fit.body.lift,next.veil.cut,next.veil.dark,next.caught.black],[lift,0,0,false]);
    assert(next.catch.steps>=fade);
  }
  return {walk:round(walk),moving,maximum:round(maximum),offer,near,grab,pull,spent,entry,inside,clear,
    hunt,change,events,body:summary.body,rules:summary.rules};
}
export async function replay(v,p,e,expected){
  eq([v.mode,expected.game,expected.manifest],[p.mode,game,manifest]);
  if(p.mode==='probe')return probe(v,p,e,expected);
  eq([p.watchShrine,p.trackedTurn,sha(p.code)],[true,true,p.program]);
  // The shared path check only receives the live route up to its last
  // playable step. Take the next display from the untrimmed ending.
  const next=v.log[v.interruption.i+1];
  return verifyVisit(v,p,e,expected,(...args)=>course(...args,next));
}

// Same real controller reads up to contact, changing only one position.
// Distinguish the callback (step k) from the body that reflects it (k+1).
export function pairs(visits){
  eq(Object.keys(visits),order);
  const {early,miss,save,seen}=visits;
  const sample=isolated(managed('save'),managed('seen'));
  const state=r=>[r.controls,r.game,r.t,r.player,r.actors,r.alerts,r.rig,r.veil,r.grasp,
    r.cur,r.recorder,r.signal,r.tabletWords,r.nightClock,r.prompt,r.pulses];
  const prefix=v=>hash(v.log.slice(0,packets).map(state));
  const frames=(v,k)=>v.shots.filter(s=>s.step>=41073&&s.step<=k).map(s=>[s.step,s.frames[0].rgb]);
  const same=prefix(early),rgb=frames(early,split);
  eq(rgb.map(([k])=>k),[41073,41103,split]);
  for(const v of [miss,save,seen]){
    eq([prefix(v),frames(v,split),v.cameras],[same,rgb,early.cameras],v.mode);
    eq(v.beats.filter(b=>b.step<split),early.beats.filter(b=>b.step<split));
  }
  const first=(a,b,fn)=>b.log.slice(0,b.interruption.i+1).find((r,i)=>hash(fn(r))!==hash(fn(a.log[i])))?.game.steps;
  const firstGrip=first(save,seen,r=>r.controls),body=first(save,seen,r=>r.game.phase);
  // The two title inputs precede every actor, even the sleeping ones.
  const statue=r=>r.actors?.[0]?.mode??null;
  const actor=first(save,seen,statue);
  const rule=seen.beats.find((b,i)=>hash(b)!==hash(save.beats[i])).step;
  eq([firstGrip,rule,body,actor],[41700,41700,41701,41791]);
  const common=frames(save,41699);eq(common,frames(seen,41699));
  for(let i=0;i<=seen.interruption.i;i++){
    const a=save.log[i],b=seen.log[i];
    if(i!==at(seen,41700).i)eq(a.controls,b.controls);
    else eq({...a.controls,left:{...a.controls.left,pos:b.controls.left.pos}},b.controls);
  }
  eq([first(miss,early,r=>r.game.phase),first(miss,early,statue)],[41911,undefined]);
  return {same,packets,common:common.length,rgb:hash(common),sample,firstGrip,rule,body,actor,
    delay:(times.seen[4]-times.save[4])/hz};
}
