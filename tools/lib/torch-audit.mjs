// node tools/lib/torch-audit.mjs OLD_TREE NEW_TREE|- PREFIX write|read REPORT
// Both builds are independently inspected and the game is not running.
// With "-" this only reports the prior fault, not an accepted fix.
import assert from 'node:assert/strict';
import {inspectBuild,mounted,restored,pins} from './comfort-release.mjs';
import {observe,rejectionTests} from './torch-check.mjs';
import {local,receipt} from './inset-saved.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const [first,second,prefix,mode,out,...extra]=process.argv.slice(2);
assert(out&&!extra.length);
local(first,prefix,out);
const paired=second!=='-';
if(paired)local(second);
const old=inspectBuild(first),test=paired?inspectBuild(second):null;
eq(old.summary.game,mounted.game);
const candidate=paired?pins(test.summary.game):null;
if(paired){
  eq(candidate,restored,'only the tested direct child is eligible');
  assert.notEqual(candidate.js,mounted.js);
  eq(old.files.size,test.files.size);
  for(const [path,v] of old.files){
    if([mounted.asset,'index.html'].includes(path))continue;
    eq(test.files.get(path).hash,v.hash,path);
  }
}
const hands=['right','left'],sides=paired?['old','new']:['old'];
const visits={},matches={},guards=[],controls={};
let version,card,device;
const byHand={};
for(const side of sides){
  const prior=side==='old',pkg=prior?old:test,release=prior?mounted:candidate;
  for(const hand of hands){
    const key=side+'-'+hand;
    const v=await observe(prefix+'-'+key,hand,prior,pkg,release);
    const {a,meta}=v;
    if(!version)({version,card,device}=meta);
    eq([meta.version,meta.card,meta.device],[version,card,device]);
    visits[key]=meta;
    const reject=rejectionTests(a,hand,prior);
    eq(new Set(reject).size,reject.length);
    guards.push(...reject.map(s=>[key,s]));
    (byHand[hand]??={})[side]=v;
    console.log('OBSERVED',key,meta.session,meta.draws,'draws',meta.rules,'rules',meta.requests,'responses');
    console.log('CHANGES',key,JSON.stringify(meta.changes));
  }
  const [a,b]=hands.map(h=>visits[side+'-'+h]);
  eq(a.events,b.events);eq(a.changes,b.changes);eq(a.clock,b.clock);
  assert.notEqual(a.images.after.raw,b.images.after.raw,'flashlight hand not visible in pixels');
}
function compareEyes(dark,light,eye){
  let more=0,less=0,difference=0,peak=0;
  eq(dark.length,3*1280*640);eq(light.length,dark.length);
  for(let y=0;y<640;y++)for(let x=640*eye;x<640*(eye+1);x++){
    const i=(y*1280+x)*3;
    const d=(light[i]+light[i+1]+light[i+2])-(dark[i]+dark[i+1]+dark[i+2]);
    difference+=d;peak=Math.max(peak,d);
    if(d>0)more++;else if(d<0)less++;
  }
  assert(more>less&&difference>0&&peak>0,'the on frame must be brighter in each eye');
  return {eye:eye?'right':'left',more,less,difference,peak};
}
if(paired)for(const hand of hands){
  const {old:a,new:b}=byHand[hand];
  eq(a.meta.context,b.meta.context,'player, inputs, session state and aim must match');
  const skipLamp=v=>v.a.history.rules.map(r=>r.filter((_,i)=>i!==5));
  eq(skipLamp(a),skipLamp(b),'night changed outside flashlight samples');
  const omitScripts=(v,release)=>v.a.requests.filter(r=>!['index.html',release.asset].includes(r.key))
    .map(r=>[r.key,r.hash]).sort(([u],[v])=>u.localeCompare(v));
  eq(omitScripts(a,mounted),omitScripts(b,candidate));
  eq(a.meta.images.dark,b.meta.images.dark,'different control picture');
  // An animated beam need not be identical at two *different* times.
  // Require a separate original-build run at the same body steps, with
  // no interruption and no forced game state. Match all bytes per eye.
  const steady=await observe(prefix+'-steady-'+hand,hand,true,old,mounted,b);
  eq(steady.meta.images,b.meta.images);
  eq(omitScripts(steady,mounted),omitScripts(a,mounted));
  controls[hand]=steady.meta;
  console.log('STEADY',hand,steady.meta.session,steady.meta.draws,'draws',steady.meta.rules,'rules',steady.meta.requests,'responses');
  const reference=a.meta.images;
  assert.notEqual(reference.dark.raw,reference.waiting.raw);
  for(const [tag,img] of Object.entries(b.meta.images)){
    assert(steady.cache.get(img.raw).equals(b.cache.get(img.raw)),tag);
  }
  for(const v of [a,b])for(const img of Object.values(v.meta.images)){
    if(img.beam)continue;
    eq([img.raw,img.png,img.eyes],[reference.dark.raw,reference.dark.png,reference.dark.eyes]);
  }
  const crossTime={};
  for(const tag of ['after','wait3']){
    const start=a.cache.get(reference.waiting.raw),end=steady.cache.get(steady.meta.images[tag].raw);
    let pixels=0,channels=0,peak=0;
    for(let i=0;i<start.length;i+=3){
      let changed=false;
      for(let j=i;j<i+3;j++)if(start[j]!==end[j]){
        channels++;changed=true;peak=Math.max(peak,Math.abs(start[j]-end[j]));
      }
      if(changed)pixels++;
    }
    crossTime[tag]={pixels,channels,peak};
    console.log('OTHER TIME',hand,tag,JSON.stringify(crossTime[tag]));
  }
  const delta={};
  for(const tag of ['waiting','after','wait3']){
    const [on,off]=tag==='waiting'?[a,b]:[b,a];
    const p=on.meta.images[tag],q=off.meta.images[tag];
    eq([p.k,p.t,p.beam,q.beam],[q.k,q.t,true,false]);
    const dark=off.cache.get(q.raw),light=on.cache.get(p.raw);
    const eyes=[0,1].map(e=>compareEyes(dark,light,e));
    delta[tag]={k:p.k,eyes};console.log('PIXELS',hand,tag,JSON.stringify(eyes));
  }
  matches[hand]={delta,crossTime,otherRules:digest(skipLamp(a)),otherResponses:digest(omitScripts(a,mounted))};
}
const sum=k=>Object.values(visits).reduce((s,v)=>s+v[k],0);
const totals={sessions:Object.keys(visits).length,draws:sum('draws'),rules:sum('rules'),
  requests:sum('requests'),guards:guards.length,stereo:Object.values(visits).reduce((s,v)=>s+Object.keys(v.images).length,0)};
eq(totals.sessions,2*sides.length);eq(totals.guards,totals.sessions*14);
eq(totals.stereo,totals.sessions*4);eq(new Set(Object.values(visits).map(x=>x.session)).size,totals.sessions);
const report={old:mounted.game,game:candidate?.game??null,result:paired?'verified':'control only',
  visits,guards,matches,totals,...(paired?{controls}:{})};
old.site.clean();test?.site.clean();
console.log('AUDIT',JSON.stringify(totals),report.result);
receipt(mode,out,report,'FLASHLIGHT VISITS');
