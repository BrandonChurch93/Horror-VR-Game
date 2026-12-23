// R614. Exhaust the prompt routing conditions separately from the three
// player recordings. Pure state tests, NOT additional headset visits.
// node tools/lib/service-scope.mjs [game checkout]
import assert from 'node:assert/strict';
import {readFileSync as read, realpathSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {records} from './service-build.mjs';
const root=resolve(process.argv[2]??'.'),eq=assert.deepStrictEqual;
eq(realpathSync(root),root);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();
const file=(path,blob)=>{
  const abs=resolve(root,path);eq(realpathSync(abs),abs);
  eq(git('hash-object',abs),blob);
  return read(abs,'utf8');
};
const code=file('src/xr/index.js','4d9eb0960732c2582208d65d9cc1806200baf682');
file('src/xr/numbers.js','aeba361eec718c9ba6eef13a46bdec2cc943b524');
const board=file('src/xr/words.js','e10353d767f8bed86c7124bb1d1830d19c69f1ab');
const map=JSON.parse(file('data/map.json','1a25cf7a01a4f2bcb915b8f908f3f654d96a5e73'));
const body=file('src/game/body.js','3f39b514981845b98340ce9a253ba7bb2611a1b3');
assert(body.includes('const switches = nav.switches.map((s, i) => ({ i, x: s.x, z: s.y, node: s.node, room: s.room }));'));
const {XR}=await import(pathToFileURL(resolve(root,'src/xr/numbers.js')));
const W=XR.words;
eq(W.sooner,{J11:22,H22:22,'corridor#6':22});eq(W.prompt.turnAway,35);
eq(map.switches.length,16);eq(map.jobs.length,12);eq(map.hides.length,23);
const switches=map.switches.map(({room,x,y},i)=>({kind:'switch',o:{i,room,x,z:y}}));
eq(switches.filter(f=>f.o.room==='corridor').map(f=>f.o.i),[5,6,7]);
eq(switches[6].o,{i:6,room:'corridor',x:31,z:12.8});
const foci=[null,{kind:'prop'},...switches,...map.jobs.map(o=>({kind:'job',o})),
  ...map.hides.flatMap(o=>[false,true].map(open=>({kind:'hide',open,o})))];
// Use the actual two clauses and the game's decision to displace the
// existing board. The spy replaces only the final draw, never its predicate.
function router(source){
  const start=source.indexOf('const fNow = gb.state.focus, '),end=source.indexOf('words.frame({',start);
  assert(start>0&&end>start&&end-start<900);
  return runInNewContext('(function(gb,w,wish){'+source.slice(start,end)+';return aboutNow;})');
}
eq(git('rev-parse',records+':src/xr/index.js'),'2108c3ccec0ea4f31e3d36e2ad2a89ffecb5cd7e');
const previous=router(git('show',records+':src/xr/index.js')),current=router(code);
const keepStart=board.indexOf('function keep(board, n,'),keepEnd=board.indexOf('function show(',keepStart);
assert(keepStart>0&&keepEnd>keepStart&&keepEnd-keepStart<600);
const keep=runInNewContext('('+board.slice(keepStart,keepEnd)+')',{put:b=>{b.moved=true;}});
assert(board.includes('if (shell && small.mesh.visible) putInSpot('));
assert(board.includes('keep(small, W.prompt, head, yaw, W.sooner?.[about] ?? W.prompt.turnAway);'));
const changes=[],early=new Set();
let count=0;
for(const focus of foci)for(const phase of ['free','hidden','entering','leaving'])
 for(const holding of [-1,0])for(const on of [false,true])for(const said of [false,true])
 for(const prompt of ['own','different',null]){
  const state={focus,phase,holding,prompt:'own'},args=[{state},{prompt,said},{panel:{on}}];
  const a=previous(...args),b=current(...args);
  const own=phase==='free'&&holding===-1&&!on&&!said&&prompt==='own';
  const key=focus?.kind==='switch'&&own?focus.o.room+'#'+focus.o.i:null;
  if(focus?.kind==='switch')eq([a,b],[null,key]);else eq(a,b);
  const before=W.sooner[a]??W.prompt.turnAway,after=W.sooner[b]??W.prompt.turnAway;
  if(after===22)early.add(b);
  if(before!==after)changes.push([b,phase,holding,on,said,prompt,before,after]);
  count++;
 }
eq(changes,[['corridor#6','free',-1,false,false,'own',35,22]]);
eq([...early].sort(),['H22','J11','corridor#6']);
let limits=0;
for(const limit of [22,35])for(const sign of [-1,1])for(const start of [0,179,-179])
 for(const difference of [-.001,.001])for(const visible of [true,false]){
  const origin=start*Math.PI/180,angle=origin+sign*(limit+difference)*Math.PI/180;
  const b={mesh:{visible},yaw:origin,at:[0,0],placed:true,moved:false};
  keep(b,W.prompt,[0,1.62,0],Math.atan2(Math.sin(angle),Math.cos(angle)),limit);
  eq(b.moved,visible&&difference>0);limits++;
 }
console.log('Routing',JSON.stringify({count,changes,early:[...early].sort(),limits}));
