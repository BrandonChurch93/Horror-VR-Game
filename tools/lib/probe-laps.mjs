// R465: independent synthetic clock and count fixtures. Not a rate for
// any device. Run with CHECKOUT and, for the pre-change game, --baseline.
import assert from 'node:assert/strict';
import {readFileSync as read, realpathSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const eq=assert.deepEqual;
const [dir,option,...rest]=process.argv.slice(2);
assert(dir&&(!option||option==='--baseline')&&!rest.length);
const old=!!option,root=realpathSync(dir);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const commit=git('rev-parse','HEAD');
git('diff','--exit-code','HEAD','--','src/core/probe.js','config/measure.json','config/showcase.json');
if(old)eq(commit,'b0c02c40e28e507917801d1e70f5a5d059040382');
const {makeProbe}=await import(pathToFileURL(join(root,'src/core/probe.js')));
const cfg=JSON.parse(read(join(root,'config/measure.json'))).probe;
const {tiers}=JSON.parse(read(join(root,'config/showcase.json')));
const saved=globalThis.__play;
let checks=0;
function run(stamps,eyes=2,name='quest'){
  const frames=stamps.length/2,tier=tiers[name];
  const walk=makeProbe({cfg,tier,name,frames,commit,display:1000/90});
  assert(Number.isSafeInteger(frames));
  for(const [k,ms] of stamps.entries()){
    // Different winners at a stop's first and second picture; the first
    // lap is busier and must not leak into the second lap's budget.
    const t=k<frames?300:100,c=k<frames?80:25;
    eq(walk.took(ms,k%frames===0?t:t-1,k%frames===1?c:c-1),k===stamps.length-1);
  }
  const f=walk.finish({size:[640,320],programs:[2,3,4],shadowTriangles:12,shadowCalls:4,eyesDrawn:eyes});
  eq([walk.n,f.done,f.setting,f.pace,f.displayMs],[stamps.length,true,name,tier.targetFps,1000/90]);
  eq([f.second.atPicture,f.second.callsAtPicture,f.second.mostTriangles,f.second.mostCalls],
    [0,Math.min(1,frames-1),100,frames===1?24:25]);
  const estimate=eyes===1&&tier.budget.eyes===2;
  eq([f.budget.triangles,f.budget.calls],estimate?[188,f.second.mostCalls*2-4]:[100,f.second.mostCalls]);
  if(!old){
    eq(f.paceIs,'target');assert(f.text.includes('TARGET pace '+tier.targetFps+' a second'));
    eq(f.budget.basis,eyes===2?'counted':estimate?'estimated':'one view');
    eq(f.text.includes('COUNTED'),eyes===2);eq(f.text.includes('ESTIMATED from one flat view'),estimate);
    for(const [k,lap] of [f.first,f.second].entries()){
      const rate=lap.fps===null?'-':lap.fps.toFixed(1);
      assert(f.text.includes('LAP '+(k+1)+'   MEASURED '+rate+' a second'));
    }
    assert(!/NaN|Infinity|undefined/.test(f.text));
  }
  checks++;return f;
}
function times(f,expected){
  for(const [k,lap] of [f.first,f.second].entries()){
    const [n,elapsed,mid]=expected[k];
    eq([lap.pictures,lap.medianMs],[n,mid]);
    if(!old){
      assert(Math.abs(lap.tookMs-elapsed)<1e-7);
      if(elapsed)assert(Math.abs(lap.fps-1000*n/elapsed)<1e-8);
      else eq(lap.fps,null);
    }
  }
}
try {
  const zero=[0,10,20,50,500,520,540,560];
  const f=run(zero);
  times(f,[old?[2,40,10]:[3,50,10],[3,60,20]]);
  if(old){
    assert(!('fps' in f.first)&&!f.text.includes('MEASURED'));
    assert.throws(()=>run([NaN,NaN,NaN,NaN]),TypeError);
  }else{
    eq([f.first.fps,f.second.fps],[60,50]);
    eq(f.first.hitches,1);
    times(run([0,10,NaN,45,100,110,130,170]),[[1,10,10],[3,70,20]]);
    times(run([1,-1,20,50,60,undefined,80,Infinity]),[[1,30,30],[0,0,null]]);
    times(run([0,1]),[[0,0,null],[0,0,null]]);
    times(run([3,3,3,8,8,8]),[[2,0,0],[2,0,0]]);
    const uneven=run([0,10,20,30,40,50,60,70,80,180,1000,1010,1020,1030,1040,1050,1060,1070,1080,1090]);
    times(uneven,[[9,180,10],[9,90,10]]);
    eq([uneven.first.fps,uneven.second.fps],[50,100]);
    // The measured rate must not be the reciprocal of the median or
    // of the display's nominal period, or depend on the gap between laps.
    for(const delay of [0,1000,100000]){
      const r=run(zero.map((v,i)=>v+(i<4?0:delay)));
      eq([r.first,r.second],[f.first,f.second]);
    }
  }
  for(const [eyes,name] of [[2,'quest'],[1,'quest'],[1,'desktop']]){
    const n=cfg.frames;
    const stamps=Array.from({length:2*n},(_,i)=>500+i*12.5+(i>=n?13000:0));
    times(run(stamps,eyes,name),Array(2).fill([n-1,(n-1)*12.5,12.5]));
    times(run(zero.map(v=>v+20),eyes,name),[[3,50,10],[3,60,20]]);
  }
  console.log({commit,checks,synthetic:true,firstIntervals:f.first.pictures,secondIntervals:f.second.pictures,
    target:f.pace,reported:[f.first.fps??null,f.second.fps??null]});
  console.log(old?'R465 FAILURE REPRODUCED':'R465 SYNTHETIC LAPS PASS');
}finally{globalThis.__play=saved;}
