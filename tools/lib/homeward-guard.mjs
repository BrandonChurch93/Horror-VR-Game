// R702. Separate, eye-local recount; damage only in-memory copies to
// challenge the controls and report checks. No new session or renderer.
// DIORAMA=out/work/diorama532 node tools/lib/homeward-guard.mjs [dark|lit|locker ...]
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {endAge} from './daybreak-live.mjs';
import {order,ends,start,trigger} from './homeward-route.mjs';
import {program,read} from './homeward-run.mjs';
import {report,pull,statueHit} from './homeward-check.mjs';
import {combine,inspect,sample} from './homeward-eyes.mjs';

const eq=assert.deepStrictEqual,side=640,counts=[],rejected=[],groups={};
sharp.cache(false);sharp.concurrency(1);
const modes=process.argv.slice(2);
function recount(on,off,eye,spans){
  eq([on.length,off.length],[6*side*side,6*side*side]);
  const skull=new Uint8Array(side**2);
  for(const [at,length] of spans){
    assert(Number.isInteger(at)&&Number.isInteger(length)&&at>=0&&length>0&&at+length<=skull.length);
    skull.fill(1,at,at+length);
  }
  let sum=0,changed=0,strong=0,head=0,peak=0,nonzero=0,bright=0;
  const mask=new Uint8Array(side**2);
  // Linear on the single eye. Select the correct row in the packed pair.
  for(let k=0;k<mask.length;k++){
    const i=3*(k+(Math.floor(k/side)+eye)*side);
    const mx=Math.max(on[i],on[i+1],on[i+2]);
    const rgb=on[i]+on[i+1]+on[i+2];
    peak=Math.max(peak,mx);nonzero+=+(mx>0);bright+=+(mx>=128);sum+=rgb;
    if(on.readUIntBE(i,3)===off.readUIntBE(i,3))continue;
    mask[k]=1;changed++;
    if(Math.abs(rgb-off[i]-off[i+1]-off[i+2])>9){strong++;head+=skull[k];}
  }
  const tone={mean:+(sum/(3*mask.length)).toFixed(6),peak,nonzero,bright};
  return {tone,changed,strong,head,mask};
}
function reject(label,fn){
  assert.throws(fn,e=>e instanceof assert.AssertionError,label);
  rejected.push(label);
}
for(const mode of modes.length?modes:order){
  const p=program(mode),data=await read(mode),{v,observations,visit}=data;
  const g=groups[mode]=inspect(mode,data);
  const finish=ends[mode],title=endAge[p.phase]+hz;
  let eyes=0,actors=0,grips=0,slots=0;
  for(const [j,o] of observations.entries()){
    const {b,s,r}=o,q=g.shots[j],base=mode+' '+q.k+'+'+q.age;
    eq([q.live,q.phase,q.k,q.age],[sha(b.live),r.phase,r.game.steps,s.age??0]);
    for(const e of [1,0]){
      const first=recount(b.live,b.pursuer??b.live,e,s.head?.[e]??[]);
      eq(first.tone,q.tone[e],base+' raw '+e);eyes++;
      if(!q.actor)continue;
      const sight=q.actor.eyes[e];
      eq([first.changed,first.strong,first.head],[sight.changed,sight.strong,sight.headStrong],base+' Statue '+e);
      actors++;
      if(b.edgeOnlyOut){
        const a=recount(b.live,b.edgeOnlyOut,e,[]),c=recount(b.live,b.glovesOut,e,[]);
        eq([a.changed,c.changed],[q.handle.grip[e].pixels,q.handle.hands[e].pixels]);grips++;
      }
      if(b.unlined){
        const a=recount(b.unlined,b.unlinedEmpty,e,s.head[e]);
        let shared=0;
        for(let i=0;i<a.mask.length;i++)shared+=a.mask[i]&first.mask[i];
        eq(sight.lining,{changed:a.changed,strong:a.strong,head:a.head,
          gained:a.changed-shared,lost:first.changed-shared,shared});slots++;
      }
    }
  }
  function packet(label,k,change,age=0){
    const o=observations.find(a=>a.s.step===k&&(a.s.age??0)===age);
    assert(o,label);
    const r=structuredClone(o.r),s=structuredClone(o.s),b={...o.b};
    const copy={...v,log:[...v.log],shots:[...v.shots]};
    copy.log[s.index]=r;copy.shots[v.shots.indexOf(o.s)]=s;
    change({s,r,b});
    reject(mode+' '+label,()=>{
      report(copy,p);
      sample({r,s,b},p,copy);
    });
  }
  packet('step skipped',start,q=>q.r.game.steps++);
  packet('right eye changed',start,q=>{
    q.b.live=Buffer.from(q.b.live);q.b.live[side*3+2]^=1;
  });
  packet('trigger lost or invented',trigger,q=>q.r.controls.right.buttons[0]^=1);
  packet('turned to face actor',39120,q=>q.r.controls.head.splice(3,4,0,0,0,1));
  packet('left pose copied to right',39135,q=>q.s.draw.eyes[1].view=[...q.s.draw.eyes[0].view]);
  packet('wrong actor',39135,q=>q.s.actor=2);
  packet('GL failure',39135,q=>q.s.frames[0].draws.error=1);
  packet('wrong result',finish,q=>q.r.result.jobsFixed=2);
  packet('stale title',finish,q=>q.r.summaryLine='Night 0',title);
  packet('automatic new start',0,q=>q.r.controls.left.buttons[0]=0,title);
  packet('stale alert',per,q=>q.r.alerts.push({code:'J8'}),title+per);
  if(p.caught){
    packet('wrong catcher',finish,q=>q.r.catch.who=1);
    packet('wrong flicker',finish,q=>q.r.torch.on=!q.r.torch.on,12);
    packet('substitute empty actor',finish,q=>q.b.pursuer=q.b.live,42);
    packet('early cut',finish,q=>q.r.caught.black=true,84);
    packet('late cut',finish,q=>q.r.caught.black=false,85);
  }else{
    packet('false grip',39443,q=>q.r.controls.left.buttons[1]=0);
    packet('early request',39451,q=>q.r.intent.use=true);
    packet('missing request',39452,q=>q.r.intent.use=false);
    packet('missing glove',39452,q=>q.s.hands=1);
    packet('false inside view',39751,q=>q.b.unlined=q.b.live);
    packet('guard moved to chain',finish,q=>q.r.game.x=30,60);
    packet('early reveal',finish,q=>q.r.veil.dark=0);
    packet('wrong words',finish,q=>q.r.closing='Four repairs',180);
    const log=v.log.slice(),i=log.findIndex(r=>r.game.steps===39452);
    assert(i>0);log[i]=structuredClone(log[i]);log[i].raw[1]+=.01;
    reject('locker untracked hand',()=>pull({...v,log}));
  }
  eq(sha(JSON.stringify(v)+'\n'),visit,'record changed by challenges');
  counts.push({mode,eyes,actors,grips,slots});
}
// Equal proximity alone cannot turn a search into a catch through
// a closed door. Also check an approaching but frozen Statue.
const w={mode:'chase',direct:.9,dist:1,sees:true,freeze:false,entering:0,hidden:-1,knows:-1};
const h={...w,hidden:21,sees:false},found={...h,knows:21};
eq([w,{...w,freeze:true},{...w,entering:.25,mode:'patrol'},{...w,entering:.25},
  h,found,{...found,freeze:true},{...found,dist:1.201}].map(statueHit),
  [true,false,false,true,false,true,false,false]);
eq(new Set(rejected).size,rejected.length);
console.log('Recount',JSON.stringify(counts));
console.log('Rejected',rejected.length,hash(rejected),JSON.stringify(rejected));
if(order.every(m=>groups[m]))console.log('Guard',hash({counts,rejected,check:combine(groups)}));
