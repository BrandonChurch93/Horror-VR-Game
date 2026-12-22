// R565. Two full visits, never a restore of the losing or winning state.
// Check the stationary visit first with tree-xr-dawn-check.mjs.
// node tools/lib/tree-xr-turn-check.mjs PRESS CENTER FIXED
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,dt,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {XR} from '../../src/xr/numbers.js';
import {candidate,network} from './tree-xr-valve-live.mjs';
import {playOffice} from './tree-xr-office.mjs';
import {load} from './tree-xr-dawn-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {pose,callbacks} from './tree-xr-dawn-trace.mjs';
import {eyes,ending,tablet} from './tree-xr-dawn-check.mjs';

const eq=assert.deepEqual,d=Math.PI/180,round=v=>+v.toFixed(6);
const shot=(v,name)=>{const s=v.shots.find(s=>s.label===name);assert(s,name);return s.frames[0].image;};
const close=(x,y,e,id)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=e,id+': '+x+' vs '+y);
const clean=a=>JSON.parse(JSON.stringify(a));
const keep=1006,start=37591,through=37646;
const lastFace=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
const untilTitle=lastFace+Math.round(rules.stage.catch.black*hz);
eq([lastFace,untilTitle],[84,180]);
const basis=(r,origin)=>{
  // Extra diagnostics in press deliberately request two more camera
  // draws than either alternate visit. Keep ALL actual gameplay fields.
  const {count,clock,label,draws,feed,...rest}=r;
  return {at:clock-origin,...rest};
};
export function shared(base,v,p){
  eq([p.keep,p.labels['close-recorder'],p.labels['face-statue']],[keep,start,through]);
  for(const k of ['device','card','version','script','iwer','eye','query','before','first','summary'])eq(v[k],base[k],k);
  const records=[];
  for(let i=0;i<keep;i++){
    const a=v.log[i],b=base.log[i],id='shared '+i;
    const row=basis(a,v.log[2].clock);
    eq(row,basis(b,base.log[2].clock),id);
    eq(a.feed.drawn+(i===keep-1?2:0),b.feed.drawn,id+' feed');
    eq({...a.feed,drawn:b.feed.drawn},b.feed,id+' cost');
    records.push(row);
  }
  const prev=base.beats.filter(b=>b.step<start);
  eq(prev.length,2507);eq(v.beats.slice(0,prev.length),prev);
  eq(shot(v,'restored').rgb,shot(base,'read-recorder').rgb);
  const edge=v.log[953];
  eq([edge.t,round(edge.game.yaw),edge.inside.map(x=>[x.whole,x.across])],
    [616,-52.5,[[false,[.582,1.095]],[false,[.557,1.058]]]]);
  for(const i of [952,954])assert(v.log[i].inside.every(x=>x.whole));
  return {readings:records.length,guard:hash(records),ticks:prev.length,prefix:hash(prev),screen:shot(v,'restored').rgb};
}

// The XR picture uses the interpolated (previous) body pose. The rules
// do not. Verify the world ray in both bases, including the drawn hand,
// so neither a frozen flashlight nor a one-step mismatch can pass.
function facing(r){
  const id='ray '+r.i,{game:g,fit,controls:{right:q},rig,head,torch,intent}=r;
  const yaw=g.yaw,show=yaw+XR.turn.smooth*q.axes[2]/hz;
  const vector=(a,b,s)=>{
    eq(a.length,3);
    a.forEach((v,i)=>close(v,b[i],4e-13,id+' '+s+' '+i));
  };
  eq([r.phase,torch.on,g.torch,intent.flashlight,fit.body.crouched,fit.body.pace],
    ['night',true,true,true,false,'still'],id+' switch');
  close(fit.body.look,yaw,1e-12,id+' body');
  close(rig.yaw,show,1e-12,id+' image');
  close(head.yaw,show,1e-12,id+' viewer');
  vector([rig.x,rig.y,rig.z],[g.x,0,g.z],'rig');
  vector([head.x,head.y,head.z],[g.x,fit.body.eye,g.z],'head');
  eq([q.rot[0],q.rot[2],fit.inRig.right],[0,0,q.pos]);
  const [,z,,w]=pose(q.rot);
  function target(angle){
    const c=Math.cos(angle*d),s=Math.sin(angle*d),[x,y,u]=q.pos;
    const a=-2*w*z,b=2*z*z-1;
    const from=[g.x+c*x+s*u,y,g.z-s*x+c*u],dir=[c*a+s*b,0,-s*a+c*b];
    // src/main.js applyView normalizes the ray for the 10 m target.
    // src/xr/input.js reports the unnormalized controller vector.
    return {from,dir,aim:from.map((v,i)=>v+10*dir[i]/Math.hypot(...dir))};
  }
  const physical=target(yaw),visual=target(show);
  vector(intent.beam.dir,physical.dir,'direction');
  vector(intent.beam.from,physical.from,'origin');
  vector(fit.rightAt,visual.from,'glove');
  vector(torch.pos,visual.from,'flashlight');
  vector(torch.aim,visual.aim,'spot');
  const angle=v=>round(Math.atan2(-v[0],-v[2])/d);
  return [r.i,g.steps,round(yaw),round(show),angle(intent.beam.dir),angle(torch.aim.map((a,i)=>a-torch.pos[i]))];
}

export function packets(v,p,replay){
  const win=p.turn==='center',end=win?1109:1011,finish=win?43186:37621;
  const {log,interruption:hit}=v,{photos,allow,compare,tail}=p.payload;
  const origin=log[2].clock,limit=win?390:untilTitle,stage=win?'dawn':'caught';
  eq([log.length,hit.i,hit.phase,hit.step,hit.t,hit.result,hit.clock],
    [end+1+tail.length,end,stage,finish,win?719.75:627,replay.ref.publicResult,origin+p.timeline[end].k]);
  eq([v.final.result,v.final.phase,v.final.brain,v.final.t,v.final.night],[hit.result,'title',null,hit.t,1]);
  eq([hit.result.win,hit.result.jobsFixed,hit.result.hides,hit.result.bumps],[win,3,1,0]);
  const shots=[],intro=log[0].count,wire=clean(p.rows),rays=[];
  assert(Object.is(p.rows[1002].head[3],-0));
  for(const [i,a] of p.rows.entries())if(i!==1002)eq(wire[i],a,'literal '+i);
  let count=intro,k=-hz;
  for(const [i,r] of log.entries()){
    const late=i>end?tail[i-end-1]:null,id='frame '+p.turn+' '+i;
    const exp=late?{...wire[end],n:finish+late[0]-k}:wire[i];
    const name=late?late[1]:photos[i]??'';
    eq(r.controls,exp,id+' controls');
    assert(Number.isSafeInteger(exp.n)&&exp.n>=(i<3?0:1)&&exp.n<=hz,id);
    k+=exp.n;
    const age=k-finish,stop=age>=0,step=Math.min(finish,Math.max(0,k));
    if(!late)eq(p.timeline[i].k,Math.max(0,k),id+' timeline');
    const phase=i<2||age>=limit?'title':stop?stage:'night';
    eq([r.i,r.label,r.phase,r.clock,r.count,r.game.steps,r.nightSteps,r.asked],
      [late?null:i,name,phase,origin+k,count,step,step,step],id);
    eq([r.pads,r.source,r.present,r.seen,r.tier,r.views,r.wish.hands,r.light],
      [['left','right'],'VR sticks and hands',true,'visible','quest',2,2,'right'],id+' rig');
    const omitted=!late&&!allow.includes(i);
    eq([r.draws.omit,r.draws.canvas>0,r.draws.skipped>0],[omitted,!omitted,omitted],id+' omission');
    if(name){
      assert(!omitted);const n=compare.includes(name)?3:1;
      shots.push([i,name,r.clock,step,n]);count+=n-1;
    }
    count++;
    if(i<2)continue;
    const tick=Math.ceil(step/per);
    eq([r.t,r.rule,r.result],[Math.max(0,tick-1)*dt,tick-Number(stop),stop?hit.result:null],id+' result');
    if(!stop)eq(r.reports,[]);
    else{
      eq(r.reports,log[end].reports);eq(r.reports.length,1);
      const q=r.reports[0];
      eq([q.seed,q.night,q.jobsFixed,q.endT,q.win,q.caughtBy,q.reason],
        [666,1,3,hit.t,win,win?null:'statue',win?'dawn':'caught'],id+' report');
    }
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,0,'statue',+(age/hz).toFixed(3),age>lastFace],id+' catch');
    }else eq([r.catch,r.caught],[null,null],id+' no catch');
    if(i>=keep&&i<=end){
      const a=replay.ref.frames[i-2],b=r.game;
      eq([b.steps,r.t,b.tablet,b.torch,b.pace,b.phase],[a.k,a.t,false,true,'still','free'],id+' pose');
      for(const s of ['x','z']){
        eq(b[s],log[keep-1].game[s],id+' stationary');
        close(b[s],a[s],2**-46,id+' '+s);
      }
      close(b.yaw,a.yaw/d,1e-13,id+' yaw');
      if(!stop)rays.push(facing(r));
      if(win&&i>1016)eq([round(b.yaw),r.controls.right.rot],[-110,[0,0,0,1]]);
    }
  }
  eq(log.at(-1).summaryLine,log.at(-1).reports[0].line);
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),shots);
  eq(k,finish+limit+hz);
  return {origin,first:intro,used:end+1,steps:finish,clocks:log.length,tails:tail.length,
    drawn:allow.length,shots:shots.length,frames:shots.reduce((a,s)=>a+s[4],0),
    held:rawGrips(v,p),report:log.at(-1).summaryLine,views:rays.slice(0,12),samples:rays.length,rayHash:hash(rays)};
}

export function outcomes(v,p,replay){
  const win=p.turn==='center',num=win?2880:2509;
  eq([v.beats.length,replay.ref.beats.length,v.final.step],[num,num,num-1]);
  eq(replay.out.jobs,[['J4',131.75],['J6',324.5],['J11',625]]);
  const proof=callbacks(v,p,replay);
  const view=[],late=v.beats.slice(2507);
  let index=keep;
  for(const [i,b] of late.entries()){
    const j=2507+i,step=j*per,id='after turn '+step;
    while(p.timeline[index].k<step)index++;
    const u=p.rows[index].right.rot,{fx,fy}=b.input,s=b.security;
    eq([b.step,b.witness.t,b.input.flash,b.input.tablet,b.input.fix,b.input.pace],[step,j*dt,true,false,-1,'still'],id);
    const yaw=replay.ref.steps[step-1][2]/d,wrist=2*Math.atan2(u[1],u[3])/d,angle=Math.atan2(-fx,-fy)/d;
    close(angle,yaw+wrist,.00001,id+' direction');
    eq([s.lit,s.beam,!!s.strobe],[win||i===0,true,false],id+' lit');
    // beamOn checks against the position BEFORE the Statue moves.
    // Do not use the post-lunge position as if the beam caused it.
    const [x,z]=v.beats[j-1].security.at,{input:u0}=b;
    const a=x-u0.x,c=z-u0.y,e=Math.hypot(a,c);
    eq(u0.fup,0);assert(u0.fh>0&&u0.fh<u0.ftall[0]&&e>0&&e<rules.flash.range,id);
    const offset=Math.acos((a*fx+c*fy)/e)/d;
    eq(offset<=rules.flash.half,s.lit,id+' cone');
    if(i<4||j===num-1)view.push({t:s.t,yaw:round(yaw),wrist:round(wrist),aim:round(angle),held:s.lit,
      before:round(e),offset:round(offset),range:round(s.range)});
  }
  const all=v.beats.filter(b=>b.security.lit&&b.security.t>=609);
  eq([all.length,all[0].security.t,all.at(-1).security.t],[win?443:71,609.25,win?719.75:626.75]);
  return {view,lit:all.length,ticks:num,digest:proof.digest,events:proof.events,
    result:v.final.result,body:replay.out.body,rules:replay.out.rules};
}

// Feed a corrupted copy of ONE row to a checker already proven to
// accept the intact visit. Never edit a visit, replay or live state.
function controls(base,v,p,replay){
  const rejected=[];
  const change=(visit,k,i,edit)=>{
    const list=visit[k].slice();assert(list[i]);
    const item=structuredClone(list[i]);edit(item);list[i]=item;
    return {...visit,[k]:list};
  };
  function reject(name,run,match){
    assert.throws(run,e=>e.code==='ERR_ASSERTION'&&match.test(e.message),name);
    rejected.push(name);
  }
  reject('first turn input',()=>packets(change(v,'log',keep,r=>{r.controls.right.axes[2]=0;}),p,replay),/1006 controls/);
  reject('beam heading',()=>facing(change(v,'log',keep,r=>{r.intent.beam.dir[0]+=.001;}).log[keep]),/direction/);
  reject('drawn aim',()=>facing(change(v,'log',keep,r=>{r.torch.aim[0]+=.001;}).log[keep]),/spot/);
  reject('wrong light state',()=>callbacks(change(v,'beats',2508,b=>{b.security.lit=!b.security.lit;}),p,replay),/rules 2508 Statue/);
  if(p.turn==='center'){
    const i=base.log.findIndex(r=>r.label==='check-recorder');
    reject('stale camera',()=>tablet(change(base,'log',i,r=>{r.feed.drawn--;})),/first visible feed/);
    reject('false grip',()=>shared(base,change(v,'log',2,r=>{r.pulses++;}),p),/shared 2/);
  }else{
    const i=v.log.findIndex(r=>r.label==='black');
    reject('missing blackout',()=>packets(change(v,'log',i,r=>{r.caught.black=false;}),p,replay),/catch/);
  }
  return rejected;
}

export async function verify(press,center,fixed){
  const {v:base}=load(press,'press'),build=await candidate(),{api}=await engine();
  const both=[],records=[];
  try{
    network(base,build);
    for(const [mode,dir] of [['center',center],['fixed',fixed]]){
      const {v,plan:p,visit,observations}=load(dir,mode),replay=await playOffice(api,p);
      const net=network(v,build),match=shared(base,v,p),timing=packets(v,p,replay),rules=outcomes(v,p,replay);
      if(mode==='center')eq(ending(v).report,ending(base).report);
      const pixels=await eyes(v,p,dir),rejected=controls(base,v,p,replay);
      both.push(v);records.push({mode,visit,observations,program:v.program,commands:v.commands,net,match,timing,rules,pixels,rejected});
    }
  }finally{build.site.clean();}
  eq(records[0].match,records[1].match);
  for(const label of ['edge','restored','lowered'])eq(shot(both[0],label),shot(both[1],label),label);
  eq(records.map(q=>q.rules.lit),[443,71]);
  return records;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [press,center,fixed,...extra]=process.argv.slice(2);eq(extra,[]);assert(press&&center&&fixed);
  const results=await verify(press,center,fixed);
  for(const r of results)console.log(JSON.stringify(r));
  console.log('Verified turns',hash(results));
}
