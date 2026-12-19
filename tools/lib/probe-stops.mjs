// Lead 947. Audit the short helper actually used to choose the fixed
// headset views. This enumerates demand pairs, not actual GPU timings.
// node tools/lib/probe-stops.mjs CHECKOUT [--baseline]
import assert from 'node:assert/strict';
import {readFileSync as read, realpathSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

const [dir,flag,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(dir&&!extra.length&&(!flag||flag==='--baseline'));
const old=!!flag,root=realpathSync(dir),file=p=>join(root,p);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const rev=git('rev-parse','HEAD');
git('diff','--exit-code','HEAD','--','src/xr/probe.js','src/xr/numbers.js','src/core/probe.js','config/measure.json');
if(old)eq(rev,'b0c02c40e28e507917801d1e70f5a5d059040382');
const {frames}=JSON.parse(read(file('config/measure.json'))).probe;
const {XR}=await import(pathToFileURL(file('src/xr/numbers.js')));
const {hold,black,rise,glide}=XR.probe;
eq([frames,hold,black,rise,glide],[1800,200,12,22,false]);
const size=Math.floor(frames/hold);
// No bundler, window, XR session or mock implementation. Import the exact pure
// export in isolation because the adjoining renderer imports JSON through Vite.
const source=read(file('src/xr/probe.js'),'utf8');
const a=source.indexOf('export function probePlaces('),b=source.indexOf('// o: renderer',a);
assert(a>=0&&b>a);
const fn=source.slice(a,b),sha=createHash('sha256').update(fn).digest('hex');
const {probePlaces:plan}=await import('data:text/javascript;base64,'+Buffer.from(fn).toString('base64'));
const expected=Array.from({length:size},(_,k)=>k*hold);
const base=plan(frames,hold);
eq([base.at,base.count],[expected,size]);
eq(plan(frames,hold,[-3,null,.5,'1',NaN,Infinity,frames]).at,expected);
const count=Array(size).fill(0);
for(let k=0;k<frames;k++)count[base.holdOf(k)]++;
eq(count,expected.map(()=>hold));
const wide=plan(13,4,[1,10]);
eq(Array.from({length:13},(_,k)=>wide.holdOf(k)),[0,0,0,0,1,1,1,1,2,2,2,2,2]);
eq(plan(3,4,[1]).at,[1]);eq(plan(10,1,[1,7]).at,Array.from({length:10},(_,i)=>i));

let pairs=0,missFirst=0,missSecond=0,repeated=0,differentStops=0;
const misses=Array(size).fill(0),examples=[],used=new Uint32Array(frames);
for(let i=0;i<frames;i++)for(let j=0;j<frames;j++){
  const {count,at}=plan(frames,hold,[i,j]);
  ++pairs;
  if(count!==size||at.length!==size)throw Error('Hold count changed');
  for(const k of at){
    if(!Number.isInteger(k)||k<0||k>=frames||used[k]===pairs)throw Error('Duplicate or invalid view');
    used[k]=pairs;
  }
  if(used[i]!==pairs){
    missFirst++;misses[base.holdOf(i)]++;
    if(!examples.length||i!==examples.at(-1).i)examples.push({i,j,at});
    if(!old||i%hold!==0||base.holdOf(j)!==base.holdOf(i)||i===j)
      throw Error('Missing high-triangle view '+JSON.stringify([i,j,at]));
  }
  if(used[j]!==pairs)missSecond++;
  if(i===j)repeated++;
  if(base.holdOf(i)!==base.holdOf(j))differentStops++;
}
eq([pairs,missFirst,missSecond,repeated,differentStops],
  [frames**2,old?size*(hold-1):0,0,frames,frames*(frames-hold)]);
eq(misses,expected.map(()=>old?hold-1:0));
console.log(JSON.stringify({rev,sha,frames,hold,black,rise,glide,count,
  pairs,repeated,differentStops,missFirst,missSecond,misses,examples}));
console.log(old?'R466 FAILURE REPRODUCED':'R466 ALL VIEW PAIRS RETAINED');
