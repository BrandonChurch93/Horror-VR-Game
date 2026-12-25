// R703. Independently recount both recordings. Treat the stereo buffer as
// two sets of 4x4 blocks; don't call the original mask or contrast functions.
// DIORAMA=out/work/diorama532 node tools/lib/latched-guard.mjs
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {current} from './unveil-build.mjs';
import {sample} from './homeward-eyes.mjs';
import {pull} from './homeward-check.mjs';
import {off,hit} from './latched-live.mjs';
import {program,archive} from './latched-run.mjs';
import {report} from './latched-check.mjs';
import {inspect} from './latched-eyes.mjs';
import {schedule,south} from './latched-wall.mjs';
import {office} from './latched-rays.mjs';
import {paired,pairedRun,test,gaps} from './latched-cover.mjs';

const eq=assert.deepStrictEqual,n=640;
const light=(a,i)=>(.2126*a[i]+.7152*a[i+1]+.0722*a[i+2])/16;
const sum=(a,i)=>a[i]+a[i+1]+a[i+2];
function measure(on,off,e,spans,ref){
  eq([on.length,off.length],[6*n*n,6*n*n]);
  const skull=new Uint8Array(n*n),mask=new Uint8Array(n*n);
  let projected=0,changed=0,strong=0,headStrong=0,inside=0,peak=0,nonzero=0,bright=0;
  let total=0,blocks=0,luma=0;
  for(const [at,m] of spans){
    assert(at>=0&&m>0&&at+m<=n*n);
    skull.fill(1,at,at+m);projected+=m;
  }
  for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
    let p=0,q=0;
    for(let row=0;row<4;row++)for(let col=0;col<4;col++){
      const k=n*(y+row)+x+col,i=3*(k+(y+row+e)*n);
      const high=Math.max(on[i],on[i+1],on[i+2]);
      nonzero+=+(high>0);bright+=+(high>=128);peak=Math.max(peak,high);total+=sum(on,i);
      p+=light(on,i);q+=light(off,i);
      if(on.readUIntBE(i,3)===off.readUIntBE(i,3))continue;
      mask[k]=1;changed++;inside+=skull[k];
      if(Math.abs(sum(on,i)-sum(off,i))>9){mask[k]=2;strong++;headStrong+=skull[k];}
    }
    const d=Math.abs(p-q);
    if(d>12){blocks++;luma+=d;}
  }
  const delta=blocks?+(luma/blocks).toFixed(1):0,clears=blocks>=12&&delta>=16;
  const tone={mean:+(total/(3*n*n)).toFixed(6),peak,nonzero,bright};
  if(ref){
    const parts={changed,strong,headStrong,blocks,delta,clears};
    if('projected' in ref)parts.projected=projected;
    if('inside' in ref)parts.inside=inside;
    for(const k in parts)eq(ref[k],parts[k],k+' eye '+e);
  }
  return {mask,tone};
}
function compare(first,after,q){
  let lost=0,gained=0,shared=0,hiddenStrong=0,addedStrong=0;
  for(let i=0;i<n*n;i++){
    const a=first.mask[i],b=after.mask[i];
    if(a&&b)shared++;else if(a)lost++;else if(b)gained++;
    if(a===2&&b!==2)hiddenStrong++;
    if(a!==2&&b===2)addedStrong++;
  }
  eq([lost,gained,shared,hiddenStrong,addedStrong,after.tone.mean],
    [q.lost,q.gained,q.shared,q.hiddenStrong,q.addedStrong,q.mean]);
}
export function recount(id,observations,shots){
  const count={id,eyes:0,actors:0,layers:0,grips:0};
  eq(shots.length,observations.length);
  for(const [j,{b,s,r}] of observations.entries()){
    const q=shots[j];
    eq([q.k,q.age,q.live,q.phase],[s.step,s.age??0,sha(b.live),r.phase]);
    for(const e of [1,0]){
      const spans=s.head?.[e]??[];
      const first=measure(b.live,b.pursuer??b.live,e,spans,q.actor?.eyes[e]);
      eq(first.tone,q.tone[e]);count.eyes++;
      if(!q.actor)continue;
      count.actors++;
      if(q.handle){
        for(const [k,name] of [['edgeOnlyOut','grip'],['glovesOut','hands']]){
          let pixels=0;
          for(let y=0;y<n;y++)for(let x=0;x<n;x++){
            const i=3*((y*2+e)*n+x);
            pixels+=+(b.live.readUIntBE(i,3)!==b[k].readUIntBE(i,3));
          }
          eq(pixels,q.handle[name][e].pixels);
        }
        count.grips++;
      }
      let clear;
      for(const [name,sides] of Object.entries(q.layers??q.sets??{})){
        const other=measure(b[name],b[name+'Pursuer'],e,spans,sides[e]);
        compare(clear??first,other,sides[e]);count.layers++;
        if(name==='unveiled')clear=other;
      }
    }
  }
  return count;
}
function damage(data,p,other){
  const {v,observations,visit}=data,labels=[];
  const reject=(label,fn)=>{
    assert.throws(fn,e=>e instanceof assert.AssertionError,label);
    labels.push(label);
  };
  const find=(obs,k,age)=>obs.find(o=>o.s.step===k&&(o.s.age??0)===age);
  function corrupt(label,k,age,change,validate){
    const at=find(observations,k,age);assert(at,label);
    const s=structuredClone(at.s),r=structuredClone(at.r),b={...at.b};
    const packet={s,r,b},copy={...v,log:[...v.log],shots:[...v.shots]};
    copy.log[s.index]=r;copy.shots[v.shots.indexOf(at.s)]=s;
    change(packet);
    reject(label,()=>{
      if(validate)return validate(packet,copy);
      report(copy,p,current);sample(packet,p,copy);
    });
  }
  corrupt('skipped step',39135,0,o=>o.r.game.steps++);
  corrupt('lost switch',off,0,o=>o.r.controls.right.buttons[0]=0);
  corrupt('untracked grip',39443,0,o=>o.r.raw[1]+=.01,(_,copy)=>pull(copy));
  corrupt('premature pull',39451,0,o=>o.r.intent.use=true,(_,copy)=>pull(copy));
  corrupt('missing hide',39452,0,o=>o.r.intent.use=false,(_,copy)=>pull(copy));
  corrupt('glove missing',39452,0,o=>o.s.hands=1);
  corrupt('look swapped',hit,0,o=>o.r.controls.head.splice(3,4,0,1,0,0));
  corrupt('wrong actor',hit,1,o=>o.s.actor=2);
  corrupt('stereo collapsed',hit,12,o=>o.s.draw.eyes[1].view=[...o.s.draw.eyes[0].view]);
  corrupt('wrong flash',hit,12,o=>o.r.torch.on=!o.r.torch.on);
  corrupt('changed right eye',hit,17,o=>{o.b.live=Buffer.from(o.b.live);o.b.live[3*n+5]^=1;});
  corrupt('wrong catcher',hit,0,o=>o.r.catch.who=1);
  corrupt('GL failure',hit,22,o=>o.s.frames[0].draws.error=1);
  corrupt('no Statue',hit,42,o=>o.b.pursuer=o.b.live);
  corrupt('early black',hit,84,o=>o.r.caught.black=true);
  corrupt('late black',hit,85,o=>o.r.caught.black=false);
  corrupt('false win',hit,145,o=>o.r.result.win=true);
  corrupt('stale title',hit,240,o=>o.r.summaryLine='Night 0');
  corrupt('automatic start',0,240,o=>o.r.controls.left.buttons[0]=0);
  corrupt('stale fault',15,255,o=>o.r.alerts.push({code:'J8'}));
  if(other){
    const anchor=find(other.observations,hit,12);
    const check=o=>paired(o,anchor);
    corrupt('skull moved',hit,12,o=>o.r.catch.head[0]+=.01,check);
    corrupt('fade suppressed',hit,12,o=>o.r.veil.dark=0,check);
    corrupt('lens tilt',hit,12,o=>o.s.draw.eyes[0].proj[1]+=.001,check);
    corrupt('wall test as live',hit,17,o=>{
      assert(o.b.minusBoth&&!o.b.live.equals(o.b.minusBoth));
      o.b.live=o.b.minusBoth;
    },o=>paired(o,find(other.observations,hit,17)));
    corrupt('missing wall test',hit,27,o=>o.s.frames.splice(3,1));
    const bad=structuredClone(v.beats);bad.at(-1).witness.knows=-1;
    reject('lost discovery',()=>pairedRun({...data,v:{...v,beats:bad}},other));
  }
  eq(sha(JSON.stringify(v)+'\n'),visit,'challenges leaked');
  return labels;
}
export async function guard(){
  const before=await archive('before'),a=inspect(before,{current});
  const data=await south(before),b=await test(data,before);
  const counts=[recount('before',before.observations,a.shots),recount('south',data.observations,b.shots)];
  const rejected=[...damage(before,program()).map(x=>'before: '+x),
    ...damage(data,schedule(),before).map(x=>'south: '+x)];
  const movie=b.shots.filter(q=>q.phase==='caught'&&!q.cut);
  assert.throws(()=>gaps(movie.filter(q=>q.age!==22)),assert.AssertionError);
  rejected.push('south: missing pose');
  for(const [label,change] of [
    ['transparent',o=>o.plaster.transparent=true],['no depth test',o=>o.steel.depthTest=false],
    ['wrong wall',o=>o.plaster.a.shift()],['translated wall',o=>o.plaster.world[12]+=.001]
  ]){
    const wall=structuredClone(b.summary.wall);
    change(wall);await assert.rejects(office(wall),assert.AssertionError);
    rejected.push('south: '+label);
  }
  eq(new Set(rejected).size,rejected.length);
  const checks=[hash(a.stats),hash({summary:b.summary,geometry:b.geometry})];
  console.log('Recount',JSON.stringify(counts));
  console.log('Rejected',rejected.length,hash(rejected),JSON.stringify(rejected));
  console.log('Guard',hash({counts,rejected,checks}),JSON.stringify(checks));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  await guard();
}
