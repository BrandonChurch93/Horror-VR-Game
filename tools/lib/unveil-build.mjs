// R701. Compile the actual two-parent proposal, not a stand-in build.
// node tools/lib/unveil-build.mjs [out/work/trial548]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as previous} from './aperture-build.mjs';
import {match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='ccc461ec6de4e2e139d459430f9be4c31c96f35f';
export const delivery={
  "records": "a880ed3b4ae9ab702f2577c352b79fc3e1501605",
  "owner": "0d9d697492a302291fc0e83f6ee3a9a931c2d355",
  "expectedTree": "ad676184b2c68a189df6c0883b61b73453771082",
  "paths": [
    "src/xr/index.js"
  ],
  "blobs": [
    "db549a0670fcb1b3d4bacb1477424c1e754707c1"
  ]
};
export const current={
  "game": "ccc461ec6de4e2e139d459430f9be4c31c96f35f",
  "tree": "ad676184b2c68a189df6c0883b61b73453771082",
  "asset": "assets/index-BohjIFqG.js",
  "js": "62a5e7c494a8b08ceeeed65b4b1237721609c4f6694073827013893c81a6350f",
  "html": "d030eb5e71771a933bbdf1835c3b1a363872c0b166efa705e1f8b3f52761283f",
  "files": 135,
  "manifest": "c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa"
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
