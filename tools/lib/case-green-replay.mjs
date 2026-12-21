// R505. Run from the root of the R505 game tree. Use the local modules
// in THAT tree, not the checkout from which this script was invoked.
// Only the test fixture is observed. No altered game code or GPU.
// node tools/lib/case-green-replay.mjs early|full NEW_RECORDING
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {execFileSync as run} from 'node:child_process';
import {pathToFileURL as url} from 'node:url';
import {createHash} from 'node:crypto';

const eq=assert.deepEqual,sha=b=>createHash('sha256').update(b).digest('hex');
const [mode,path,...extra]=process.argv.slice(2);
eq(extra,[]);assert(path&&['early','full'].includes(mode));
const hash=v=>sha(JSON.stringify(v));
const anchor={
  early:['fef1adea6f0179708238c447f8462ac1639295395b63de68bd6a849bc6574a57',
    '07e6523e286a96d9bed0b325fb6cac829b03c17652cc966a868688483f9c2c53',
    'd6c04276a8dc3b7462ba17b9176b9b86c1858c2c981db5db10282b605ed6a522'],
  full:['b1d4e88742c98a6b391b176492a8bbd2ff2fbcdc384448b9cc710b34f243c49b',
    '7f12a4cf5bdcd1ffe9c98930b0f39e34b0d3bb3891fe22c07690b46cc52938a1',
    'ce6d57b643778d14d2a35aa9ae9a51bc3be5cde138de228d5309bc503fd26040']
};
const file='tools/lib/case-key-hands.mjs',before=read(file,'utf8');
eq(sha(before),'9284534470246a4f5f9cacfe3f4c9ed85a26cd58a38b1b7c57d001e9502f81f9');
const at='if(wish)rest(wish);s.step();';
eq(before.split(at).length,2);
const observer=before.replace(at,at+'globalThis.captureJ7(b,s);');
eq(sha(observer),'bbfad181c630a0739291fdb4185ae047262236f5b71db3f5f8c1ec923a85b116');
register('data:text/javascript,'+encodeURIComponent(
 'let f; export function initialize(d){f=d;} export function load(u,c,next){return u===f.url?{format:"module",source:f.code,shortCircuit:true}:next(u,c)}'
),{data:{url:url(file).href,code:observer}});
const {target}=await import('./case-green-live.mjs');
const git=(...a)=>run('git',a,{encoding:'utf8'}).trim();
eq(git('rev-parse',target.game+'^{tree}'),target.tree);
eq(git('diff','--name-only',target.game,'--','src','public','config','data','tools/lib/case-key-hands.mjs','tools/lib/case-finish-match.mjs'),'');
const modules=['src/game/body.js','src/game/input.js'].map(f=>sha(read(f)));
eq(modules,['1da26fdcf21ca9a3c46c70b4378a8a1f703c71eabb3dc6830279dc8e9bd4ba2d','943a5c0433ce467f07adc40992dcc568af50b24a9d325985232832ba03ed89fe']);
const {inspect}=await import(url('tools/lib/case-finish-read.mjs'));
const {keyWords,verify}=await import(url('tools/lib/case-finish-check.mjs'));
const {compare}=await import(url('tools/lib/case-finish-match.mjs'));
const {v,info}=await inspect(mode,path,target),checks=verify(v,true);
const j=JSON.parse(read('data/map.json')).jobs.find(x=>x.code==='J7');
eq([j.secs,keyWords],[3,'Turn the key until the light is green']);
const displayed=new Map(v.log.slice(3).map(r=>[r.game.steps,r])),state=[],labels=[],changed=[],series=[];
let checked=0;
assert(!Object.hasOwn(globalThis,'captureJ7'));
globalThis.captureJ7=(b,s)=>{
  const k=b.steps,f=s.night.jobs.find(q=>q.code===j.code);
  const worked=f?.prog??null,done=f?.fixedAt??null,focus=b.focus?.o?.code??null;
  const here=focus===j.code,tail=here?' ('+(j.secs-worked).toFixed(1)+' s)':'';
  const old=here?j.fix+tail:b.prompt;
  if(here){
    assert(f&&worked<j.secs);eq(done,-1);
    eq(b.prompt,worked>=j.secs/2?keyWords+tail:old,'on step '+k);
  }else assert(!b.prompt.includes(keyWords));
  if(b.prompt!==old)changed.push(k);
  const q=displayed.get(k);
  if(q){
    checked++;
    eq([k,b.prompt||null,worked,done],[q.game.steps,q.prompt,q.faults[0]?.worked??null,q.faults[0]?.fixedAt??null],
       'compiled board at '+k);
  }
  eq(k,state.length+1);
  if(k>=7019&&labels.at(-1)!==b.prompt)series.push([k,b.prompt]);
  state.push([k,s.night.t,b.phase,b.hidden,b.x,b.z,b.yaw,b.pitch,b.pace,b.torch,b.holding,focus,worked,done,old]);
  labels.push(b.prompt);
};
let result;
try{result=await compare(v);}finally{delete globalThis.captureJ7;}
const last=checks.charge.final;
eq([state.length,checked,result.frames,result.rules],[7351,498,67,491]);
eq(changed,Array.from({length:last-7021},(_,i)=>7021+i));
eq(series.map(r=>r[0]),[7021,7051,7066,7081,7096,7111,last]);
eq(series.at(-1)[1],'');
const motion=hash(state),prompt=hash(labels);
eq([motion,prompt,result.wire],anchor[mode]);
console.log('Replay',JSON.stringify({mode,checked,samples:labels.length,changes:changed.length,
  start:changed[0],last:changed.at(-1),series,modules,motion,prompt,visit:info.visit,result}));
