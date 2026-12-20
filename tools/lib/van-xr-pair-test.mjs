// R493. Read-only adverse controls for the joined observations. Never edit
// the measurement folders. Only a module replay, no browser in this check.
// node tools/lib/van-xr-pair-test.mjs GAME SPRINT WALK PAIR_LOG
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {detail,pair,residuals,together,reachRead} from './van-xr-pair.mjs';
import {packets,events,prior} from './van-xr-read.mjs';
import {schedule,original} from './van-xr-route.mjs';
import {hash} from './listener-walk.mjs';

export async function test(game,sprint,walk,old){
  const eq=assert.deepEqual;
  const {a,b,result}=await pair(game,sprint,walk,old);
  const plans=original(old);
  const before=[a,b].map(r=>hash(r.v));
  const accepted=[],refused=[];
  function reject(label,check){
    assert.throws(check,{name:'AssertionError'},label);
    refused.push(label);
  }
  for(const [i,r] of [a,b].entries()){
    const {v,report}=r,route=schedule(v.mode),label=v.mode;
    eq(packets(v,route),report.timing);eq(events(v),report.path);
    eq(detail(v,report),r.summary);
    const z=prior(report.path,plans[i]),d=result.comparison[i];
    eq(z,r.summary.proof.prior);
    eq([z.agrees,z.checks.inputs],[d.exact,d.exact]);
    eq([z.checks.listener,z.checks.hand,z.checks.end,z.checks.result],[true,true,true,true]);
    eq(d.browser,hash(v.beats.map(b=>b.input)));
    const opposite=prior(report.path,plans[1-i]);
    eq(opposite.agrees,false);accepted.push(label+' versus the other earlier run');
    const tick=v.beats.findIndex(q=>q.step===r.summary.landed.at);
    const grip=r.summary.grip.packet;
    const offer=grip-1;
    assert(tick>=0&&grip>0&&v.log[offer].cur.code==='H2');
    // All changes live for exactly one check and affect private clones.
    function bad(name,change,check){
      const copy=structuredClone(v);change(copy);
      reject(label+': '+name,()=>check(copy));
    }
    for(const [name,change] of [
      ['missing title',q=>q.log.shift()],
      ['one controller',q=>q.log[offer].wish.hands=1],
      ['single eye',q=>q.log[offer].views=1],
      ['interrupted tracking',q=>q.log[offer].seen='hidden'],
      ['earlier squeeze',q=>q.log[offer].controls.left.buttons[1]=1],
      ['wrong time',q=>q.log[grip].clock++],
      ['missing checkpoint',q=>q.shots.pop()],
      ['wrong ending',q=>q.final.t++]
    ])bad(name,change,q=>packets(q,route));
    for(const [name,change] of [
      ['unbroken jar',q=>q.beats[tick].broken=false],
      ['wrong noise maker',q=>q.beats[tick].witness.sound.find(e=>e.what==='thrown').byPlayer=true],
      ['wrong target',q=>q.beats[tick].witness.last++],
      ['second grip',q=>q.log[grip+1].pulses++],
      ['changed offer',q=>q.log[offer].cur.code='H1'],
      ['clipped offer',q=>q.log[offer].inside[1].whole=false],
      ['missing entry',q=>q.beats.find(s=>s.input.hide===1).input.hide=-1]
    ])bad(name,change,q=>detail(q,report));
    if(v.interruption){
      bad('first catch step changed',q=>q.interruption.catch.steps++,q=>packets(q,route));
      bad('continued inputs after catch',q=>q.log[q.interruption.i+1].i=grip+1,q=>packets(q,route));
    }
    const reach=r.summary.reach;
    eq(reach.atGrip.step,r.summary.grip.step);
    eq(reach.lastReach.step,r.summary.grip.offer.step);
    for(const o of reach.outside){
      assert(!o.sides.every(s=>s.whole));
      assert(!o.sampled,'inspect a newly photographed clipped approach separately');
    }
    const off=reach.outside.find(o=>o.sides.every(e=>e.margin<0));
    assert(off);
    const j=v.log.findIndex(p=>p.game.steps===off.step);
    bad('pretend a missing corner is inside',q=>q.log[j].inside[0].whole=true,q=>reachRead(q,route));
    bad('replace the extent by NaN',q=>q.log[j].inside[0].across[0]=NaN,q=>reachRead(q,route));
    bad('missing second eye on the reach',q=>q.log[j].inside.pop(),q=>reachRead(q,route));
  }
  // Exact equality is distinct from the measured vector residual. These
  // controls ensure a tiny data change cannot hide a missing event or a
  // different location, and the two-axis limit is not a per-axis limit.
  const data=[{fx:0,fy:1,fup:0,x:8,y:2,flash:true,throws:[{i:2,x:0,y:0}]}];
  eq(residuals(data,data).exact,true);
  const first=structuredClone(data);delete first[0].fup;
  eq(residuals([...first,...data],[...first,...data]).exact,true);
  accepted.push('matching planar view direction on first tick');
  reject('missing rise on later ticks',()=>residuals([...first,...first],[...first,...first]));
  for(const field of ['fh','ftall']){
    const partial=structuredClone(first);partial[0][field]=field==='fh'?1:[1];
    reject('planar view with '+field,()=>residuals(partial,partial));
  }
  const tiny=structuredClone(data);tiny[0].throws[0].x=1e-8;
  const mark=residuals(data,tiny);
  eq([mark.exact,mark.different,mark.norms.throwMetres],[false,1,1e-8]);
  accepted.push('sub-threshold landing still marked non-exact');
  for(const [label,change] of [
    ['different rule length',(_,q)=>q.pop()],
    ['new field',q=>q.extra=1],
    ['changed light',q=>q.flash=false],
    ['small guard movement',q=>q.x+=1e-9],
    ['large beam change',q=>q.fup=2e-6],
    ['diagonal beam change',q=>q.fx=q.fup=1.5e-6],
    ['missing beam angle',q=>delete q.fup],
    ['nonfinite angle',q=>q.fup=NaN],
    ['removed throw',q=>q.throws=[]],
    ['different jar',q=>q.throws[0].i++],
    ['diagonal landing change',q=>q.throws[0].x=q.throws[0].y=1.5e-6],
    ['landing at limit',q=>q.throws[0].x=2e-6]
  ]){
    const copy=structuredClone(data);change(copy[0],copy);
    reject('residuals: '+label,()=>residuals(data,copy));
  }
  for(const [label,change] of [
    ['wrong GPU',q=>q.card+=' other'],
    ['wrong script',q=>q.script='changed'],
    ['early stick release',q=>q.log[result.split.packets-1].controls.n++],
    ['other frame label',q=>q.shots[0].label='elsewhere'],
    ['other body',q=>q.log[160].game.steps++],
    ['other event',q=>q.beats[200].witness.t++],
    ['fewer early views',q=>q.shots.shift()]
  ]){
    const q=structuredClone(b.v);change(q);
    reject(label,()=>together(a.v,q));
  }
  reject('reversed visits',()=>together(b.v,a.v));
  reject('reused visit',()=>together(a.v,a.v));
  // Image equality is a result. An unexpected difference must be reported,
  // not normalised away or rejected in favour of an identical pair.
  const other=structuredClone(b.v);
  other.shots[0].frames[0].image.rgb='altered';
  const mixed=together(a.v,other);
  eq([mixed.sameRGB,mixed.shots[0].same[0]],[false,false]);
  accepted.push('different RGB explicitly flagged');
  eq([a,b].map(r=>hash(r.v)),before);
  eq(together(a.v,b.v),result.split);
  eq(new Set(refused).size,refused.length);
  return {scope:'Adverse controls in memory only',visits:before,observed:accepted,count:refused.length,refused};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert.equal(process.argv.length,6);
  console.log(JSON.stringify(await test(...process.argv.slice(2))));
}
