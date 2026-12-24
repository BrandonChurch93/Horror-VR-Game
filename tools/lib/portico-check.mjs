// R661. One title start per path. Compare the observed callbacks to a
// second play of the exact packets, including the attempts that fail.
import assert from 'node:assert/strict';
import {controls,order,routes} from './portico-live.mjs';
import {prefix} from './portico-route.mjs';
import {game} from './glass-id.mjs';
import {replay as control} from './glass-check.mjs';
import {callbacks,poses} from './relay-office-check.mjs';
import {play} from './relay-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {shutter} from './relay-shutter.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {atDoor,onKey} from './egress-case.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const at=(v,k)=>{const r=v.log.find(r=>r.game.steps===k);assert(r,v.mode+' missing '+k);return r;};
const near=(a,b,d,key)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=d,key+': '+a+' / '+b);
const point=(a,b,key)=>{eq(a.length,b.length);a.forEach((t,i)=>near(t,b[i],1e-6,key+' '+i));};
const later=[32161,32221],after=[41073,41103],green='#30d060';
const work=[40845,40950].flatMap(first=>Array.from({length:6},(_,i)=>first+i*per));
const old=['ce774c3b933c1f1ac827acf306c4d6161ac26a4ab7a9db6a5215082f187c484f',
  'cffed0939c6b91c3e6a7aed696c52fab5f38c26b61e416ca88138f9b08f63756'];
const catches={
  dash:['listener',32640,32790,'lobby'],
  quiet:['statue',34635,34665,'paintings'],
  early:['listener',39465,39465,'paintings']
};
eq([hz,per,rules.dt,rules.night,XR.way.inside.push,XR.dark.cut*hz],[60,15,.25,720,.15,18]);

function exit(v,p,ref){
  const m=v.mode,miss=m==='miss',w=routes[m].wait??0,row=k=>at(v,w+k);
  eq([hash(p.rows.slice(0,937)),at(v,32282).i],[prefix,936]);
  eq([hash(ref.steps.slice(0,32282)),hash(ref.beats.filter(b=>b.step<32282))],old);
  for(const k of later){
    const r=at(v,k);
    eq([r.game.phase,r.player.hidden,r.actors[0].mode,r.game.tablet,r.nightClock,r.tabletWords.lines],
      ['hidden','H22','patrol',true,'4:28 AM',
       ['4:28 AM    Camera 2 of 9: Great Hall','Broken: Open case (Antiquities)']]);
  }
  eq([at(v,26835).actors[0].mode,at(v,32282).game.tablet],['patrol',false]);
  const mm=miss?149:151;
  for(const [k,d] of [[32312,0],[32313,0],[32319,40],[32325,80],[32331,120],[32337,149],
                        [32343,149],[32344,mm],[32346,mm]]){
    const r=row(k),a=r.edge,held=k>32312,spent=d>=150;
    eq([r.game.phase,a.code,a.mode,a.held,a.spent,a.need,r.controls.left.buttons[1],r.pulses],
      ['hidden','H22','out',held,spent,.15,+held,spent?6:5],m+' push '+k);
    point(r.grasp.grip,[21.05,1.32,39.15-d/1000],m+' physical position '+k);
    near(a.d,Math.min(.15,d/1000),1e-7,m+' clipped travel '+k);
    if(spent)eq([r.last.code,r.last.mode,r.last.step],['H22','out',w+32343]);
  }
  eq([row(32347).edge.held,row(32347).controls.left.buttons[1]],[false,0]);
  const end=w+32401;
  eq(v.beats.filter(b=>b.step>32282&&b.input.leave).map(b=>b.step),miss?[]:[w+32355]);
  eq(ref.summary.changes.filter(([k])=>k>32282).map(([k,,s])=>[k,s]),
    miss?[]:[[w+32356,'exiting'],[end,'free']]);
  for(const r of v.log.slice(937)){
    const k=r.game.steps;
    if(k>end+30)break;
    const inside=miss||k<w+32356,slide=!inside&&k<end;
    eq(r.game.phase,inside?'hidden':slide?'exiting':'free');
    near(r.veil.cut,inside?0:slide?1:Math.max(0,1-(k-end+15)/18),1e-12,'fade '+k);
    near(r.game.z,inside?39.5:slide?39.5-.8*(k-w-32355)/45:38.7,1e-7,'slide '+k);
  }
  const aisle=row(32503);
  assert(aisle.controls.left.axes[3]<0);
  eq([aisle.game.phase,aisle.game.pace],miss?['hidden','still']:['free','sneak']);
  near(aisle.game.z,miss?39.5:37.5,1e-7,'stick');
  let distance=0;
  if(!miss)for(let i=end;i<ref.steps.length;i++){
    const [x,z,,,pace,phase]=ref.steps[i],[a,b]=ref.steps[i-1],d=Math.hypot(x-a,z-b);
    eq(phase,'free');assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-7,'stick speed '+i);
    if(pace==='run')eq(m,'dash');
    distance+=d;
  }
  return {mm,extraWait:w/hz,free:miss?null:end,walk:+distance.toFixed(6)};
}

function parts(v,ref){
  const pose=new Map(ref.cabinet.map(r=>[r.k,r]));
  const motions=[];
  for(const r of v.log){
    const k=r.game.steps;
    if(k<=31020||r.phase!=='night')continue;
    const q=pose.get(k),a=r.cabinet,j=r.alerts[2],key=v.mode+' case '+k;
    const [d,t]=a.parts,[door,lock]=q.part.parts;
    eq([j.code,j.room,j.brokeAt,j.secs,j.worked,j.fixedAt,j.loud],['J7','antiq',517,3,q.work,q.fixed,false],key);
    eq([r.lampCase.code,r.lampCase.set,a.real,a.adopted,a.drawn,a.told,a.broken,a.use,a.turn],
       ['J7',q.light,true,true,false,true,q.fixed<0,q.part.use,q.part.turn],key);
    eq([d.body,t.body,d.sweep,t.sweep],['case_door@J7','case_key@J7',50,-90],key);
    for(const [got,want] of [[d,door],[t,lock]]){
      // The browser log is JSON; its resting knob angle cannot retain -0.
      for(const name of ['kind','role','takes','lets','held','value','angle']){
        const value=want[name];
        eq(got[name],Object.is(value,-0)?0:value,key+' '+name);
      }
    }
    near(t.turned,lock.turned,3e-5,key+' measured wrist');
    if(k<40831)eq([d.held,t.held,d.value,t.value,a.use,j.worked],[false,false,-50,0,false,0],key);
    if(k<40766)continue;
    eq(v.mode,'secure');
    const closing=k>=40831&&k<=40920,turning=k>=40936&&k<=41025;
    eq([r.player.room,r.controls.left.buttons[1],d.held,t.held,a.use,r.game.torch],
      ['antiq',+(closing||turning),closing,turning,closing||turning,k>=40774&&k<41057],key);
    if(closing)point(r.grasp.grip,atDoor(k===40831?0:(k-40830)/90),key+' arc');
    if(turning){
      point(r.grasp.grip,onKey,key+' lock');
      // The input at 41024 is the first half of the split final packet.
      near(t.turned,k===40936?0:k>=41024?-90:40935-k,3e-5,key+' turn');
    }
    if(k<41026){assert(['#400000','#ff2a1a'].includes(r.lampCase.set));assert(j.worked<3);}
    else eq([d.value,t.value,t.takes,t.lets,j.fixedAt,j.worked,r.lampCase.set,r.prompt],
      [0,90,1,1,683.75,3,green,null],key);
    if([40831,40876,40920,40935,40936,40981,41024,41025,41026,41056].includes(k))
      motions.push([k,d.value,t.value,t.turned,j.worked,r.lampCase.set]);
  }
  if(v.mode!=='secure'){eq(motions,[]);return null;}
  eq(motions.length,10);
  const last=at(v,41025),released=at(v,41026);
  eq([last.alerts[2].worked,last.lampCase.set,last.cabinet.broken,released.t,released.cabinet.broken],
     [2.75,'#ff2a1a',true,683.75,false]);
  for(const k of after){
    const r=at(v,k);
    eq([r.game.tablet,r.nightClock,r.tabletWords.camera,r.tabletWords.sheet,r.tabletWords.jobs,r.tabletWords.noPicture],
      [true,'5:42 AM',2,'Nothing broken right now.',[],null]);
  }
  return motions;
}

function result(v,p,ref){
  const last=v.log.at(-1),m=v.mode,hit=catches[m],wait=routes[m].wait??0;
  const events=ref.events.filter(q=>q.step>32282&&q.type!=='aware').map(q=>[q.step,q.type,q.who??q.job??null]);
  const want=m==='miss'?[]:[[wait+32400,'unhide',null]];
  if(hit){
    const [who,hunt,contact,room]=hit;
    want.push([hunt,'hunt',who],[contact,'caught',who]);
    eq([p.last,v.interruption.step,last.phase,last.result.caughtBy,last.t,last.player.room],
       [contact+1,contact+1,'caught',who,contact/hz,room],m+' catch');
    eq(v.shots.filter(s=>s.age).map(s=>s.age),p.ages);
    eq(last.caught.black,p.ages.at(-1)===85);
  }else if(m==='secure'){
    want.push([41025,'fixed','J7']);
    eq([last.phase,last.result,last.game.phase,last.player.room,last.t,last.game.tablet,last.nightClock],
      ['night',null,'free','antiq',685.75,false,'5:42 AM']);
    point([last.game.x,last.game.z],[58.5,23.2],'last free position');
  }else eq([last.game.steps,last.game.phase,last.t,last.player.hidden],[32503,'hidden',541.5,'H22']);
  eq(events,want,m+' actual events');
  eq(last.alerts.map(j=>[j.code,j.fixedAt]),[['J4',125.25],['J11',358.25],['J7',m==='secure'?683.75:-1]]);
  return {events,endAt:last.t,room:last.player.room,clock:last.nightClock,caught:hit?.[0]??null};
}
export async function replay(v,p,e,expected){
  eq([expected.game,v.mode],[game,p.mode]);
  if(controls.includes(p.mode))return control(v,p,e,expected);
  const stats=observe(v,p,expected),ref=await play(e.api,p),end=v.log.at(-1);
  const repair=p.mode==='secure',s=ref.summary;
  eq([ref.publicResult,s.t,s.steps,ref.frames.length],[end.result,end.t,end.game.steps,p.rows.length-2]);
  return {...stats,path:s.body,rules:s.rules,callbacks:v.beats.length,...callbacks(v,ref,repair?work:[]),
    ...poses(v,ref),...exit(v,p,ref),parts:parts(v,ref),...result(v,p,ref),
    shutter:shutter(v,false,repair?[...later,...after]:later)};
}

// Compare only matching hardware visits. The extra diagnostic passes
// cost draws, not gameplay time. Never use a held view for the player.
const state=r=>[r.controls,r.t,r.game,r.player,r.actors,r.alerts,r.edge,r.hide,r.pulses,r.last,r.veil,
  r.rig,r.grasp,r.recorder,r.signal,r.tabletWords,r.prompt,r.nightClock];
export function pairs(visits){
  eq(Object.keys(visits),order);
  const {locker,short,miss,dash,quiet,early,secure}=visits,first=locker.log.map(state);
  eq(first.length,937);
  const identical=(a,b,k)=>eq(a.log.slice(0,k).map(state),b.log.slice(0,k).map(state),a.mode+' through '+k);
  const shared=at(short,22279).i;
  identical(short,locker,shared);
  const frames=[];
  for(const v of [miss,dash,quiet,early,secure]){
    identical(v,locker,937);
    eq(v.beats.slice(0,locker.beats.length),locker.beats);
    eq(v.cameras.slice(0,locker.cameras.length),locker.cameras);
    for(const s of v.shots.filter(q=>q.step<=32282)){
      const c=locker.shots.find(q=>q.step===s.step);
      eq(s.frames[0].rgb,c.frames[0].rgb,v.mode+' moving '+s.step);
      frames.push([v.mode,s.step,s.frames[0].rgb]);
    }
  }
  eq(frames.length,20);
  identical(miss,dash,at(miss,32344).i);
  identical(quiet,dash,at(dash,32564).i);
  const split=early.log.findIndex((r,i)=>hash(r.controls)!==hash(secure.log[i].controls));
  assert(split>937);identical(early,secure,split);
  eq([at(miss,32344).pulses,at(dash,32344).pulses],[5,6]);
  return {first:hash(first),beats:hash(locker.beats),feeds:hash(locker.cameras),beforePull:shared,
    views:frames.length,rgb:hash(frames),beforeWaitSplit:split};
}
