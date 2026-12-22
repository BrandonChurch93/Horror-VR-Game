// R599. The R598 reader and all eight controller tapes stay unchanged.
// In addition, look down at the glove and try the opposite approach.
// node tools/lib/swing-live.mjs pin|flight|tilt|carry|toss|low|high|detail|reverse GAME TREE [OUT]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {launch} from './harness.mjs';
import {record} from './locker-gap-live.mjs';
import {driver} from './van-xr-live.mjs';
import {newFolder} from './office-crockery.mjs';
import {jobs,flight,hook,shape,indexPin,compile as control} from './shard-live.mjs';
const eq=assert.deepEqual;
export const parent='1844cfa6f402e4335437d5ba2e28de6efe70e9e0';
export const previous='b5a5e928f063b2daa6e6589fae36414254b95c16';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim();
const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
export async function compile(game,tree){
  assert([game,tree].every(s=>/^[a-f0-9]{40}$/.test(s)));
  if(game===previous){
    const b=await control(game,tree);
    eq(b.summary.manifest,'84f4c78b80c6a4399f71efff7bbae61506c7e430fa4f1c07714300e848a8089b');
    return b;
  }
  const clean=()=>{
    eq(git('log','-1','--format=%T %P',game),tree+' '+parent);
    const changes=git('diff','--name-only',parent,game).split('\n');
    assert(changes.includes('src/xr/hands.js'));
    assert(changes.every(p=>['src/xr/hands.js','src/xr/numbers.js'].includes(p)));
    eq(sha(read('data/props.json')),indexPin);
    eq(git('diff','--name-only',game,'--',...paths),'');
    eq(git('ls-files','--others','--exclude-standard','--',...paths),'');
  };
  clean();
  const {build}=await import('vite');
  const result=await build({logLevel:'warn',define:{__COMMIT__:JSON.stringify(game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of result.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  for(const path of git('ls-tree','-r','--name-only',game,'--','public').split('\n')){
    eq(realpathSync(path),resolve(path));add(path.slice(7),read(path));
  }
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,132);
  eq(files.get('props/mugs_broken.glb').hash,shape);
  eq(files.get('props/mugs.glb').hash,'72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3');
  eq(files.get('hands/left.glb').hash,'df1b0b4257cdc85e49c1aa2b15a4e63511630ead7bc57f1ff872c21d67cbd8f9');
  eq(entry.b.toString().split(game.slice(0,7)).length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  clean();
  return {summary,files,site:{asset,clean}};
}

// Supplemental views only. The eight matched tests never use these
// directions. The player looks down instead of following the mug away.
// The reverse test pivots the player the other way, then reaches for the
// same points in world space. Neither writes a hand, prop or game state.
export async function programs(mode){
  if(!['detail','reverse'].includes(mode))return jobs(mode);
  const [cfg,s]=await flight(),reverse=mode==='reverse';
  let code=s;
  function once(a,b){eq(code.split(a).length,2,a);code=code.replace(a,()=>b);}
  if(reverse)once("await face('pivot',-90);","await face('pivot',90);");
  once('aim(H,25+12*t,-9-17*t);',reverse?'aim(H,127,-60);':'aim(H,-53,-60);');
  once('aim(T,16+21*t,19-42*t);',reverse?'aim(T,-26,18);':'aim(T,-94,14);');
  const photos=(reverse?['swing-3','release']:['wind','swing-1','swing-2','swing-3','release','lane-1','lane-2','lane-4'])
    .map(k=>'outside-'+k);
  return [[{...cfg,name:mode+'-right',photos},code]];
}
eq(sha(hook),'130eba5afb2d676a9a9403e21e2f549697152d90ac66baa10a13c7a12b8bc400');
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,game,tree,out,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['pin','flight','tilt','carry','toss','low','high','detail','reverse'].includes(mode));
  const b=await compile(game,tree);
  console.log('Pinned package '+JSON.stringify(b.summary));
  if(mode!=='pin'){
    newFolder(out);b.iwer=read('node_modules/iwer/build/iwer.min.js');
    eq([sha(b.iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
    const todo=await programs(mode),browser=await launch();
    try{
      eq(browser.version(),'159.0.8154.6');
      for(const [cfg,code] of todo){
        console.log('Visit',cfg.name,hash(cfg),sha(code),sha(hook));
        await record(cfg,code,hook,out,browser,b);
      }
    }finally{await browser.close();}
  }
  b.site.clean();process.exit(0);
}
