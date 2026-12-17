// Lead R417. Exercise Night 152's actual reader on frozen counts, and independently
// reconstruct the six supplied runs. No WebGL, loaded meshes, hands, or timed night here.
// node tools/lib/repair-work-check.mjs <full-commit> [--controls]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {relative} from 'node:path';
import {createServer} from 'vite';
import {loadWorld} from './world-node.mjs';
import {makeBody} from '../../src/game/body.js';
import {ownThings} from '../../src/game/own.js';
import {BODY_PER_RULE, RULES_DT as dt} from '../../src/core/time.js';

const [rev,control]=process.argv.slice(2);
assert(/^[0-9a-f]{40}$/.test(rev)&&(!control||control==='--controls'));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:4*1024*1024});
const path='src/game/things.js',root=process.cwd(),json=p=>JSON.parse(readFileSync(p));
assert.equal(git('rev-parse',rev+'^{tree}').trim(),'706fabbbc335ac214eb9e3a308e14c880be6f880','Need the original Night 152 snapshot');
git('diff','--exit-code',rev,'--','config','data','src','package-lock.json',
  ':!src/main.js',':!src/capture/interface.js',':!'+path);
assert.equal(git('status','--porcelain','--','src','config','data','package-lock.json'),'');
const rooms=json('data/rooms.json'),map=json('data/map.json'),rules=json('config/rules.json');
const {nav,sight}=loadWorld('data',{losTable:false,keep:1500});
const free=new Uint8Array(readFileSync('data/free.u8'));
const info=new Map(), known=[];
// Derive the expected ranges from the original room files, independent of movesOf.
for(const job of map.jobs){
  const {code,secs,room}=job;
  const raw=rooms[room]?.own_things?.find(v=>v.code===code)?.move??[];
  if(!raw.length)continue;
  const roomMove=json('data/rooms/'+room+'.json').own_things.find(v=>v.code===code).move;
  assert.deepEqual(raw,roomMove);
  const weights=raw.map(m=>m.share??1),sum=weights.reduce((a,b)=>a+b);
  let n=0;
  const parts=raw.map(({body,kind,from,to,back=kind==='slide'},i)=>{
    const lo=n/sum,hi=(n+=weights[i])/sum;
    return {body:body+'@'+code,kind,back,from,to,lo,hi};
  });
  for(const p of parts)known.push({code,room,...p});
  info.set(code,{parts,secs,room});
}
assert.equal(dt,rules.dt);
assert.equal(known.length,17);assert.equal(info.size,10);
assert.deepEqual(map.jobs.filter(j=>!info.has(j.code)).map(j=>j.code),['J4','J9']);
const key=r=>r.code+':'+r.body;
assert.equal(new Set(known.map(key)).size,known.length);
function expected(p,w,active){
  const secs=info.get(p.code).secs,done=w===secs;
  assert(w>=0&&w<=secs&&Number.isInteger(w/dt));
  const start=secs*p.lo,limit=secs*p.hi-(p.hi===1?dt:0);
  assert(limit>start);
  const progress=w<=start?0:w>=limit?1:(w-start)/(limit-start);
  const fixing=active&&!done;
  return {code:p.code,body:p.body,progress,
    settles:p.back&&(!fixing||w>=limit)?0:progress,
    inTurn:w>=start&&w<secs*p.hi,fixing};
}
const jobs=['J1','J2','J3','J7','J8','J10'];
const dec=n=>+n.toFixed(6);
const values=['progress','settles','inTurn','fixing'];
const archive=code=>JSON.parse(git('show',rev+':out/partwork-'+code+'.json'));
function records(code,x){
  const {parts,secs}=info.get(code);
  assert.equal(x.fault,code);assert.equal(x.rulesStep,dt);assert.equal(x.bodyStepsToAStepOfTheRules,BODY_PER_RULE);
  assert.deepEqual(x.line,{secondsOfTheFix:secs,parts});assert.equal(x.trip,rules.stage.move.trip);
  const row=(r,hand)=>parts.map(p=>expected({code,...p},r.worked,hand));
  let pauses=0,held=0,steady=0,missing=0,lag=0;
  const steps=(rows,absent)=>{
    assert(rows.length>secs/dt);assert.equal(rows[0].worked,0);assert.equal(rows[0].fixed,false);
    for(const [i,r] of rows.entries()){
      assert.equal(r.fixed,r.worked===secs);assert.equal(typeof r.hand,'boolean');
      assert(r.posed.length===(absent?0:parts.length));
      if(r.fixed)assert(!r.hand);
      if(i){
        const prev=rows[i-1];
        assert(r.step>=prev.step);
        assert.equal(r.worked-prev.worked,r.step>prev.step&&!prev.fixed&&(r.hand||r.fixed)?dt:0);
        if(!prev.fixed)assert(r.step-prev.step<=1);
      }
      const want=row(r,r.hand);
      for(const k of values)assert.deepEqual(r[k],want.map(p=>typeof p[k]==='boolean'?p[k]:dec(p[k])),code+' '+r.tag+' '+k);
      if(absent)missing++;else{
        held++;
        assert(r.posed.every(p=>Number.isFinite(p)&&p>=0&&p<=1));
        if(r.posed.some((p,i)=>p!==r.progress[i]))lag++;
      }
    }
    assert(rows.at(-1).fixed);
  };
  steps(x.led.rows,false);
  if(code==='J7')steps(x.noBodies.rows,true);
  assert.equal(x.led.settled.length,2*parts.length-1);
  for(const s of x.led.settled){
    const a=s.atTheStepOfLettingGo,b=s.after;
    assert(a.hand&&!b.hand&&!b.fixed&&b.step>a.step);
    assert.equal(s.quarters,b.step-a.step);assert.equal(s.quarters*dt,1);
    assert.equal(a.worked,s.asked);assert.equal(a.worked,b.worked);
    assert.deepEqual(a.progress,b.progress);assert.deepEqual(b.posed,b.settles);
    for(const q of [a,b])assert(x.led.rows.some(t=>JSON.stringify(t)===JSON.stringify(q)));
    pauses++;
  }
  assert.deepEqual(x.notLed.map(r=>r.rate),[3,4,5]);
  for(const run of x.notLed){
    assert.deepEqual(run.errors,[]);assert.equal(run.fixedAtStep,secs/dt);
    assert.deepEqual(run.bodyStepsFromPictureToPicture,{[run.rate]:run.pictures-1});
    assert.equal(run.movedWithinAStepOfTheRules,0);
    assert(run.byStep[0].step<=1&&run.byStep.at(-1).step>=secs/dt);
    for(const [i,r] of run.byStep.entries()){
      assert.equal(r.step,run.byStep[0].step+i);assert.equal(r.worked,Math.min(secs,r.step*dt));
      assert.equal(r.fixed,r.worked===secs);
      for(const k of values.slice(0,2))assert.deepEqual(r[k],row(r,!r.fixed).map(q=>q[k]));
      steady++;
    }
  }
  return {code,held,pauses,steady,missing,lag};
}
const counts=jobs.map(c=>records(c,archive(c)));
console.table(counts);
console.log('Recorded rows, not new games:',Object.fromEntries(Object.keys(counts[0]).slice(1)
  .map(k=>[k,counts.reduce((n,v)=>n+v[k],0)])));
if(control){
  const x=archive('J7');
  const cases=[t=>t.led.rows[4].progress[0]=.9,t=>t.led.rows[1].inTurn.reverse(),
    t=>t.noBodies.rows[3].posed.push(0),t=>t.line.parts.reverse(),t=>t.notLed[2].byStep.splice(4,1),
    t=>t.notLed[1].byStep[4].settles[1]=.1,t=>t.led.settled[0].after.posed[0]=.6,
    t=>t.led.rows[1].fixing[1]=false];
  for(const change of cases){const t=structuredClone(x);change(t);assert.throws(()=>records('J7',t),{name:'AssertionError'});}
  const blind=structuredClone(x);delete blind.checks;blind.pass=false;
  assert.deepEqual(records('J7',x),records('J7',blind));console.log('Rejected',cases.length,'bad records; verdicts ignored.');
}
// Import only the inspected module from the isolated tree; leave the working files alone.
let loaded=false;
const server=await createServer({configFile:false,publicDir:false,appType:'custom',
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true},
  plugins:[{name:'read-part-work',enforce:'pre',load(id){
    if(relative(root,id)===path){loaded=true;return git('show',rev+':'+path);}
  }}]});
try{
  const {buildThings}=await server.ssrLoadModule('/'+path);assert(loaded);
  const all=map.rooms.map(r=>r.id),names=Object.keys(rooms);
  const subsets=[all,[],['rest'],['antiq','paintings'],names.filter(n=>!['rest','antiq','paintings'].includes(n))];
  let batches=0,rows=0,off=0,sets=0;
  for(const finished of subsets){
    const own=ownThings(rooms,finished,map,rules.stage.switchAt);
    const body=makeBody({map,rules,nav,sight,free});
    const things=buildThings({map,rules,nav,body,own,finished});
    assert.deepEqual(things.grips(),[],'No meshes loaded: the reader must not offer a grip');
    const subset=known.filter(q=>finished.includes(q.room));
    const verify=(state,by,active)=>{
      const a=things.partWork(state),b=things.partWork(state);
      assert.notEqual(a,b);assert.deepEqual(a,b);assert.equal(a.length,subset.length);
      const want=subset.map(p=>expected(p,by.get(p.code)??info.get(p.code).secs,active===p.code));
      assert.deepEqual(a.map(key).sort(),want.map(key).sort());
      for(const [i,t] of a.entries()){
        assert.notEqual(t,b[i]);
        assert.deepEqual(t,want.find(w=>key(w)===key(t)));
        off+=Number(t.settles!==t.progress);rows++;
        t.progress=-1;t.inTurn='stale';t.body='not a target';
      }
      a.reverse();assert.deepEqual(things.partWork(state),b);
      assert.deepEqual(things.grips(),[]);batches++;
    };
    verify(null,new Map(),null);
    for(const job of map.jobs)for(let n=0;n<=job.secs/dt;n++)for(const on of [true,false]){
      const w=dt*n,active=on&&w<job.secs?job.code:null;
      // Give the two other open jobs different counts. The job array deliberately
      // disagrees with map order. A second pass uses only a subset of rooms.
      const selected=[job,...map.jobs.filter(j=>j.code!==job.code).slice(-2)].reverse();
      const tasks=Object.freeze(selected.map((j,i)=>Object.freeze({code:j.code,idx:map.jobs.indexOf(j),secs:j.secs,
        prog:j===job?w:dt*(i+1),fixedAt:j===job&&w===j.secs?100:-1})));
      const night=Object.freeze({jobs:tasks,P:Object.freeze({fixing:active?map.jobs.indexOf(job):-1})});
      const s=Object.freeze({night,work(j){
        assert.equal(arguments.length,1,'Drawing alpha must never enter credit');
        assert(tasks.includes(j)&&j.fixedAt<0);return j.prog;
      }});
      verify(s,new Map(tasks.map(j=>[j.code,j.prog])),active);
    }
    console.log('Room records selected:',finished.length,'readable parts:',subset.length,'grips:',things.grips().length);sets++;
  }
  assert(off>0);console.log('READER PASS',{sets,batches,rows,off},'No mesh, pixels, grip availability or real-headset claim.');
}finally{await server.close();}
