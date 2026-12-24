// R667. Exercise both installed clients with the same unmodified inputs.
// Never compare a crouch, grip, game result or eye direction by rounding.
import assert from 'node:assert/strict';
import {verifyVisit} from './daybreak-check.mjs';
import {replay as probe} from './relay-office-check.mjs';
import {game,manifest} from './threshold-id.mjs';
import {game as prior,manifest as before} from './stoop-id.mjs';
import {course,pairs as branches} from './shrine-check.mjs';
import {base,old,names,order,dense,ends} from './threshold-live.mjs';
import {hash,hz,sha} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(9),ticks=hz*XR.dark.cut;
eq(ticks,18);
function crossing(v,p,previous,end,next,stock){
  const x=stock?1.62-Math.fround(1.62):0,level=stock?1.62:Math.fround(1.62);
  eq([previous.phase,previous.game.phase,previous.fit.body.lift,previous.fit.body.hideEye,previous.veil.dark],
    ['night','free',0,null,0]);
  eq([end.phase,end.game.phase,end.player.hidden,next.i,next.catch.steps],['caught','entering',null,end.i+1,1]);
  const span=v.log.slice(end.i,-4);
  eq(span.map(r=>r.catch.steps),[0,...p.ages.slice(0,-4)]);
  eq(span.slice(0,23).map(r=>r.catch.steps),Array.from({length:23},(_,i)=>i));
  for(const r of span){
    const age=r.clock-end.clock,want=stock?Math.max(0,1-age/ticks):0;
    eq([r.caught.who,r.catch.steps,r.game.steps,r.fit.body.dark,r.fit.body.hideEye,r.fit.body.lift,r.head.y],
      ['statue',age,p.last,0,stock?1.62:null,x,level],p.mode+' body +'+age);
    eq([round(r.veil.cut),round(r.veil.dark),r.hide.on,r.catch.who],
      [round(want),round(r.caught.black?1:want),false,0],p.mode+' protection +'+age);
    if(age<=22)eq([r.controls.n,r.caught.black],[1,false]);
  }
  const [show,wait]=v.log.slice(-4);
  eq([show.fit.body.lift,show.fit.body.hideEye,round(show.veil.cut),wait.veil.cut],
     [0,null,round(stock?1:1-show.controls.n/ticks),0]);
}

export async function replay(v,p,e,expected){
  eq(v.mode,p.mode);
  const m=base(p.mode),stock=m!==p.mode;
  eq([expected.game,expected.manifest],stock?[prior,before]:[game,manifest]);
  if(m==='probe')return probe(v,p,e,expected);
  eq([p.watchShrine,p.trackedTurn,sha(p.code)],[true,true,p.program]);
  const next=v.log[v.interruption.i+1];
  const rec=await verifyVisit({...v,mode:m},{...p,mode:m},e,expected,(...args)=>
    course(...args,next,(...a)=>crossing(v,p,...a,stock)));
  eq([rec.steps,rec.next],[ends[m],[2,1181,15]]);
  return rec;
}

export function paired(visits){
  eq(Object.keys(visits),order);
  const branch=fn=>branches({probe:visits.probe,...Object.fromEntries(names.map(m=>[m,visits[fn(m)]]))});
  const path=branch(m=>m);eq(branch(old),path);
  const pairs=names.map(m=>{
    const a=visits[old(m)],b=visits[m],key=(v,k)=>hash(v[k]);
    eq([a.summary.game,b.summary.game],[prior,game]);
    for(const k of ['card','version','program','commands','query','eye','beats','nextBeats','first','final','cameras'])
      eq(key(a,k),key(b,k),m+' '+k);
    eq([a.log.length,a.shots.length],[b.log.length,b.shots.length]);
    const stable=r=>[r.controls,r.i,r.game,r.t,r.seed,r.player,r.actors,r.nightClock,r.reports,r.alerts,
      r.recorder,r.signal,r.tabletWords,r.prompt,r.pulses,r.caught,r.light,r.closing,r.title,r.screen,
      r.summaryLine,r.result,r.head.yaw,r.head.pitch,r.head.roll,r.rig.yaw,r.rig.x,r.rig.z,r.phase,r.last,r.cur];
    const trace=v=>hash(v.log.map(stable)),inputs=trace(a);eq(inputs,trace(b),m+' player and rules');
    const intact=(v,r)=>!dense(m)||r.i<v.interruption.i||r.i>=v.log.length-3;
    const clean=v=>hash(v.log.filter(r=>intact(v,r)).map(r=>[r.head,r.fit,r.rig,r.grasp,r.veil,r.catch,r.hide]));
    eq(clean(a),clean(b),m+' unaffected head, hand and fades');
    const changed=[];
    for(const [i,x] of a.shots.entries()){
      const y=b.shots[i];
      eq([x.step,x.age,x.index],[y.step,y.age,y.index]);
      const equal=hash(x.frames.map(f=>f.rgb))===hash(y.frames.map(f=>f.rgb));
      if(!equal)changed.push([x.step,x.age??0]);
      if(intact(a,a.log[x.index])||a.log[x.index].caught?.black)assert(equal,m+' outside contact '+x.index);
    }
    if(dense(m))eq(changed[0],[ends[m],0]);else eq(changed,[]);
    return {m,inputs,stable:clean(a),changed};
  });
  return {path,pairs};
}
