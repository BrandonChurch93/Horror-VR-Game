// R670. Cross-check the installed night and its two controlled differences:
// ten more seconds inside H20; the identical J1 lift with an open glove.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,rules} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay,replay as approach} from './lattice-check.mjs';
import {gallery} from './trolley-pass-play.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {isolate,release,crossings,delay} from './fuse-route.mjs';
import {managed,expectedFeeds} from './fuse-live.mjs';
import {feeds} from './tablet-motion-pixels.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;

// The closing tablet can still draw the previous text after the live
// feed switches off. Validate both the game state and the actual strip.
export function camera(v,p,{
  feedSteps=expectedFeeds,raised=(p,k)=>k>=5055&&k<5222||k>=p.labels.checkList,
  clearAt=p.mode==='hold'?p.labels.checkList:Infinity
}={}){
  const active=v.log.filter(r=>r.phase!=='caught');
  const times=feeds({...v,log:active,cams:v.cameras});
  eq(times,feedSteps(p));
  let up=0,rows=null;
  const shots=new Map(v.shots.map(s=>[s.index,s]));
  for(const r of v.log.slice(2)){
    const k=r.game.steps,age=r.catch?.steps??0,s=shots.get(r.i),id=[p.mode,k,age].join(':');
    const on=raised(p,k);
    eq(r.game.tablet,on,id);
    const lifting=on&&age===0;
    for(let j=0;j<r.controls.n;j++){
      up+=((lifting?1:0)-up)*.25;
      if(!lifting&&up<.01)up=0;
    }
    eq(r.tablet,up>0,id);
    if(lifting){
      const clock=clockText(r.t,rules.night);
      const clear=k>=clearAt;
      rows=[clock+'    Camera 1 of 9: Lobby',clear?'Nothing broken right now.':'Broken: Breaker (Plant room)'];
      eq([r.onGlove,r.game.cam,r.tabletWords.lines,r.tabletWords.noPicture],[true,0,rows,null],id);
    }else eq(r.tabletWords,null,id);
    if(!s)continue;
    const exposure=times.filter(t=>t<=k).length-1;
    eq([s.draw.camera,s.draw.drawn,s.draw.strip],[exposure,up>0,up>0?rows:[]],id);
    eq(s.frames[1].copy,'live',id+' held image changed');
  }
  return {times,readbacks:hash(v.cameras.map(c=>[c.step,c.hash,c.lit]))};
}

// R671 can end in a catch AFTER the common release. Only check
// post-release display positions that belong to the selected tape.
export function lever(v,p,ref,{repair=p.mode==='hold',through=Infinity}={}){
  const at=k=>v.log.find(r=>r.game.steps===k);
  const done=repair?116.75:-1;
  // Chromium and Node can round a rotating GLB point differently.
  // Allow only sub-picometre transform drift. The step and credit
  // counters, state changes and the 30 mm slack decision stay exact.
  let drift=0;
  const pose=(a,b,label)=>{
    if(Object.is(a,b))return;
    if(typeof a==='number'&&typeof b==='number'&&!Number.isInteger(b)){
      const d=Math.abs(a-b);assert(d<=2**-40,label);drift=Math.max(drift,d);return;
    }
    if(!a||!b||typeof a!=='object'||typeof b!=='object')return eq(a,b,label);
    eq([Array.isArray(a),Object.keys(a)],[Array.isArray(b),Object.keys(b)],label);
    for(const k of Object.keys(b))pose(a[k],b[k],label+' '+k);
  };
  for(const [j,{i,k}] of ref.frames.entries()){
    const {panel,hand,grips}=ref.poses[j],r=v.log[i],id=p.mode+' J1 '+k;
    pose(r.lever,panel,id+' panel');pose(r.grasp,hand,id+' glove');pose(r.handles,grips,id+' model');
    if(k<6738)continue;
    const a=r.alerts[0],fixed=repair&&k>=7006;
    eq([r.alerts.length,a.code,a.brokeAt,a.secs,a.fixedAt,panel.broken],
      [1,'J1',53,3,fixed?done:-1,!fixed],id);
    eq([panel.real,panel.drawn,panel.body,grips.length,grips[0].body],
      [true,false,'breaker_lever@J1',1,panel.body],id);
    if(!repair)eq([panel.held,panel.takes,panel.lets,panel.use,a.worked,panel.share],
      [false,0,0,false,0,0],id);
  }
  if(p.caught&&!repair)return null;
  const success=v.beats.filter(b=>b.input.fix>=0).map(b=>b.step);
  eq(success,repair?[6795,6810,6825,6840,6855,6870,6900,6915,6945,6960,6975,7005]:[]);
  const lift=[6738,6788,6898,6988,6991,7006,7043,7089,7119].filter(k=>k<=through).map(k=>{
    const {alerts:[a],lever:l,game:g,prompt}=at(k);
    eq(a.worked,success.filter(n=>n<k).length*dt);
    eq([l.held,l.takes,l.lets,g.torch],[repair&&k>=6788&&k<7043,+!!(repair&&k>=6788),
      +!!(repair&&k>=7043),k>6738&&k<7089]);
    return [k,l.held,l.use,l.share,l.under,a.worked,a.fixedAt,prompt];
  });
  if(repair){
    // The simplified obstacle-only walk does NOT model this moving
    // handle. At the first full turn the hand is just outside its slack.
    const r=at(6991),l=r.lever,ok=at(7006);
    eq([l.share,l.use,XR.fix.slack,r.alerts[0].worked,r.prompt],
      [1,false,.03,2.75,'Lift the lever with your left hand (0.3 s)']);
    assert(l.under>XR.fix.slack&&ok.lever.under<XR.fix.slack);
    eq([ok.lever.use,ok.lever.broken,ok.prompt,ok.alerts[0].worked],[true,false,null,3]);
  }
  return {lift,success,drift,reference:hash([ref.poses,ref.actions,ref.atDisplay])};
}

export async function replay(v,p,e,expected){
  if(p.mode==='probe')return approach(v,p,e,expected);
  const stats=observe(v,p,expected);
  const {beats,log,interruption:hit}=v,extra=hit?0:delay,last=log.at(-1);
  const ref=await traceLever(e.api,p,(api,plan)=>gallery(api,plan,12)),s=ref.summary;
  const at=k=>log.find(r=>r.game.steps===k),exit=k=>at(k+extra);
  eq([p.seed,p.cover,p.query.seed,p.hand,p.last,hz,per,dt,rules.lamp.seeTablet],
     [12,'H20',12,'left',hit?5626:7119,60,15,.25,14]);
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length,s.offer],
    [last.t,p.last,p.commands,beats.length,p.rows.length-2,4379]);
  eq(s.changes,[[4441,74,'entering'],[4516,75.25,'hidden'],[5251+extra,87.5+extra/hz,'exiting'],
    [5296+extra,88.25+extra/hz,'free']]);
  eq(s.uses.filter(x=>x[0]<p.labels.takeLever-4),[[4429,'free'],[5249+extra,'hidden']]);
  eq(beats.length,Math.ceil(s.steps/per));
  const {clipped,errors,events,orders,motions}=matchPlay(v,p,ref);
  eq(orders,[[4440,74,19]]);
  eq([at(5221).game.tablet,at(5222).game.tablet,at(5237).cur.held,exit(5238).cur.held],
    [true,false,false,true]);
  const short=exit(5248),push=exit(5249);
  eq([short.cur.need,Math.round(short.cur.d*1000),short.pulses,short.cur.spent,
      push.cur.d,push.pulses,push.cur.spent,exit(5250).cur.held,exit(5251).game.phase,exit(5296).game.phase],
    [.15,149,1,false,.15,2,true,false,'exiting','free']);
  const turns=crossings(ref.steps,p.labels.clear);
  eq(turns.map(a=>a.slice(0,2)),hit?[['D17',5501]]:[['D17',6101],['D12',6410],['D5',6508]]);
  const main=events.filter(x=>x.type!=='aware').map(x=>[x.t,x.type,x.who??x.job??x.hide??null]);
  eq(main.filter(x=>x[0]>=87),hit?[[88.25,'unhide',null],[92.75,'hunt','lamp'],[93.75,'caught','lamp']]:
     [[98.25,'unhide',null],...p.mode==='hold'?[[116.75,'fixed','J1']]:[],[116.75,'hunt','lamp']]);
  if(hit){
    eq([hit.step,hit.t,hit.result.caughtBy,last.catch.steps,last.caught.black],[5626,93.75,'lamp',85,true]);
    eq(log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const [key,x] of Object.entries(hit.result))eq(x,s.result[key],key);
    for(const r of log.slice(hit.i))
      eq([r.game.steps,r.t,r.rule,r.result,r.reports],[hit.step,hit.t,last.rule,hit.result,last.reports]);
  }else eq([s.result,at(6738).game.focus,last.t,last.player.room],[null,{kind:'job',i:0},118.5,'plant']);
  const w=beats.at(-1).witness;
  return {...stats,callbacks:beats.length,through:s.t,body:s.body,sim:s.rules,actual:hash(beats),
    main,orders,motions,turns,clipped,errors,direct:w.direct,shutter:camera(v,p),cabinet:lever(v,p,ref)};
}

export function pairs(visits){
  const {rush,hold,open,probe}=visits;
  const timing=isolate(managed('rush'),managed('hold')),grip=release(managed('hold'),managed('open'));
  // No extrapolation after contact. Use post-step player coordinates
  // aligned by the delay and exclude the hunter from the motion match.
  const point=r=>{const {x,z,yaw,pitch,pace,phase,torch,tablet}=r.game;
    return [x,z,yaw,pitch,pace,phase,torch,tablet];};
  for(const r of rush.log.slice(2,rush.interruption.i+1)){
    const later=hold.log[r.i+(r.i<timing.first?0:timing.second-timing.first)];
    eq(point(r),point(later),'path '+r.i);
  }
  eq(hold.log.slice(2).map(point),open.log.slice(2).map(point));
  const lamp=b=>{const w=b.witness;return [w.node,w.at,w.mode,w.sees,w.direct,w.knows];};
  eq(hold.beats.map(lamp),open.beats.map(lamp));
  function same(a,b,through){
    const pre=a.beats.filter(r=>r.step<through);
    eq(pre,b.beats.slice(0,pre.length));
    const common=[];
    for(const s of a.shots.filter(x=>!x.age&&x.step<=through)){
      const t=b.shots.find(x=>x.step===s.step&&!x.age);
      if(t){eq(s.frames[0].rgb,t.frames[0].rgb);common.push(s.step);}
    }
    return {ticks:pre.length,common};
  }
  const start=same(probe,rush,4384),wait=same(rush,hold,5237),before=same(hold,open,6783);
  eq([wait.common,before.common],[[5221,5237],[5221,6738]]);
  return {timing,grip,start,wait,before};
}
