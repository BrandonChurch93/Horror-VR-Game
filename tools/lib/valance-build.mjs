// R697. Compile the actual two-parent proposal, not a stand-in build.
// node tools/lib/valance-build.mjs [out/work/trial544]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as previous} from './sill-build.mjs';
import {match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='1e854eafdfff9493405734b11526b93b6301da33';
export const delivery={
  records:'53cf6b6a69e4a7d787f35a5b51cdcdce1008f1a6',
  owner:'781efad94ae4b7c4c835e5b253cf8125ae528a51',
  expectedTree:'26cd9fb24ca432f60b10bcae4cfb046d2a29c3e3',
  paths:['src/xr/numbers.js'],
  blobs:['7a71a3f2c5e5e0c713efeeb5b267394e491638a8']
};
export const current={
  "game": "1e854eafdfff9493405734b11526b93b6301da33",
  "tree": "26cd9fb24ca432f60b10bcae4cfb046d2a29c3e3",
  "asset": "assets/index-qACG_VCo.js",
  "js": "8164c06ed6bb1dd38349e7fb64dcfaf9f2793545e684284bbb38ba1bef049ed0",
  "html": "5866fb36dd1056c9863c3d80c79e331a52fef92bbf14ace7a113e78b6437b49b",
  "files": 135,
  "manifest": "86206df4f85d368d72b34b847c3b31791bf0bfcc99c13a3ccb166954b7a7a221"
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
