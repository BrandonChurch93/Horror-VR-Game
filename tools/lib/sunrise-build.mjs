// R708. Compile the actual two-parent proposal, not a stand-in build.
// node tools/lib/sunrise-build.mjs [out/work/trial555]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as previous} from './unveil-build.mjs';
import {match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='856034ec4579f9cd9f31c101ff161e378db49e87';
export const delivery={
  "records": "3eb5223a8d28450fd93daf96ea4c4d690c0e84ff",
  "owner": "e6c1a52f1f7a3c94379d3bb4523cf9f5b9fbe20b",
  "expectedTree": "24dfd52160aa56c332976fd95e1fcef1d8de9978",
  "paths": [
    "src/xr/numbers.js",
    "src/xr/words.js"
  ],
  "blobs": [
    "35c91bf27cc33c1bcf229a373c56482c4735157e",
    "ff99e33fdd53808fe4e4ca1cefd4cf5db9bf56cc"
  ]
};
export const current={
  "game": "856034ec4579f9cd9f31c101ff161e378db49e87",
  "tree": "24dfd52160aa56c332976fd95e1fcef1d8de9978",
  "asset": "assets/index-5dPrwYxK.js",
  "js": "d4c8ac5ac3f3ff2939cc86852d1abe63c8a545c945338e187de72ad38c37379b",
  "html": "ddbb4b916e7f429b789dd834db34b963f41db39886dba2ce803dc74da1120a61",
  "files": 135,
  "manifest": "318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15"
};
export async function candidate(root=process.cwd()){
  const b=await compileCandidate(resolve(root),game,delivery,previous);
  assert.deepStrictEqual(sha(b.iwer),match.driver);
  assert.deepStrictEqual(b.summary,current);
  b.site.clean();
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const b=await candidate(process.argv[2]);
  console.log('Package',JSON.stringify(b.summary));
}
