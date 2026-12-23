// Verify a single owner change from the R638 package, including the exact
// records parent and the complete, byte-identical set of static assets.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {readFileSync as read,realpathSync} from 'node:fs';
import {media,byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {receipt} from './service-build.mjs';
import {model as shield} from './shield-build.mjs';
import {pathToFileURL} from 'node:url';
import {compile as original} from './corner-build.mjs';
import {game as prior} from './corner-id.mjs';
import {game as trial,delivery} from './pulse-id.mjs';
export const stock={"game":"aaa0d36ef818790cbf2021077a472ed272863aca","tree":"20335ae137c0fd4fc122221674b92d19d01f2379","asset":"assets/index-DQt6-ma7.js","js":"31279128998f10b90d0c13894094ae4931efd60848dd09a16f33c37468cfbdc9","html":"b76619b711ec649257438533118060eef4703f9226a6255b2c4c1060d9d3e1ed","files":134,"manifest":"46305a1ff498e4e3decb76602331bee981351aa0ea7235066789d4c5677ac46e"};
import {model as glove} from './gauntlet-build.mjs';
const eq=assert.deepStrictEqual;
const source=['src','public','config','data','package.json','package-lock.json','vite.config.js','index.html'];
async function compileCandidate(root,game,{records,owner,paths,blobs,expectedTree}){
  root=resolve(root);eq(realpathSync(root),root);
  assert([records,owner,game,...blobs].every(x=>/^[0-9a-f]{40}$/.test(x)));
  assert(paths.length>0&&paths.length===blobs.length);
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const bytes=p=>{const q=join(root,p);eq(realpathSync(q),q);return read(q);};
  const tree=git('rev-parse',owner+'^{tree}');
  eq(tree,expectedTree);
  eq(git('diff','--name-only',stock.game,records,'--',...source),'');
  for(const revision of [records,owner,game]){
    const message=git('show','-s','--format=%B',revision).split('\n');
    const trailer='Co-authored-by: Perplexity <noreply@perplexity.ai>';
    eq([message.at(-1),message.filter(l=>l===trailer).length],[trailer,1]);
  }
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
  eq(files.size,stock.files);
  eq([files.get('props/gauntlet.glb').hash,files.get('props/shield.glb').hash],[glove,shield]);
  eq(js.split(game.slice(0,7)).length,2);assert(js.includes('corridor#6'));
  for(const k of [1,2,3,4])eq(js.split('Hold the ringed key: '+k+' of 4').length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  const pkg=join(root,'node_modules/iwer'),iwer=read(join(pkg,'build/iwer.min.js'));
  eq(JSON.parse(read(join(pkg,'package.json'))).version,'2.9.2');eq(sha(iwer),driver);
  clean();return {summary,files,site:{asset,clean},iwer};
}

export function compare(a,b){
  eq(a.summary,stock);eq(a.files.size,b.files.size);eq(a.files.size,134);
  const rest=x=>receipt(x).rows.filter(([p])=>p!==x.summary.asset&&p!=='index.html');
  const first=rest(a);eq(first.length,132);eq(first,rest(b));
  for(const [k] of first)assert(a.files.get(k).b.equals(b.files.get(k).b),k);
  const page=x=>x.files.get('index.html').b.toString().replace(x.summary.asset,'ENTRY');
  eq(page(a),page(b));assert.notEqual(a.summary.js,b.summary.js);assert(a.iwer.equals(b.iwer));
  return hash(first.map(([p,,h])=>[p,h]));
}

export async function compile(root,game){
  eq(prior,stock.game);
  if(game===prior){
    const p=await original(root,game);eq(p.summary,stock);return p;
  }
  eq(game,trial);return compileCandidate(root,game,delivery);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,game,operation,dir,...extra]=process.argv.slice(2);
  eq([op,game,extra],['package',trial,[]]);const b=await compile(root,game);
  if(operation){
    eq(operation,'compare');
    console.log('Unchanged 132 files',compare(await compile(dir,prior),b));
  }
  console.log('Pinned package',JSON.stringify(b.summary));
}
