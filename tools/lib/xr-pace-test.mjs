// Tests for the part 3 reader, no GPU and no headset session.
// node tools/lib/xr-pace-test.mjs [--archives]
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { timing, scale, route, intro, plan, leftSamples } from './xr-pace-read.mjs';
import { sha, revision } from './xr-split-evidence.mjs';
import { recount } from './probe-time.mjs';
const eq=assert.deepEqual;
const {targetFps,draw:{pace}}=JSON.parse(read('config/showcase.json')).tiers.quest;
let refused=0,pairs=0;
function fail(data,change,check) {
  const copy=structuredClone(data);
  change(copy);
  assert.throws(()=>check(copy),{name:'AssertionError'});
  refused++;
}
// Deliberately distinguish requested viewport scale from received size.
const sample=(pictures,step)=>({pictures,presenting:true,
  play:{on:true,paceMs:1000/targetFps,share:pace.steps[step],step,steps:pace.steps},
  xr:{asked:pace.steps[step],can:true,ticks:pictures,eyes:[[320,320],[320,320]],asks:step+1}});
const packets={p0:{pictures:0,play:{on:true},presenting:false},p1:sample(5,0),
  p2:sample(pace.window+6,0),p3:sample(pace.window+9,1),fed:{share:pace.steps[1]}};
const s=scale(packets);eq(s.actualBefore,s.actualAfter);assert(s.asks[1]>s.asks[2]);
fail(packets,z=>z.p3.xr.ticks--,scale);
fail(packets,z=>z.fed.share=1,scale);
fail(packets,z=>z.p1.xr.eyes.pop(),scale);
fail(packets,z=>z.p2.xr.asked/=2,scale);
for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  const a=plan(12,4,[i,j]);
  eq(new Set(a).size,3);assert(a.includes(i) && a.includes(j));
  for (const t of [i,j]) if (t%4===0) eq(a[t/4],t);
  pairs++;
}
eq(plan(12,4,[10,9]),[0,9,10]);
eq(plan(12,4,[4,5]),[5,4,8]);
eq(plan(12,4,[5,4]),[5,4,8]);
eq(plan(12,4,[8,8]),[0,4,8]);
console.log(JSON.stringify({kind:'synthetic only',pairs,refused}));

if (process.argv[2]==='--archives') {
  const old='2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d',label=old.slice(0,7);
  // Earlier board, not the candidate. Only compare fields whose program
  // and settings are verified unchanged.
  execFileSync('git',['diff','--exit-code',old,revision,'--','src/xr/numbers.js','src/xr/probe.js',
    'src/core/probe.js','config/showcase.json','config/measure.json']);
  const pins={
    normal:'34c00bb6701269373963789d82c1764563e56494d87ad043603a529920c46b42',
    glide:'fc4aa3bdece0df5f3d50d7ac3580df2f1b2a12c1950425885d919679f5d90060',
    cuts:'5d496f7acb089cd78598d6913abb4f06722e6e5ee2882ca0e513e7fa17a41ef1',
    probe:'bb8fc8b0a65b68308979f5e53453e72edad05c95ca06e9e9586b27083e24b6bc'
  };
  function visit(tag) {
    const b=read('out/work/board369-test/'+tag+'/visit.json.gz');
    eq(sha(b),pins[tag]);
    const r=JSON.parse(gunzipSync(b));
    eq([r.identity.game,r.key,r.errors,r.bad],[old,tag,[],[]]);
    return r;
  }
  const normal=visit('normal').start.probe, fixed=visit('cuts'), motion=visit('glide'), prior=visit('probe');
  intro(normal);eq([normal.phase,normal.n,normal.armed],['board',0,true]);
  fail(normal,p=>p.startLines[3].text='Takes 1 second.',intro);
  fail(normal,p=>p.startLines.pop(),intro);
  fail(normal,p=>p.glide=true,intro);
  const path=p=>route(p,.063,6);
  const a=fixed.result.probe, b=motion.result.probe;
  const one=path(a),two=path(b),three=path(prior.finish.probe);
  eq([one.moves.length,two.moves.length],[5,11]);eq(one.views,three.views);
  eq(a.trail.filter(row=>row[0]>=0),prior.finish.probe.trail.filter(row=>row[0]>=0));
  const seen=fixed.frames.map(f=>[f.n,f.dark,+f.eyes[0].lit.toFixed(4),+f.eyes[0].mean.toFixed(2)]);
  const left=leftSamples(seen,a);
  fail(a,p=>p.trail.splice(8,1),path);
  fail(a,p=>p.trail.find(r=>r[0]===4)[1]=0,path);
  fail(a,p=>p.trail[0][2]+=.01,path);
  fail(a,p=>p.places[1]=p.places[2],path);
  fail(a,p=>p.lines.pop(),path);
  fail(a,p=>p.trail.at(-1)[5]+=2,path);
  fail(b,p=>p.trail.find(r=>r[0]===2)[1]=1,path);
  const check=s=>leftSamples(s,a);
  fail(seen,s=>s[0][2]=.01,check);
  fail(seen,s=>s[1][3]=s[2][3],check);
  fail(seen,s=>s.reverse(),check);
  fail(seen,s=>s.pop(),check);
  const laps=f=>timing(f,12,label);
  let intervals=0;
  for(const [facts,stamps] of [[prior.flat.facts,prior.flat.trace.stamps],
                                [prior.xr.facts,prior.xr.stamps.map(v=>v[0])]]) {
    const measured=laps(facts),fromIntervals=recount(stamps,facts,12);
    for (const [j,k] of measured.entries()) {
      const x=fromIntervals[j];
      eq(x.pictures,k.intervals);
      assert(Math.abs(x.elapsedMs-k.ms)<.00051 && Math.abs(x.fps-k.calculatedRate)<.00051);
      intervals+=k.intervals;
    }
    fail(facts,f=>f.first.fps=targetFps,laps);
    fail(facts,f=>f.second.tookMs++,laps);
    fail(facts,f=>f.first.pictures++,laps);
    fail(facts,f=>f.second.callsAtPicture=12,laps);
    fail(facts,f=>f.budget.overCalls=!f.budget.overCalls,laps);
    fail(facts,f=>f.paceIs='measured',laps);
    fail(facts,f=>f.text=f.text.replace('MEASURED','TARGET'),laps);
    fail(facts,f=>f.commit=revision.slice(0,7),laps);
  }
  console.log(JSON.stringify({kind:'archived speed-board controls only, not R492',old,intervals,
    fixed:one.views,cuts:one.moves.map(m=>m.at),left,movingDiagnostic:two.moves.length,
    normalCompleted:normal.n,refusedIncludingSynthetic:refused}));
} else eq(process.argv.length,2);
