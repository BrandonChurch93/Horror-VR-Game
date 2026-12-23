// R625B. Bind the package to the same single-file Night change as the
// two-parent merge. Compare all public bytes with the R625B baseline.
// node tools/lib/between-build.mjs ROOT MERGE_SHA [compare]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {readFileSync as read,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {build as original} from './trolley-right-live.mjs';
import {compare,receipt} from './service-build.mjs';

const eq=assert.deepStrictEqual;
export const records='20ce9800f7e9fc63e4a3f959d7ccd5a4a7a5cb4e';
export const owner='7631540fba83fe742b03938a3c09112a7cac5933';
const paths=['src/creatures/standins.js'];
const blobs=['8e59b4c7d8ecc4efaf9534e86f2c3c1c886a7066'];
const source=['src','public','config','data','package.json','package-lock.json','vite.config.js','index.html'];
export async function compile(root,game){
  return compileDelivery(root,game,{records,owner,paths,blobs});
}
// Keep the old merge and blob pins intact. A later, separately signed
// delivery must pass these same work tree and package checks.
export async function compileDelivery(root,game,{records,owner,paths,blobs,existingGlove}){
  root=resolve(root);eq(realpathSync(root),root);
  assert([records,owner,game,...blobs].every(x=>/^[0-9a-f]{40}$/.test(x)));
  assert(paths.length>0&&paths.length===blobs.length);
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const bytes=p=>{const q=join(root,p);eq(realpathSync(q),q);return read(q);};
  const tree=git('rev-parse',owner+'^{tree}');
  function clean(){
    eq(git('log','-1','--format=%H %T %P',game),[game,tree,records,owner].join(' '));
    eq(git('log','-1','--format=%T %P',owner),tree+' '+records);
    eq(git('diff','--name-only',records,game).split('\n'),paths);
    eq(git('rev-parse',...paths.map(f=>game+':'+f)).split('\n'),blobs);
    eq(git('diff','--name-only',game,'--',...source),'');
    eq(git('diff','--cached','--name-only',game,'--',...source),'');
    eq(git('ls-files','--others','--exclude-standard','--',...source),'');
    eq(paths.map(f=>git('hash-object',f)),blobs);
  }
  clean();
  const {build}=await import('vite');
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    define:{__COMMIT__:JSON.stringify(game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of out.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  for(const name of git('ls-tree','-r','--name-only',game,'--','public').split('\n'))add(name.slice(7),bytes(name));
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset),js=entry.b.toString();
  // R630 adds exactly one public file. Older pins still require 132.
  const gauntlet='public/props/gauntlet.glb';
  if(existingGlove){
    assert(!paths.includes(gauntlet));
    eq(git('rev-parse',records+':'+gauntlet,game+':'+gauntlet).split('\n'),[existingGlove,existingGlove]);
  }
  const glove=paths.includes(gauntlet)||!!existingGlove;
  const shield=paths.includes('public/props/shield.glb');
  if(shield)assert(existingGlove);
  eq(files.has('props/shield.glb'),shield);
  eq(files.has('props/gauntlet.glb'),glove);eq(files.size,shield?134:glove?133:132);
  eq(js.split(game.slice(0,7)).length,2);assert(js.includes('corridor#6'));
  for(const k of [1,2,3,4])eq(js.split('Hold the ringed key: '+k+' of 4').length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  const pkg=join(root,'node_modules/iwer'),iwer=read(join(pkg,'build/iwer.min.js'));
  eq(JSON.parse(read(join(pkg,'package.json'))).version,'2.9.2');eq(sha(iwer),driver);
  clean();return {summary,files,site:{asset,clean},iwer};
}

// The three comparison runs used the earlier title stamp and a single
// substituted module. Prove that changing only the seven-character stamp
// and the resulting entry name reproduces the actual bytes they loaded.
export function verifyStamp(b,pin){
  const {id,summary}=pin,entries=new Map(b.files);
  eq([id.file,id.request,id.job,id.new],[paths[0],'R625',476,
    '1378cc8e2c87927e5d06b554669ec1208fba756a68de0a736b2a5b0c1252b28f']);
  eq(summary.game,'9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1');
  eq(summary.manifest,'968267fde94404e679cf32bfa75b44f93e1d8327ab7636a8d413e941aceb17a8');
  eq(hash(id),'6cffff5d1db97e05bd185232af97c8f1e2e4c90659c4623a68a4d2e0124c8d73');
  eq(summary.trial,'6c7a9beb810d0a4b9f0fbaacb7da1644205e4d26ddf7b57469dfb460d8c33a0c');
  function substitute(key,next,from,to,expected){
    const file=entries.get(key),s=file.b.toString('utf8');eq(sha(file.b),file.hash);
    assert(file.b.equals(Buffer.from(s)));eq(s.split(from).length,2);
    const bytes=Buffer.from(s.replace(from,()=>to));eq(sha(bytes),expected);
    assert(entries.delete(key)&&!entries.has(next));
    entries.set(next,{...file,b:bytes,hash:expected});
  }
  const {asset,game}=b.summary;
  substitute(asset,summary.asset,game.slice(0,7),summary.game.slice(0,7),summary.js);
  substitute('index.html','index.html',asset,summary.asset,summary.html);
  const rows=[...entries].sort(byName).map(([p,f])=>[p,f.b.length,sha(f.b),f.type]);
  eq([rows.length,hash(rows)],[summary.files,summary.manifest]);
  return {summary,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,game,op,...extra]=process.argv.slice(2);eq(extra,[]);
  const b=await compile(root,game);
  if(op==='compare'){
    const a=await original();
    console.log('Unchanged 130 files',compare(a,b));
    console.log('Stock receipt',JSON.stringify(receipt(a)));
    console.log('Trial receipt',JSON.stringify(receipt(b)));
  }else if(op){
    const bytes=read(op);
    eq(sha(bytes),'3e7a5bb4e41307985cf4b2a10917e7187291083df3536c26587435ae4415a79b');
    const normalized=verifyStamp(b,JSON.parse(bytes));
    console.log('Stamp check',normalized.summary.manifest,normalized.rows.length);
  }
  console.log('Pinned package',JSON.stringify(b.summary));
}
