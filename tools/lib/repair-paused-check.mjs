// Audit the three partial releases separately from a release exactly on a handoff.
// node tools/lib/repair-paused-check.mjs <xrfix.json.gz> [--controls]
// Offline receipt only. No headset or game is started by this check.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
const [file,controls]=process.argv.slice(2);
assert(file&&(!controls||controls==='--controls'));
const load=name=>JSON.parse(read(name+'.json'));
const map=load('data/map'),rooms=load('data/rooms'),{dt}=load('config/rules');
const bytes=read(file),report=JSON.parse(file.endsWith('.gz')?gunzipSync(bytes):bytes);
const near=(a,b,t=1e-10)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,a+' != '+b);
const codes=['J3','J7','J8'];
function verify(r,log=false){
  assert.equal(dt,1/4);assert.equal(r.line2.step,dt);
  assert.deepEqual(r.only,codes);assert.deepEqual(Object.keys(r.jobs).sort(),codes);
  assert.equal(r.setting,'quest');assert.equal(r.emulator,'iwer 2.9.2, Meta Quest 3');
  assert.equal(r.seed,1);assert.equal(r.per,3);assert.equal(r.head,1.7);
  assert.deepEqual(r.lines.map(l=>l.check.split(' ')[0]),[...codes,...codes]);
  assert(r.lines.every(l=>l.pass===true));assert.equal(r.failed,0);assert.equal(r.passed,6);
  for(const code of codes){
    const {room,secs,fix}=map.jobs.find(j=>j.code===code);
    const parts=rooms[room].own_things.find(j=>j.code===code).move;
    const j=r.jobs[code],{done,stop,early,trigger,up,down}=j;
    assert.equal(j.code,code);assert.equal(j.secs,secs);assert.equal(j.fix,fix);
    assert.equal(j.board,j.prompt);assert.equal(j.prompt,fix+' ('+secs.toFixed(1)+' s)');
    assert(down.shown&&down.broken&&!up.broken);
    assert.equal(parts.length,2);
    const dial=code==='J3',part=dial?1:0;
    const [x,y]=parts.map(p=>p.share??1);
    // Use counts on an integer grid, not live animation progress or the QA tool.
    const total=secs/dt,split=total*x/(x+y);
    assert(Number.isInteger(total)&&Number.isInteger(split));
    assert(!early.held&&!early.use&&early.worked===0&&early.holding===-1);
    assert(trigger.worked===0&&!trigger.use&&trigger.held===1);
    const start=dial?done.pressAt:done.gripAt;
    assert.equal(done.worked,secs);assert.equal(done.seconds,secs);assert.equal(done.fixedAt-start,secs);
    assert.equal(done.moved,0);assert.equal(done.holding,-1);
    assert.deepEqual(done.lits,[0,1]);assert.equal(done.went.length,1);
    const [change]=done.went;
    assert.equal(change.part,1);assert.equal(change.kind,'knob');
    assert.equal(change.t-start,split*dt);assert.equal(change.worked,split*dt);
    const {open,end}=stop,l=open.left;
    const tick=dial?split+2:4;
    assert.equal(open.workedBefore,tick*dt);assert.equal(open.workedAfter,tick*dt);
    assert.equal(open.waited,2);assert.equal(open.use,false);
    const begin=part?split:0,last=part?total-1:split;
    const B=(tick-begin)/(last-begin);
    const old=(tick*total-(total-1)*begin)/((total-1)*(part?total-split:split));
    assert(B>0&&B<1&&B!==old);
    assert.equal(l.worked,tick*dt);assert.equal(l.step,dt);assert.equal(l.secs,secs);
    assert.equal(l.part,part);assert.equal(l.parts,parts.length);assert.equal(l.last,!!part);
    assert.equal(l.real,true);assert.equal(l.sum,'R405');
    near(l.lo,begin/total);near(l.hi,part?1:split/total);
    near(l.B,B);near(l.at,B);near(l.beforeR405,old);
    // In the XR receipt +Z rotations are reported with the opposite sign.
    const pose=s=>dial?-(parts[1].from*(1-s)+s*parts[1].to):s;
    const observed=dial?open.angleAfter:open.local,tol=dial?.01:1e-6;
    near(l.expected,pose(B));near(l.expectedB,pose(B));near(l.expectedBeforeR405,pose(old));
    near(observed,pose(B),tol);assert(Math.abs(observed-pose(old))>=tol);
    if(dial){
      assert.equal(up.angle,-parts[1].to||0);assert.equal(up.push,0);
      assert.equal(open.lit,1);assert.equal(open.push,0);
      assert.equal(stop.back.workedBefore,stop.back.workedAfter);
      assert(!stop.back.use&&stop.back.waited===2&&stop.back.pushAfter===0);
      assert(!stop.done.use&&stop.done.pressed===0&&stop.done.workedAfter===tick*dt);
      assert.equal(end.workedBefore,tick*dt);
    }else{
      for(const [i,p] of parts.entries()){
        const sign=p.axis==='z'?-1:1;
        near(down.parts[i].angle,sign*p.from);near(up.parts[i].angle,sign*p.to);
        assert.equal(up.parts[i].local,1);assert.equal(down.parts[i].local,0);
      }
      const {away,still}=stop;
      assert.equal(open.held,false);assert(!away.use&&away.grip&&!away.held&&away.waited===2);
      assert.equal(away.workedBefore,tick*dt);assert.equal(away.workedAfter,tick*dt);
      assert(!still.use&&still.workedBefore===tick*dt&&still.workedAfter3s===still.workedAfter4s);
      assert(still.workedAfter4s-still.workedBefore<=dt&&still.workedAfter4s>=still.workedBefore);
      assert.equal(end.workedBefore,still.workedAfter4s);
    }
    assert(end.fixed&&end.worked===secs&&end.seconds===secs-end.workedBefore);
    if(log)console.log(code,'split',split*dt,'of',secs,'pause at',tick*dt,'observed',observed,
      'expected',pose(B),'before',pose(old),'remaining on final restart',end.seconds);
  }
}
verify(report,true);
if(controls){
  const spoil=[
    j=>{j.stop.open.workedAfter+=dt;},
    j=>{j.done.went[0].t-=dt;},
    j=>{j.stop.open[j.code==='J3'?'angleAfter':'local']=j.stop.open.left.expectedBeforeR405;},
    j=>{j.stop.end.seconds-=dt;}
  ];
  for(const code of codes)for(const f of spoil){
    const test=structuredClone(report);f(test.jobs[code]);
    assert.throws(()=>verify(test),assert.AssertionError);
  }
  console.log('Rejected',codes.length*spoil.length,'corruptions including all three old poses.');
}
console.log('Six XR recording checks verified for',report.commit,'(not hardware).');
