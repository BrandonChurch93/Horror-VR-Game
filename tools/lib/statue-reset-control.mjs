// R474. Keep earlier creature corrections under test without applying
// their original approval logic to a different change.
// node tools/lib/statue-reset-control.mjs [--lamp] grid|motion|standing|crouch|statue OLD NEW ...
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {releases,traffic,reach} from './statue-reset-release.mjs';
import {statueReset,lampReset} from './comfort-release.mjs';
import {comparison as statueVisits} from './statue-restart-check.mjs';
import {sha,digest} from './locker-night.mjs';
import {cast,hz,keySteps} from './catch-routes.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {analyse} from './lamp-jaw-shape.mjs';
import {replay} from './lamp-jaw-reset.mjs';
import {hit,modes} from './lamp-jaw-route.mjs';
import {readSet,keys} from './lamp-clear-check.mjs';

const lamp=process.argv[2]==='--lamp',pair=lamp?[statueReset,lampReset]:[];
const [mode,old,trial,...args]=process.argv.slice(lamp?3:2),eq=assert.deepEqual;
const counts={grid:4,motion:0,standing:2,crouch:4};
if(lamp)counts.statue=2;
assert(Object.hasOwn(counts,mode));eq(args.length,counts[mode]);
for(const p of [old,trial,...args])eq(dirname(resolve(p)),resolve('out/work'));
const {a,b}=releases(old,trial,...pair);
const report=[];
function matching(x,y){
  const {key}=x.r;
  traffic(x.r,y.r,...pair);
  const model=({identity,requests,photos,...facts})=>facts;
  eq(digest(model(x.r)),digest(model(y.r)),key+' route or pose');
  const strip=({archive,identity,game,...rest})=>rest;
  eq(strip(x.info),strip(y.info));
  eq([...x.pictures.keys()],[...y.pictures.keys()]);
  for(const [k,rgb] of x.pictures)assert(rgb.equals(y.pictures.get(k)),key+' native image '+k);
  const row={key,archives:[x.info.archive,y.info.archive],screens:y.pictures.size,
    result:y.r.end.result.line,record:digest(model(y.r)),requests:y.r.requests.length};
  console.log('Matched visit',JSON.stringify(row));
  return row;
}
if(mode==='grid'){
  for(const [index,eye] of ['1.2,1.62,1.7,1.95','1.62,1.7'].entries()){
    const left=read(args[2*index]),right=read(args[2*index+1]);
    eq(sha(left),index?'a81a8c29b5f517a22e055f72778af11c432740a67918a2359dc1c69877394e23':
      'f5757b48df763c6159c56973c4766c5c3055217af8d874d835c1c0f242a6a868');
    assert(left.equals(right),'eye sweep differs');
    const {rows,smaller,...spec}=JSON.parse(right);
    eq(spec,{least:.05,far:'0.4,0.7,1.0,1.5',eye,view:55,fine:2,stepsASecond:hz,lastStep:keySteps.cut});
    eq(rows.length,28);eq(new Set(rows.map(r=>r.who+' '+r.part)).size,28);
    eq(smaller.map(t=>t.part),['lamp jaw','lamp stalk','listener jaw']);
    for(const r of rows){
      assert(cast.includes(r.who)&&Number.isFinite(r.nearest)&&r.nearest>=spec.least);
      assert(r.deep===null||Number.isFinite(r.deep)&&r.deep>=spec.least);
      eq([r.stepsNearer,r.stepsInside,r.stepsCut],['','','']);
    }
    const nearest=Object.fromEntries(cast.map(k=>[k,Math.min(...rows.filter(r=>r.who===k).map(r=>r.nearest))]));
    console.log('Clear grid',eye,rows.length,JSON.stringify(nearest),sha(right));
    report.push([spec,nearest,sha(right)]);
  }
}
if(mode==='motion'){
  const x=await replay(a),y=await replay(b);
  // Only the two turns retained by the *older* rig may change, and
  // only after reset. This includes the unmodified jaw at every lunge.
  const stale=x.after.filter(t=>t.changed);
  eq(stale.length,12);assert(stale.every(t=>t.changed===hz&&t.carried&&!t.other));
  if(lamp){
    const after=x.after.map(t=>{
      if(!t.changed){eq(t.k,0);return t;}
      assert(t.turns.some(v=>v!==0)&&t.mm>0&&t.last>0);
      return {...t,changed:0,last:0,carried:false,other:true,mm:0};
    });
    eq(y,{...x,after});
    assert(y.after.every(t=>t.other&&t.changed===0));
    console.log('Changed reset only',digest(x),digest(y),'stale neck',stale.length,'to',0);
  }else eq(x,y);
  eq(y.cases.length,9);
  for(const who of cast){
    const set=y.cases.filter(c=>c.who===who);
    eq(set.length,3);
    console.log('Controls',who,set.map(c=>c.seed).join(','),keySteps.cut,'steps, distinct motion',new Set(set.map(c=>c.all)).size);
  }
  const jaw=y.cases.find(c=>c.seed===7);
  eq(jaw.frames.shapes,66);assert(y.idle.opening[0]>0);
  eq(y.after.length,14);assert(y.after.every(t=>t.reset&&t.shape));
  console.log('Unchanged model replays',digest(y),'interruptions',y.after.length,'stale neck',y.after.filter(t=>t.changed).length);
  if(lamp)report.push(digest(x));
  report.push(digest(y));
}
if(mode==='statue'){
  // A Lamp change is not allowed the differences which were required
  // to fix the Statue. Compare two already-correct runs with no waivers
  // for hidden joints, the title, or any subsequent movement.
  const l=await statueVisits(a,args[0]),r=await statueVisits(b,args[1]);
  const facts=({identity,records,...rest})=>rest;
  eq(facts(l.result),facts(r.result));
  eq(r.result.checks,{arms:true,asleep:true,moving:true,moonlight:true,unlitMotion:true});
  eq(r.result.carry,[]);
  for(const key of ['restart','fresh']){
    const before=l[key],after=r[key];
    traffic(before.r,after.r,...pair);
    const state=({identity,requests,photos,...v})=>digest(v);
    eq(state(before.r),state(after.r),key+' Statue observations');
    const record=({archive,...rest})=>rest;
    eq(record(before.record),record(after.record));
    const images=Object.keys(before.images);
    eq(images.length,key==='restart'?13:10);eq(images,Object.keys(after.images));
    for(const id of images)assert(before.images[id].equals(after.images[id]),key+' '+id);
    const row={key,archives:[before.record.archive,after.record.archive],screens:images.length,
      state:state(after.r),record:digest(record(after.record))};
    console.log('Unchanged Statue night',JSON.stringify(row));report.push(row);
  }
  const arms=async(pkg,{restart:{r}})=>[
    await reach(pkg,r.prior.frames,true),await reach(pkg,r.frames,false)
  ];
  const measures=await arms(a,l);eq(measures,await arms(b,r));
  console.log('Unchanged Statue reach',JSON.stringify(measures));report.push(measures);
}
if(mode==='standing'){
  for(const key of modes){
    const l=await visit(a,args[0],key),r=await visit(b,args[1],key);
    const row=matching(l,r);eq(row.screens,6);
    const x=await analyse(a,l),y=await analyse(b,r);
    eq(x.record,y.record);eq(x.summary,y.summary);
    const s=y.summary;
    assert(s.poses>1&&s.full.length&&s.contact.m.opening>0&&s.contact.k===hit);
    for(const field of ['seen','open','bounded'])eq(s[field],s.full);
    const eyes=s.contact.eyes.map(e=>[e.mask.target.visible,e.mask.interior.visible,e.mask.span.columns]);
    console.log('Standing',key,'poses',s.frames,'views',s.views,'extended',s.full.length,
      'gap',s.contact.m.opening,'lip / inside / columns',JSON.stringify(eyes));
    report.push({...row,eyes,history:s.history});
  }
}
if(mode==='crouch'){
  const oldSet=await readSet(a,args[0],args[1]),now=await readSet(b,args[2],args[3]);
  for(const key of keys){
    const l=oldSet[key],r=now[key],row=matching(l,r);
    const {masks,approach,records}=r.info;
    eq(row.screens,key==='duck'?1:3);assert(masks.length);
    assert(masks.every(v=>v.lost===0));
    if(key!=='stereo')assert(l.mask.equals(r.mask));
    const closest=Math.min(...records.filter(v=>v[0]>=0).map(v=>v[4]));
    assert(closest>=.05);
    const atTwo=masks.filter(v=>v.k===2);eq(atTwo.length,key==='stereo'?2:1);
    // At a missing draw there may be no surface to clip. Record it,
    // rather than calling the earlier approach safe based on a zero.
    const missing=approach.filter(t=>!t.draws||!t.surface.front).map(t=>[t.k,t.eye]);
    console.log('Crouch guard',key,masks.length,'sampled views; closest depth',closest,
      'earlier absent head samples',JSON.stringify(missing));
    report.push({...row,closest,missing,atTwo:atTwo.map(t=>t.sha),masks:digest(masks)});
  }
}
a.site.clean();b.site.clean();
console.log('RESET CONTROLS',mode,digest(report));
