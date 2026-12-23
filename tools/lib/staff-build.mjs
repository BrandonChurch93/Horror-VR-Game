// R618. An isolated three-parent integration with two disjoint owners.
// Compare Vite output to R614 from an independent working tree; no
// substitution of served models, game data, script or scene graph.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {readFileSync as read,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {compare,receipt} from './service-build.mjs';
import {build as installed,game as oldGame} from './trolley-right-live.mjs';

const eq=assert.deepStrictEqual;
export const base='061e4027fb6b58d355dcbe23e3dbb503758225c4';
export const records='6095b5f9b346494161702cfda46c922494087bb0';
export const play='371489d3f5e9b5f2f5bd17aa423602cd80b31cb5';
export const hand='3c9320c2f2e710954223e24fc560433f2638dda8';
const paths=['data/props.json','pipeline/blender/loose.py','src/xr/hands.js','src/xr/numbers.js'];
const blobs=['228e06d0755eaf9a8e2f0fe7a46ede05b47d37df','362360f05f88ccb11ada734474a9b367b4d811a1',
  '2aa3a27d9f15741fd345effe034ff5cd8348c0c9','818b325846af44b22020c145665719f7bc829c24'];
const source=['src','public','config','data','package.json','package-lock.json','vite.config.js','index.html'];
export async function compile(root,game){
  root=resolve(root);eq(realpathSync(root),root);
  assert(/^[0-9a-f]{40}$/.test(game));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const bytes=p=>{const q=join(root,p);eq(realpathSync(q),q);return read(q);};
  const tree=git('rev-parse',game+'^{tree}');
  function clean(){
    eq(git('log','-1','--format=%H %T %P',game),[game,tree,records,play,hand].join(' '));
    for(const [i,rev] of [play,hand].entries()){
      eq(git('log','-1','--format=%P',rev),base);
      eq(git('diff','--name-only',base,rev).split('\n'),paths.slice(2*i,2*i+2));
    }
    eq(git('diff','--name-only',oldGame,records,'--',...source),'');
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

// Reconstruct the expected proposal from the old list, not from the
// names a test run happened to report. Include the broken placements.
export function placements(root){
  const old=JSON.parse(execFileSync('git',['show',oldGame+':data/props.json']));
  const props=JSON.parse(read(join(root,'data/props.json')));
  const list=items=>Object.entries(items).flatMap(([kind,q])=>q.place.map(p=>({kind,...p})));
  const paths=list(old).map(({kind,...p})=>p).sort((a,b)=>a.code.localeCompare(b.code));
  for(const suffix of ['','_broken']){
    const a=old['shatter'+suffix].place,b=old['mugs'+suffix].place;
    const id=suffix?'/broken':'',target='N10'+id;
    eq([a.length,b.map(x=>x.code)],[8,['N31'+id]]);
    const i=a.findIndex(x=>x.code===target);assert(i>=0);
    const [one]=a.splice(i,1);eq(one,{code:target,room:'staff',x:46,y:.75,z:5,rot:110});
    b.unshift(one);
  }
  eq(props,old);eq(paths.length,82);
  eq(list(props).map(({kind,...p})=>p).sort((a,b)=>a.code.localeCompare(b.code)),paths);
  const other=props.shatter.place.map(p=>p.code);
  eq(props.shatter_broken.place.map(p=>p.code),other.map(k=>k+'/broken'));
  for(const name of ['shatter','shatter_broken','mugs','mugs_broken']){
    const m=props[name],b=read(join(root,'public',m.file));
    eq([b.length,sha(b)],[m.bytes,m.sha256]);
  }
  return {paths:paths.length,layout:hash(paths),other};
}
export async function pair(root,game){
  const a=await installed(),b=await compile(root,game),fixed=compare(a,b);
  eq(fixed,'068e8f13d9753d6415214b22dfb7091c4e6cb085bde2926c2f8271181d064bd8');
  console.log('Original package',JSON.stringify(a.summary));
  console.log('Pinned package',JSON.stringify(b.summary));
  console.log('Unchanged 130 files',fixed,'placements',JSON.stringify(placements(root)));
  a.site.clean();b.site.clean();
  return {a,b};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [root,game,...rest]=process.argv.slice(2);eq(rest,[]);
  const {a,b}=await pair(root,game);
  console.log('Packages',JSON.stringify([receipt(a),receipt(b)]));
}
