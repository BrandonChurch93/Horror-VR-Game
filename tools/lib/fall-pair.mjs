// R641. Compare both emulated eyes on identical renderers and identical
// controller paths. Counts are pixels of difference, not areas of the model.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readVR,checkTicks} from './fall-live.mjs';
import {matrix} from './shield-contact.mjs';
import {eyes} from './shield-pair.mjs';
import {sha,hash,per,hz,rules} from './listener-walk.mjs';
import {stock} from './fall-build.mjs';
import {game} from './fall-id.mjs';
import {returned} from './fall-stage.mjs';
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

// Hearing and hand thresholds have the same meaning as in R636.
function hearing(beats,hit){
  eq([per,hz,rules.hand.bump,rules.noise.next,beats.length],[15,60,.45,25,234]);
  for(const [i,b] of beats.entries()){
    eq([b.k,b.t,b.step,b.trigger,b.open,b.held],[i*per,i*per/hz,i+1,.45,1,-1]);
    eq(b.hidden,b.t>=44.5?10:-1);
    eq(b.mode,b.t<30?'dormant':!hit||b.t<41||b.t>=56.5?'patrol':b.t<46.5?'hunt':'search');
    eq(b.phase,b.t<43.5?'free':b.t<44.75?'entering':'hidden');
  }
  const bumps=beats.filter(q=>q.bumps.length).map(b=>[b.t,b.bumps]);
  const sounds=beats.flatMap(q=>q.sounds.filter(s=>s.thing).map(s=>[q.t,s.what,s.kind,s.thing,s.x,s.z]));
  eq(bumps,hit?[[41,[16]]]:[]);eq(sounds,hit?[[41,'knocked','clang','N17',6.7,14.1]]:[]);
  const x=by(beats,2460),after=by(beats,2565);
  const triggers=x.signal.map(s=>[s.r,s.node,s.what??'impact']);
  eq(triggers,hit?[[25,2705,'impact'],[20,2705,'run']]:[[20,2789,'run']]);
  eq(x.events.filter(s=>s.type==='bump'||s.type==='hunt'),hit?
    [{type:'bump',what:'N17'},{type:'hunt',who:'listener'}]:[]);
  if(hit){
    eq([x.target,x.heard,x.loud,after.target,after.heard],[2705,41,true,2865,42.75]);
    eq(by(beats,2550).target,2866);
    assert(x.distance>20&&x.distance<25);
  }
  const nearest=beats.filter(b=>b.t>=41).reduce((a,b)=>a.physical<=b.physical?a:b);
  if(hit){eq(nearest.t,47);near(nearest.physical,1.05119);}
  const changes=beats.filter((q,i)=>!i||['mode','phase','hidden'].some(k=>q[k]!==beats[i-1][k]))
    .map(q=>[q.t,q.mode,q.phase,q.hidden]);
  return {bumps,sounds,triggers,changes,nearest:[nearest.t,nearest.physical],impact:[x.target,x.distance],feet:[after.heard,after.target]};
}
function route(rows,hit){
  const at=k=>by(rows,k),d=Math.hypot(at(2458).at[0]-6.7,at(2458).at[1]-14.1);
  near(d,hit?.4:8/15);
  eq(d<rules.hand.bump,hit);
  for(const k of [2431,2458,2461,2470,2485,2504,2519,2554])eq(at(k).pace,'run');
  for(const [k,expected] of [[2554,[.9,15.1]],[3510,[.9,13.9]]])at(k).at.forEach((v,i)=>near(v,expected[i]));
  eq([at(1282).torch,at(1313).torch,at(2555).torch,at(3510).inside,at(3510).phase,at(3510).mode],
    [false,true,false,10,'hidden','patrol']);
  return d;
}
function hands(log){
  const before=by(log,2584),after=by(log,2585);
  for(const [i,q] of [before,after].entries()){
    eq([q.grip.code,q.grip.need,q.grip.held,q.grip.spent,q.pulses],['H11',.2,true,!!i,i]);
    near(q.hand[2]-q.grip.rest[2],i?.201:.199);
  }
  eq(after.last.code,'H11');eq(log.at(-1).pulses,1);
  return [before.hand[2]-14.5,after.hand[2]-14.5];
}

function poses(v,hit,current){
  const whole=[];
  const normalized=v.log.map(({draws,now,...row})=>{
    eq([draws.error,row.views],[0,2]);if(draws.omit)eq(draws.canvas,0);
    if(!now)return row;
    const {k,parts,copy:{turn,at,...item},...state}=now;
    const moving=hit&&current&&k>2461&&k<2497;
    const flat=hit&&k>2460&&(!current||k>=2497);
    eq([row.k,state.item.drawn,item.code,item.kind,item.shown,state.item.canThrow,state.item.knock],
      [k,hit&&k>2460?'fallen':'standing','N17','shield',true,false,.45]);
    eq([at[0],at[2],turn[0],turn[1]],[6.7,14.1,79*Math.PI/180,0]);
    eq(parts.map(q=>q.slice(0,3)),[['boards',1,480],['metal',1,2256],['print',1,72],['wood',1,24]]);
    const t=parts[0][3];for(const part of parts)eq(part[3],t);
    if(!moving){
      eq([at[1],turn[2]],flat?[.030041,2.305362]:[0,0]);
      t.forEach((x,i)=>near(x,matrix(flat)[i],1e-6));
    }else{
      assert(turn[2]>0&&turn[2]<2.305362&&at[1]>=-1e-10);
      near(at[1],t[13],1e-7);
    }
    if(k>=2460&&k<=2497)whole.push([k,at[1],turn[2],t]);
    return {...row,now:{k,...state,copy:item}};
  });
  eq(whole.length,38);
  if(current&&hit)for(let i=2;i<whole.length;i++)assert(whole[i][2]>whole[i-1][2]);
  return {normalized,whole};
}
export async function verifyPair(a,b,mode,hardware=false){
  const v=b.v,u=a.v,hit=mode==='knock';
  eq(u.summary,stock);eq(v.summary.game,game);
  eq([u.card,u.version,u.query,u.first,u.final,u.beats,u.commands],[v.card,v.version,v.query,v.first,v.final,v.beats,v.commands]);
  assert(hardware?/NVIDIA.+T4/.test(v.card):/SwiftShader/.test(v.card));
  eq(v.log.length,208);eq([u.device,v.device],['Meta Quest 3','Meta Quest 3']);
  eq(v.beats.length,234);
  const h=hash(v.beats);
  eq(h,hit?'0350a437a2ee204a82f84e76e242a706d9087e1dcefda1c6781790577252fbd9':'3dd47d0845fb7b5b9f217612527377d41153a73e6deedca8a560c092639685fe');
  const old=poses(u,hit,false),cur=poses(v,hit,true);
  eq(old.normalized,cur.normalized);
  const ticks=checkTicks(v,b.p);
  if(hardware){eq(checkTicks(u,a.p),ticks);eq(u.ticks,v.ticks);}
  const stats={base:a.visit,trial:b.visit,packets:v.log.length,observed:v.ticks.length,pairedTicks:hardware,ticks,
    controls:v.commands,events:h,normalized:hash(cur.normalized),oldPose:hash(old.whole),newPose:hash(cur.whole),
    d:route(v.log.slice(3).map(r=>r.now),hit),grip:hands(v.log),hearing:hearing(v.beats,hit),changed:[],same:[],compared:{}};
  eq(v.shots.map(q=>q.step),u.shots.map(q=>q.step));
  for(const [i,s] of v.shots.entries()){
    const k=s.step,t=u.shots[i],x=t.frames[0],y=s.frames[0];
    const change=hit&&k>=2461&&k<2497;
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
      if([2461,2477].includes(k)&&hit)assert(dif.every(d=>d.over9>0),'missing shield change '+k);
    }
    assert(same);
    if(!change)eq(same,[true,true],mode+' unexpected change '+k);
    if(same.every(Boolean))stats.same.push(k);
    else stats.changed.push([k,...same.map(q=>!q)]);
  }
  if(!hit)eq(stats.changed,[]);
  return stats;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...rest]=process.argv.slice(2);eq(rest,[]);
  const trial=JSON.parse(read(join(dir,'trial488.package')));
  const a=readVR(join(dir,'fall488-base-knock'),'knock',stock,{short:true});
  const b=readVR(join(dir,'fall488-trial-knock'),'knock',trial,{short:true,perStep:true});
  const ev=await verifyPair(a,b,'knock');
  console.log('Software evidence',JSON.stringify(ev));console.log('Software PASS',hash(ev),a.visit,b.visit);
}
