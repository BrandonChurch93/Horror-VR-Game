// R706. Second pass on the archived pixels and input, never the game.
// DIORAMA=out/work/diorama532 node tools/lib/breakaway-guard.mjs [rush|beat]
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {endAge} from './daybreak-live.mjs';
import {order} from './breakaway-route.mjs';
import {program,visit} from './breakaway-run.mjs';
import {report,hearing,controller} from './breakaway-check.mjs';
import {inspect,sample,combine} from './breakaway-eyes.mjs';
import {previous} from './latched-run.mjs';

const eq=assert.deepStrictEqual,side=640,groups={},checks=[],counts=[];
sharp.concurrency(1);sharp.cache(false);
const args=process.argv.slice(2),stay=await previous();
const luma=(b,k)=>.2126*b[k]+.7152*b[k+1]+.0722*b[k+2];
// Traverse one four-by-four block at a time. The archived images are
// paired by ROW: the second eye is not the second half of the file.
function scan(a,b,e,spans){
  eq([a.length,b.length],[side*side*6,side*side*6]);
  const mask=new Uint8Array(side*side);
  let projected=0;
  for(const [k,n] of spans){
    assert(Number.isInteger(k)&&Number.isInteger(n)&&k>=0&&n>0&&k+n<=mask.length);
    mask.fill(1,k,k+n);projected+=n;
  }
  eq(mask.reduce((x,y)=>x+y,0),projected);
  let changed=0,strong=0,headStrong=0,blocks=0,total=0,sum=0,nonzero=0,bright=0,peak=0;
  for(let az=0;az<side;az+=4)for(let ax=0;ax<side;ax+=4){
    let left=0,right=0;
    for(let z=az;z<az+4;z++)for(let x=ax;x<ax+4;x++){
      const j=z*side+x,i=3*(j+(z+e)*side),hi=Math.max(a[i],a[i+1],a[i+2]);
      const rgb=a[i]+a[i+1]+a[i+2];
      peak=Math.max(peak,hi);nonzero+=+(hi>0);bright+=+(hi>=128);sum+=rgb;
      left+=luma(a,i);right+=luma(b,i);
      if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
      changed++;
      if(Math.abs(rgb-b[i]-b[i+1]-b[i+2])>9){strong++;headStrong+=mask[j];}
    }
    const d=Math.abs(left-right)/16;
    if(d>12){blocks++;total+=d;}
  }
  const delta=blocks?+(total/blocks).toFixed(1):0;
  return {tone:{mean:+(sum/(3*side*side)).toFixed(6),peak,nonzero,bright},
    stats:[changed,strong,projected,headStrong,blocks,delta,blocks>=12&&delta>=16]};
}
function reject(label,fn){
  assert.throws(fn,e=>e instanceof assert.AssertionError,label);checks.push(label);
}
for(const m of args.length?args:order){
  const p=program(m),data=await visit(m,false,stay),{v,observations,visit:seal}=data;
  const g=groups[m]=inspect(m,data);
  const click=p.free+1,last=p.last,title=endAge[p.phase]+hz;
  let eyes=0,actors=0;
  for(const [j,{b,s,r}] of observations.entries()){
    const q=g.shots[j],base=m+' '+q.k+'+'+q.age;
    eq([q.live,q.phase,q.k,q.age],[sha(b.live),r.phase,r.game.steps,s.age??0]);
    for(const e of [1,0]){
      const raw=scan(b.live,b.pursuer??b.live,e,s.head?.[e]??[]);
      eq(raw.tone,q.tone[e],base+' live '+e);eyes++;
      if(!q.actor)continue;
      const x=q.actor.eyes[e];actors++;
      eq(raw.stats,[x.changed,x.strong,x.projected,x.headStrong,x.blocks,x.delta,x.clears],base+' Listener '+e);
    }
  }
  // Only touch copies, with a successful, unmodified test first.
  const hand=controller(v,p,stay.v),ear=hearing(v,p);
  function packet(label,k,change,age=0){
    const o=observations.find(x=>x.s.step===k&&(x.s.age??0)===age);
    assert(o,label);
    const r=structuredClone(o.r),s=structuredClone(o.s),b={...o.b};
    const copy={...v,log:[...v.log],shots:[...v.shots]};
    copy.log[s.index]=r;copy.shots[v.shots.indexOf(o.s)]=s;
    change({s,r,b});
    reject(m+' '+label,()=>{report(copy,p);sample({r,s,b},p,copy);});
  }
  function input(label,k,change){
    const log=v.log.slice(),i=log.findIndex(r=>r.game.steps===k);
    assert(i>=0);log[i]=structuredClone(log[i]);change(log[i]);
    reject(m+' '+label,()=>controller({...v,log},p,stay.v));
  }
  function rule(label,k,change){
    const beats=v.beats.slice(),i=beats.findIndex(b=>b.step===k);
    assert(i>=0);beats[i]=structuredClone(beats[i]);change(beats[i]);
    reject(m+' '+label,()=>hearing({...v,beats},p));
  }
  packet('skip step',last-1,o=>o.r.game.steps++);
  packet('right eye edited',p.arrival,o=>{o.b.live=Buffer.from(o.b.live);o.b.live[3*side+1]^=1;});
  packet('forced view',p.arrival,o=>o.r.controls.head.splice(3,4,0,0,0,1));
  packet('premature camera stop',p.arrival,o=>o.r.rig.z=o.r.game.z);
  packet('copied left pose',p.arrival,o=>o.s.draw.eyes[1].view=[...o.s.draw.eyes[0].view]);
  packet('wrong actor',last-1,o=>o.s.actor=0);
  packet('graphics error',last-1,o=>o.s.frames[0].draws.error=1);
  packet('changed chain on restart',15,o=>o.r.links[13]+=.1,title+15);
  packet('wrong repair total',last,o=>o.r.result.jobsFixed=2);
  packet('wrong report',last,o=>o.r.summaryLine='Night 1',title);
  packet('held trigger',0,o=>o.r.controls.left.buttons[0]=0,title);
  input('lost left hand',p.exit-3,r=>r.raw[0]+=.05);
  input('short push paid',p.exit-3,r=>r.intent.use=true);
  input('full push ignored',p.exit-2,r=>r.intent.use=false);
  input('running click lost',click,r=>r.controls.left.buttons[3]=0);
  rule('false silence',p.free+14,b=>b.witness.sound=[]);
  rule('silenced last stride',p.arrival+14,b=>b.sounds=b.sounds.filter(e=>e.what!=='steps'));
  rule('wrong hearing',p.free+89,b=>b.witness.cast[2].heard=p.caught?-1:b.witness.t);
  rule('wrong range',last-1,b=>b.witness.cast[2].path+=.1);
  rule('inverted contact',last-1,b=>b.caught=p.caught?null:'idle');
  if(p.caught){
    packet('fake removal',last,o=>o.b.pursuer=o.b.live,42);
    packet('early cut',last,o=>o.r.caught.black=true,84);
    packet('late cut',last,o=>o.r.caught.black=false,85);
  }else{
    packet('early dawn',last,o=>o.r.veil.dark=0);
    packet('missing lock',last,o=>o.r.links[157]=0,90);
    packet('wrong dawn line',last,o=>o.r.closing='The doors open.',180);
  }
  eq(sha(JSON.stringify(v)+'\n'),seal,'archive changed under challenge');
  counts.push({m,eyes,actors,hand:hash(hand),ear:hash(ear)});
}
eq(new Set(checks).size,checks.length);
console.log('Recount',JSON.stringify(counts));
console.log('Rejected',checks.length,hash(checks),JSON.stringify(checks));
if(order.every(m=>groups[m]))console.log('Breakaway guard',hash({counts,checks,views:combine(groups)}));
