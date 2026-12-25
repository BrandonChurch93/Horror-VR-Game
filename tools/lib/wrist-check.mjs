// R684. Keep a genuine two-by-two control. The shoulder experiment alone
// is a retained visit, not a new run. Verify its original receipt before use.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {visit,compile} from './wrist-run.mjs';
import {seals} from './wrist-source.mjs';
import {open} from './sidestep-run.mjs';
import {compareLogs,pictures} from './sidestep-check.mjs';
import {shoulder,trial} from './sidestep-build.mjs';
import {current,match} from './keyway-id.mjs';
import {archive} from './dusk-exposure.mjs';
import {impact,sampled} from './dusk-replay.mjs';
import {engine} from './dock-throw-replay.mjs';
import {tape} from './casket-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {replay} from './effigy-check.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const tags=['A','B','S','C'];
const receipt={
  A:['ba06338ec6a9b478d71001bfefbb27c9e2f8e7179dac9d198fe8609da417d1d6',
     '03f45c0ac8b0943b1bd186d909503c361137dadc261b8d06815c0ff9ee39a15c'],
  S:['6ceca2d0e97d8f29822711c7928f53655cb27adfb7d0825ab82e0bfff5358050',
     '097337bd3ddf3f902e18d16869ebe355309f10c1f6f776b8d1215b2fe2bbaee5']
};
function retained(tag){
  const lib=open(tag==='S'?'B':'A');
  eq([lib.visit,lib.file],receipt[tag]);return lib;
}
export const library=tag=>tag==='S'?retained('S'):visit(tag);
function info(t){
  const {v}=t;
  eq([v.log.length,v.beats.length,v.nextBeats.length,v.shots.length,v.shots.flatMap(s=>s.frames).length],
    [1261,2428,1,20,59]);
  eq([v.summary.game,v.summary.tree,v.script,v.iwer,v.eye,v.first.seed],
    [current.game,current.tree,v.summary.js,match.driver,640,12]);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);assert(v.card.includes('SwiftShader'));
  eq([v.final.phase,v.final.night,v.final.seed,v.final.player.room,v.log.at(-1).game.steps],
    ['night',2,13,'office',15]);
}
// Never admit a different view, light, prompt, exposure, empty room,
// frame count or even a different smooth head outline for the sleeve pair.
// The only permitted change is the Statue's moving pixels BEFORE full reach.
const stamp=({clock,frames,...shot},v)=>({...shot,t:clock-v.log[0].clock,
  passes:frames.map(f=>[f.mode,f.draws,f.frame-v.log[0].count])});
export function sleeves(a,b){
  const log=compareLogs(a,b),changed=[],unchanged=[],empty=[],eyes=[];
  eq(a.shots.length,b.shots.length);
  for(const [i,s] of a.shots.entries()){
    const q=b.shots[i],r=a.log[s.index],k=s.age??0;
    eq(stamp(s,a),stamp(q,b),'presentation at '+i);
    const allowed=s.step===impact&&r.phase==='caught'&&sampled.includes(k)&&r.caught.k<1;
    eyes.push(hash(s.draw.eyes));
    if(s.head)for(const t of [s,q]){
      const [live,hold,off,back]=t.frames;
      eq(t.frames.map(f=>f.mode),['live','held','pursuer','again']);
      eq([live.rgb,live.rgb],[hold.rgb,back.rgb]);assert(off.rgb);
    }
    for(const [j,f] of s.frames.entries()){
      const g=q.frames[j];
      if(f.mode==='pursuer')empty.push(f.rgb);
      if(g.rgb===f.rgb){eq(g.gl,f.gl);unchanged.push(f.rgb);continue;}
      assert(allowed&&['live','held','again'].includes(f.mode),'unexpected change '+i+' '+f.mode);
      if(f.mode==='live')changed.push(k);
    }
  }
  eq(empty.length,13);eq(unchanged.length+3*changed.length,59);assert(changed.includes(0));
  return {log,changed,unchanged:unchanged.length,eyes:hash(eyes),empty:hash(empty)};
}
export function control(){
  const a=visit('A'),p=retained('A'),base=archive();
  info(a);eq(a.v.summary,current);eq(a.v.summary,p.v.summary);
  return {a,prior:[base,p].map(({v})=>({log:compareLogs(v,a.v),views:pictures(v,a.v)}))};
}
export function proof(){
  const {a,prior}=control(),b=visit('B'),s=retained('S'),c=visit('C');
  for(const [t,digest] of [[s,trial],[b,seals.B],[c,seals.C]]){
    info(t);eq(t.v.summary.trial,digest);
  }
  const log=compareLogs(a.v,s.v),turn=pictures(a.v,s.v,true);
  const straight=sleeves(a.v,b.v),bent=sleeves(s.v,c.v);
  eq(log,straight.log);eq(log,bent.log);
  eq([straight.eyes,straight.empty],[bent.eyes,bent.empty]);
  // Check the interaction rather than assuming the two changes add up.
  const differences=[];
  for(const [i,x] of b.v.shots.entries()){
    const y=c.v.shots[i];
    if(x.step<impact)continue;
    eq(stamp(x,b.v),stamp(y,c.v));
    if(x.frames[0].rgb!==y.frames[0].rgb)differences.push(x.age??0);
  }
  const libs={A:a,B:b,S:s,C:c};
  const visits=tags.map(t=>libs[t].visit);
  return {libs,report:{prior,visits,turn,straight,bent,differences}};
}
async function certify(tag){
  const lib=library(tag),{v}=lib,p=tape('dash');info(lib);
  const build=await (tag==='S'?shoulder():compile(tag));
  eq(v.summary,build.summary);
  eq([v.program,v.commands,v.shots.map(s=>s.step)],[sha(p.code),p.commands,p.marks]);
  const access=network(v,build);
  for(let i=0;i<v.shots.length;i++)await lib.get(i);
  const result=await replay(v,p,await engine(),build.summary);
  const {win,caughtBy,jobsFixed,hides}=result.proof.report;
  eq([result.next,result.clock,result.steps,win,caughtBy,jobsFixed,hides],
    [[2,13,15],'5:03 AM',impact,false,'statue',3,3]);
  eq(hash(result),'9e8ef3396a151dbfb739e2653b978d0ca25d18d7f8242a62b9220f6e159ee315');
  build.site.clean();
  console.log('Night',JSON.stringify({tag,manifest:build.summary.manifest,visit:lib.visit,file:lib.file,
    access,storage:lib.storage,body:result.body,rules:result.sim,steps:result.steps,clock:result.clock,
    win,caughtBy,jobsFixed,hides,next:result.next,replay:hash(result)}));
}
function challenge(){
  const {libs:{A:{v:a},B:{v:b}},report}=proof(),flash=b.shots[4],full=b.shots[11];
  eq([flash.step,flash.age,full.age],[impact,undefined,72]);
  const disturb=(name,obj,k,next)=>{
    const before=obj[k];assert.notDeepStrictEqual(before,next);obj[k]=next;
    try{assert.throws(()=>sleeves(a,b),assert.AssertionError,name);}
    finally{obj[k]=before;}
    console.log('Rejected',name);
  };
  disturb('head outline',flash.head[1][0],0,0);
  disturb('right lens',flash.draw.eyes[1].view,12,0);
  disturb('timing',flash,'clock',flash.clock+1);
  disturb('room',flash.frames[2],'rgb',flash.frames[0].rgb);
  disturb('redraw',flash.frames[3],'rgb',flash.frames[2].rgb);
  disturb('input',b.log[flash.index].controls.left.axes,3,1);
  disturb('reach',full,'frames',flash.frames.map((f,j)=>({...full.frames[j],rgb:f.rgb})));
  eq(sleeves(a,b),report.straight);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...more]=process.argv.slice(2);eq(more,[]);
  sharp.concurrency(1);sharp.cache(false);
  if(op==='control')console.log('Controls',JSON.stringify(control().prior));
  else if(tags.includes(op))await certify(op);
  else if(op==='challenge')challenge();
  else{
    eq(op,'compare');const {report}=proof();
    console.log('Compare',JSON.stringify(report));console.log('Matrix',hash(report));
  }
}
