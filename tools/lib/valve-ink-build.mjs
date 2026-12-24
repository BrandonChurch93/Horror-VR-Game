// R646. Compare the isolated drawing trial to the installed game.
// VR 551 failed the wheel visibility test; it must not become the default.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {hash} from './listener-walk.mjs';
import {compile as original} from './topple-build.mjs';
import {compileCandidate,rack} from './rack-build.mjs';
import {game as prior} from './topple-id.mjs';
import {game as trial,delivery} from './valve-ink-id.mjs';
const eq=assert.deepStrictEqual;
export const stock={"game":"03fa13168ff738a2bad1ede7984aa93237279b02","tree":"c1db5956c4add7dedc8e6751a3974126e1428b37","asset":"assets/index-DNPIjvKl.js","js":"dbbed1dfb4114622e9605cc46cf37abbe1015bc59a813816d085eea6a5465adf","html":"96b80168a5e13282e494bc427223c2f3eda28ded2b41e9a4bb03bdd1bcc3c8a8","files":135,"manifest":"81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c"};
export async function compile(root,game){
  eq(stock.game,prior);
  if(game===prior){
    const b=await original(root,prior);eq(b.summary,stock);return b;
  }
  eq(game,trial);
  eq(delivery.paths,['src/xr/index.js','src/xr/numbers.js','src/xr/words.js']);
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
