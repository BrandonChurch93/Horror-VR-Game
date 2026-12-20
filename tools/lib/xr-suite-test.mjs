// A forged summary, missing page, altered measurement, reversed order,
// stale process or copied transcript must not create a pass.
// node tools/lib/xr-suite-test.mjs out/work/trial384 out/work 1 [2 [3]]
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {candidate,sha} from './xr-split-evidence.mjs';
import {closed,verify,total} from './xr-suite-read.mjs';
import {centre,tail} from './xr-strike-read.mjs';
import {inspect} from './xr-impact-read.mjs';
const [root,logs,...ids]=process.argv.slice(2),eq=assert.deepEqual,refused=[];
const rejects=(why,fn)=>{assert.throws(fn,undefined,why);refused.push(why);};
const sync=Buffer.alloc(640*320*3);
for(let y=0;y<320;y++)for(let x=0;x<640;x++){
  const at=3*(y*640+x);
  const v=x>=320?255:((x+y)%2?8:0);
  sync.fill(v,at,at+3);
}
const flat=centre(sync,0),white=centre(sync,1);
eq([flat.low,flat.high,flat.over8,flat.black,white.white,white.over8],[0,8,0,12800,25600,0]);
// A step of exactly 8 is excluded. A 9-level single-pixel spike has
// four neighbours in the centre, but only two at its top-left corner.
for(const [x,y,edges] of [[100,100,4],[80,80,2],[20,20,0]]){
  const b=Buffer.alloc(sync.length);b.fill(9,(x+y*640)*3,(x+y*640+1)*3);
  eq(centre(b,0).over8,edges);eq(centre(b,1).over8,0);
}
rejects('short eye',()=>centre(sync.subarray(3),0));
rejects('other eye',()=>centre(sync,2));
const parts=ids.map(Number);assert(parts.length);
eq(parts,[1,2,3].slice(0,parts.length));
const c=candidate(root),visits=[];
for(const p of parts){
  const {visits:[v],...one}=await verify(root,logs,p);
  assert(!('verdict' in one));visits.push(v);
  const {runs:[r]}=c.reports(p),l=read(join(logs,'checks384-'+v.tag.slice(3)+'.out'),'utf8');
  const jobs=read(join(logs,'jobs384.log'),'utf8');
  const bad=(why,fn)=>{
    const b={r:structuredClone(r),l,jobs,h:v.report};
    fn(b);
    const different=JSON.stringify(b.r)!==JSON.stringify(r);
    assert(b.l!==l||b.jobs!==jobs||b.h!==v.report||different,'no mutation: '+why);
    // For a changed report, also change its checksum in the copy of
    // the log. Require rejection for the discrepancy, not a stale hash.
    if(different){
      b.h=sha(JSON.stringify(b.r,null,2)+'\n');
      b.l=b.l.replace(v.report,b.h);
    }
    rejects(p+': '+why,()=>closed(b.r,b.l,b.jobs,b.h));
  };
  bad('wrong stamp',b=>b.r.commit='8ecbec4');
  bad('time outside visit',b=>b.r.when='2026-12-12T21:55:00.000Z');
  bad('same clock last year',b=>b.r.when=b.r.when.replace(/^2026/,'2025'));
  bad('different measurement',b=>b.r.checks[0].measured+=' modified');
  bad('skipped row',b=>b.r.checks.pop());
  bad('double count',b=>b.r.checks[1]=b.r.checks[0]);
  bad('wrong sequence',b=>b.r.checks.reverse());
  bad('mislabeled judgement',b=>b.r.checks[0].judged=false);
  bad('foreign picture',b=>{if(p===3)b.r.pictures[0]='out/work/302third/eye-probe.png';
    else b.r.pictures[0].file='out/work/302second/eye-title.png';});
  bad('owner exit',b=>b.l=b.l.replace('OWNER EXIT 0','OWNER EXIT 1'));
  bad('changed total',b=>b.l=b.l.replace('of 3, the ','of 4, the '));
  bad('truncated log',b=>b.l=b.l.trimEnd());
  bad('extra attempt',b=>b.jobs+=b.l.split('\n')[0]+'\n');
  bad('unknown hash',b=>b.h='a'.repeat(64));
  bad('incomplete row',b=>b.l=b.l.replace('PASS  ','NOT JUDGED  '));
  bad('missing picture with adjusted summary',b=>{
    b.r.pictures.pop();
    const summary='One report only: '+p+' '+v.checked+' 0 0 PASS ';
    b.l=b.l.replace(summary+v.shots,summary+(v.shots-1));
  });
  if(p!==3){
    bad('missing page result',b=>b.l=b.l.replace('PASS  no page error:', 'NOT JUDGED  no page error:'));
    bad('unreported warning',b=>b.r.warnings.push({text:'unregistered',step:1,presenting:true}));
  }
  if(r.part.onTheWay.length)bad('transit not evidence',b=>b.r.part.onTheWay.shift());
  if(p===2){
    const {results}=inspect(r);
    for(const [i,f] of r.catchFills.entries()){
      const t=results[i],a=tail(f,t);
      assert(a.signals>1&&a.start===f.shotAt);
      for(const [key,edit] of [['late sample',q=>q.series.at(-1).steps++],
        ['short trace',q=>q.walk.pop()],['lost sample',q=>q.series.pop()],
        ['single eye',q=>q.series.at(-1).head.pop()]]){
        const q=structuredClone(f);edit(q);rejects(t.who+': '+key,()=>tail(q,t));
      }
    }
  }
  if(p<3)rejects('incomplete '+p,()=>total(visits));
}
if(visits.length===3){
  const v=total(visits);eq([v.passed,v.distinct],[85,84]);
  for(const key of ['report','log','tag','when','index']){
    const b=structuredClone(visits);b[1][key]=b[0][key];
    rejects('same '+key,()=>total(b));
  }
  rejects('reversed',()=>total([...visits].reverse()));
}
console.log(JSON.stringify({parts,eyeControls:8,count:refused.length,refused}));
