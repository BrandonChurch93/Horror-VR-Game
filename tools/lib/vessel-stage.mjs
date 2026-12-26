// R710: create an independent test input, not a second checkout.
// node tools/lib/vessel-stage.mjs out/work/<unused-directory>
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {parent,models,registry,crc,digest} from './vessel-check.mjs';
const eq=ok.deepStrictEqual,read=fs.readFileSync;
const [dir,...other]=process.argv.slice(2);
eq(other,[]);ok(/^out\/work\/[A-Za-z0-9][A-Za-z0-9_-]*$/.test(dir));
const root=resolve(dir),patch='tools/lib/vessel-R710.patch';
eq(fs.realpathSync(dirname(root)),dirname(root));
eq(digest(read(patch)),'e177de927b38098209341c96083933dbd7a6c63b443edc1ffb8d5fd1a2a0b8d7');
const git=(...args)=>execFileSync('git',args),data='data/props.json',map='data/map.json',
  recipe='pipeline/blender/amphora.py',loose='pipeline/blender/loose.py';
const hashes={
  [recipe]:'86fdd0724a138991b076b7c933a63c32f04b88508219722bff5ae6b7db1228e3',
  [loose]:'52da7a39180867920d012565ff69d995428bf2d944bebbd6c72803e6d14446ca',
  [map]:'f0864cb956a743d66d3a7c1776aaaf7548768774f9e4f5d03fb4b3302cca4037',
  [data]:'ec243d03084828ea432704254afcc0773c53e9c7badadb38b64001300d9e8b06',
  ...Object.fromEntries(models.map((id,i)=>['public/props/'+id+'.glb',crc[i]]))
};
function verify(path){
  const f=join(root,path),s=fs.lstatSync(f);
  ok(s.isFile()&&s.nlink===1);eq(fs.realpathSync(f),f);
  eq(digest(read(f)),hashes[path],path);
}
eq(git('apply','--unidiff-zero','--numstat',patch).toString().trimEnd().split('\n').map(
  x=>x.split('\t')[2]),[recipe,loose]);
const disk=fs.statfsSync('.');ok(disk.bavail*disk.bsize>(2101248+2048)*1024);
fs.mkdirSync(dir);eq(fs.realpathSync(root),root);
for(const f of [map,data,loose]){
  const to=join(root,f),src=git('show',parent+':'+f);
  fs.mkdirSync(dirname(to),{recursive:true});fs.writeFileSync(to,src,{flag:'wx'});
}
const flags=['--unidiff-zero','--whitespace=error','--directory='+dir,patch];
git('apply','--check',...flags);git('apply',...flags);
for(const f of [map,recipe,loose])verify(f);
for(const more of [[],['--check']]){
  execFileSync('python3',['-B',join(root,recipe),...more],{stdio:'inherit'});
  Object.keys(hashes).forEach(verify);registry(root);
}
console.log('Clean rebuild',Object.keys(hashes).length,'independent files',digest(read(join(root,data))));
