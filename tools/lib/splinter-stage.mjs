// R711. Recreate R710 first, then cut its actual surfaces, in an empty
// scratch directory. No copy, patch or export into the installed game.
// node tools/lib/splinter-stage.mjs out/work/<unused-name>
import ok from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest,models,crc} from './vessel-check.mjs';
import {game} from './sunrise-build.mjs';
const eq=ok.deepStrictEqual,read=fs.readFileSync;
const recipe='pipeline/blender/amphora.py', patch='tools/lib/splinter-R711.patch';
const base=['src/game/body.js','src/game/things.js','src/world/copies.js'];
export const motion='src/world/splinter.js', code=[...base,motion], data='data/props.json';
const input='tools/lib/splinter-motion.mjs', glbs=models.map(k=>'public/props/'+k+'.glb');
const stable=[recipe,'pipeline/blender/loose.py','data/map.json',data,...glbs,...code];
const git=(...args)=>exec('git',args);
const original=path=>git('show',game+':'+path);
export function trial(root) {
  root=resolve(root); eq(root,fs.realpathSync(root));
  const files={};
  for(const k of stable){
    const f=join(root,k),s=fs.lstatSync(f);
    ok(s.isFile()&&s.nlink===1);eq(fs.realpathSync(f),f);
    files[k]=digest(read(f));
  }
  eq(files[motion],digest(read(input)));
  eq(files['data/map.json'],digest(original('data/map.json')));
  eq(files['pipeline/blender/loose.py'],'52da7a39180867920d012565ff69d995428bf2d944bebbd6c72803e6d14446ca');
  eq(files[recipe],'e06824acb9189a6f8b69d41f461582a181ec05e4a8862ef4f2943759b04aee0a');
  eq(files[data],'f5c0544a5592ca8db8f33401318626e0e2175b796243e1d0825292d9dc917db5');
  eq(files[glbs[0]],crc[0]);eq(files[glbs[1]],'bd88542c54a5f343e2f6843c158d5d9c805c655c75cf9d688d86460d1ebcf2d3');
  eq(base.map(k=>files[k]),[
    'e06922bc7897c9c2ad663aad243b2f217edc35655d1d7ad47e49a49f5360fa5e',
    '12082561e2aec4ec92588e85d4f9dd13370b4c6019f8ced39af47da0743a2c43',
    'db381f0f072d2c5d95019a78967b173fa90cdfaa978b32bbc510bd6f61a5293c'
  ]);
  const index=JSON.parse(read(join(root,data))),old=JSON.parse(original(data));
  for (const [i,id] of models.entries()){
    const k=i?'shatter_broken':'shatter',key=i?'N22/broken':'N22',r=index[id];
    const loc=old[k].place.filter(p=>p.code===key);
    eq(loc,[{code:key,room:'antiq',x:44.2,y:.9,z:19.3,rot:314}]);
    eq([r.file,r.sha256,r.bytes,r.place,r.night,r.copies,r.stand_ins],
      [glbs[i].slice(7),files[glbs[i]],fs.statSync(join(root,glbs[i])).size,loc,true,true,[]]);
    eq(r.box,index.amphora.box);eq(index.amphora.box,old.shatter.box);
    eq(r.pieces,i?['ear_l','ear_r','foot','mouth',...Array.from({length:8},(_,j)=>'sherd'+j)]:['vessel']);
    old[k].place=old[k].place.filter(p=>p.code!==key);
    old[id]=r;
  }
  eq(index,old);
  return {index,files};
}

export function stage(dir) {
  ok(/^out\/work\/[A-Za-z0-9][A-Za-z0-9_-]*$/.test(dir));
  const root=resolve(dir);
  eq(dirname(root),fs.realpathSync(dirname(root)));
  ok(!fs.existsSync(root));eq(digest(read(patch)),'88b02baf94c9efc56413b8dd7e778668acff86f7e3e0d298ac083abd3a565960');
  const floor=fs.statfsSync('.');ok(floor.bavail*floor.bsize>(2101248+2304)*1024);
  eq(git('apply','--numstat','--unidiff-zero',patch).toString().trimEnd().split('\n').map(row=>row.split('\t')[2]),[recipe,...base]);
  exec(process.execPath,['tools/lib/vessel-stage.mjs',dir],{stdio:'inherit'});
  for(const k of base){
    const contents=original(k);eq(digest(contents),digest(read(k)),k);
    fs.mkdirSync(dirname(join(root,k)),{recursive:true});
    fs.writeFileSync(join(root,k),contents,{flag:'wx'});
  }
  fs.copyFileSync(input,join(root,motion),fs.constants.COPYFILE_EXCL);
  const flags=['--directory='+dir,'--unidiff-zero','--whitespace=error',patch];
  git('apply','--check',...flags);git('apply',...flags);
  for(const k of code)exec(process.execPath,['--check',join(root,k)]);
  const run=args=>exec('python3',['-B',join(root,recipe),...args],{stdio:'inherit'});
  run([]);run(['--check']);
  const {files}=trial(root);console.log('Trial files',JSON.stringify(files));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);stage(process.argv[2]);
}
