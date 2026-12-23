// R616. Reproducible two-parent H9 test build. Only the checked room fold
// may differ from the room owner, and only its asset may differ in public/.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {readFileSync as read,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {build as original} from './trolley-right-live.mjs';

const eq=assert.deepStrictEqual;
export const records='061e4027fb6b58d355dcbe23e3dbb503758225c4';
export const owner='35c8d502d08e90c61316c60d15c9bd8930cb9b69';
export const room='rooms/corridor.glb',stock='dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5';
export const wheel='eaee623716fd6928f831b328b6ae035e0dd4beae011491a62b39c000b1b745c1';
const paths=['data/rooms.json','data/rooms/corridor.json','pipeline/blender/rooms/corridor.py','public/'+room];
const blobs=['f39fe2463ae50de2ca6abb7728de5d1f3c5a97ce','98a229d25f17095c0bbafe2be6fda20c9cef9385',
 '79136d3527f3bbf3bb676f1c6ea6da2644ed1e98','31122492311ef4abbcc234d438c690cb62370bc5'];
const source=['src','public','config','data','package.json','package-lock.json','vite.config.js','index.html'];
export async function compile(root,game){
  root=resolve(root);eq(realpathSync(root),root);
  assert(/^[0-9a-f]{40}$/.test(game));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const bytes=p=>{const q=join(root,p);eq(realpathSync(q),q);return read(q);};
  const tree=git('rev-parse',game+'^{tree}');
  function clean(){
    eq(git('log','-1','--format=%H %T %P',game),[game,tree,records,owner].join(' '));
    eq(git('log','-1','--format=%T %P',owner),'fd5dd9a0313ef8e5ac5e95f34051852bc5704aa5 '+records);
    eq(git('diff','--name-only',owner,game),paths[0]);
    eq(git('diff','--name-status',records,game).split('\n'),paths.map(f=>'M\t'+f));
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
  const rest=x=>[...x.files].filter(([p])=>p!==x.site.asset&&p!=='index.html'&&p!==room).sort(byName);
  const one=rest(a),two=rest(b);eq(one.length,129);
  eq([a.files.get(room).hash,b.files.get(room).hash],[stock,wheel]);
  eq([a.files.get(room).b.length,b.files.get(room).b.length],[342932,388776]);
  const script=pkg=>pkg.files.get(pkg.site.asset).b.toString();
  const before=script(a),after=script(b);
  let same=after;
  for(const [old,next] of [[a.summary.game.slice(0,7),b.summary.game.slice(0,7)],[stock,wheel],['342932','388776']]){
    assert(before.includes(old)&&same.includes(next)&&!before.includes(next)&&!same.includes(old),next);
    eq(before.split(old).length,same.split(next).length);
    same=same.replaceAll(next,old);
  }
  eq(sha(same),sha(before),'compiled game differs beyond commit, room size or hashes');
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
    console.log('Unchanged 129 files',compare(a,b));
    console.log('Stock receipt',JSON.stringify(receipt(a)));
    console.log('Trial receipt',JSON.stringify(receipt(b)));
  }else assert(!op);
  console.log('Pinned package',JSON.stringify(b.summary));
}
