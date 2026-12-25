// R689. Check the exact proposed merge, not just a development server.
// node tools/lib/gable-build.mjs [out/work/trial536]
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {current as before,candidate as installed} from './sill-build.mjs';
import {match} from './keyway-id.mjs';
import {sha,hash} from './listener-walk.mjs';
import {source,digest,path,proposed} from './gable-source.mjs';
import {byName,media} from './static-night-package.mjs';
export const game='2147ab34d1d23caf728389d2211121b224ebda68';
export const delivery={
  records:'2c6dd8a59741c8d03475a3bab33a7db95c913e4d',
  owner:'29b075993d033151525901113020e28df8cb7878',
  expectedTree:'db10ce2be0f10aa968af9ca447c0b113bafcedd2',
  paths:['src/xr/index.js'],
  blobs:['8c5ac5736ff92292898653b2913e1d8180c38486']
};
export const current={
  "game": "2147ab34d1d23caf728389d2211121b224ebda68",
  "tree": "db10ce2be0f10aa968af9ca447c0b113bafcedd2",
  "asset": "assets/index-DxKI3kfl.js",
  "js": "fccb73d227cdb7fb00cff3a8d845ea9c8cc78e7a921506cc97849537de3c9a8b",
  "html": "6121e5f666ea11b64b9e1533d68e2c99cc475224055cd600dc8c3c4571a956da",
  "files": 135,
  "manifest": "c8b14e4dfa69e34ef81add7ea4bf732b66c3ae2251ddfec4d5371f99994f7287"
};
// A rejected merge lives only in the original lab. From an ordinary
// checkout of the records, rebuild its exact package in memory, including
// the local trial label. Do not require the rejected commits on origin.
// Verify against the files compiled in isolation, not just a screenshot.
export async function reproduce(root){
  root=resolve(root);
  const eq=assert.deepStrictEqual,a=await installed(root),xr=join(root,path);
  const {code,trial}=source(root);
  eq(sha(read(xr)),digest);eq(trial,proposed);
  const {build}=await import('vite');
  let loads=0;
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'gable-replay',enforce:'pre',load(id){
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
  if(sha(read(join(root,path)))===digest)return reproduce(root);
  const b=await compileCandidate(resolve(root),game,delivery,before.game);
  assert.deepStrictEqual(sha(b.iwer),match.driver);
  assert.deepStrictEqual(b.summary,current);
  b.site.clean();
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const b=await candidate(process.argv[2]);console.log('Package',JSON.stringify(b.summary));
}
