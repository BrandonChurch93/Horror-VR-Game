// R659. Re-play the recorded human rule inputs in an untouched night with
// the simulation's trace on. A crash is heard from the noise node. A step
// is heard at the walking distance to the guard BEFORE the Listener moves.
// This verifies game events, not the sound mix or what a human can hear.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {hz,per,nav,rules,world,sim,sha,hash} from './listener-walk.mjs';
import {order} from './relay-office-live.mjs';
import {cases} from './relay-run.mjs';
const eq=assert.deepStrictEqual,w='out/work/',rnd=x=>+x.toFixed(6);
const {IP,IX,WT}=world,{listener:l}=rules;
const radius={run:l.hearRun,walk:l.hearWalk,sneak:l.hearSneak};
const trolley=nav.noise.find(q=>q.code==='N21'),carry=rules.noise[trolley.reach];
eq([hz,per,radius,carry,trolley.node],[60,15,{run:20,walk:9,sneak:2.5},25,5671]);
const grid=(a,b)=>Array.from({length:(b-a)/per+1},(_,i)=>a+i*per);
const clean=x=>JSON.parse(JSON.stringify(x));
function ends(node,hop){
  return hop?[[node,hop[2]],[hop[0],hop[1]-hop[2]]]:[[node,0]];
}
function onEdge(c){
  const {node,tgt,budget}=c;
  if(tgt===undefined||node===tgt||budget<=0)return ends(node);
  const to=sim.nextHop(node,tgt);
  for(let i=IP[node];i<IP[node+1];i++)if(IX[i]===to)
    return ends(node,[to,WT[i],Math.min(WT[i],budget)]);
  assert.fail('edge missing from map');
}
export function range(c,p){
  const a=onEdge(c),b=ends(p.node,p.hop),air=Math.hypot(c.px-p.px,c.py-p.py);
  if(a.length===2&&b.length===2&&a.every(([i])=>b.some(([j])=>i===j)))return air;
  return Math.max(air,Math.min(...a.flatMap(([i,r])=>b.map(([j,s])=>r+s+sim.dist(i,j)))));
}
export function hear(v){
  const m=v.mode,n=sim.openNight(rules,null,1180,{tell:true,trace:true});
  const caught=m==='trolley'||m==='sprint',fixed=m==='restart',later=!!(fixed||m==='trolley'||m==='shallow');
  const stance=[],heard=[],changes=[],postErrors=[],log=[],feet=[],near=[],events=[],modes=[];
  let bump=null,closest=null,guardMin=null,periods=0;
  for(const [i,b] of v.beats.entries()){
    const {step:k,input,witness:q}=b,who=n.C[2],old={...who};
    eq([who.id,k],['listener',i*per]);assert(!n.done);
    n.tick(structuredClone(input));
    // Confirm we are tracing the same night, even before the split.
    eq([n.t,who.mode,who.node,who.last,who.heardAt,n.posOf(who),who.dP,clean(n.sounds)],
       [q.t,q.mode,q.node,q.last,q.heard,q.at,q.dist,q.sound],m+' observer '+k);
    if(k<=9436)continue;
    periods++;
    eq([!!n.F.mask,!!n.F.pa,b.wet],[false,false,[]]);
    if(who.mode!==old.mode)modes.push([k,who.mode]);
    for(const e of n.told)if(e.type==='heard')log.push([k,e.what,e.r,e.from]);
    for(const s of b.sounds)if(!['music','heartbeat','breath','creature'].includes(s.what))events.push([k,s]);
    const d=range(old,n.P);
    assert(Math.abs(range(who,n.P)-q.dist)<1e-7,'post-move '+m+' '+k);
    if(guardMin===null||d<guardMin[1])guardMin=[k,d];
    const audible=[];
    for(const s of q.sound){
      eq([s.byPlayer,s.hide],[true,-1]);const foot=!!s.self;
      const rad=foot?radius[s.what]:carry,metres=foot?d:sim.dist(old.node,s.node);
      assert(Number.isFinite(rad));eq([s.r,s.loud],[rad,!foot||s.what==='run']);
      const yes=metres<=rad;
      if(foot){
        feet.push([k,s.what,false]);
        if(yes!==(q.dist<=rad))postErrors.push([k,rnd(d),rnd(q.dist),yes]);
        if(s.what==='walk'&&(closest===null||d<closest[1]))closest=[k,d];
      }else{
        eq([m,k,s.node,who.last,old.node,input.bumps],['trolley',20325,trolley.node,trolley.node,2241,[20]]);
        eq(bump,null);bump=[k,rad,rnd(metres),rnd(d),rnd(q.dist)];
        assert(yes&&d>radius.walk);
      }
      if(yes)audible.push(foot?s.what:'N21');
      stance.push([k,s.node,rad,rnd(metres),yes]);
    }
    // No competing cues in range in these visits. Check even the
    // callbacks that have a warning or repair cue but no noise event.
    assert(audible.length<=1);eq(q.heard,audible.length?q.t:old.heardAt,m+' heard '+k);
    if(audible.length)heard.push([k,audible[0]]);
    if(q.heard!==old.heardAt)changes.push(k);
    if(input.fix===1){
      eq([m,q.sound,who.mode],['restart',[],'patrol']);near.push([k,rnd(d)]);
    }
  }
  const cues=name=>events.filter(([,s])=>s.what===name),times=name=>cues(name).map(x=>x[0]);
  const first=m==='sprint'?9540:20325,last=m==='sprint'?9630:20595;
  eq(modes,caught?[[first,'hunt']]:[]);
  eq(heard,m==='sprint'?grid(9540,9585).map(k=>[k,'run']):
    m==='trolley'?[[20325,'N21'],...grid(20505,20595).map(k=>[k,'walk'])]:[]);
  eq(changes,heard.map(x=>x[0]));
  eq(log,m==='sprint'?[[9540,'run',20,12.3]]:m==='trolley'?
    [[20325,'loud',25,19.4],[20505,'walk',9,7.5],[20565,'walk',9,3.5]]:[]);
  eq(cues('steps').map(([k,s])=>[k,s.pace,s.wet]),feet);
  eq(times('knocked'),m==='trolley'?[20325]:[]);
  if(bump)eq(cues('knocked')[0][1].thing,trolley.code);
  eq(times('out of hiding'),later?[17970]:['probe','open'].includes(m)?[]:[9525]);
  eq(cues('cloth'),times('out of hiding').map(k=>[k,{what:'cloth',why:'out'}]));
  for(const name of ['hunt starts','sting','scream','catch hit']){
    eq(cues(name).map(([k,s])=>[k,s.who]),caught?[[['scream','catch hit'].includes(name)?last:first,'listener']]:[]);
  }
  if(caught)eq(cues('catch hit')[0][1].after,+(rules.stage.catch.turn/2+rules.stage.catch.face*rules.stage.catch.lunge).toFixed(3));
  eq(times('fault starts'),later?[16830]:[]);
  eq(times('fault'),later?grid(16830,m==='trolley'?20595:fixed?21480:21720):[]);
  eq(times('fault fixed'),fixed?[21495]:[]);
  eq(times('fixing'),fixed?grid(21030,21480):[]);
  for(const [,s] of cues('fixing'))eq([s.job,s.loud],['J11',false]);
  for(const name of ['fault starts','fault','fault fixed'])for(const [,s] of cues(name))eq(s.job,'J11');
  eq(near.map(a=>a[0]),fixed?grid(21030,21495):[]);
  const strides=Object.fromEntries(Object.keys(radius).map(a=>[a,feet.filter(t=>t[1]===a).length]));
  return {mode:m,periods,strides,heard,log,bump,postErrors,closest:closest&&[closest[0],rnd(closest[1])],
    guardMin:guardMin&&[guardMin[0],rnd(guardMin[1])],atButton:near.length?Math.min(...near.map(q=>q[1])):null,
    fixes:near.length,fixSounds:times('fixing').length,alarm:times('fault').length,
    hunt:times('hunt starts'),caught:times('scream'),trace:hash(stance),events:hash(events)};
}
const soft=cases.map(n=>n.split(':')[0]);
function recording(m,gpu){
  const src='relay506-'+(gpu?'cloud/':'control/'),name=m+(gpu?'/':'-')+'visit.json.gz';
  const b=read(w+src+name);
  if(gpu)eq(JSON.parse(read(w+src+'receipt.json')).entries[name],[b.length,sha(b)]);
  const v=JSON.parse(gunzipSync(b));eq(v.mode,m);return v;
}
// Firefox/Chromium or two Chromium builds can round the normalized aim
// unit vector differently. Do not round any noise, distance, pose,
// callback time or rule result. The same bound is used by the independent
// game replay. Keep all deltas, prove every remaining field exactly.
export function pair(m,u,v){
  eq(u.length,v.length);
  const diffs=[];
  for(const [i,b] of v.entries()){
    const a=u[i],test={...b,input:{...b.input}};
    for(const k of ['fx','fy','fup']){
      const l=a.input[k],r=b.input[k];if(Object.is(l,r))continue;
      const d=Math.abs(l-r);
      assert(Number.isFinite(l)&&Number.isFinite(r)&&d<3e-11,m+' aim at '+b.step);
      test.input[k]=l;diffs.push([i,k,d]);
    }
    eq(a,test,m+' software callback '+i);
  }
  console.log('Paired controls',m,u.length,diffs.length,Math.max(0,...diffs.map(x=>x[2])),hash(diffs));
}
export function confirm(gpu){
  const modes=gpu?order:soft,a=modes.map(m=>{
    const v=recording(m,gpu),q=hear(v);
    console.log('Hearing',JSON.stringify(q));
    if(gpu&&soft.includes(m)){
      const u=recording(m,false);
      pair(m,u.beats,v.beats);
      eq(hear(u),q);
    }
    return q;
  });
  const index=Object.fromEntries(a.map(x=>[x.mode,x]));
  eq(index.restart.trace,index.shallow.trace);
  assert.notEqual(index.restart.events,index.shallow.events);
  eq(index.trolley.postErrors.map(a=>a[0]),[20475,20490]);
  const altered=[
    ['trolley',20325,b=>{b.witness.sound.shift();}],
    ['trolley',20490,b=>{b.witness.heard=b.witness.t;}],
    ['sprint',9540,b=>{b.sounds=b.sounds.filter(x=>x.what!=='sting');}],
    ['restart',21030,b=>{b.sounds.find(s=>s.what==='fixing').loud=true;}],
    ['restart',21495,b=>{b.sounds=b.sounds.filter(x=>x.what!=='fault fixed');}],
    ['shallow',21495,b=>{b.sounds=b.sounds.filter(x=>x.what!=='fault');}]
  ];
  for(const [m,k,edit] of altered){
    const v=recording(m,gpu),b=v.beats.find(t=>t.step===k);edit(b);
    assert.throws(()=>hear(v),assert.AssertionError,m+' '+k+' accepted corrupt log');
  }
  console.log('Confirmed',a.length,hash(a),'paired subset',hash(soft.map(m=>index[m])),'rejected',altered.length);
  return a;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['gpu','control'].includes(op));confirm(op==='gpu');
}
