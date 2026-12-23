// R643. Rebuild each tree without writing a distribution. Only the
// game loop edit is permitted; neither the rooms nor the rules move.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {hash} from './listener-walk.mjs';
import {compile as original,compileCandidate,rack} from './rack-build.mjs';
import {game as prior} from './rack-id.mjs';
import {game as trial,delivery} from './pass-id.mjs';
const eq=assert.deepStrictEqual;
export const stock={"game":"3d66138f95b3646e369e3e799d1b26885cccee81","tree":"50e7a001030572d284e2b90086412e8048530ffe","asset":"assets/index-C27Va1q4.js","js":"57fe0c94d9d70d1e44eb784e85bdf5a7eb58448e0a0ec163bd91a869008b70fc","html":"b310a70ab657d1f2cde15135ec807bd8ae5b0440e3b6e9d67b77fd6669550844","files":135,"manifest":"42a6bdefa1c013350dcd1375a74e1acba20d83bf8d6a1ab96e2384450d7c25d7"};
export async function compile(root,game){
  eq(stock.game,prior);
  if(game===prior){
    const b=await original(root,prior);eq(b.summary,stock);return b;
  }
  eq(game,trial);eq(delivery.paths,['src/game/aside.js','src/game/game.js']);
  return compileCandidate(root,game,delivery,prior);
}
export function compare(a,b){
  eq(a.summary,stock);
  const rest=p=>receipt(p).rows.filter(([key])=>key!==p.summary.asset&&key!=='index.html');
  const keep=rest(a);eq(keep.length,133);eq(keep,rest(b));
  for(const [key] of keep)assert(a.files.get(key).b.equals(b.files.get(key).b),key);
  for(const p of [a,b]){
    eq(p.files.size,135);eq(p.files.get('props/rack.glb').hash,rack);
  }
  const page=x=>x.files.get('index.html').b.toString().replace(x.summary.asset,'ENTRY');
  eq(page(a),page(b));assert(a.iwer.equals(b.iwer));assert.notEqual(a.summary.js,b.summary.js);
  return hash(keep.map(([p,,h])=>[p,h]));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,game,operation,dir,...extra]=process.argv.slice(2);
  eq([op,game,extra],['package',trial,[]]);const b=await compile(root,game);
  if(operation){
    eq(operation,'compare');
    console.log('Unchanged 133 files',compare(await compile(dir,prior),b));
  }
  console.log('Pinned package',JSON.stringify(b.summary));
}
