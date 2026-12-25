// R686. Check the exact proposed merge, not just a development server.
// node tools/lib/skylip-build.mjs [out/work/trial533]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {current as before,match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='c7a7112e278e9705c4d9ccc1450e008ed7f2ec51';
export const delivery={
  records:'a89c0b410b2f24cb5c73ddef90af1faf6eb73ba1',
  owner:'9b8854806b09c0e192a4db6c7da216917676f01a',
  expectedTree:'3b9f4102ce75b8141ee2afc140a0481f12348a9e',
  paths:['src/xr/hide.js','src/xr/numbers.js'],
  blobs:['be50512024f1853b391f05753a40e1ddc0cddad3','68172f7c480ff2a662d2d5f60f4fc8914ed09c3d']
};
export const current={
  "game": "c7a7112e278e9705c4d9ccc1450e008ed7f2ec51",
  "tree": "3b9f4102ce75b8141ee2afc140a0481f12348a9e",
  "asset": "assets/index-CGeIAj1n.js",
  "js": "0cbc90741962b52cfc62b08e77207ec31072f8040a4ea690ad1405e45eb962ac",
  "html": "33db66de4067a9754e116cd2e225c382466d1e4cbdb4b8e63049fd4c19bc2740",
  "files": 135,
  "manifest": "2f0040c638107be9a8044db63132db2c93777b9c10ee205496c1142d1561cca7"
};
export async function candidate(root=process.cwd()){
  const b=await compileCandidate(resolve(root),game,delivery,before.game);
  assert.deepStrictEqual(sha(b.iwer),match.driver);
  assert.deepStrictEqual(b.summary,current);
  b.site.clean();
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const b=await candidate(process.argv[2]);console.log('Package',JSON.stringify(b.summary));
}
