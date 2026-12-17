// R405 · independently recount the six archived VR 214 observations. No game launch.
// node tools/lib/repair-hand-receipt.mjs <directory-of-receipt> [--controls]
// The older releases MUST be bad controls. Do not use the supplied sums or verdicts.
import { readFileSync as read, readdirSync as ls } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { BODY_HZ as hz, RULES_DT as dt, BODY_PER_RULE as stride } from '../../src/core/time.js';

const [, , dir, test]=process.argv;
assert(dir && (!test || test==='--controls'),'Need the original VR 214 receipt');
const base='ac43bfc2727841fb4ae84d0de4a0d69542e8fb21', trial='2a7f302e356cb5a90ca65a22dbb3ea56f1ed407a';
const hash=x=>createHash('sha256').update(x).digest('hex');
const file=p=>read(join(dir,p));
const git=(...a)=>execFileSync('git',a,{maxBuffer:8*1024*1024});
const notes=read(new URL('../../kit/mail/vr-builder-214-r405-b-compare.md',import.meta.url),'utf8');
const pins=new Map([...notes.matchAll(/^\| (xrturn-[\w-]+\.json) \| (\d+) B \| ([a-f0-9]{64}) \|$/gm)]
  .map(([,name,bytes,digest])=>[name,{bytes:+bytes,digest}]));
assert.equal(pins.size,6);
assert.equal(hash(file('xrturn.mjs')),'090b08f12d03bcea0e2867336407af87588bca86055832bd94632c944a0340f0');
assert.deepEqual(ls(dir).filter(n=>/^xrturn-.*\.json\.gz$/.test(n)).sort(),[...pins.keys()].map(n=>n+'.gz').sort());
// Capture inputs from the pinned base, not from any later tune or edited checkout.
const inputs=['data/rooms.json','data/map.json','config/rules.json','src/core/time.js','src/xr','tools/xrfixdo.mjs'];
git('diff','--exit-code',base,trial,'--',...inputs);
assert(read(new URL('../../src/core/time.js',import.meta.url)).equals(git('show',base+':src/core/time.js')));
// A held XR frame resets alpha in both trees; only B exposed it through the flat test clock.
// The baseline's missing reading is NOT an observed zero.
assert.match(git('show',base+':src/xr/index.js').toString(),/if \(fed >= 0\).*clock\.alpha = 0;/);
for(const [rev,hasAlpha] of [[base,false],[trial,true]]){
  const api=git('show',rev+':src/main.js').toString().split('\n').find(l=>l.includes('app.clock ='));
  assert(api && api.includes('alpha: clock.alpha')===hasAlpha);
}
const [rooms,map,rules]=inputs.slice(0,3).map(p=>JSON.parse(git('show',base+':'+p)));
assert.equal(dt,rules.dt);assert.equal(stride,hz*dt);
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const eps=1e-6, near=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=eps;
const mm=(grip,axis,degrees)=>{
  assert('xyz'.includes(axis)&&axis.length===1);
  const r=Math.hypot(...grip.filter((v,i)=>i!=='xyz'.indexOf(axis)));
  return 2000*r*Math.sin(Math.abs(degrees)*Math.PI/360); // end-to-end chord, not arc length
};
function inspect(j,code,per,old){
  const job=map.jobs.find(r=>r.code===code),secs=job.secs;
  const parts=rooms[job.room].own_things.find(q=>q.code===code).move;
  assert.equal(parts.length,2);
  const [a,b]=parts,button=a.kind==='slide',boundary=(a.share??1)/((a.share??1)+(b.share??1)),cut=secs*boundary;
  assert.equal(j.code,code);assert.equal(j.secs,secs);assert.equal(j.fix,job.fix);
  assert.deepEqual(j.bodies,parts.map(q=>q.body+'@'+code));assert.equal(j.firstSecs,cut);
  assert.deepEqual(j.kinds,[button?'button':'handle','knob']);assert.deepEqual(j.back,[button,false]);
  assert.deepEqual(j.shares,[[0,boundary],[boundary,1]]);assert.deepEqual(j.from,[a.from,b.from]);
  assert.equal(cut%dt,0);assert(secs-cut>dt && stride%per===0 && b.kind==='turn');
  const t=j.trace, group=k=>t.filter(q=>q.tag===k), first=group('first'),second=group('second');
  const rest=group('rest'),after=group('after'),count=first.at(-1),free=group('let go')[0],back=second[0];
  const start=t[0],fixed=group('fixed')[0],end=t.at(-1);
  assert(first.length&&second.length);
  assert.deepEqual(t.map(q=>q.tag),['broken',...first.map(q=>q.tag),'let go',
    ...Array(2*hz/per).fill('rest'),...second.map(q=>q.tag),'fixed',...Array(hz/per).fill('after')]);
  // All counted instants in this sample land exactly on the rule boundary. Infer its
  // phase from the first tick; verify the rest, independent of absolute title time.
  const origin=t.find(q=>q.worked>0).step-stride;
  const earned=u=>clamp(u,0,cut)+clamp(u-cut-2,0,secs-cut);
  let prevA=0,prevB=0,largestTurn=0,peak=0,apart=0;
  for(const [i,q] of t.entries()){
    const prev=t[i-1],delta=i?q.step-prev.step:0;
    const error=code+' '+i+' '+q.tag;
    assert(Number.isInteger(q.step)&&Number.isFinite(q.t)&&q.alpha===(old?null:0),error+' clock');
    const expectSteps=q===first[0]?(button?2:3):q===back?3:q===fixed?2:1;
    if(i)assert.equal(delta,per*expectSteps,error+' sample gap');
    const tick=Math.floor((q.step-origin)/stride),u=tick*dt,phase=(q.step-origin-tick*stride)/stride;
    const total=earned(u),was=earned(u-dt);
    assert.equal(q.t,start.t+u,error+' time');
    assert.equal(q.worked,total,error+' credit');
    assert.equal(q.fixedAt,total===secs?start.t+secs+2:-1,error+' finish');
    const turn=total===secs?-1:total<cut?0:1;
    assert.equal(q.turn,turn,error+' turn');
    assert.deepEqual(q.in,[turn===0,turn===1],error+' in turn');
    assert.deepEqual(q.role,[['rest','rest'],['now','wait'],['done','now']][turn+1],error+' role');
    assert.equal(q.use,['first','second'].includes(q.tag),error+' use');
    assert.deepEqual(q.held,[!button&&q.tag==='first',q.tag==='second'],error+' hold');
    for(const k of ['k','local','v','apart'])assert.equal(q[k].length,2,error+' width');
    const w=was+phase*(total-was),split=old?boundary*(secs-dt):cut;
    let p=clamp(w/split);
    if(button){ // reset has a return spring; motor speed is limited by the recorded trip time
      const limit=delta/hz/rules.stage.move.trip;
      p=prevA+clamp((w<split?p:0)-prevA,-limit,limit);
    }
    const d=clamp((w-split)/(secs-dt-split));
    for(const [k,pos] of [p,d].entries()){
      assert(near(q.k[k],pos)&&near(q.local[k],pos),error+' progress '+k);
      const m=parts[k];
      assert(near(q.v[k],m.from+(m.to-m.from)*pos),error+' value '+k);
      if(button&&!k)assert.equal(q.apart[k],null);
      else {assert(near(q.apart[k],0)&&q.apart[k]>=0,error+' grip report');apart=Math.max(apart,q.apart[k]);}
    }
    assert(q.k[1]>=prevB-1e-9&&(button||q.k[0]>=prevA-1e-9),error+' reversed');
    if(total<=cut)largestTurn=Math.max(largestTurn,Math.abs(q.v[1]-b.from));
    if(q.tag==='second'&&prev.tag==='second')peak=Math.max(peak,Math.abs(q.v[1]-prev.v[1])*hz/delta);
    prevA=q.k[0];prevB=q.k[1];
  }
  assert(count.worked===cut&&first.at(-2).worked===cut-dt&&free.worked===cut&&free.t===count.t);
  assert.equal(rest.at(-1).step-free.step,2*hz);assert.equal(rest.at(-1).t-free.t,2);
  assert.equal(back.worked,cut);assert.equal(back.t,free.t+2);
  assert(near(back.v[1],rest.at(-1).v[1])&&near(rest.at(-1).k[0],button?0:1));
  assert.equal(second.at(-1).fixedAt-back.t,secs-cut);assert.equal(second.at(-2).fixedAt,-1);
  assert.equal(end.step-fixed.step,hz);assert.equal(end.t-fixed.t,1);assert.equal(after.length,hz/per);
  assert(near(end.v[1],b.to)&&near(end.v[0],button?a.from:a.to));
  assert.equal(largestTurn>eps,old,'baseline must reproduce the premature turn; trial must not');
  const settled=rest.find(q=>near(q.k[0],button?0:1));
  return {code,rows:t.length,cut,remaining:fixed.fixedAt-back.t,peakDegSec:peak,earlyDegrees:largestTurn,
    fromCountMm:button?null:mm(a.grip,a.axis,settled.v[0]-count.v[0]),
    coastMm:button?null:mm(a.grip,a.axis,settled.v[0]-free.v[0]),afterReleaseSteps:settled.step-free.step,
    xrToRoomMm:1000*apart};
}

function run(x,old,side){
  const single=side==='J7-per1',codes=single?['J7']:['J3','J7','J8'];
  assert.equal(x.commit,(old?base:trial).slice(0,8));
  assert.equal(x.hand,side==='right'?'the RIGHT controller fixes (?xrlight=left)':'the LEFT controller fixes');
  assert.equal(x.per,single?1:3);assert.equal(x.seed,1);assert.equal(x.head,1.7);
  assert.equal(x.emulator,'iwer 2.9.2, Meta Quest 3');assert.deepEqual(x.window,{width:640,height:320});
  assert.deepEqual(x.only,codes);assert.deepEqual(Object.keys(x.jobs),codes);
  assert.equal(x.endedAt,'night');
  return codes.map(c=>inspect(x.jobs[c],c,x.per,old));
}
const views={},summary=[];
for(const old of [true,false])for(const side of ['left','right','J7-per1']){
  const build=old?'base-ac43bfc2':'b-2a7f302e',name='xrturn-'+build+'-'+side+'.json';
  const pin=pins.get(name), raw=gunzipSync(file(name+'.gz'),{maxOutputLength:pin.bytes});
  assert.equal(raw.length,pin.bytes);assert.equal(hash(raw),pin.digest,name);
  const x=JSON.parse(raw),results=run(x,old,side);
  views[build+'-'+side]=x;
  const match=results.filter(r=>r.earlyDegrees<=eps).length;
  console.log(build,side,'no early turn',match+'/'+results.length);
  for(const result of results)summary.push({build,side,...result});
}
const normalized=t=>t.map(q=>({...q,step:q.step-t[0].step}));
// Do not claim these files are bit-identical. Record every last-place difference
// on the spring's return while still comparing work, time, every grip and all
// second-part values exactly. Each pose already had to pass the prescribed eps above.
const diffs=[];
for(const build of ['base-ac43bfc2','b-2a7f302e'])for(const code of ['J3','J7','J8']){
  const rows=side=>normalized(views[build+'-'+side].jobs[code].trace);
  const l=rows('left'),r=rows('right');
  assert.equal(l.length,r.length);
  for(const [i,left] of l.entries()){
    const right=r[i];
    if(code==='J3'&&left.tag==='rest'){
      const fields=['v','k','local'],changed=fields.filter(k=>left[k][0]!==right[k][0]);
      if(changed.length){
        assert.deepEqual(changed,fields);assert(left.k[0]>0 && left.k[0]<1 && left.worked===3);
        const delta=fields.map(k=>Math.abs(left[k][0]-right[k][0]));
        assert(delta.every(x=>x<=eps));
        diffs.push([build,i,delta]);console.log('Nonidentical reset return, zero-based row:',build,i,...delta);
      }
      const withoutSpring=q=>({...q,...Object.fromEntries(fields.map(k=>[k,q[k].slice(1)]))});
      assert.deepEqual(withoutSpring(left),withoutSpring(right),build+' '+code+' row '+i);
    }else assert.deepEqual(left,right,build+' '+code+' row '+i);
  }
}
assert.deepEqual(diffs.map(x=>x.slice(0,2)),[['base-ac43bfc2',60],['b-2a7f302e',63],['b-2a7f302e',64],['b-2a7f302e',65]]);
console.table(summary.filter(a=>a.side!=='right').map(v=>Object.fromEntries(Object.entries(v).map(([k,x])=>
  [k,typeof x==='number'?+x.toFixed(5):x]))));
console.log('Verified',summary.length,'repair traces,',summary.reduce((n,r)=>n+r.rows,0),'readings. XR to room is NOT fingertip distance.');
if(test){
  // Exercise the semantic checks after authentication. None of the original bytes is rewritten.
  const original=views['b-2a7f302e-left'];
  const controls=[
    (x,t)=>{x.hand=views['b-2a7f302e-right'].hand;},
    (x,t)=>{t.splice(t.findIndex(q=>q.tag==='rest'),1);},
    (x,t)=>{t.find(q=>q.tag==='rest').held[1]=true;},
    (x,t)=>{t.find(q=>q.tag==='let go').worked+=dt;},
    (x,t)=>{const q=t.findLast(q=>q.tag==='rest');q.k[1]=q.local[1]=.01;q.v[1]=.9;},
    (x,t)=>{t.find(q=>q.tag==='second').apart[1]=.03;},
    (x,t)=>{t.find(q=>q.tag==='second').step+=x.per;},
    (x,t)=>{t.findLast(q=>q.tag==='second').fixedAt-=dt;},
    (x,t)=>{t.at(-1).v[1]-=.1;},
    (x,t)=>{t.find(q=>q.tag==='after').in[1]=true;},
  ];
  for(const change of controls){
    const x=structuredClone(original);change(x,x.jobs.J7.trace);
    assert.throws(()=>run(x,false,'left'),{name:'AssertionError'});
  }
  const blind=structuredClone(original);
  for(const j of Object.values(blind.jobs))for(const k of ['complete','handoff','sums'])delete j[k];
  blind.lines=[];blind.passed=0;blind.failed=999;
  assert.deepEqual(run(blind,false,'left'),run(original,false,'left'));
  console.log('Rejected',controls.length,'corruptions. Supplied verdicts and sums ignored.');
}
