// Compare two isolated builds. Require a fully evidenced failure and a fully
// evidenced correction, not just a pair of final pictures. No game writes.
// node tools/lib/valve-handoff-compare.mjs A FIRST_A BETWEEN_A B FIRST_B BETWEEN_B
import assert from 'node:assert/strict';
import {spawnSync,execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const args=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(args.length,6);
eq(new Set([args[1],args[2],args[4],args[5]]).size,4);
assert.notEqual(resolve(args[0]),resolve(args[3]));
const reader=fileURLToPath(new URL('./valve-handoff-read.mjs',import.meta.url));
const hash=b=>createHash('sha256').update(b).digest('hex');
function verify(offset){
  const [dir,...tags]=args.slice(offset,offset+3);
  const reports=tags.map(tag=>{
    assert(/^[a-zA-Z0-9-]+$/.test(tag));
    const b=readFileSync('out/work/tablet-warning-'+tag+'/report.json');
    return {tag,digest:hash(b),r:JSON.parse(b)};
  });
  const run=spawnSync(process.execPath,[reader,dir,...tags],{encoding:'utf8'});
  eq(run.signal,null);eq(run.status,offset===0?2:0,run.stderr+'\n'+run.stdout);
  for(const {tag,digest} of reports)assert(run.stdout.includes('Verified '+tag+' '+digest+' '));
  const git=(...a)=>execFileSync('git',['-C',dir,...a],{encoding:'utf8',maxBuffer:16e6}).trimEnd();
  const tree=git('ls-tree','-rz','HEAD').split('\0').filter(Boolean);
  const xr=tree.filter(l=>l.endsWith('\tsrc/xr/fix.js'));eq(xr.length,1);
  const [first,between]=reports.map(q=>q.r);
  eq([first.complete,between.complete],[true,offset!==0]);
  return {first,between,xr:xr[0],rest:tree.filter(l=>l!==xr[0])};
}
const old=verify(0),now=verify(3);
assert.notEqual(old.xr,now.xr);eq(hash(old.rest.join('\0')),hash(now.rest.join('\0')));
assert.notEqual(old.first.bundle,now.first.bundle);
console.log('Only src/xr/fix.js changed.',old.first.rev,now.first.rev);
// The controller's squeeze is wish.grab. The derived intent.use is an
// output of the XR fix logic, not part of the submitted controller path.
const inputs=r=>r.rows.map(s=>[s.id,s.step,s.at,s.rule,s.phase,s.room,s.pos,s.awake,s.seed,
  s.faults,s.present,s.source,s.views,s.side,s.real,s.drawn,s.hand,s.grab,s.by,s.goal]);
function same(a,b){
  eq(a.keys,b.keys);eq(a.trial,b.trial);
  eq(inputs(a),inputs(b));
  eq(a.events.map(e=>[e.step,e.at]),b.events.map(e=>[e.step,e.at]));
  const start=r=>r.rows.slice(0,9).map(s=>[s.work,s.mesh,s.screen,s.ink,s.held,s.takes,s.lets,s.done]);
  eq(start(a),start(b));
}
for(const key of ['first','between']){
  const a=old[key],b=now[key];
  same(a,b);
  const corrupt=[r=>r.keys[0][2]+=.25,r=>r.rows[8].hand[1]+=.001,
    r=>r.rows[8].mesh+=1,r=>r.rows[9].step++,r=>r.rows[11].grab=false];
  for(const change of corrupt){
    const copy=structuredClone(b);change(copy);assert.throws(()=>same(a,copy),assert.AssertionError);
  }
  const summary=r=>[r.result.lag,r.result.firstAt,r.result.after30,r.result.after60,r.result.done,r.result.loud];
  if(key==='first'){
    eq(a.result,b.result);eq(a.events,b.events);
    eq(a.rows.map(s=>[s.mesh,s.screen,s.work,s.held]),b.rows.map(s=>[s.mesh,s.screen,s.work,s.held]));
  }else{
    const from=a.result,to=b.result;
    eq([from.prior,from.keyTime,from.atReturn,from.lag,from.firstAt,from.after60],[.5,3,3.5,70,65,3.5]);
    eq([to.prior,to.keyTime,to.atReturn,to.lag,to.loud],[.5,3,3.5,(3.5/6-3/6)*120,24]);
    assert(to.firstAt<from.firstAt&&to.after30>from.after30&&to.after60>from.after60&&to.done<from.done);
  }
  console.log(key,b.rows.length,'matched poses and timing; inputs',hash(JSON.stringify(inputs(b))),
    'lag / first counted degrees / work at 30 and 60 / finish / loud steps',summary(a),summary(b),
    'matched stereo buffers',Object.keys(b.shots).filter(id=>a.shots[id].rgb===b.shots[id].rgb),
    'negative checks',corrupt.length);
}
console.log('MATCHED HANDOFF PASS');
