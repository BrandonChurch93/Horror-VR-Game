// R699. Compile the actual two-parent proposal, not a stand-in build.
// node tools/lib/aperture-build.mjs [out/work/trial546]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as previous} from './valance-build.mjs';
import {match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';
export const game='933167144a3909b6841ef2a3b845c1bd70e465ed';
export const delivery={
  records:'bbb13f5dda64a9043995ea82d8d71da2ccb33a32',
  owner:'629ee728abd8fc9b6d329b931afe566023fafbee',
  expectedTree:'d64f06595310e63ea07c674d15b0bd01ace1854a',
  paths:['src/xr/index.js','src/xr/way.js'],
  blobs:['839594b0138e8cdfbd15a5f8bc2a3e91410f3678','da7255f7a9844e63829e1187e9fe864970ac67d1']
};
export const current={
  "game": "933167144a3909b6841ef2a3b845c1bd70e465ed",
  "tree": "d64f06595310e63ea07c674d15b0bd01ace1854a",
  "asset": "assets/index-DBQ63-3n.js",
  "js": "e9a32b9e903a7b2f20f60b57a85f79ad6ecf2049430a1792b5f4bbb36c758fad",
  "html": "e2f96446f7aa7f9bfa084eec4a89acc71beb088d794463a71bafbe9100c73e2b",
  "files": 135,
  "manifest": "3235c4decff7e424156b48365a5aef6228927da85a4e60ba4d56330464e81df5"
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
