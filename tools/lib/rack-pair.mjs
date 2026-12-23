// R642. Compare both emulated eyes on identical renderers and identical
// controller paths. Counts are pixels of difference, not areas of the model.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readVR,checkTicks} from './rack-live.mjs';
import {geometry,pose,sweep} from './rack-sweep.mjs';
import {eyes} from './shield-pair.mjs';
import {sha,hash,per,hz,rules} from './listener-walk.mjs';
import {stock} from './rack-build.mjs';
import {game} from './rack-id.mjs';
import {returned} from './rack-stage.mjs';
const eq=assert.deepStrictEqual;
const near=(a,b,eps=1e-5)=>assert(Math.abs(a-b)<eps,a+' vs '+b);
const by=(list,key)=>list.find(o=>o.k===key);
export function eyeHashes(data){
  eq(data.length,1280*640*3);
  return [0,1].map(e=>sha(Buffer.concat(Array.from({length:640},(_,y)=>{
    const x=3*(y*1280+e*640);return data.subarray(x,x+640*3);
  }))));
}
function difference(a,b){
  eq([a.length,b.length],[640*1280*3,640*1280*3]);
  return [0,1].map(e=>{
    let count=0,over9=0,left=640,top=640,right=-1,bottom=-1;
    for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const i=3*(y*1280+e*640+x);
      const d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
      if(!d)continue;
      count++;over9+=Number(d>9);
      left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
    }
    return {count,over9,bounds:count?[left,top,right,bottom]:null};
  });
}

// Check every quarter-second callback. Body step 1 runs *after* callback
// zero; at the other end of a catch the rules stop before the XR clock.
export function hearing(v,p){
  const {hit,step,enter,caught}=p,B=v.beats;
  eq([per,hz,rules.hand.bump,rules.noise.wing,rules.listener.memory,rules.listener.touch],[15,60,.45,40,2.5,.8]);
  for(const [i,b] of B.entries()){
    const terminal=caught&&i*per===3015;
    eq([b.k,b.t,b.step,b.trigger,b.open,b.held],[i*per,i*per/hz,i+Number(!terminal),.45,1,-1]);
    eq(b.hidden,enter&&b.t>=44.5?11:-1);
    eq(b.mode,b.t<30?'dormant':!hit||b.t<41||b.t>=56?'patrol':b.t<46?'hunt':'search');
    eq(b.phase,!enter||b.t<43.5?'free':b.t<44.75?'entering':'hidden');
    near(b.physical,Math.hypot(b.at[0]-b.guard[0],b.at[1]-b.guard[1]),1e-8);
  }
  const bumps=B.filter(b=>b.bumps.length).map(b=>[b.t,b.bumps]);
  const sounds=B.flatMap(b=>b.sounds.filter(s=>s.thing).map(s=>[b.t,s.what,s.kind,s.thing,s.x,s.z]));
  eq(bumps,hit?[[41,[14]]]:[]);eq(sounds,hit?[[41,'knocked','clang','N15',10.7,24.3]]:[]);
  const x=by(B,2460),after=by(B,3000),walk=by(B,3015);
  const events=name=>B.flatMap(b=>b.events.filter(s=>s.type===name).map(s=>[b.t,s]));
  const triggers=x.signal.map(s=>[s.r,s.node,s.what??'impact']);
  eq(triggers.filter(t=>t[2]==='impact'),hit?[[40,4710,'impact']]:[]);
  eq(events('hunt').map(([t,s])=>[t,s.who]),hit?[[41,'listener']]:[]);
  if(p.inspection){
    eq([events('caught'),events('hide'),B.at(-1).t],[[],[],42.75]);
    return {bumps,sounds,triggers,last:B.at(-1).t};
  }
  eq(events('hide').map(([t,s])=>[t,s.hide,s.forced]),enter?[[44.5,'H12',hit]]:[]);
  eq(events('caught').map(([t,s])=>[t,s.who]),caught?[[50.25,'listener']]:[]);
  if(hit)eq([x.target,x.heard,x.loud,after.heard,walk.heard],[4710,41,true,42.5,caught?50.25:42.5]);
  eq(B.at(-1).t,caught?50.25:69.5);
  const delta=walk.guard.map((x,j)=>x-after.guard[j]);
  near(delta[0],step&&!enter?-.2:0);near(delta[1],0);
  if(step&&!enter)eq(walk.pace,'walk');
  const nearest=B.filter(b=>b.t>=41).reduce((a,b)=>a.physical<=b.physical?a:b);
  if(hit&&!step){eq(nearest.t,50.75);near(nearest.physical,enter?2.05:.060093);}
  const changes=B.filter((q,i)=>!i||['mode','phase','hidden'].some(k=>q[k]!==B[i-1][k]))
    .map(q=>[q.t,q.mode,q.phase,q.hidden]);
  return {bumps,sounds,triggers,changes,nearest:[nearest.t,nearest.physical],impact:[x.target,x.distance],
    delta,feet:[after.heard,walk.heard,walk.pace,walk.physical],last:B.at(-1).t,catch:events('caught')};
}
export function route(v,p){
  const {hit,step,enter,caught,labels:L}=p;
  const at=k=>by(v.log,k),b=k=>v.ticks[k-1];
  const d=Math.hypot(b(2463).at[0]-10.7,b(2463).at[1]-24.3);
  near(d,hit?.4:.5);eq(d<rules.hand.bump,hit);
  if(p.inspection){
    const off=at(2565).now,on=at(2571).now;
    eq([off.at,on.at],[b(2490).at,b(2490).at]);
    eq([off.torch,on.torch,off.pace,on.pace],[false,true,'still','still']);
    eq(off.copy,on.copy);eq(off.parts,on.parts);eq([off.yaw,off.pitch],[on.yaw,on.pitch]);
    eq(at(2566).controls.right.buttons[0],1);eq(at(2571).controls.right.buttons[0],0);
    return {d,stop:off.at,glance:[off.yaw,off.pitch]};
  }
  for(const k of [2431,2458,2461,2470,2485,2490,L.tentRow])eq(b(k).pace,'run');
  const events=v.ticks.filter((q,i)=>!i||q.phase!==v.ticks[i-1].phase).map(q=>[q.k,q.phase]);
  eq(events,enter?[[1,'free'],[2596,'entering'],[2671,'hidden']]:[[1,'free']]);
  for(const [i,t] of v.ticks.slice(3000,3006).entries()){
    near(t.at[0]-b(3000).at[0],step&&!enter?-(i+1)/30:0);
    near(t.at[1],b(3000).at[1]);
  }
  const marks=[];
  for(const [name,mm,held,spent] of [['take1',0,true,false],['short',180,true,false],['letShort',172,false,false],
    ['take2',0,true,false],['under',199,true,false],['pull',enter?200:199,true,enter]]){
    const k=L[name],r=at(k),g=r.grip;
    eq([r.now.phase,g.code,g.mode,g.kind,g.rest,g.way,g.need,Math.round(g.d*1000),g.held,g.spent,r.pulses],
      ['free','H12','in','soft',[13,1.05,28],[0,0,-1],.2,mm,held,spent,+spent]);
    const travel=g.rest[2]-r.hand[2];
    if(held)near(travel,name==='pull'&&enter?.201:mm/1000);
    marks.push([k,name,travel,g.d,r.pulses]);
  }
  eq(at(L.pull).pulses,+enter);
  if(enter)eq([at(L.pull).last.code,at(2671).now.inside],['H12',11]);
  if(caught){
    eq([v.interruption.step,v.interruption.t,v.interruption.result.caughtBy],[3016,50.25,'listener']);
    eq(v.shots.filter(q=>q.step>=3016).map(s=>s.frames[0].catch.steps),[0,12,36,85]);
  }else{
    eq([v.final.phase,v.final.result,v.log.at(-1).pulses],['night',null,+enter]);
    eq(v.final.player.hidden,enter?'H12':null);
  }
  return {d,marks,events};
}
// The old copy and the rack each have an exact shape, home, transform,
// material list and mesh count. Compare everything else without tolerance,
// including other props and the flash beam. No edit to either source log.
function poses(v,p,trial){
  const whole=[],draw=[];
  const normalized=v.log.map(({draws,now,...row})=>{
    const {canvas,other,skipped,...audit}=draws;
    eq([draws.error,row.views],[0,2]);if(draws.omit)eq(draws.canvas,0);
    draw.push([row.k,canvas,other,skipped]);
    if(!now)return {...row,draws:audit};
    const down=p.hit&&now.k>2460;
    whole.push(pose(now,trial,down));
    const {parts,copy,item:{tall,...item},...state}=now;
    return {...row,draws:audit,now:{...state,item}};
  });
  return {normalized,draw:hash(draw),mesh:hash(whole)};
}
export function checkOne(v,p,trial=true){
  const {normalized,mesh,draw}=poses(v,p,trial);
  return {body:checkTicks(v,p),heard:hearing(v,p),route:route(v,p),events:hash(v.beats),
    names:hash(normalized),draw,mesh};
}
export async function verifyPair(a,b,mode,hardware=false){
  const {v,p}=b,u=a.v;eq([p.mode,a.p.mode],[mode,mode]);
  eq(u.summary,stock);eq(v.summary.game,game);
  eq([u.card,u.version,u.query,u.first,u.final,u.interruption,u.commands],
    [v.card,v.version,v.query,v.first,v.final,v.interruption,v.commands]);
  eq([u.device,v.device],['Meta Quest 3','Meta Quest 3']);
  eq([u.ticks.length,u.beats.length,u.log.length],[v.ticks.length,v.beats.length,v.log.length]);
  eq(u.ticks,v.ticks);eq(u.beats,v.beats);
  assert(hardware?/NVIDIA.+T4/.test(v.card):/SwiftShader/.test(v.card));
  const old=poses(u,p,false),now=poses(v,p,true);
  eq(old.normalized.length,now.normalized.length);
  for(const [i,q] of old.normalized.entries())eq(q,now.normalized[i],mode+' packet '+i+' at '+q.k);
  eq(checkTicks(u,p),checkTicks(v,p));
  const stats={base:a.visit,trial:b.visit,packets:v.log.length,observed:v.ticks.length,callbacks:v.beats.length,
    controls:v.commands,source:p.source,expanded:p.expanded,...checkOne(v,p),previous:[old.mesh,old.draw],
    changed:[],same:[],compared:{}};
  eq(v.shots.map(q=>q.step),u.shots.map(q=>q.step));
  for(const [i,s] of v.shots.entries()){
    const k=s.step,t=u.shots[i],x=t.frames[0],y=s.frames[0];
    const reduced=({gl,image,eyes,rgb,draws,...other})=>other;
    eq(reduced(x),reduced(y));
    let same;
    if(hardware){
      same=x.eyes.map((digest,j)=>digest===y.eyes[j]);
      eq(x.rgb===y.rgb,same.every(Boolean));eq(x.image.webp===y.image.webp,same.every(Boolean));
    }
    if(!hardware||returned('base',mode,k)&&returned('trial',mode,k)){
      const before=await eyes(a.dir,t),after=await eyes(b.dir,s);
      const dif=stats.compared[k]=difference(before,after);
      const check=dif.map(d=>d.count===0);
      if(same)eq(check,same);same=check;
      if(k===2442)assert(dif.every(d=>d.over9>0),'missing change in the run');
      if(p.inspection&&k===2571)assert(dif.every(d=>d.over9>0),'missing change in the light');
    }
    assert(same);
    if(same.every(Boolean))stats.same.push(k);
    else stats.changed.push([k,...same.map(q=>!q)]);
  }
  return stats;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...rest]=process.argv.slice(2);eq(rest,[]);
  const trial=JSON.parse(read(join(dir,'trial489.package'))),mode='knock199back';
  const b=readVR(join(dir,'rack489-trial-'+mode),mode,trial);
  const {table,seal}=await geometry(join(dir,'trial489'));
  const travel=sweep(table,b.v,b.p);
  console.log('Margins',JSON.stringify(travel));
  const detail=checkOne(b.v,b.p);
  assert(travel.results.every(seg=>Object.values(seg.distances).every(x=>x>0)));
  console.log('Software evidence',JSON.stringify(detail));
  console.log('Software PASS',hash({detail,seal,travel}),b.visit);
}
