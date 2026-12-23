// R614. Compile the exact two-parent test tree. Do not loosen the old
// R612 compiler to let it produce the new script or accept the new game.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {readFileSync as read,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {build as original} from './glance-live.mjs';

const eq=assert.deepStrictEqual;
export const records='b419ed5b89eeda746e71823043f18c2f5c591add';
export const vr='294e510d6a82da115e7d0dd32c18b5f25f3d5b8d';
const paths=['src/xr/index.js','src/xr/numbers.js'];
const blobs=['4d9eb0960732c2582208d65d9cc1806200baf682','aeba361eec718c9ba6eef13a46bdec2cc943b524'];
const source=['src','public','config','data','package.json','package-lock.json','vite.config.js','index.html'];
export async function compile(root,game){
  root=resolve(root);eq(realpathSync(root),root);
  assert(/^[0-9a-f]{40}$/.test(game));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const bytes=p=>{const q=join(root,p);eq(realpathSync(q),q);return read(q);};
  const tree=git('rev-parse',vr+'^{tree}');
  function clean(){
    eq(git('log','-1','--format=%H %T %P',game),[game,tree,records,vr].join(' '));
    eq(git('log','-1','--format=%T %P',vr),tree+' '+records);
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
  const entry=files.get(asset),js=entry.b.toString();eq(files.size,132);
  eq(js.split(game.slice(0,7)).length,2);assert(js.includes('corridor#6'));
  for(const k of [1,2,3,4])eq(js.split('Hold the ringed key: '+k+' of 4').length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  const pkg=join(root,'node_modules/iwer'),iwer=read(join(pkg,'build/iwer.min.js'));
  eq(JSON.parse(read(join(pkg,'package.json'))).version,'2.9.2');eq(sha(iwer),driver);
  clean();return {summary,files,site:{asset,clean},iwer};
}
export function compare(a,b){
  const page=x=>x.files.get('index.html').b.toString().replace(x.site.asset,'ENTRY');
  const rest=x=>[...x.files].filter(([p])=>p!==x.site.asset&&p!=='index.html').sort(byName);
  const one=rest(a),two=rest(b);eq(one.length,130);
  eq(one.map(([p])=>p),two.map(([p])=>p));
  for(const [p,f] of one){const g=b.files.get(p);eq(f.type,g.type);assert(f.b.equals(g.b),p);}
  eq(page(a),page(b));assert.notEqual(a.summary.js,b.summary.js);assert(a.iwer.equals(b.iwer));
  return hash(one.map(([p,f])=>[p,f.hash]));
}
// Small receipts for offline checks while the exclusive slot is occupied.
// Every entry is bound to the compiled manifest, including unused files.
export function receipt(b){
  const rows=[...b.files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]);
  eq(hash(rows),b.summary.manifest);
  return {summary:b.summary,rows};
}
export function reopen({summary,rows},pinned){
  eq(summary,pinned);
  eq(hash(rows),summary.manifest);eq(rows.length,132);
  const files=new Map();
  for(const [name,length,digest,type] of rows){
    eq(media(name),type);assert(Number.isSafeInteger(length)&&length>0);
    assert(!files.has(name));files.set(name,{b:{length},hash:digest,type});
  }
  eq(files.get(summary.asset).hash,summary.js);eq(files.get('index.html').hash,summary.html);
  return {summary,files,site:{asset:summary.asset}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,game,op,...extra]=process.argv.slice(2);eq(extra,[]);
  const b=await compile(root,game);
  if(op==='compare'){
    const a=await original();
    console.log('Unchanged 130 files',compare(a,b));
    console.log('Stock receipt',JSON.stringify(receipt(a)));
    console.log('Trial receipt',JSON.stringify(receipt(b)));
  }else assert(!op);
  console.log('Pinned package',JSON.stringify(b.summary));
}
