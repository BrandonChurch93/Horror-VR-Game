// R700. Run after the three recordings. Supply an R699 post-change
// room.json.gz to compare the actual earlier visit, not just the inputs.
// Nothing here writes to a visit. Rejected examples are in-memory copies.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {current} from './aperture-build.mjs';
import {observe} from './valve-glance-check.mjs';
import {stop,size,prefix,order} from './parting-route.mjs';
import {read,program} from './parting-run.mjs';
import {measure,match} from './parting-eyes.mjs';

const eq=assert.deepStrictEqual;
sharp.cache(false);sharp.concurrency(1);
const [prior,...other]=process.argv.slice(2);eq(other,[]);
const n=640,round=x=>+x.toFixed(6);
const rejected=[],groups={},proof=[];
function refuse(test,fn){
  assert.throws(fn,err=>err instanceof assert.AssertionError,test);
  rejected.push(test);
}
// Compute differences a second way, in source coordinates. This guards
// against swapping the two eyes, treating a component as a pixel, counting
// the black cut as exposure loss, or reporting an omitted layer as live.
function optical(full,without,e,spans){
  eq([full.length,without.length],[6*n*n,6*n*n]);
  const mask=new Set();
  for(const [i,k] of spans)for(let j=i;j<i+k;j++)mask.add(j);
  let total=0,changed=0,strong=0,headStrong=0;
  for(let i=0;i<n*n;i++){
    const j=3*(i+(Math.floor(i/n)+e)*n);
    const rgb=full[j]+full[j+1]+full[j+2];
    total+=rgb;
    if(full[j]===without[j]&&full[j+1]===without[j+1]&&full[j+2]===without[j+2])continue;
    changed++;
    if(Math.abs(rgb-without[j]-without[j+1]-without[j+2])>9){
      strong++;if(mask.has(i))headStrong++;
    }
  }
  return [round(total/(n*n)/3),changed,strong,headStrong];
}
// The R699 camera was refreshed more often while raised. Compare common
// game, intent, rule and actor fields, not renderer counters or draw order.
function earlier(v,old=false){
  const rows=v.log.slice(0,size),beats=v.beats.filter(b=>b.step<stop);
  eq([rows.at(-1).game.steps,beats.length,beats.at(-1).step],[stop,Math.ceil(stop/per),33075]);
  eq(hash(rows.map(r=>r.controls)),prefix);
  const image=v.shots.filter(s=>s.step===stop);eq(image.length,1);
  const f=image[0].frames[0];
  eq([f.mode,image[0].index],[ 'live',size-1 ]);
  const rules=beats.map(b=>{
    // R699 observed both gallery hides and the Staff locker. R700
    // observes H19 alone. Compare the H19 opening, too, at every tick.
    const {staff,gallery,...rest}=b.witness;
    if(old)assert(Array.isArray(gallery)&&gallery.length===2&&Number.isInteger(staff));
    else assert(staff===undefined&&Number.isInteger(gallery));
    return {...b,witness:{...rest,gallery:old?gallery[0]:gallery}};
  });
  return {prefix,rules:hash(rules),game:hash(rows.map(r=>r.game)),
    intent:hash(rows.map(r=>r.intent)),stop:f.rgb};
}
let baseline;
if(prior){
  const {visits,records}=JSON.parse(gunzipSync(readFileSync(prior)));
  const old=visits.find(v=>v.mode==='sneak');assert(old);
  eq([old.summary,sha(JSON.stringify(old)+'\n')],[current,records.sneak]);
  baseline=earlier(old,true);
  console.log('Earlier',records.sneak,JSON.stringify(old.cameras.map(c=>c.step)));
}
let eyes=0,controls=0;
for(const mode of order){
  const data=await read(mode),{v,observations,visit}=data,p=program(mode);
  eq(sha(JSON.stringify(v)+'\n'),visit);
  const common=earlier(v);baseline??=common;eq(common,baseline);
  const stats=observe(v,p,current),group=measure(mode,data);
  groups[mode]=group;
  eq(group.summary.count,stats.shots);eq(group.summary.layers,stats.frames);
  eq(v.cameras.map(c=>c.step),[5750,5809,16216,16275,20102,20161,30392,30451,33001,33060]);
  const at=(k,a=0)=>group.shots.find(q=>q.k===k&&q.a===a);
  for(const {s,b} of observations){
    const q=at(s.step,s.age??0);assert(q);
    eq([sha(b.live),q.live],[s.frames[0].rgb,s.frames[0].rgb]);
    for(const [e,{seen,mean,test,hand}] of q.eyes.entries()){
      const key=v=>[v.changed,v.strong,v.headStrong];
      eq(optical(b.live,b.pursuer,e,s.head[e]),[mean,...key(seen)]);
      eyes++;
      if(b.unveiled){
        eq(optical(b.unveiled,b.unveiledPursuer,e,s.head[e]),[test.mean,...key(test)]);
        eq(q.black,false);controls++;
      }else eq(test,null);
      if(hand){
        for(const [off,layer] of [['noInner',hand.handle],['noGloves',hand.gloves]]){
          eq(optical(b.live,b[off],e,[])[1],layer.shown.pixels);
        }
      }
    }
  }
  const value=(k,a=0)=>at(k,a).eyes.map(e=>[e.mean,e.seen.changed,e.seen.strong,e.seen.headStrong,e.z]);
  if(p.caught){
    const hit=at(p.last);
    eq([hit.phase,hit.t,hit.cover,hit.bodyDark,hit.black],['caught',(p.last-1)/hz,'free',0,false]);
    eq([at(p.last,84).black,at(p.last,85).black],[false,true]);
    assert(at(p.last,85).eyes.every(e=>!e.mean&&!e.seen.changed));
    if(mode==='near'){
      assert(hit.eyes.every(e=>e.z>0&&e.seen.changed&&e.test.mean>e.mean&&e.test.strong>e.seen.strong));
    }else{
      assert(hit.eyes.every(e=>e.z<0&&e.seen.changed===0&&e.test===null));
      assert(at(p.last,12).eyes.every(e=>e.z>0&&e.seen.changed));
    }
  }else{
    eq([v.final.phase,v.final.result,p.last-p.opts.free],['night',null,150]);
  }
  // Reject a modified packet, missing coverage, swapped diagnostic,
  // mismatched catch and bad re-entry. No writing to the saved records.
  const bad=(label,tweak)=>{
    const copy={...v,log:v.log.slice(),shots:v.shots.slice()};
    tweak(copy);
    refuse(mode+' '+label,()=>observe(copy,p,current));
  };
  const frame=(label,step,edit,age=0)=>bad(label,x=>{
    const i=x.shots.findIndex(s=>s.step===step&&(s.age??0)===age);assert(i>=0);
    const c=structuredClone(x.shots[i]);edit(c);x.shots[i]=c;
  });
  bad('different game',x=>{x.summary={...x.summary,game:'other'};});
  bad('skip a picture',x=>x.shots.pop());
  bad('controller',x=>{
    const i=p.timeline.find(t=>t.k===p.labels.grip151).i;
    const r=structuredClone(x.log[i]);r.controls.left.buttons[1]=0;x.log[i]=r;
  });
  frame('handle observation',p.labels.grip149,s=>{s.hands=1;});
  frame('glove omission',p.labels.grip151,s=>{s.frames.find(f=>f.mode==='noGloves').mode='wrong';});
  frame('veil omitted',p.opts.exit,s=>{s.frames.find(f=>f.mode==='unveiled').mode='live';});
  frame('wrong removal',p.opts.free,s=>{s.frames.find(f=>f.mode==='unveiledPursuer').mode='pursuer';});
  frame('draw error',stop,s=>{s.frames[0].draws.error=1;});
  if(p.caught){
    frame('age',p.last,s=>{s.age=84;},85);
    bad('false black',x=>{
      const r=structuredClone(x.log.at(-1));r.caught.black=false;x.log[x.log.length-1]=r;
    });
  }
  eq(sha(JSON.stringify(v)+'\n'),visit);
  proof.push({mode,visit,stats,group:group.summary.digest,
    free:value(p.opts.free),last:value(p.last),ending:v.final.phase});
}
const pairs=match(groups);
for(const mode of ['passed','clear']){
  for(const key of ['lens','live','guard','cover','prompt','dark']){
    const copy=structuredClone(groups[mode]);
    copy.shots[0][key]=null;
    refuse(mode+' unmatched '+key,()=>match({...groups,[mode]:copy}));
  }
}
eq(new Set(rejected).size,rejected.length);
console.log('Prefix',JSON.stringify(baseline));
console.log('Independent',JSON.stringify({eyes,controls,pairs,proof}));
console.log('Rejected',rejected.length,JSON.stringify(rejected));
console.log('Guard',hash({baseline,eyes,controls,pairs,proof,rejected}));
