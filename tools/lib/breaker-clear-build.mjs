// R628. Require a real compiled game and the tree that supplied it.
// node tools/lib/breaker-clear-build.mjs package ROOT MERGE [compare]
// node tools/lib/breaker-clear-build.mjs record ROOT PIN left out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {compare,receipt} from './service-build.mjs';
import {compileDelivery} from './between-build.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {compile as installed,plan as follow} from './trolley-ink-build.mjs';
import {schedule,visits} from './breaker-clear-live.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const records='eaf90f89060d2bc34894972a286416e8cb9542a9';
export const stock={"game":"82062729abb76b7ba434927c8c964806331dce8a","tree":"1a923f555f2be1ef76e9d656fea0d52457414b1a","asset":"assets/index-B0gNkjzC.js","js":"b27a3d77e33183d2320290da54f5a4f18f13c921be51c1932ac3885800393bf9","html":"383bb9945510b35c5e09dc23a87047cd65b8c923d7c767acbec177aba9a549d6","files":132,"manifest":"9e479145505b8bba0b2e6ff2454644bbb6c58bdd23c8a079d6d3f05347dcd62f"};
export function plan(mode){
  if(visits.includes(mode))return schedule(mode);
  assert(['glare','sprint','morning'].includes(mode));
  return follow(mode);
}
export async function compile(root,game){
  if(game===stock.game){
    const original=await installed(root,game);eq(original.summary,stock);
    return original;
  }
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
  const [base,owner,...others]=git('show','-s','--format=%P',game).split(' ');
  eq([base,others],[records,[]]);
  const paths=git('diff','--name-only',base,game).split('\n');
  assert(paths.length&&paths.every(p=>/^src\/xr\/(index|numbers|words)\.js$/.test(p)));
  const blobs=paths.map(p=>git('rev-parse',game+':'+p));
  for(const id of [owner,game]){
    const message=git('show','-s','--format=%B',id).split('\n');
    const last='Co-authored-by: Perplexity <noreply@perplexity.ai>';
    eq([message.at(-1),message.filter(x=>x===last).length],[last,1]);
  }
  return compileDelivery(root,game,{records,owner,paths,blobs});
}
export function load(dir,key,pin=stock){
  const item=readPinned(dir,plan(key),pin);eq(item.v.summary,pin);return item;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,id,key,dir,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='package'){
    const b=await compile(root,id);
    if(key==='compare'){
      const a=await compile('.',stock.game);
      console.log('Unchanged 130 files',compare(a,b));
      console.log('Stock receipt',JSON.stringify(receipt(a)));
      console.log('Trial receipt',JSON.stringify(receipt(b)));
    }
    else eq(key,undefined);
    console.log('Pinned package',JSON.stringify(b.summary));
  }else{
    const pin=id==='stock'?stock:JSON.parse(read(id)),p=plan(key);
    if(op==='record'){
      const b=await compile(root,pin.game);eq(b.summary,pin);
      await recordPinned(dir,p,b,pin);
    }else eq(op,'read');
    const {visit,observations,v}=load(dir,key,pin);
    console.log(key,visit,observations,sha(p.code),v.log.length,v.beats.length,v.shots.length);
  }
}
