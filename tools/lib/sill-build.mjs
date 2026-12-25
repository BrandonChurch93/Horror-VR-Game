// R687. Check the exact proposed merge, not just a development server.
// node tools/lib/sill-build.mjs [out/work/trial534]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {current as before} from './skylip-build.mjs';
import {match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='4a128e21253be3205c42fae4946b4c9348798b98';
export const delivery={
  "records": "0d8106e2037691299b33b9518ad7a8ca8b5a18bf",
  "owner": "91ec7f2cc6013a462eef45a76157087c104b6be1",
  "expectedTree": "014d371ffd7f83054a36ccfd4a88d6bad980ea3d",
  "paths": [
    "src/xr/index.js",
    "src/xr/numbers.js",
    "src/xr/words.js"
  ],
  "blobs": [
    "783bda11b1c26d98dd8faabf0f737e3a98a3cc2a",
    "d9f0816df942b9af3349cecf4e441e455eca82f3",
    "9f54c8d354ea20fce1bd0edee92e4635100774d0"
  ]
};
export const current={
  "game": "4a128e21253be3205c42fae4946b4c9348798b98",
  "tree": "014d371ffd7f83054a36ccfd4a88d6bad980ea3d",
  "asset": "assets/index-CJiuNXPY.js",
  "js": "dfbfd4bf0e21d0bf3ac3a22bee52c2335d490928f50d2b757fd29f769fbdfc12",
  "html": "a908c9ebf252a9c7bf2179f54fcf02fb6d58ce4840c66927b76c2966361986b3",
  "files": 135,
  "manifest": "b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145"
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
