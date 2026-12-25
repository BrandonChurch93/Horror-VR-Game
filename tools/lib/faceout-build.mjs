// R704. Compile the actual two-parent proposal, not a stand-in build.
// node tools/lib/faceout-build.mjs [out/work/trial551]
import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as previous,current as before,candidate as installed} from './unveil-build.mjs';
import {match} from './keyway-id.mjs';
import {sha,hash} from './listener-walk.mjs';
import {media,byName} from './static-night-package.mjs';
import {fixture,blob} from './faceout-source.mjs';
const digest='2b309d88fd72e6594709ffb634148f18c9552ebeb3d7a301135b041467586ad3';
export const game='13da8e9c0596704e1635c1f40cd3988c81f20c84';
export const delivery={
  "records": "f2eb586d14725230020ff9459c5824d5f33dbd02",
  "owner": "5a29c6d55696d953a4b05ec1424d8242d8fba96d",
  "expectedTree": "848b04a511d574e8b076d2ec2a0e637f76d53a60",
  "paths": [
    "src/xr/index.js"
  ],
  "blobs": [
    "ef7b6bd31a209e3a734834fa5472324e5caf9f4b"
  ]
};
export const current={
  "game": "13da8e9c0596704e1635c1f40cd3988c81f20c84",
  "tree": "848b04a511d574e8b076d2ec2a0e637f76d53a60",
  "asset": "assets/index--jlti8qE.js",
  "js": "7ab09c3bd7543465b290f8f9d0f44dc49e231fb0f946cfed5cf3c683241db6ed",
  "html": "da32c2a59385592bd1723d24a35d7103630fb5c4142fa5f282bf7001ce7c35ba",
  "files": 135,
  "manifest": "6851d925a1edd89a4a84ff18ffaf7d624a4a836625eace5c99278dabaf8b6943"
};
// This trial can stay in the original lab. From an ordinary
// checkout of the records, rebuild its exact package in memory, including
// the local trial label. Do not require unpublished commits on origin.
// Verify against the files compiled in isolation, not just a screenshot.
export async function reproduce(root){
  root=resolve(root);
  const eq=assert.deepStrictEqual,a=await installed(root),xr=join(root,delivery.paths[0]);
  const code=fixture()['xr/index'];
  eq(sha(read(xr)),digest);eq(blob(code),delivery.blobs[0]);
  const {build}=await import('vite');
  let loads=0;
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'faceout-replay',enforce:'pre',load(id){
      if(id===xr){eq(++loads,1);return code;}
    }}],define:{__COMMIT__:JSON.stringify(game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  eq(loads,1);
  const files=new Map(a.files);
  for(const k of [before.asset,'index.html'])assert(files.delete(k));
  eq(files.size,133);
  const rows=()=>[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  eq(hash(rows()),match.assets);eq(sha(a.iwer),match.driver);
  for(const f of out.output){
    const k=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(k);
    assert(type&&b.length);
    if(files.has(k))assert(files.get(k).b.equals(b),k);
    files.set(k,{b,type,hash:sha(b)});
  }
  const {asset}=current;
  eq([files.size,files.get(asset).hash,files.get('index.html').hash,hash(rows())],
    [current.files,current.js,current.html,current.manifest]);
  eq(files.get('index.html').b.toString(),a.files.get('index.html').b.toString().replace(before.asset,asset));
  eq(sha(read(xr)),digest);a.site.clean();
  return {files,summary:current,iwer:a.iwer,site:{asset,clean:a.site.clean}};
}
export async function candidate(root=process.cwd()){
  if(sha(read(join(root,delivery.paths[0])))===digest)return reproduce(root);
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
