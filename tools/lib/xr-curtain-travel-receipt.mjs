// Lead R425. Read VR 221's two kept histories; do not import the trial or
// trust its summaries. A free-state pull pulse is not a held trigger level.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
const dir=process.argv[2];
assert(dir,'pass the directory with the two xrown-m840 histories');
const before='3dc76879a88d85cc27a0a60d0101f90d85479f39',after='418086661aa015a24dda4e85abca693a764f5fa3';
const names=['before','after'], hashes=[
  '566b52ab85eade8f5408eca75d126412d10a36ee7d023bfeb9576a6f20fca11d',
  '488978b813e299d60f8ba2f06a9818a26a1ae20ec2ca5243ee37c8a0f08fa7fc'
];
const data=names.map((name,i)=>{
  const bytes=gunzipSync(readFileSync(join(dir,'xrown-m840-'+name+'.json.gz')));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),hashes[i]);
  const d=JSON.parse(bytes);
  assert.deepEqual([d.base,d.xr,d.dirty],[after,i?after:before,false]);
  assert.deepEqual(d.replaced,['data/rooms.json',...i?[]:['body','fix','hands','hide','input','numbers','way'].map(n=>'src/xr/'+n+'.js')]);
  return d;
});
const near=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-8;
const key=(r,h=r.hand)=>JSON.stringify([r.group,r.run,h]);
const signal=p=>p.use&&p.phase==='free';
const test=(d,trial)=>{
  assert.equal(d.runs.length,160);
  const results=new Map(),ids=new Map(),extras=[],other={arm:0,stick:0};
  let pictures=0,loaded=0;
  const limit={reach:.35,pull:.2,grip:.14,hold:.3,back:.4,late:.1,seed:3,snap:30,smooth:90,sneak:1,walk:2};
  const add=(line,ok)=>results.set(line,!!ok&&(results.get(line)??true));
  add(35,Object.keys(limit).every(k=>d.numbers[k]===limit[k]));
  for(const r of d.runs){
    const id=key(r),p=r.pictures,g=r.group;
    assert(!ids.has(id)&&['left','right'].includes(r.hand));ids.set(id,p);
    const carried=g.endsWith(', a thing in the hand'), elsewhere=g.startsWith('not the hem,');
    assert.equal(r.carried,carried?2:-1);assert.equal(r.thrown,0);
    if(carried)loaded++;
    let step=carried?3:0,pulses=0;
    for(const x of p){
      assert([0,1].includes(x.n));step+=x.n;
      assert.equal(x.steps,step);assert.equal(x.holding,r.carried);
      assert(['free','entering'].includes(x.phase));assert.equal(typeof x.use,'boolean');
      if(signal(x))pulses++;
      assert.equal(x.pulses,pulses);assert(pulses<=1);
      if(x.use&&!signal(x)){assert(carried&&x.pulses===1);extras.push(x.steps);}
      if(!elsewhere)assert(x.pull>=0&&x.pull<=limit.pull+1e-8);
    }
    pictures+=p.length;assert.equal(r.uses,p.filter(x=>x.use).length);
    const hit=p.find(signal),end=p.at(-1),empty=!hit&&p.every(x=>near(x.pull,0));
    if(elsewhere){
      const arm=g.endsWith('arm alone');
      assert.equal(pulses,arm||!['H3','H11'].includes(r.run)?1:0);
      other[arm?'arm':'stick']+=pulses;continue;
    }
    if(g.startsWith('arm alone')||g==='a real step in the room'||(g==='arm and stick the same way'&&/^\d/.test(r.run))){
      const mm=parseInt(r.run,10);
      assert([199,200,201].includes(mm));
      const label=carried?2:g==='arm alone'?1:g==='a real step in the room'?12:13;
      add(label,mm===199?!hit&&near(end.pull,.199):hit===p[12]&&near(hit.pull,.2));
    }else if(g.startsWith('stick alone along the way')){
      assert.equal(p.length,r.run==='sneak'?33:18);assert(p.slice(3).every(x=>x.padStill&&x.stick>0));
      add((carried?5:3)+Number(r.run==='walk'),empty);
      if(carried)assert.equal(r.uses,trial?0:6);
    }else if(g==='stick alone against the way')add(7,empty);
    else if(g.startsWith('turn, '))add((g==='turn, smooth'?8:10)+Number(r.run==='to the left'),empty);
    else if(g==='arm against the stick')add(15,hit&&hit.world>=.2&&hit.stick===0&&p.slice(0,p.indexOf(hit)).every(x=>x.world<.2));
    else if(g.startsWith('counterexample')){
      const idx=['',', a gap',', a late picture',', turns',', a small smooth turn',', reversing'].indexOf(g.slice('counterexample'.length));
      assert(idx>=0);const line=idx+16;
      // Controller/world values precede the movement step. Rig position is
      // post-step: compare the controller to the PREVIOUS rig translation.
      assert(near(p[14].rigAlong,-.2)&&near(p[14].world-p[13].rigAlong,.2));
      const steady=p.slice(-16);
      assert(steady.every(x=>x.padStill&&x.stick>0&&x.n===1));
      assert(!p.slice(0,-16).some(signal));
      let rise=0;for(let j=1;j<steady.length;j++)rise+=Math.max(0,steady[j].pull-steady[j-1].pull);
      add(line,!hit&&near(rise,0));
      if(line===19){assert(!hit&&steady.every(x=>!x.held));continue;}
      if(line===21){assert(!hit&&near(rise,trial?.1:.15));continue;}
      const expected=[28,28,29,null,36][idx];assert.equal(hit?.steps,expected);
      assert(hit.padStill&&hit.stick>0&&near(hit.world,.2)&&near(hit.pull,.2));
      if(trial)assert(steady.slice(0,steady.indexOf(hit)+1).every(x=>near(x.own,.2)));
      if(line===16){
        assert(near(steady[0].world,0)&&near(steady[0].pull,0)&&near(rise,.2));
        for(let j=p.length-16;j<=p.indexOf(hit);j++)assert(near(p[j].world-p[j-1].rigAlong,.2)&&p[j].yaw===0);
      }
    }else if(g==='stick first, then the arm')add(22,p.slice(0,9).every(x=>near(x.pull,0))&&hit===end);
    else if(g==='the grip closes in a walk')add(23,empty);
    else if(g==='let go')add(31,!hit&&p.slice(12).every((x,j)=>near(x.pull,Math.max(0,.15-j/120))));
    else if(g==='the walk')add(33,p.length===9&&p.slice(3).every((x,j)=>near(x.rigAlong,(j+1)*limit[r.run.split(',')[0]]/60)));
    else if(g==='arm and stick the same way'||g==='arm and a smooth turn'){
      // Two unscored losses. Neither should become a pass by omission.
      assert.equal(!!hit,!trial);
      if(trial){
        assert(p[12].held&&!p[13].held&&p.slice(13).every(x=>!x.held));
        assert(near(p[12].own,g.endsWith('turn')?.19993146499511139:.05));
      }
    }
  }
  for(const r of d.runs){
    const mate=ids.get(key(r,r.hand==='left'?'right':'left'));assert(mate);
    if(!r.group.startsWith('not the hem,'))assert.deepEqual(r.pictures,mate);
  }
  assert.equal(pictures,3304);assert.equal(loaded,10);assert.deepEqual(other,{arm:36,stick:32});
  assert.equal(results.size,25);assert.equal(d.lines.length,35);
  for(const [j,l] of d.lines.entries())assert.equal(l.ok,results.get(j+1)??null);
  const fails=[...results].filter(([,ok])=>!ok).map(([i])=>i).sort((a,b)=>a-b);
  assert.deepEqual(fails,trial?[16,17,18,20,21]:[3,4,5,6,8,13,16,17,18,20,21,22,23]);
  assert.equal(d.failed,fails.length);assert.equal(extras.length,trial?0:20);
  return {ids,summary:{pictures,passed:results.size-fails.length,fails,other,levelsWhileEntering:extras.length}};
};
function compare(a,b){
  const old=test(a,false),next=test(b,true);let actions=0,changed=0,elsewhere=0;
  for(const [id,p] of old.ids){
    const t=next.ids.get(id);assert(t);assert.equal(t.length,p.length);
    let output=false,action=false;
    for(const [i,x] of p.entries()){
      const y=t[i];
      for(const k of ['tag','n','steps','padStill','stick','pace','yaw','holding'])assert.equal(x[k],y[k]);
      if(x.use!==y.use||x.held!==y.held||x.pulses!==y.pulses)action=true;
      for(const k of ['pull','d'])if(x[k]!==y[k]&&!near(x[k],y[k]))output=true;
    }
    if(action)actions++;if(action||output)changed++;
    if(id.startsWith('["not the hem,')){assert(!action&&!output);elsewhere++;}
  }
  assert.deepEqual([actions,changed,elsewhere],[32,38,72]);
  return {before:old.summary,after:next.summary,actions,changed,elsewhere};
}
const report=compare(...data);
const corrupt=[
  d=>d.runs.pop(),d=>d.runs[0]=d.runs[1],d=>d.lines[15].ok=true,d=>d.numbers.pull=.19,
  d=>d.runs[46].pictures[27].use=false,d=>d.runs[47].pictures[21].padStill=false,
  d=>d.runs[16].pictures[4].holding=-1,d=>d.runs[62].pictures[13].held=true,
  d=>d.runs[56].pictures.at(-1).pull=.2,d=>d.runs[89].pictures.at(-1).pulses=0
];
for(const [i,f] of corrupt.entries()){
  const copy=structuredClone(data[1]);f(copy);
  assert.throws(()=>compare(data[0],copy),assert.AssertionError,'accepted alteration '+i);
}
console.log(JSON.stringify(report));
console.log('R425 VERIFIED 160 pairs and',corrupt.length,'rejected changes. Still fails: no promotion.');
