// Lead-only check of the paired R413/R432 browser captures. Success means
// the observations (INCLUDING the failures) match, not that all actions pass.
// Give the output directories of xr-session-grip-live.mjs in any order.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const versions=[
  ['713e0d46b1b9a1b606e3374610324380997e60c8','c56d7c678ff9d9502fa82287af6e8929de6f5d53',
    '968e12afaff017e64cf615f594231eec2eaa1ceb24b23e5107965a367d83368d'],
  ['04c2732204fb30b30603344ec98d0e173a8a7615','9048fc189d1a9f5b77da6712cba778f410a26488',
    '072fd3653ec8356efd59833fbf634408fd0d24c330439c0b468af0278d509b22']
];
const counts={entry:4,loss:4,carry:6,fast:5,over:6,door:4,before:3};
const pairs=['left entry','right entry','left loss','right loss','right carry','right fast','right over','left door','left before'];
const triggered=x=>x.asked?.grab||x.asked?.use||x.asked?.throw;
const dist=(a,b)=>!a||!b?Infinity:Math.hypot(...a.map((p,k)=>p-b[k]));
const sha=b=>createHash('sha256').update(b).digest('hex');
const byLabel=r=>Object.fromEntries(r.history.map(x=>[x.label,x]));
const withoutPhoto=r=>r.history.filter(x=>!x.label.endsWith(' photo'));
// The number of redraws varies with browser timing. Compare body reads, not
// requestAnimationFrame counts. Neither game time nor the hand is inferred
// from a prompt or from a photograph.
const state=r=>withoutPhoto(r).map(({pictures,step,...x})=>x);
const controller=r=>state(r).map(({label,body,reads,source,eyes,down,seen,glove,grip,rig,torch})=>
  ({label,body,reads,source,eyes,down,seen,glove,grip,rig,torch}));
function check(r,trial,hand) {
  const m=byLabel(r),name=r.name,edge=name==='door'||name==='before';
  assert.equal(Object.keys(m).length,r.history.length);
  assert.equal(r.complete,true);assert.equal(r.seed,edge?8:1);
  assert.deepEqual(r.network,[]);assert.deepEqual(r.errors,[]);assert.equal(r.files,114);
  assert.deepEqual(r.target,edge?[40.548,1.02,14.26]:[11.3,1.12,8.24]);
  assert.equal(r.checks.length,counts[name]);
  let current=0;
  for(const x of r.history){
    assert(x.body>=current&&x.reads===x.body);
    const desktop=x.source==='keyboard and mouse';
    if(desktop){
      assert.equal(x.presenting,false);assert.equal(x.body,current);
      assert(['suspend while holding','back to desktop'].includes(x.label));continue;
    }
    assert.equal(x.source,'VR sticks and hands');assert.equal(x.eyes,2);
    assert.equal(x.seen,x.label==='gone'?1:2);
    if(x.body===current)assert.equal(x.asked,null);
    else {
      assert.deepEqual(x.asked.move,[0,0]);assert.equal(x.asked.turn[0],0);
      // The head starts pitched down 36 degrees. A one-step read includes
      // that initial pitch. In a longer tick only the last read is exposed.
      assert(Math.abs(x.asked.turn[1]-(x.body===1?-Math.PI/5:0))<1e-6);
    }
    if(x.asked?.throw)assert.deepEqual(x.asked.throw,{dir:[0,-1,0],speed:0});
    if(x.held===2)assert(x.shown&&x.at&&dist(x.glove,r.target)<.001);
    else assert(x.held===-1&&!x.at);
    current=x.body;
  }
  const actions=r.history.filter(triggered).map(x=>[x.body,x.asked.grab?'take':x.asked.use?'use':'drop',x.held]);
  if(edge){
    const missed=name==='door';
    assert.equal(m['close away'].down,missed);assert(!m['close away'].reach);
    assert.equal(m['back to desktop'].body,22);assert.equal(m['second session'].body,22);
    assert.equal(m['second session'].down,false);assert.equal(m['new close before step'].down,true);
    const first=m['first step'],wait=m['stay closed'];
    assert(first.body===23&&first.down&&first.reach&&first.code==='H16'&&dist(first.grip,r.target)<.001);
    assert(wait.body===43&&wait.down);
    assert.equal(first.pulses,+!missed);assert.equal(wait.pulses,+!missed);
    if(missed){
      assert(wait.reach&&wait.code==='H16'&&wait.phase==='free');
      assert(m['new opening'].body===44&&!m['new opening'].down);
      assert(m['fresh step'].down&&m['fresh step'].pulses===1);
    }
    assert.deepEqual(actions,[[missed?45:23,'use',-1]]);
    assert.equal(m.rest.pulses,1);assert.equal(m.rest.phase,'hidden');assert.equal(m.rest.code,'H16');
    assert.equal(m.rest.last.code,'H16');assert.equal(m.rest.body,missed?145:143);
  }else if(name==='entry'||name==='loss'){
    const d=name==='loss'?2:0;
    if(d){
      assert(!m['normally open'].down&&m['normally open'].body===1);
      assert(m.gone.body===2&&!m.gone.shown&&m.back.body===2&&m.back.down&&m.back.shown);
    }
    assert.equal(m['first session'].down,!d);
    for(const [label,body,down,expected] of [['old squeeze',1,true,!trial],['stay closed',22,true,!trial],
       ['open once',23,false,false],['fresh close',24,true,trial],['still holding',28,true,trial]]){
      const x=m[label];assert.equal(x.body,body+d);assert.equal(x.down,down);
      assert.equal(x.held,expected?2:-1);assert.equal(x.pulses,0);assert(dist(x.grip,r.target)<.001);
    }
    assert.deepEqual(actions,trial?[[d+24,'take',2]]:[[d+1,'take',2],[d+23,'drop',-1],[d+24,'take',-1]]);
    const side=hand==='left'?'Left':'Right';
    assert(m['stay closed'].prompt.startsWith(side+' grip: '+(trial?'pick up':'throw')+' bottles'));
    assert.equal(m['still holding'].prompt,trial?side+' grip: throw bottles (Crate of empty bottles)':'');
  }else{
    const quick=name!=='carry',at=quick?1:22;
    assert.equal(m['first session'].down,quick);
    if(quick)assert(m['old picture'].down&&m['old picture'].body===0);
    assert(!m['open picture'].down&&m['open picture'].body===at-1);
    assert(m['new close'].down&&m['new close'].body===at-1);
    assert(m.pickup.down&&m.pickup.held===2);
    if(name!=='fast'){
      const flat=m['suspend while holding'],back=m['return still closed'];
      assert(flat.body===at&&flat.held===2&&back.body===at&&back.held===2&&back.down);
    }else assert(!m['suspend while holding']);
    assert(m['next step'].down&&m['next step'].body===at+1);
    assert.equal(m['next step'].held,quick?-1:2);
    assert(m['still closed'].down&&m['still closed'].body===at+22);
    assert.equal(m['still closed'].held,quick?-1:2);
    assert(!m['deliberate release'].down&&!m['after release'].down);
    assert.deepEqual(actions,[[at,'take',2],[quick?2:45,'drop',-1]]);
  }
  const expected=({door:2,fast:3,over:3,entry:trial?0:4,loss:trial?0:4})[name]||0;
  assert.equal(r.checks.filter(c=>!c.ok).length,expected);
  return actions;
}
function compare(rows){
  assert.equal(rows.size,pairs.length*2);
  const result=[];
  for(const id of pairs){
    const hand=id.split(' ')[0],a=rows.get('old '+id),b=rows.get('new '+id);
    assert(a&&b);assert.equal(a.name,b.name);assert.deepEqual(a.stand,b.stand);
    const A=check(a,false,hand),B=check(b,true,hand);
    assert.deepEqual(controller(a),controller(b),id+' physical input mismatch');
    if(['entry','loss'].includes(a.name))assert.notDeepEqual(A,B);
    else assert.deepEqual(state(a),state(b),id+' changed non-entry response');
    result.push({id,old:A,trial:B});
  }
  return result;
}
const rows=new Map(),partial=[];
for(const dir of process.argv.slice(2)){
  const t=JSON.parse(readFileSync(join(dir,'report.json'))),ver=versions[+t.trial];
  assert.deepEqual([t.rev,t.tree],ver.slice(0,2));assert.equal(t.iwer,'2.9.2');
  assert.equal(t.light,t.hand==='left'?'right':'left');assert.equal(t.i,2);
  assert.deepEqual(t.cases,t.rows.map(x=>x.name));
  assert.deepEqual(t.view,t.mode==='photos'?{width:1280,height:640}:{width:640,height:320});
  if(!t.complete){
    // q has a complete missed pull, then an unobscured-picture assertion at
    // the expected fade of its positive control. Never count that control.
    assert.equal(t.error,'AssertionError [ERR_ASSERTION]: unobscured stereo frame');
    assert(t.trial&&t.hand==='left'&&t.mode==='photos');
    assert.deepEqual(t.cases,['door','before']);assert(t.rows[0].complete&&!t.rows[1].complete);
    const end=t.rows[1].history.at(-1);assert(end.cut===1&&end.body===43&&end.phase==='entering');
    partial.push(t.rows[1]);
  }else{
    assert(!t.error);assert(t.rows.every(x=>x.complete));
    assert.deepEqual(t.failed,t.rows.flatMap(r=>r.checks.filter(c=>!c.ok).map(c=>r.name+': '+c.what)));
  }
  for(const r of t.rows){
    assert.equal(r.served,ver[2]);assert.deepEqual(r.errors,[]);assert.deepEqual(r.network,[]);
    for(const [label,p] of Object.entries(r.photos)){
      const b=readFileSync(join(dir,r.name+'-'+label+'.png'));
      assert.equal(sha(b),p.hash);assert.equal(b.readUInt32BE(16),p.width);assert.equal(b.readUInt32BE(20),p.height);
      if(r.complete){const x=byLabel(r)[label+' photo'];assert.equal(x.body,p.body);assert.equal(x.cut,0);}
    }
    if(!r.complete)continue;
    const key=(t.trial?'new ':'old ')+t.hand+' '+r.name;
    assert(!rows.has(key),key);rows.set(key,r);
  }
}
const summary=compare(rows);
assert(partial.length<=1);
for(const p of partial)assert.deepEqual(state(p),state(rows.get('new left before')).slice(0,state(p).length));
// An attractive screenshot or a green checkbox alone cannot satisfy these.
const controls=[
  ['new left entry','fresh close',x=>x.held=-1],
  ['new right entry','stay closed',x=>x.asked.grab=true],
  ['old left entry','old squeeze',x=>x.asked.grab=false],
  ['new left loss','gone',x=>x.seen=2],
  ['old right loss','back',x=>x.down=false],
  ['new right carry','return still closed',x=>x.held=-1],
  ['old right carry','deliberate release',x=>x.asked.throw.speed=1],
  ['new right over','next step',x=>x.down=false],
  ['old right fast','next step',x=>x.asked.throw=false],
  ['new left door','first step',x=>x.reach=false],
  ['old left door','fresh step',x=>x.asked.use=false],
  ['new left before','rest',x=>x.phase='free']
];
for(const [key,label,change] of controls){
  const copy=structuredClone(rows);change(byLabel(copy.get(key))[label]);
  assert.throws(()=>compare(copy),assert.AssertionError);
}
console.log(JSON.stringify(summary));
console.log('VERIFIED',summary.length,'pairs;',partial.length,'incomplete control excluded;',controls.length,'mutations rejected.');
console.log('R413: both hands improve on entry and controller return. R432: two early drops and one missed pull per version.');
