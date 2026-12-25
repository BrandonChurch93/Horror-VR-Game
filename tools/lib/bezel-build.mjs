// R698. Compile the actual two-parent proposal, not a stand-in build.
// node tools/lib/bezel-build.mjs [out/work/trial545]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as previous} from './valance-build.mjs';
import {match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='f22a8c97032a9b23359aed21efa91df485a43527';
export const delivery={
  records:'7762a3201e44ea4921557fccfefb0059ac90cd47',
  owner:'b99ffbe686d131cc603acc113a479fafeda33a1c',
  expectedTree:'45a2e9c2e214dcd9d16f58bf7842494fa7567713',
  paths:['src/xr/way.js'],
  blobs:['244c01f667dd97994e100f7b27e97d0cc6571c7d']
};
export const current={
  "game": "f22a8c97032a9b23359aed21efa91df485a43527",
  "tree": "45a2e9c2e214dcd9d16f58bf7842494fa7567713",
  "asset": "assets/index-CLPlZqm2.js",
  "js": "62b937091f0018bacd6414a743fca64fdfa4538a85b03188420048483891d537",
  "html": "e7cf3f3877ebd657f7129fa0dc532ff39a1a7db6617b4ca97af5fb3fca4971f8",
  "files": 135,
  "manifest": "6ac97f6a29ddf319d02deda9c02f21fe3f63eceddea70d25f11ed3ae6b40c4ac"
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
