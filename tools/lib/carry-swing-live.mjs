// R574. Replay one physical release: no controller displacement and no
// grip pose for that reading. The pointing ray continues throughout.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {base,original,candidate,packageFor,observer,capture,load} from './carry-loss-live.mjs';
import {packet,prefix} from './carry-loss-input.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepEqual,git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trim();
const stamp='76a7810a56e3905a832f05557310c5e335222453ddaf090c60ca312892c22654';
export function release(){
  const rows=prefix(),labels={119:'missed',122:'offer',123:'taken'};
  const photos=['held','open','four','ten','eighteen','down','floor','end'];
  for(const [i,n] of [12,1,4,6,8,10,10,24].entries()){
    labels[rows.length]=photos[i];
    rows.push(packet({n,closed:i===0,loss:i===1?'grip':null,pitch:i<5?-36:-60}));
  }
  eq(hash(rows),stamp);
  return {rows,labels,photos,commands:stamp};
}
export function readSwing(dir,rev){return load(dir,rev,release(),stamp);}
export function sourceOf(rev){
  if(rev===original)return git('rev-parse',rev+'^{tree}');
  assert(/^[0-9a-f]{40}$/.test(rev));
  eq(git('rev-parse',rev+'^'),base);
  eq(git('diff','--name-only',base,rev),'src/xr/input.js');
  eq(git('rev-parse',base+':src/xr/input.js'),'6d06e29d7a6ed3064b2d65c1a81c370bea693075');
  eq(git('rev-parse',rev+':src/xr/input.js'),'684a9ab9c9c1fb592144c6a9dcb5c944f3cfde5d');
  return git('rev-parse',rev+'^{tree}');
}
export async function swingGame(rev){
  if(rev===original)return candidate(rev);
  return packageFor(rev,sourceOf(rev));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,rev,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const p=release(),code=observer(p,stamp),b=await swingGame(rev);
  if(op==='plan'){
    eq(dir,undefined);b.site.clean();
    console.log(JSON.stringify({build:b.summary,packets:p.rows.length,commands:p.commands,observer:sha(code),save:p.photos}));
  }else{
    eq(op,rev===original?'original':'trial');assert(dir);await capture(op,dir,b,p,stamp);
  }
}
