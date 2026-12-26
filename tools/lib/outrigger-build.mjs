// R716. Bind both the original installation and this proposed module to
// one manifest. The bend never enters the installed XR code in this test.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {compileTrial} from './quay-build.mjs';
import {proposal} from './outrigger-source.mjs';
import {sha} from './listener-walk.mjs';
export const current={
  "game": "856034ec4579f9cd9f31c101ff161e378db49e87",
  "tree": "24dfd52160aa56c332976fd95e1fcef1d8de9978",
  "asset": "assets/index-CpUMRHpi.js",
  "js": "483e36633a2aa2dfd2e73d0d5d92c5164cb33d927dadb201293d2752b96b282d",
  "html": "7241e5aa598bbdd692ac06fdad55a05897405ca3d44de12c3f37d221f0f88517",
  "files": 135,
  "manifest": "02cea9ed832209889c07a3f49921c0380c8f59d9754fe4933696c7f48de8b3ef",
  "trial": "05df7a76004875e0b1687c5b66b5fe399cf0bf47436e8250e6ad72135dad8803"
};
export async function candidate(root='.'){
  const code=proposal(root);
  assert.equal(sha(code),current.trial);
  const b=await compileTrial(root,code,'Outrigger');
  assert.deepEqual(b.summary,current);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert.deepEqual(process.argv.slice(2),[]);
  (await candidate()).site.clean();
}
