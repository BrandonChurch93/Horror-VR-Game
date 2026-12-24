// R644. Compare the same input on the same engine. The only permitted
// change is the N15 instance pose during its fall and the resulting draws.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {checkTicks,readVR} from './topple-live.mjs';
import {hearing,route,eyeHashes} from './rack-pair.mjs';
import {eyes} from './shield-pair.mjs';
import {stock} from './topple-build.mjs';
import {game} from './topple-id.mjs';
import {returned} from './topple-stage.mjs';
import {first,stop} from './topple-arc.mjs';
import {verifyPose,lab,clear,evidence} from './topple-sweep.mjs';
import {hash} from './listener-walk.mjs';
export {eyeHashes};
const eq=assert.deepStrictEqual;
const near=(a,b,delta=1e-5)=>assert(Math.abs(a-b)<delta,a+' vs '+b);
const moves=(p,k)=>p.hit&&k>=first&&k<stop;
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

// Only the additional look at the fall (not a hiding or a chase test).
function backing(v,p){
  eq([p.mode,p.last,p.hit,p.caught,v.final.phase],['retreat',2512,true,false,'night']);
  const {beats,ticks}=v,last=ticks.at(-1),start=ticks[2459];
  const knocks=beats.flatMap(b=>b.sounds.filter(s=>s.thing).map(s=>[b.t,s.what,s.kind,s.thing,s.x,s.z]));
  eq(knocks,[[41,'knocked','clang','N15',10.7,24.3]]);
  eq(beats.filter(b=>b.bumps.length).map(b=>[b.t,b.bumps]),[[41,[14]]]);
  const hunt=beats.filter(b=>b.t>=41);
  eq(hunt[0].signal.filter(q=>!q.what).map(q=>[q.r,q.node]),[[40,4710]]);
  eq(hunt.map(b=>[b.t,b.mode,b.hidden]),[41,41.25,41.5,41.75].map(t=>[t,'hunt',-1]));
  eq(v.log.filter(q=>q.k>=2461&&q.controls.right.buttons[0]).map(q=>q.k),[2468]);
  eq(ticks.slice(2460).filter(q=>q.torch).map(q=>q.k),Array.from({length:45},(_,i)=>2468+i));
  for(const s of ticks.slice(2460)){
    eq([s.phase,s.holding,s.hide],['free',-1,-1]);
    assert(s.at[0]<=ticks[s.k-2].at[0]+1e-6);
  }
  near(start.at[0],10.5);near(start.at[1],24.7);
  assert(start.at[0]-last.at[0]>1&&last.torch&&last.pace==='still');
  return {heard:{sounds:knocks,last:beats.at(-1).t},route:{from:start.at,to:last.at,lit:2468}};
}
function poseAudit(v,p,trial){
  const whole=[],draw=[],allowed=[];
  const normalized=v.log.map(q=>{
    const {now,draws,k,...row}=q;
    eq([draws.error,q.views],[0,2]);if(draws.omit)eq(draws.canvas,0);
    draw.push([k,draws.canvas,draws.other,draws.skipped]);
    if(!now)return q;
    eq(now.k,k);whole.push(verifyPose(now,p.hit,trial));
    if(!moves(p,k))return q;
    const {copy:{at,turn,...copy},parts,...rest}=now;
    const {canvas,other,skipped,...audit}=draws;
    allowed.push(k);
    return {...row,k,now:{...rest,copy,parts:parts.map(t=>t.slice(0,3))},draws:audit};
  });
  eq(allowed,p.hit?Array.from({length:stop-first},(_,i)=>first+i):[]);
  return {normalized,draw:hash(draw),mesh:hash(whole)};
}
export function checkOne(v,p,trial=true,audit=poseAudit(v,p,trial)){
  const detail=p.reverse?backing(v,p):{heard:hearing(v,p),route:route(v,p)};
  return {body:checkTicks(v,p),...detail,events:hash(v.beats),names:hash(audit.normalized),draw:audit.draw,mesh:audit.mesh};
}
export async function verifyPair(a,b,mode,hardware=false){
  const {v,p}=b,u=a.v;eq([p.mode,a.p.mode],[mode,mode]);
  eq(u.summary,stock);eq(v.summary.game,game);
  for(const k of ['card','version','query','before','first','final','interruption','commands','program','ticks','beats'])
    eq(u[k],v[k],mode+' '+k);
  eq([u.device,v.device],['Meta Quest 3','Meta Quest 3']);
  assert(hardware?/NVIDIA.+T4/.test(v.card):/SwiftShader/.test(v.card));
  const old=poseAudit(u,p,false),now=poseAudit(v,p,true);
  eq(old.normalized.length,now.normalized.length);
  for(const [i,q] of old.normalized.entries())eq(q,now.normalized[i],mode+' packet '+i+' at '+q.k);
  if(p.hit)assert.notEqual(old.mesh,now.mesh);else eq(old.mesh,now.mesh);
  eq(checkTicks(u,p),checkTicks(v,p));
  const stats={base:a.visit,trial:b.visit,packets:v.log.length,observed:v.ticks.length,callbacks:v.beats.length,
    controls:v.commands,source:p.source,expanded:p.expanded,...checkOne(v,p,true,now),
    previous:[old.mesh,old.draw],changed:[],same:[],compared:{}};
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
    }
    assert(same);
    if(!moves(p,k)){
      eq(same,[true,true],mode+' altered outside fall '+k);
      eq(x.gl,y.gl);
    }
    if(same.every(Boolean))stats.same.push(k);
    else stats.changed.push([k,...same.map(q=>!q)]);
  }
  if(p.reverse)assert(stats.changed.some(([k,l,r])=>k>2468&&l&&r),'both eyes must see motion in the beam');
  return stats;
}
export function local(w,side){
  const mode='knock199back',pin=side==='trial'?JSON.parse(read(join(w,'trial491.package'))):stock;
  const data=readVR(join(w,'topple491-'+side+'-'+mode),mode,pin);
  eq(data.v.summary,pin);return data;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,action,...extra]=process.argv.slice(2);eq(extra,[]);
  const b=local(w,'trial'),a=local(w,'base');
  if(action==='read'){
    for(const r of [a,b])console.log('Readback',r.v.summary.game,r.visit,r.v.shots.length,r.v.ticks.length,
      hash(r.v.beats),r.v.final.phase,r.v.interruption.t,r.v.interruption.result.caughtBy);
  }else{
    eq(action,'compare');
    const result=await verifyPair(a,b,'knock199back');
    console.log('Software evidence',JSON.stringify(result));
    const sweep=clear(await lab(join(w,'trial491')),b.v,b.p,evidence(w,'trialArc').trace);
    console.log('Margins',JSON.stringify(sweep));assert(sweep.pass);
    console.log('Software PASS',hash({result,sweep}),a.visit,b.visit);
  }
}
