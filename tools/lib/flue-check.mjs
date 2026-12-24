// R671. Compare what the browser actually played with a second physical
// walk from the title. The latter knows neither the captures nor the
// hunter's route. Its grip uses the installed moving breaker, not a box.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,rules,world,sim} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay,replay as approach} from './lattice-check.mjs';
import {lever,camera} from './fuse-check.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {plant} from './trolley-pass-play.mjs';
import {edge} from './trolley-cover.mjs';
import {release,pause,join} from './flue-route.mjs';
import {order,managed,controls,contact,expectedFeeds,tablet} from './flue-live.mjs';
const eq=assert.deepStrictEqual;
const near=(x,y,d,id)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=d,id+': '+x+' vs '+y);
const alive={wait:true,check:true};
const outcomes={sprint:'travel',lit:'getting in',miss:'idle'};

function pull(v,p){
  if(p.mode==='sprint')return null;
  const at=k=>v.log.find(x=>x.game.steps===k);
  const grab=p.mode!=='miss',ready=at(7344);
  eq([ready.game.focus,ready.cur.code,ready.cur.kind,ready.cur.mode,ready.cur.open,
    ready.cur.held,ready.cur.need,ready.cur.rest,ready.pulses],
    [{kind:'hide',i:6},'H7','soft','in',true,false,edge.need,edge.rest,2]);
  const slide=[];
  for(const [i,mm] of [0,20,40,60,80,100,120,140,160,180,199,201].entries()){
    const r=at(7345+i),f=r.cur,used=grab&&mm===201;
    const d=grab?Math.min(.2,mm/1000):0;
    eq([f.code,f.open,f.held,f.spent,r.pulses,r.intent.use,r.game.phase],
      ['H7',true,grab,used,2+Number(used),used,'free']);
    for(const [j,x] of edge.rest.entries()){
      near(r.hand[j],x+edge.way[j]*mm/1000,1e-6,'left hand '+mm);
      near(f.handle[j],x+edge.way[j]*d,1e-6,'edge '+mm);
    }
    near(f.d,d,1e-6,'draw '+mm);
    slide.push([r.game.steps,mm,f.d,f.spent,r.pulses]);
  }
  eq([at(7357).cur.held,at(7366).game.phase],[false,grab?'entering':'free']);
  if(alive[p.mode])eq([at(7441).game.phase,at(7441).hide.i,at(8041).game.phase],['hidden',6,'hidden']);
  return {samples:slide.length,decisive:slide.slice(-2),all:hash(slide)};
}

// Sight uses the previous Lamplighter position, before it advances.
// Contact is resolved after the advance. Do not use the post-step
// distance in the 4.5 m test, or count a lamp pixel as a rules sighting.
function sight(v,p){
  const {lampR,seeTablet,seeFlash,glow}=rules.lamp;
  eq([lampR,seeTablet,seeFlash,glow],[4.5,14,30,8]);
  const track=[],changes=[];
  for(const [i,b] of v.beats.entries()){
    const w=b.witness;
    if(w.t<116.75)continue;
    const prev=v.beats[i-1].witness,{flash,tablet:screen}=b.input;
    // During entry the rules stop the feet on the approach node. In
    // free motion use the actual foot position, not its nearest cell.
    const atDoor=w.hidden>=0||w.entering>0;
    const x=atDoor?world.X[w.guardNode]:b.input.x,z=atDoor?world.Y[w.guardNode]:b.input.y;
    const distance=Math.hypot(prev.at[0]-x,prev.at[1]-z);
    near(Math.hypot(w.at[0]-x,w.at[1]-z),w.direct,2**-37,p.mode+' rule point '+w.t);
    const clear=sim.los(prev.node,w.guardNode);
    eq(w.knows,-1);
    if(w.hidden<0&&!flash)
      eq(w.sees,!!(clear&&distance<=(screen?seeTablet:lampR)),p.mode+' sight '+w.t);
    const item=[w.t,w.mode,w.sees,flash,screen,clear,distance,w.direct,w.dist];
    if(!track.length||prev.mode!==w.mode||prev.sees!==w.sees)changes.push(item);
    track.push(item);
  }
  const end=track.at(-1);
  const chase=changes.filter(x=>x[2]).map(x=>x[0]);
  eq(chase,[116.75,...({sprint:[119.25],wait:[118.75],check:[118.25],lit:[],miss:[118.25,124.75]})[p.mode]]);
  if(alive[p.mode])eq([end[0],end[1],end[2]],[134,'patrol',false]);
  return {changes,end,trace:hash(track)};
}

export async function replay(v,p,e,expected){
  if(p.mode==='probe')return approach(v,p,e,expected);
  const stats=observe(v,p,expected),{log,beats,interruption:hit}=v;
  const ref=await traceLever(e.api,p,plant),s=ref.summary,m=p.mode,last=log.at(-1);
  eq([p.seed,p.cover,p.next,p.hand,p.last,p.cut,hz,per,dt],
    [12,'H20','H7','left',contact[m]??8041,308,60,15,.25]);
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length,s.offer,beats.length],
    [last.t,p.last,p.commands,beats.length,p.rows.length-2,4379,Math.ceil(p.last/per)]);
  const {clipped,errors,events,orders,motions}=matchPlay(v,p,ref);
  const take=m!=='sprint'&&m!=='miss';
  eq(s.changes,[[4441,74,'entering'],[4516,75.25,'hidden'],[5851,97.5,'exiting'],[5896,98.25,'free'],
    ...take?[[7366,122.75,'entering']]:[],...alive[m]?[[7441,124,'hidden']]:[]]);
  eq(orders,[[4440,74,19],...take?[[7365,122.75,6]]:[]]);
  eq(s.uses.filter(x=>x[0]>release),take?[[7356,'free']]:[]);
  const main=events.filter(x=>x.type!=='aware'&&x.t>=87).map(x=>[x.t,x.type,x.who??x.job??x.hide??null]);
  eq(main,[[98.25,'unhide',null],[116.75,'fixed','J1'],[116.75,'hunt','lamp'],
    ...hit?[[ (p.last-1)/hz,'caught','lamp']]:[[124,'hide','H7'],[130.25,'giveup','lamp']]]);
  const path=[];
  for(const [k,x,z] of p.legs){
    if(k>p.last)break;
    const g=log.find(q=>q.game.steps===k).game;
    near(g.x,x,1e-5,m+' east '+k);near(g.z,z,1e-5,m+' south '+k);
    eq(g.pace,'run');path.push([k,g.x,g.z]);
  }
  eq(path.map(x=>x[0]),m==='sprint'?[7113,7171]:[7190,7248,7303,7326]);
  for(const r of log.slice(p.cut,p.rows.length)){
    const k=r.game.steps;
    eq([r.game.torch,r.game.tablet],[m==='lit'||k<7074,tablet(p,k)],m+' controls '+k);
    if(k>p.depart&&k<=p.legs.at(-1)[0])eq(r.game.pace,'run',m+' run '+k);
  }
  if(hit){
    eq([hit.step,hit.t,hit.result.caughtBy,s.result.catchWhile,last.catch.steps,last.caught.black],
      [contact[m],(p.last-1)/hz,'lamp',outcomes[m],85,true]);
    eq(log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],key);
    for(const r of log.slice(hit.i))
      eq([r.game.steps,r.t,r.rule,r.result,r.reports],[hit.step,hit.t,last.rule,hit.result,last.reports]);
  }else{
    eq([s.result,last.phase,last.player.room,last.hide.i,last.game.tablet,last.game.torch],
      [null,'night','plant',6,false,false]);
    eq(events.find(x=>x.type==='hide'&&x.hide==='H7').forced,true);
  }
  const cabinet=lever(v,p,ref,{repair:true,through:release});
  const shutter=camera(v,p,{feedSteps:expectedFeeds,raised:tablet,clearAt:7006});
  return {...stats,callbacks:beats.length,through:s.t,body:s.body,sim:s.rules,actual:hash(beats),
    main,orders,motions,clipped,errors,path,slide:pull(v,p),sight:sight(v,p),shutter,cabinet};
}

export function pairs(visits){
  const {sprint,wait,check,lit,miss}=visits;
  const list=Object.fromEntries(order.slice(1).map(m=>[m,managed(m)])),input=controls(list);
  const {through,offset,run}=input;
  const pos=r=>[r.game.x,r.game.z,r.game.yaw,r.game.pace];
  const along=(v,i,n)=>v.log.slice(i,i+n).map(pos);
  // The early start also levels the head on the run. Quaternion
  // readback at a different pitch can change the last bits of yaw,
  // even with identical sticks. Retain the measured drift separately.
  const drift={metres:0,degrees:0};
  for(let j=0;j<run;j++){
    const a=sprint.log[through+j],b=check.log[offset+j];
    const move=r=>[r.controls.n,r.controls.left.axes,r.controls.right.axes,
      r.controls.left.buttons[3],r.game.pace];
    eq(move(a),move(b),'run packet '+j);
    eq(b.game.steps-a.game.steps,pause);
    drift.metres=Math.max(drift.metres,Math.hypot(a.game.x-b.game.x,a.game.z-b.game.z));
    drift.degrees=Math.max(drift.degrees,Math.abs(a.game.yaw-b.game.yaw));
  }
  assert(drift.metres<1e-7&&drift.degrees<1e-5);
  const same=[];
  for(const [v,first] of [[sprint,7044],[wait,7089],[lit,7074],[miss,7345]]){
    const common=v.beats.filter(b=>b.step<first);
    eq(common,check.beats.slice(0,common.length),v.mode+' before split');
    const frames=[];
    for(const s of v.shots.filter(s=>!s.age&&s.step<first)){
      const t=check.shots.find(t=>t.step===s.step);
      if(t){eq(s.frames[0].rgb,t.frames[0].rgb);frames.push(s.step);}
    }
    assert(frames.includes(release));same.push([v.mode,common.length,frames]);
    if(v!==sprint){
      const path=v.log.slice(2,list[v.mode].rows.length).filter(r=>v!==miss||r.game.steps<7366);
      eq(path.map(pos),along(check,2,path.length));
    }
  }
  const exposed=[];
  for(const [i,b] of check.beats.entries()){
    const a=wait.beats[i];
    if(b.witness.sees!==a.witness.sees)
      exposed.push([b.witness.t,b.input.tablet,a.input.tablet,b.witness.sees,a.witness.sees]);
  }
  eq(exposed,[[118.25,true,false,true,false],[118.5,true,false,true,false]]);
  eq([check.log[offset].game.steps,sprint.log[through].game.steps],[join+1,join+1-pause]);
  return {input,same,exposed,drift};
}
