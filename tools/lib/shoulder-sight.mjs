// R756. Follow the guard's head and rig at *every* movement step.
// Opaque geometry only. No assertion about the light or a real display.
// node tools/lib/shoulder-sight.mjs left|right run|before|after [low|high]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Frustum} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {museum} from './strips-route.mjs';
import {trolley,instead,duration} from './castor-object.mjs';
import {sight} from './castor-sight.mjs';
import {finish} from './shoulder-input.mjs';
import {compare} from './shoulder-route.mjs';

const eq=assert.deepStrictEqual,N=640;
const empty=sha(Buffer.alloc(N*N));
const channels=['seen','through','head','ear0','ear1','jaw'];
const plus=(a,k,v=1)=>{a[k]=(a[k]??0)+v;};
const total=a=>Object.values(a).reduce((n,v)=>n+v,0);
const still=s=>s.world.filter(o=>o!==s.object);
function matched(a,b){
  eq(a.lenses,b.lenses);eq([a.grip,b.grip,a.pane,b.pane],[[],[],null,null]);
  const x=still(a).concat(a.actor),y=still(b).concat(b.actor);
  eq(x.length,y.length);
  for(const [i,u] of x.entries()){
    const v=y[i];if(u===v)continue;
    eq(u.name,v.name);assert(u.g===v.g&&u.world.equals(v.world));
    eq(u.faces,v.faces);
  }
}

function measure(a,b,e){
  const lens=a.lenses[e],view=new Matrix4().fromArray(lens.view).invert();
  const frustum=new Frustum().setFromProjectionMatrix(new Matrix4().fromArray(lens.proj).multiply(view));
  const draw=list=>{
    const fs=list.filter(o=>frustum.intersectsBox(o.box)).flatMap(o=>o.faces);
    return fs.length?distances(lens,fs,null,N):null;
  };
  const person=draw(a.actor),jaw=person&&draw(a.actor.filter(o=>o.name==='jaw'));
  const props=[draw([a.object]),draw([b.object])];
  const room=(person||props.some(Boolean))&&draw(still(a));
  const masks=person?[Buffer.alloc(N*N),Buffer.alloc(N*N)]:null;
  const eye=()=>({seen:0,through:0,head:0,ear0:0,ear1:0,jaw:0});
  const counts=[eye(),eye()],blocked=[{},{}];
  let loss=0,gain=0,overlap=0,alone=0;
  // An independent jaw-only projection distinguishes framing, self
  // occlusion, a glove and a nearer wall. A zero isn't a diagnosis.
  if(room)for(let i=0;i<N*N;i++){
    const d=person?.depth[i]??0,p=props[0]?.depth[i]??0,t=props[1]?.depth[i]??0;
    if(!d&&!p&&!t)continue;
    const wall=room.depth[i],nearest=Math.max(wall,d);
    if(p&&p>=nearest)counts[0].seen++;
    if(t&&t>=nearest)counts[1].seen++;
    if(!d)continue;
    if(p||t)overlap++;
    const part=person.names[person.owner[i]],free=d>wall;
    if(free&&d>p&&d<=t)loss++;
    if(free&&d>t&&d<=p)gain++;
    const mouth=jaw?.owner[i];if(mouth)alone++;
    for(let h=0;h<2;h++){
      const prop=h?t:p,visible=free&&d>prop,count=counts[h];
      if(visible){
        masks[h][i]=id[part];count.through++;
        if(Object.hasOwn(count,part))count[part]++;
      }
      if(mouth&&(!visible||part!=='jaw')){
        plus(blocked[h],visible?part:prop>=wall?'N6':room.names[room.owner[i]]);
      }
    }
  }
  const result=counts.map((v,h)=>{
    eq(alone,v.jaw+total(blocked[h]));
    return {...v,actor:masks?sha(masks[h]):empty,alone,blocked:blocked[h]};
  });
  eq(result[0].through-loss+gain,result[1].through);
  if(!loss&&!gain)eq(result[0].actor,result[1].actor);
  return {result,loss,gain,overlap};
}
const digestOf=frame=>frame.notes.marks.map(m=>[m.object.seen,m.through,m.count.head??0,
  m.count.ear0??0,m.count.ear1??0,m.count.jaw??0,m.actor]);
const beforePictures={
  4419:['d2f2f4c2d32e83f42b9b7003b13d40a909c21b7fb651d8ec3776df08a5bbd342',
    '88bbbf25022df9530a78c6fcef20ffd7eef60eca8314c279074ad7eaea3a542d'],
  4451:[null,'1edc8f1b5c31ca6fd37c32154bd8964ed614376fcbf58b719dd3492b11aaee4c']
};
// The slow route includes the unculled world in a single depth buffer
// plus fresh rays for articulated parts. Revisit both props, not just
// the pictured trolley. No forward-looking result is used as input.
function crossCheck(q,view,cache,fit,model,eyes,prior){
  const old=view.frame(q,cache,fit),test=instead(q,model,t=>view.frame(t,cache,fit));
  eq(old.notes.lenses,test.notes.lenses);eq(old.notes.pose,test.notes.pose);
  return [old,test].map((frame,i)=>{
    eq(digestOf(frame),eyes.map(e=>{
      const v=e.result[i];return [...channels.map(k=>v[k]),v.actor];
    }));
    const rgb=sha(frame.pixels);
    if(prior?.[i])eq(rgb,prior[i]);
    return [rgb,hash(frame.notes)];
  });
}
const both=(r,f)=>r.eyes.every(e=>f(e.result[1]));
const face=v=>v.head&&v.ear0&&v.ear1&&v.jaw;
const spans=(list,fn)=>{
  const out=[];
  for(const r of list.filter(fn)){
    if(out.length&&r.k===out.at(-1)[1]+1)out.at(-1)[1]=r.k;
    else out.push([r.k,r.k]);
  }
  return out;
};
const short=r=>[r.k,r.eyes.map(e=>channels.map(k=>e.result[1][k]))];
function describe(list){
  const visible=(h,e)=>{
    const all=list.filter(r=>r.eyes[e].result[h].seen);
    return [all.length,all[0]?.k??null,all.at(-1)?.k??null,Math.max(0,...all.map(r=>r.eyes[e].result[h].seen))];
  };
  const seen=h=>[0,1].map(e=>visible(h,e));
  const sum=k=>list.reduce((n,r)=>n+r.eyes[0][k]+r.eyes[1][k],0);
  const fall=list.filter(r=>r.age!==null&&r.age<=duration);
  eq(fall.map(r=>r.age),Array.from({length:duration+1},(_,i)=>i));
  const ranges=Object.fromEntries(channels.map(k=>[k,spans(list,r=>both(r,v=>v[k]))]));
  const tail=list.at(-1);
  return {first:list[0].k,last:tail.k,frames:list.length,stock:seen(0),trial:seen(1),
    fall:fall.filter(r=>both(r,v=>v.seen)).length,
    min:[0,1].map(e=>Math.min(...fall.map(r=>r.eyes[e].result[1].seen))),
    overlap:sum('overlap'),loss:sum('loss'),gain:sum('gain'),ranges,
    features:spans(list,r=>both(r,face)),together:spans(list,r=>both(r,v=>v.seen&&face(v))),
    lastPair:list.slice(-2).map(short),jawEnd:tail.eyes.map(e=>{
      const {alone,blocked,jaw}=e.result[1];return {alone,blocked,jaw};
    }),proof:hash(list)};
}
function original(hand,k){
  const right=hand==='right';
  return {stock:[[15,k,k+14,right?2617:5424],[15,k,k+14,right?3265:4458]],
    trial:[[right?21:22,k,k+(right?20:21),right?11343:21025],[21,k,k+20,right?10705:18964]]};
}
export async function sweep(hand,key,style='low'){
  const pool=await museum(),view=await sight(),cache=view.batches(),model=trolley();
  const rows=[[],[]],checks=[];
  const route=await compare(pool,key,hand,(q,p,glance,fit)=>{
    const k=q.b.steps,j=k-p.marks.free;
    if(j<0||j>finish+1)return;
    const list=rows[+glance];eq(j,list.length);
    const a=view.sample(q,cache,fit);
    const {b,age}=instead(q,model,t=>({b:view.sample(t,cache,fit),age:t.age}));
    matched(a,b);
    const eyes=[0,1].map(e=>measure(a,b,e));
    list.push({k,age,eyes,lenses:hash(a.lenses),actor:hash(a.actor.map(u=>u.world.elements))});
    const prior=!glance&&key==='run'&&hand==='left'&&beforePictures[k];
    if(prior||[30,57,60,104,105,155].includes(j)){
      const full=crossCheck(q,view,cache,fit,model,eyes,prior);
      checks.push([glance,k,full]);
    }
    if([29,30,41,48,51,52,53,54,57,59,60,96,100,103,104,105,155].includes(j))
      console.log(glance?'Turn':'Ahead',j,JSON.stringify(short(list.at(-1))));
  },false,style);
  const [ahead,turned]=rows.map(describe),prior=original(hand,route.free);
  eq(ahead.frames,turned.frames);eq(ahead.frames,Math.min(route.steps-route.free,finish+1)+1);
  eq([ahead.stock,ahead.trial],[prior.stock,prior.trial]);
  eq([ahead.fall,turned.fall],[0,duration+1]);
  eq([ahead.loss,ahead.gain,turned.loss,turned.gain],[0,0,0,0]);
  eq(rows[0][0],rows[1][0]);
  if(key==='run')assert(turned.together.length);
  if(key==='after')eq(rows[0].at(-1).eyes.map(e=>e.result[1].actor),rows[1].at(-1).eyes.map(e=>e.result[1].actor));
  const stats={hand,key,route:hash(route),ahead,turned,full:checks.length,proof:hash(checks)};
  console.log('Sight',hand,key,hash(stats),JSON.stringify(stats));return stats;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,style,...more]=process.argv.slice(2);eq(more,[]);await sweep(hand,key,style);
}
