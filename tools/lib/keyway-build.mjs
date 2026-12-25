// R681. Verify the installation without requiring a private test branch.
// 'rebuild' needs Git history and installed dependencies, not out/work.
// 'paired' additionally reads and recompiles the original trial checkout.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sameProgram,compileSuccessor} from './clearance-build.mjs';
import {compileCandidate} from './rack-build.mjs';
import {media} from './static-night-package.mjs';
import {alternate} from './vitrine-source.mjs';
import {game as before} from './casket-id.mjs';
import {game,delivery,manifest,current,recorded,match} from './keyway-id.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
function checkSources(root){
  const expected=alternate();
  const git=(...args)=>execFileSync('git',args,{cwd:root});
  eq(git('diff','--name-only',delivery.records,game).toString().trim().split('\n'),delivery.paths);
  eq(Object.keys(expected).sort(),delivery.paths.map(p=>p.slice(4,-3)));
  for(const path of delivery.paths){
    const proposal=Buffer.from(expected[path.slice(4,-3)]);
    assert(git('show',game+':'+path).equals(proposal),path);
    assert(readFileSync(join(root,path)).equals(proposal),path);
  }
  // No changes to the game assets, rules, compiler or runtime between
  // the recorded base and this merge's first parent.
  eq(git('diff','--name-only',before,delivery.records,'--','src','public','data',
    'config','references','pipeline','package.json','package-lock.json','index.html','vite.config.js').length,0);
}

// Recompile with the original label. Do not substitute a label into a
// compiled bundle or trust a pair of self-reported manifests.
async function replayLabel(root){
  const {build}=await import('vite');
  const output=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    define:{__COMMIT__:JSON.stringify(recorded.game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of output.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  const paths=execFileSync('git',['ls-tree','-rz','--name-only',game,'--','public'],{cwd:root});
  for(const p of paths.toString().split('\0').filter(Boolean))add(p.slice(7),readFileSync(join(root,p)));
  const iwer=readFileSync(join(root,'node_modules/iwer/build/iwer.min.js'));
  eq(sha(iwer),match.driver);
  return {files,iwer,summary:recorded};
}

export async function candidate(root=process.cwd(),id=game){
  eq(id,game);root=resolve(root);checkSources(root);
  const b=await compileCandidate(root,id,delivery,before);
  eq(b.summary,current);eq(b.summary.manifest,manifest);
  b.site.clean();return b;
}
export async function verify(root,mode){
  root=resolve(root);
  assert(['rebuild','paired'].includes(mode));
  const next=await candidate(root);
  // sameProgram validates both manifests from the actual file bytes.
  const result=sameProgram(await replayLabel(root),next);
  eq(result,match);
  if(mode==='paired'){
    const frozen=await compileSuccessor(root,game,delivery);
    eq(frozen.summary,next.summary);eq(frozen.iwer,next.iwer);
    for(const [name,{b}] of next.files)assert(b.equals(frozen.files.get(name).b),name);
    frozen.site.clean();
  }
  next.site.clean();return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,root='.',...extra]=process.argv.slice(2);eq(extra,[]);
  console.log('Keyway',mode,game,JSON.stringify(await verify(root,mode)));
}
