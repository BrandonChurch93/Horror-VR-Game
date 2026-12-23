// R613. Separate a change anywhere, a changed head projection and a
// usable two-eye warning. Keep the contact display *out* of the count.
// node tools/lib/glance-eyes.mjs run straight DIR [turned DIR]
// node tools/lib/glance-eyes.mjs sneak straight DIR [turned DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,dt} from './listener-walk.mjs';
import {check,pursuit,sightlines} from './trolley-armour-eyes.mjs';
import {endings} from './trolley-armour-live.mjs';
import {finalSteps} from './glance-route.mjs';
import {load,match,confirm} from './glance-proof.mjs';
const eq=assert.deepStrictEqual,n=q=>+q.toFixed(5);
const side=(q,key)=>q.eyes.map(e=>e[key]);
const offsets=q=>q.origins?.map(e=>e.originsClearing)??[0,0];
const range=a=>({count:a.length,first:a[0]?.step??null,last:a.at(-1)?.step??null});
const edge=q=>q.eyes.some(e=>e.box&&(e.box[0]===0||e.box[2]===639));

// This is a conservative measurement, not a human recognition test.
// Whole-change contrast must survive every 4x4 tiling; each eye must
// also contain a strong change in the projected head. Neither a shadow
// alone nor a projection through a wall suffices. A mismatch with the
// actual GL picture makes a comparison unavailable, not invisible.
export function verdict(q,hit){
  if(q.phase!=='night'||q.age!==null||q.index>=hit.i||q.step>=hit.step)return 'post';
  if(!q.matches||q.dark||q.cut||q.black||!q.eyes)return 'unverified';
  if(!q.eyes.some(e=>e.changed))return q.eyes.some(e=>e.projected)?'projection only':'no change';
  if(!q.heads)return q.eyes.some(e=>e.headStrong)?'one head':'no strong head';
  if(!q.both)return 'weak';
  return offsets(q).every(k=>k===16)?'clear':'sensitive';
}
function testGate(){
  const eye={projected:1,changed:1,headStrong:1},e={originsClearing:16};
  const base={index:4,step:11,phase:'night',age:null,eyes:[eye,eye],matches:true,both:true,heads:true,origins:[e,e]};
  const h={i:5,step:12},is=(change,value)=>eq(verdict({...base,...change},h),value);
  is({},'clear');is({index:5},'post');is({phase:'caught'},'post');is({age:0},'post');is({step:12},'post');
  is({matches:false},'unverified');is({dark:.1},'unverified');is({black:true},'unverified');
  is({origins:[e,{originsClearing:15}]},'sensitive');is({both:false},'weak');
  is({heads:false,eyes:[eye,{headStrong:0,changed:2}]},'one head');
  is({heads:false,eyes:[{changed:3},{changed:2}]},'no strong head');
  is({eyes:[{projected:2},{projected:1}]},'projection only');
  is({eyes:[{},{}]},'no change');
}
testGate();
export async function analyse(item){
  const {v,dir,plan:p}=item,{mode,direction}=p,hit=v.interruption,stop=endings[mode];
  const {views,summary}=await check(item,dir),chase=pursuit(v,views);
  const {files,rows:blocked}=await sightlines(v,views);
  eq([hz,dt,per,hit.step,hit.t,hit.result.caughtBy],[60,.25,15,stop.step,stop.t,stop.who]);
  const early=views.filter(q=>q.index<hit.i),tail=views.slice(early.length);
  eq(early.map(q=>q.step),p.payload.marks.slice(0,-1));
  eq(tail.map(q=>[q.phase,q.age]),[[stop.draw-stop.step,...p.after].map(age=>[age>=180?'title':'caught',age])].flat());
  eq(tail.map(q=>q.black),[false,false,true,true,true,false,false]);
  eq(chase.records.map(q=>q.step),v.log.slice(0,hit.i).filter(r=>r.t>=(mode==='run'?512.5:535)).map(r=>r.game.steps));
  const active=new Set(chase.records.map(q=>q.step)),last=finalSteps(mode);
  const records=early.map(q=>{
    const r=v.log[q.index],k=q.step,gap=hit.step-k;
    eq([q.phase,q.age,q.focus,q.drawn,q.torch,q.cut,q.dark,r.tabletState,r.draws.omit],
       ['night',null,stop.who,true,false,0,0,false,false]);
    eq([q.t,gap>0],[Math.floor((k-1)/per)*dt,true]);
    assert(q.eyes.length===2&&q.eyes.every(e=>e.passes===(e.blocks>=12&&e.delta>=16)));
    eq(q.heads,q.matches&&q.eyes.every(e=>e.headStrong>0));
    eq(q.both,q.matches&&q.eyes.every(e=>e.passes));
    if(q.both)assert(q.origins&&q.origins.length===2);
    const result=verdict(q,hit);
    const wall=blocked.find(a=>a.step===k);
    if(wall)eq(result,'projection only');
    const pos=q.at,dist=Math.hypot(r.head.x-pos[0],r.head.z-pos[2]);
    return {step:k,gap,t:q.t,at:n((k-1)/hz),remaining:n(gap/hz),hunt:active.has(k),selected:last.includes(k),
      room:q.room,mode:q.mode,yaw:n(q.yaw),bearing:n(q.bearing),metres:n(dist),live:q.matches,
      changed:side(q,'changed'),strong:side(q,'strong'),projected:side(q,'projected'),inside:side(q,'inside'),
      head:side(q,'headStrong'),blocks:side(q,'blocks'),delta:side(q,'delta'),origins:offsets(q),
      edge:edge(q),bounds:q.eyes.map(e=>e.box),both:q.both,heads:q.heads,blocked:wall?.explained??null,result,
      label:q.shown,rgb:q.liveRGB};
  });
  const pre=records.filter(q=>q.hunt),chosen=records.filter(q=>q.selected);
  eq(chosen.map(q=>q.step),last);
  eq(chosen.map(q=>q.gap),[90,75,60,45,30,15,8,4,2,1]);
  eq(pre.filter(q=>q.live).length,chase.photos);
  const describe=list=>{
    const count=fn=>range(list.filter(fn));
    const clear=q=>q.result==='clear';
    const bands=[];
    for(const q of list){
      if(bands.at(-1)?.result!==q.result)bands.push({result:q.result,first:q.step,last:q.step,n:0});
      bands.at(-1).n++;bands.at(-1).last=q.step;
    }
    return {n:list.length,live:count(q=>q.live),any:count(q=>q.live&&q.changed.some(Boolean)),
      contrasted:count(q=>q.both),heads:count(q=>q.heads),clear:count(clear),
      clearSteps:list.filter(clear).map(q=>q.step),bands};
  };
  const ids=new Set(chase.records.map(q=>q.step)),missing=chase.records.filter(q=>!q.photo);
  eq(ids.size,chase.displays);
  for(const q of chosen)assert(ids.has(q.step));
  const other=tail.map(q=>({age:q.age,phase:q.phase,step:q.step,changed:q.eyes?side(q,'changed'):null,
    both:q.both,heads:q.heads,black:q.black,live:q.matches,label:q.shown,rgb:q.liveRGB}));
  for(const q of tail)eq(verdict(q,hit),'post');
  const details={records,other,blocked,files,chase:chase.records};
  const {records:omit,...stats}=chase;
  const brief={mode,direction,who:stop.who,contact:stop.step,draw:stop.draw,summary,chase:stats,
    unmeasured:missing.length,unmeasuredInGrid:missing.filter(r=>r.rays.some(Boolean)).map(q=>q.step),
    all:describe(records),during:describe(pre),chosen:describe(chosen),
    projectedOnly:blocked.map(q=>[q.step,q.explained]),details:hash(details)};
  return {brief,views,details,chosen};
}
export async function verify(mode,args,verbose=false){
  const rows=await load(mode,args),{api}=await engine(),result=[];
  for(const item of rows){
    const {ref,report}=await confirm(api,item);item.ref=ref;
    if(verbose)console.log('Route receipt',JSON.stringify(report));
    const seen=await analyse(item);
    if(verbose){
      console.log('Glance eyes',JSON.stringify(seen.brief));
      for(const q of seen.details.records)console.log('Player',item.plan.direction,JSON.stringify(q));
      console.log('Not a warning',item.plan.direction,JSON.stringify(seen.details.other));
      console.log('Obstructions',item.plan.direction,JSON.stringify(seen.details.blocked));
      console.log('Pursuit',item.plan.direction,JSON.stringify(seen.details.chase));
    }
    result.push({...seen,item,report});
  }
  let pair=null;
  if(rows.length===2){
    pair=match(...rows);
    const [a,b]=result;
    eq(a.details.files,b.details.files);
    eq(a.details.records.map(q=>[q.step,q.gap,q.t,q.hunt,q.room]),b.details.records.map(q=>[q.step,q.gap,q.t,q.hunt,q.room]));
    eq(a.chosen.map(q=>q.step),b.chosen.map(q=>q.step));
    if(verbose)console.log('Paired route',JSON.stringify(pair));
  }
  const proof=hash([result.map(({brief,report})=>[report,brief]),pair]);
  if(verbose)console.log('Checked XR',mode,proof);
  return {result,pair,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...args]=process.argv.slice(2);await verify(mode,args,true);
}
