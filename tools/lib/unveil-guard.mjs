// R701. Recount the eye buffers independently, then try to make the
// acceptance tests pass with a different game, step, mask or picture.
// DIORAMA=out/work/diorama532 node tools/lib/unveil-guard.mjs [near|passed|clear ...]
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {program} from './parting-run.mjs';
import {order} from './parting-route.mjs';
import {pair} from './unveil-run.mjs';
import {picture,packet} from './unveil-check.mjs';
import {audit,combine} from './unveil-eyes.mjs';

const eq=assert.deepStrictEqual,n=640,counts=[],rejected=[],groups={};
const modes=process.argv.slice(2);
sharp.cache(false);sharp.concurrency(1);

// A strong difference is more than 3 levels in the average of R, G, B.
// Recount in eye-local coordinates, including the original projected
// skull spans, without the comparison library's indexing or rounding.
function count(on,off,e,spans){
  eq([on.length,off.length],[6*n*n,6*n*n]);
  const head=new Uint8Array(n*n);
  for(const [start,len] of spans)head.fill(1,start,start+len);
  let total=0,changed=0,strong=0,region=0;
  for(let y=0;y<n;y++){
    let j=3*n*(2*y+e);
    for(let x=0;x<n;x++,j+=3){
      const l=on[j]+on[j+1]+on[j+2],r=off[j]+off[j+1]+off[j+2];
      total+=l;
      if(l===r&&on[j]===off[j]&&on[j+1]===off[j+1])continue;
      changed++;
      if(Math.abs(l-r)>9){strong++;region+=head[y*n+x];}
    }
  }
  return [+(total/(3*n*n)).toFixed(6),changed,strong,region];
}
const reject=(label,fn)=>{
  assert.throws(fn,e=>e instanceof assert.AssertionError,label);
  rejected.push(label);
};
for(const mode of modes.length?modes:order){
  const p=program(mode),data=await pair(mode);
  const g=groups[mode]=audit(mode,data);
  let eyes=0,probes=0,different=0;
  for(const [i,{s,b,r}] of data.after.observations.entries()){
    const prev=data.before.observations[i],q=g.after.shots[i];
    const id=mode+' '+i,delta=prev.r.count-r.count;
    const freed=mode==='near'&&s.step===p.opts.free&&prev.r.veil.cut>0;
    const ref=freed?prev.b.unveiled:prev.b.live;
    eq([s.frames[0].mode,s.frames[0].copy,q.live],['live',null,sha(ref)]);
    for(const [e,{seen,mean,test}] of q.eyes.entries()){
      const key=t=>[t.changed,t.strong,t.headStrong];
      eq(count(b.live,b.pursuer,e,s.head[e]),[mean,...key(seen)],id+' eye '+e);
      if(test){
        eq(count(b.unveiled,b.unveiledPursuer,e,s.head[e]),[test.mean,...key(test)]);probes++;
      }
      if(freed){
        eq(count(prev.b.live,b.live,e,[])[1],g.before.shots[i].eyes[e].test.different);
        different++;
      }
      eyes++;
    }
    // The candidate must fail even if only one byte in the right
    // eye is different but the supplied GL metadata still matches.
    if(s.step===p.opts.free&&!s.age){
      const changed=Buffer.from(b.live);changed[3*n+2]^=1;
      reject(id+' right eye',()=>picture(mode,prev,{s,r,b:{...b,live:changed}},delta));
    }
  }
  const at=(k,a=0)=>data.after.observations.findIndex(o=>o.s.step===k&&(o.s.age??0)===a);
  function corrupt(label,k,edit,age=0){
    const j=at(k,age);assert(j>=0,label);
    const old=data.before.observations[j],now=data.after.observations[j];
    const delta=old.r.count-now.r.count;
    const copy={r:structuredClone(now.r),s:structuredClone(now.s),b:{...now.b}};
    edit(copy);
    reject(mode+' '+label,()=>{
      packet(mode,old.r,copy.r,delta);
      picture(mode,old,copy,delta);
    });
  }
  corrupt('open grip',p.labels.grip151,q=>q.r.controls.left.buttons[1]=0);
  corrupt('earlier request',p.labels.grip149,q=>q.r.intent.use=true);
  corrupt('reveal transfer',p.opts.free-1,q=>q.r.veil.dark=0);
  corrupt('drop transfer probe',p.opts.exit,q=>q.s.frames.splice(-3,1));
  corrupt('other protection',p.opts.free,q=>q.r.fit.body.dark=.4);
  corrupt('wrong release',p.opts.free,q=>q.r.veil.cut=mode==='near'?17/18:0);
  corrupt('moved lens',p.opts.free,q=>q.s.draw.eyes[1].view[12]+=.001);
  corrupt('draw error',p.opts.free,q=>q.s.frames[0].draws.error=1);
  corrupt('shifted frame',p.opts.free,q=>q.r.count++);
  corrupt('wrong picture',p.opts.free,q=>q.s.frames[0].mode='unveiled');
  if(p.caught){
    corrupt('wrong hunter',p.last,q=>q.r.result.caughtBy='listener');
    corrupt('altered beam',p.last,q=>q.r.torch.on=!q.r.torch.on,12);
    corrupt('reveal cut',p.last,q=>q.r.veil.dark=0,85);
    corrupt('premature black',p.last,q=>q.r.caught.black=true,84);
    corrupt('wrong removal',p.last,q=>q.b.pursuer=q.b.live,42);
  }
  if(mode==='near'){
    for(const a of [0,1,6,12]){
      const x=data.before.observations[at(p.last,a)];
      corrupt('substitute covered live '+a,p.last,q=>q.b.live=x.b.live,a);
      corrupt('substitute covered removal '+a,p.last,q=>q.b.pursuer=x.b.pursuer,a);
    }
  }
  for(const visit of [data.before,data.after])eq(sha(JSON.stringify(visit.v)+'\n'),visit.visit);
  counts.push({mode,eyes,probes,different});
}
eq(new Set(rejected).size,rejected.length);
console.log('Recount',JSON.stringify(counts));
console.log('Rejected',rejected.length,hash(rejected),JSON.stringify(rejected));
if(order.every(m=>groups[m]))console.log('Guard',hash({counts,rejected,check:combine(groups)}));
