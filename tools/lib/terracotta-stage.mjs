// R713. Rebuild R711 as published. Substitute the motion and cut colours
// of the one broken copy only. Re-check every other byte, including the
// registry, the input recipe, both GLBs and all three game modules.
// node tools/lib/terracotta-stage.mjs out/work/<unused name>
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {digest} from './vessel-check.mjs';
import {stage as original,trial as control,motion,code,data} from './splinter-stage.mjs';
export {motion,code,data};
const eq=ok.deepStrictEqual,read=fs.readFileSync;
const frozen={
  'pipeline/blender/amphora.py':'e06824acb9189a6f8b69d41f461582a181ec05e4a8862ef4f2943759b04aee0a',
  'pipeline/blender/loose.py':'52da7a39180867920d012565ff69d995428bf2d944bebbd6c72803e6d14446ca',
  'data/map.json':'f0864cb956a743d66d3a7c1776aaaf7548768774f9e4f5d03fb4b3302cca4037',
  [data]:'f5c0544a5592ca8db8f33401318626e0e2175b796243e1d0825292d9dc917db5',
  'public/props/amphora.glb':'ad8099c30c270ef11fa5d033c3267593b863ae2ab7e9887171e8db087df353e9',
  'public/props/amphora_broken.glb':'bd88542c54a5f343e2f6843c158d5d9c805c655c75cf9d688d86460d1ebcf2d3',
  'src/game/body.js':'e06922bc7897c9c2ad663aad243b2f217edc35655d1d7ad47e49a49f5360fa5e',
  'src/game/things.js':'12082561e2aec4ec92588e85d4f9dd13370b4c6019f8ced39af47da0743a2c43',
  'src/world/copies.js':'db381f0f072d2c5d95019a78967b173fa90cdfaa978b32bbc510bd6f61a5293c',
  [motion]:'820ec39122e700bb4424a7312035b3029610cee330ce620132f6b174cfa4bb9d'
};
export function recipe() {
  const old=read('tools/lib/splinter-motion.mjs','utf8');
  const insert=read('tools/lib/terracotta-motion.mjs','utf8');
  eq(digest(old),frozen[motion]);
  const head=old.indexOf('// Local bearings'),tail=old.indexOf('const cuts =');
  const mark='for (const mesh of kind.meshes) {',ease='let delay = 0, ease = .51;';
  ok(head>0&&tail>head);eq(old.split(mark).length,2);
  eq(old.split(ease).length,2);
  return old.slice(0,head)+insert+'\n'+old.slice(tail)
    .replace(ease,'let delay = 0, ease = paths[name][6] ?? .51;')
    .replace(mark,mark+'\n    biscuit(mesh);');
}
export function trial(dir) {
  const root=resolve(dir),files={};
  eq(root,fs.realpathSync(root));eq(Object.keys(frozen).slice(-4),code);
  for(const name of Object.keys(frozen)){
    const file=join(root,name),s=fs.lstatSync(file);
    eq(fs.realpathSync(file),file);ok(s.nlink===1&&s.isFile());
    files[name]=digest(read(file));
  }
  eq(files,{...frozen,[motion]:digest(recipe())});
  return {files,index:JSON.parse(read(join(root,data)))};
}
export function stage(dir) {
  original(dir);
  eq(control(dir).files,frozen);
  const f=join(dir,motion);
  eq(fs.lstatSync(f).nlink,1);eq(fs.realpathSync(f),resolve(f));
  fs.writeFileSync(f,recipe(),{flush:true});
  execFileSync(process.execPath,['--check',f]);
  const {files}=trial(dir);
  console.log('R713 staged',JSON.stringify(files));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);stage(process.argv[2]);
}
