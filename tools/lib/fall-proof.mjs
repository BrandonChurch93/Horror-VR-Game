// R641. Compare the two independent geometry runs. Cross-check the
// per-step *poses* against the compiled browser, never RGB across drivers.
// node tools/lib/fall-proof.mjs BASE_LOG TRIAL_LOG [SOFTWARE_LOG GPU_LOG]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {delivery,game} from './fall-id.mjs';
import {sha,hash,per,hz,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const [base,trial,software,gpu,...rest]=process.argv.slice(2);eq(rest,[]);
function extract(file,key){
  const rows=readFileSync(file,'utf8').split('\n').filter(x=>x.startsWith(key+' '));
  eq(rows.length,1,key);return JSON.parse(rows[0].slice(key.length+1));
}
// A different Chromium revision can rotate the same raw sticks a few
// last bits differently. No allowance within an engine (fall-pair), or
// across engines for the original controller rows, player position,
// grip outcomes, torch state, hearing, clock, creature or a rule step.
function compareBrowsers(left,right){
  const fields={},differences=[],changed=new Set();
  const rotated=/^(?:yaw|pitch|intent\.(?:[01]\.[01]|8\.(?:dir|from)\.[02]|9\.0))$/;
  function compare(a,b,path,k){
    if(Object.is(a,b))return;
    if(a!==null&&typeof a==='object'){
      assert(b!==null&&typeof b==='object');
      eq(Array.isArray(a),Array.isArray(b));eq(Object.keys(a),Object.keys(b));
      for(const key of Object.keys(a))compare(a[key],b[key],path?path+'.'+key:key,k);
      return;
    }
    assert(rotated.test(path)&&Number.isFinite(a)&&Number.isFinite(b),k+' '+path);
    const delta=Math.abs(a-b),scale=Math.max(1,Math.abs(a),Math.abs(b));
    assert(delta<=2*Number.EPSILON*scale,k+' '+path+' '+delta);
    const field=fields[path]??={count:0,first:k,peak:0};
    field.count++;field.last=k;field.peak=Math.max(field.peak,delta);
    differences.push([k,path,a,b]);changed.add(k);
  }
  eq([left.length,right.length],[3510,3510]);
  for(const [i,tick] of left.entries()){
    eq(tick.k,i+1);compare(tick,right[i],'',i+1);
  }
  return {software:hash(left),hardware:hash(right),steps:left.length,changed:changed.size,
    count:differences.length,trace:hash(differences),fields};
}
const a=extract(base,'Sweep'),b=extract(trial,'Sweep');
eq([a.id,b.id,a.side,b.side,a.replayed,b.replayed],[delivery.records,game,'base','trial',true,true]);
eq([a.model,a.room,a.endpoints],[b.model,b.room,b.endpoints]);
eq([hz,per],[60,15]);
for(const mode of ['knock','miss']){
  const {poses:p,angles:r,...old}=a.routes[mode],{poses:q,angles:s,...current}=b.routes[mode];
  eq(old,current);eq(old.ticks,3510);eq(old.bumps,mode==='knock'?[[41,'N17']]:[]);
  eq(p===q,mode==='miss');eq(r===s,mode==='miss');
}
const K=41*hz+1,N=36,limit=2.305362;
eq(a.whole.length,N+2);eq(b.whole.length,N+2);
eq(a.routes.knock.poses,hash(a.whole));eq(b.routes.knock.poses,hash(b.whole));
for(let j=0;j<N+2;j++){
  const k=K-1+j,[i,y,tip,m]=b.whole[j],prev=a.whole[j];
  eq([i,prev[0],prev[2],m.length],[k,k,k>=K?limit:0,16]);
  eq([m[12],m[13],m[14]],[6.7,y,14.1].map(Math.fround));
  if(j===0||j===N+1)eq(prev,b.whole[j]);
  if(j===1)eq(prev[3],a.whole.at(-1)[3]);
  if(j===1)eq(m,a.whole[0][3]);
  if(j>1){
    const t=(k-K)/N;
    assert(Math.abs(tip-limit*(.8*t+.2*t*t))<1e-9);
    assert(tip>b.whole[j-1][2]);
    assert(y>=b.whole[j-1][1]-1e-9);
  }
}
const arc=b.arc;
eq([arc.samples,arc.triangles,arc.start.k,arc.start.tip,arc.finish.k,arc.finish.tip],
  [1+8*N,2832,K,0,K+N,limit]);
assert(arc.minContacts>=1&&arc.wall>0&&arc.trim>0&&arc.floor<1e-6&&arc.axis>rules.hand.body);
assert(arc.cuts>0&&arc.top<1.4&&arc.vertices>0);
const proof={base:a.id,trial:b.id,endpoints:a.endpoints,routes:b.routes,arc,moving:N-1,seconds:N/hz};
if(software){
  const sw=extract(software,'Software evidence');
  // V8 revisions can disagree below one binary64 epsilon when evaluating
  // cosines or rotating about an axis whose theoretical component is zero.
  // Reconstruct every browser's full unrounded pose hash from its saved log.
  // Compare the two calculation paths field by field, retaining even these
  // tiny differences. Stationary poses, all angles and both endpoints remain exact.
  proof.roundoff={};const observed=new Map();
  function match(v,mode,log=software){
    for(const [side,sweep,digest] of [['base',a,v.oldPose],['trial',b,v.newPose]]){
      const folder=(log===software?'fall488-':'fall488-cloud/')+side+'-'+mode;
      const archived=readFileSync(join(dirname(log),folder,'visit.json.gz'));
      eq(sha(archived),v[side]);
      const visit=JSON.parse(gunzipSync(archived));
      if(side==='trial'||log===gpu){
        eq(hash(visit.ticks),v.ticks);
        eq(visit.ticks.length,v.observed);
        if(side==='trial'&&mode==='knock')observed.set(log,visit);
      }
      const seen=visit.log.filter(o=>o.k>=K-1&&o.k<=K+N)
        .map(({k,now})=>[k,now.copy.at[1],now.copy.turn[2],now.parts[0][3]]);
      const target=mode==='miss'?sweep.whole.map(([k])=>[k,...sweep.whole[0].slice(1)]):sweep.whole;
      eq(hash(target),sweep.routes[mode].poses);
      eq(seen.length,target.length);eq(hash(seen),digest);
      const diffs=proof.roundoff[folder]=[];
      if(side==='base'||mode==='miss'){
        eq(seen,target);eq(digest,sweep.routes[mode].poses);continue;
      }
      for(const [i,row] of seen.entries()){
        const actual=row.flat(),expected=target[i].flat(),k=row[0];
        eq(actual.length,19);eq(expected.length,19);
        for(const [j,q] of actual.entries()){
          const p=expected[j];if(p===q)continue;
          assert(Number.isFinite(p)&&Number.isFinite(q));
          // Only the height of the rolling foot and m[9] = 0 may round.
          assert(k>K&&k<K+N&&(j===1||j===12&&Math.max(Math.abs(p),Math.abs(q))<=Number.EPSILON));
          assert(Math.abs(p-q)<=Number.EPSILON);
          diffs.push([k,j,p,q,Math.abs(p-q)]);
        }
      }
    }
    eq([v.packets,v.observed,v.grip.length],[208,3510,2]);
    eq(v.hearing.bumps,mode==='knock'?[[41,[16]]]:[]);
    assert(v.grip[0]<.2&&v.grip[1]>.2);
    eq(v.changed.every(r=>r[0]>=K&&r[0]<K+N),true);
    assert(v.same.includes(K-1)&&v.same.includes(K+N));
    if(mode==='knock')for(const k of [2461,2477])assert(v.changed.some(r=>r[0]===k&&r[1]&&r[2]));
  }
  match(sw,'knock');
  eq(sw.pairedTicks,false);eq(sw.same,[2460,2497,2554]);
  proof.software=hash(sw);
  if(gpu){
    const results={};
    for(const name of ['knock','miss']){
      const item=results[name]=extract(gpu,'Matched '+name);
      match(item,name,gpu);eq(item.pairedTicks,true);eq(item.changed.length+item.same.length,28);
      if(name==='miss')eq(item.changed,[]);
      else{
        for(const key of ['controls','events','oldPose','newPose','d','grip','hearing'])eq(item[key],sw[key],key);
        const left=observed.get(software),right=observed.get(gpu);
        eq(left.log.map(r=>r.controls),right.log.map(r=>r.controls));
        eq(left.beats,right.beats);
        proof.engines=compareBrowsers(left.ticks,right.ticks);
      }
    }
    const info=extract(gpu,'Verified hardware');
    eq(info.pairs,hash(results));eq(info.total,118);
    proof.gpu=info;
  }
}
console.log('Arc',JSON.stringify(proof));
console.log('Motion PASS',hash(proof));
