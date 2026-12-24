// Compile R647 directly against the installed R644 game. Nothing from
// the rejected VR 551 fixture is applied to either package.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {compile as original} from './topple-build.mjs';
import {compare,stock} from './valve-ink-build.mjs';
import {game,delivery} from './rail-return-id.mjs';
export function compile(root){
  return compileCandidate(root,game,delivery,stock.game);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [cmd,root,id,op,dir,...rest]=process.argv.slice(2);
  assert.deepStrictEqual([cmd,id,op,...rest],['package',game,'compare']);
  const current=await compile(root);
  console.log('Unchanged 133 files',compare(await original(dir,stock.game),current));
  console.log('Pinned package',JSON.stringify(current.summary));
}
