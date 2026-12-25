// R688. Compare delivered input and sight, not just the four endings.
// All metrics refer to the running game except the explicit 5 mm control.
// node tools/lib/crossing-check.mjs [recording] [R687] [R686]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,rules,per,dt,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {clockText} from '../../src/game/session.js';
import {feeds} from './tablet-motion-pixels.mjs';
import {entry,witness} from './diorama-check.mjs';
import {current,candidate} from './sill-build.mjs';
import {control,open as original} from './sill-run.mjs';
import {audit as precedent} from './sill-check.mjs';
import {order,from,ordinal,contacts,caughtAt,isolate,code,windows,exposures} from './crossing-route.mjs';
import {schedule,plans} from './crossing-live.mjs';
import {play,physical,chase,landmarks,keySteps,shortPress} from './crossing-play.mjs';
import {keypad} from './crossing-panel.mjs';
import {open} from './crossing-run.mjs';

const eq=assert.deepStrictEqual;
export const programs='5b04234674089b16f433b07fe5816a6b46660c7ac92115024d39cfbae7e3c7f8';
const box=map.hides[10];
const eventsOf=v=>v.beats.flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.who??e.job??e.hide??null]));
const frame=(v,k)=>v.log.find(r=>r.game.steps===k);

// Do not infer a tablet check from a button press alone. Account for
// the full closing animation and the frame at which the lens refreshed.
export function tablet(v,p){
  return readTablet(v,windows(p.mode),exposures(p),
    k=>k<6706?'Broken: Motion sensor (Armour hall)':'Nothing broken right now.');
}
export function readTablet(v,pairs,expected,notice,passes=null,photographed=null){
  const on=k=>pairs.some(([a,b])=>k>=a&&k<b);
  const active=v.log.filter(r=>r.phase!=='caught'),shots=new Map(v.shots.map(s=>[s.index,s]));
  const times=feeds({...v,log:active,cams:v.cameras},passes),strips=[];
  eq(times,expected);
  let up=0,rows=null;
  for(const r of v.log.slice(2)){
    const k=r.game.steps,s=shots.get(r.i),show=on(k),id=v.mode+' tablet '+k;
    eq(r.game.tablet,show,id);
    for(let j=0;j<r.controls.n;j++){
      up+=((show?1:0)-up)*.25;
      if(!show&&up<.01)up=0;
    }
    eq(r.tablet,up>0,id+' raised');
    if(show){
      const clock=clockText(r.t,rules.night);
      rows=[clock+'    Camera 1 of 9: Lobby',notice(k)];
      eq([r.onGlove,r.game.cam,r.tabletWords.lines,r.tabletWords.noPicture],[true,0,rows,null],id+' LCD');
    }else eq(r.tabletWords,null,id);
    if(!s)continue;
    const lens=times.filter(t=>t<=k).length-1;
    eq([s.draw.camera,s.draw.drawn,s.draw.strip],[lens,up>0,up>0?rows:[]],id+' drawn');
    const held=s.frames[1],again=s.frames.at(-1);
    eq([held.copy,again.copy,held.rgb,again.rgb],['live','live',s.frames[0].rgb,s.frames[0].rgb],id+' redraw');
    if(show)strips.push([k,r.t,lens,rows]);
  }
  // A later leg may photograph only the new alert. Still require every
  // camera exposure and check the full LCD state at every packet above.
  const ends=pairs.map(([,b])=>b-1);
  if(photographed!==null){
    assert(photographed.length>0);
    eq(photographed,ends.filter(k=>photographed.includes(k)));
  }
  eq(strips.map(x=>x[0]),photographed??ends);
  return {times,strips,images:hash(v.cameras.map(c=>[c.step,c.hash,c.lit]))};
}

// The game updates a fault on the rules callback. The next body
// presentation reports the new colour, not the old countdown.
export function sensor(v){
  const paid=v.mode!=='quiet',rows=[];
  for(const b of v.beats){
    const t=b.witness.t,live=t>=26.5,fixed=paid&&b.step>=6705;
    const earned=paid?dt*keySteps.filter(k=>k<=b.step).length:0;
    eq([b.jobs,b.progress],live?[[[code,fixed?111.75:-1]],[[code,earned]]]:[[],[]],'work '+t);
    eq(b.sensor.strobe,live&&!fixed,'strobe '+t);
    eq([b.sensor.box,b.sensor.tent],[0,1],'sentry box and campaign tent '+t);
    rows.push([t,b.sensor,b.input.fix,earned]);
  }
  eq(v.beats.filter(b=>b.input.fix>=0).map(b=>[b.step,b.input.fix]),paid?keySteps.map(k=>[k,0]):[]);
  const alerts=eventsOf(v).filter(e=>['break','fixed'].includes(e[1]));
  eq(alerts,[[26.5,'break',code],...paid?[[111.75,'fixed',code]]:[]]);
  return {calls:rows.length,alerts,trace:hash(rows)};
}

function ending(v,p,ref){
  const hit=v.interruption,last=v.log.at(-1),s=ref.summary,k=p.mode;
  if(hit){
    eq([hit.step,hit.t,hit.result.caughtBy,s.result.catchWhile,last.catch.steps,last.caught.black],
      [contacts[k],caughtAt[k],'statue',k==='quiet'?'travel':'idle',85,true]);
    for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],key);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const r of v.log.slice(hit.i))eq([r.game.steps,r.t,r.rule,r.result,r.reports],
      [hit.step,hit.t,last.rule,hit.result,last.reports]);
  }else eq([k,last.phase,last.game.phase,last.t,last.rule,s.result],['clear','night','free',121,485,null]);
  const here=frame(v,7034);
  if(k==='clear'||k==='again'){
    eq([here.game.focus,here.game.phase,here.game.hidden,here.game.torch],
      [{kind:'hide',i:10},'free',-1,false]);
    assert(here.prompt?.includes(box.blocked));
    assert(Math.hypot(here.game.x-box.ex,here.game.z-box.ey)<.021);
  }
  return {step:p.last,t:last.t,phase:last.phase,caught:s.result?.catchWhile??null,
    at:[last.game.x,last.game.z],box:here?.prompt??null,black:last.caught?.black??false};
}

export function one(v,p,ref,site){
  const run=observe(v,p,current),net=network(v,site);
  const match=matchPlay(v,{...p,points:landmarks(v.mode)},ref,t=>t>=rules.wakes[0]?['statue']:[]);
  eq(match.motions,[[0,'dormant']]);
  eq(match.orders,[[4200,70,15]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[5295]);
  eq([v.beats.length,ref.summary.calls,ref.frames.length],[Math.ceil(p.last/per),v.beats.length,p.rows.length-2]);
  const actors=witness(v,ref),hide=entry(v.beats,false),body=physical(ref);
  const pursuit=chase(v.beats,v.mode),fault=sensor(v),lcd=tablet(v,p);
  const panel=keypad(v,p,ref),end=ending(v,p,ref);
  return {...run,net,body,actors,hide,fault,lcd,pursuit,panel,end,errors:match.errors,clipped:match.clipped,
    beats:hash(v.beats),inputs:p.commands,observer:p.program};
}

// Compare observations as well as requests. In particular the player
// must not slow down as a side-effect of merely bringing up the tablet.
function position(r){
  const g=r.game;
  return [g.steps,g.x,g.z,g.yaw,g.pitch,g.pace,g.phase,g.hidden,g.torch,r.t];
}
export function together(result,h16){
  const {quiet,dash,clear,again}=Object.fromEntries(order.map(k=>[k,result[k].v]));
  const id=isolate(),first=h16.v,guard=first.log.map(position);
  eq([guard.length,guard.at(-1)[0]],[ordinal,from]);
  for(const {v} of Object.values(result)){
    eq(v.log.slice(0,ordinal).map(position),guard,v.mode+' starting position');
    eq(v.beats.slice(0,first.beats.length).map(({sensor,...b})=>b),first.beats,v.mode+' first night');
    eq(v.log.slice(0,ordinal).map(r=>r.controls),first.log.map(r=>r.controls));
    const anchor=v.shots.find(s=>s.step===from);
    if(anchor)eq(anchor.frames[0].rgb,first.shots.at(-1).frames[0].rgb,'view on return');
  }
  eq(quiet.log.slice(0,id.same).map(position),dash.log.slice(0,id.same).map(position));
  const choices=[];
  for(const [v,t] of [[dash,91.5],[again,112.5]]){
    const n=v.interruption.i+1,reference=clear.log.slice(0,n),here=v.log.slice(0,n);
    eq(here.map(position),reference.map(position),v.mode+' motion');
    const i=t/dt,prev=v.beats[i-1].witness;
    eq(prev.at,clear.beats[i-1].witness.at);
    const lit=v.beats[i].witness,dark=clear.beats[i].witness;
    eq([lit.guard,lit.guardNode,lit.lit,lit.sees,dark.lit,dark.sees],
      [dark.guard,dark.guardNode,true,true,false,false]);
    const distance=Math.hypot(lit.guard[0]-prev.at[0],lit.guard[1]-prev.at[1]);
    assert(distance>rules.statue.seeDark&&distance<=rules.statue.seeLit);
    choices.push({from:v.mode,t,at:lit.guard,before:prev.at,distance,positions:n,motion:hash(here.map(position))});
  }
  const early=again.beats.filter(b=>b.step<6741);
  eq(early,clear.beats.slice(0,early.length));
  for(const [a,b,n] of [[quiet,dash,5536],[clear,again,5809],[clear,again,6691],[clear,again,6706]]){
    const q=v=>v.shots.find(s=>s.step===n).frames[0];
    eq([q(a).gl,q(a).rgb],[q(b).gl,q(b).rgb],'common sample '+n);
  }
  return {id,positions:hash(guard),beats:hash(first.beats),choices,preCheck:early.length};
}
export async function proof(archive,site,before,log=false){
  const {api}=await engine(),report={};
  const seal=sha(JSON.stringify(plans())+'\n');eq(seal,programs);
  let shallow;
  for(const k of order){
    const p=schedule(k),ref=await play(api,p),{v,visit}=archive.result[k];
    report[k]={visit,...one(v,p,ref,site)};
    if(k==='clear')shallow=await shortPress(api,ref);
    if(log)console.log('Play',k,JSON.stringify(report[k]));
  }
  const paired=together(archive.result,before.result.still);
  const totals=Object.values(report).reduce((a,b)=>a.map((x,i)=>x+
    [b.packets,b.steps,b.body.calls,b.shots,b.frames,b.lcd.times.length,b.net.requests][i]),Array(7).fill(0));
  if(log){console.log('Paired',JSON.stringify(paired));console.log('Miss',JSON.stringify(shallow));}
  return {current,seal,receipt:hash(archive.store),report,paired,shallow,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,base,...more]=process.argv.slice(2);eq(more,[]);
  const h16=await control(base),before=await original(prior,h16),site=await candidate();
  try{
    const controlReport=await precedent(h16,before,site);
    console.log('Diorama',...controlReport.counts,controlReport.after,hash(controlReport));
    const audit=await proof(await open(dir),site,before,true);
    console.log('Crossing',...audit.totals,audit.receipt,hash(audit));
  }finally{site.site.clean();}
}
