// R575. Keep the original controller and headset observers intact.
// R574 (not the earlier hands-only experiment) is the comparison game.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {capture,observer,packageFor,load} from './carry-loss-live.mjs';
import {plan} from './carry-loss-input.mjs';
import {release} from './carry-swing-live.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepEqual,git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trim();
export const control='4e69c095ac7ce2bc8989786e81263ad2d3f5a7af';
export const parent='b10c4a61680d8b322c72a2170cdbfa401cfa7231';
export const joined='5c354f8b51512ca46b83d0f863e8bcfc5b71bdab';
const files=['src/game/body.js','src/xr/hands.js','src/xr/input.js'];
const pins={
  [joined]:['f9e332d4102893298fee460a1eabf8be7ea01058','3abb09361087b7799d7e97d6c3d4c936617632ae',
    '39283dfc17eb8ba47120fdfb90d39b06be7796f1','eaf4b5cac90b1bd1b1b34b2a70def7725181abaf'],
  [control]:['adc0acd433ac329c5d63655485d77d917149b102','09bf4193a9cc40ea51d8bf19ff2eb7d9b29feafb',
    '90635f5b48ed0c1c8f7c156ec6c05ba9a49bed19','684a9ab9c9c1fb592144c6a9dcb5c944f3cfde5d']
};
export function revision(rev){
  assert(Object.hasOwn(pins,rev));
  if(rev!==control){
    eq(git('rev-parse',rev+'^'),parent);
    eq(git('diff','--name-only',parent,rev).split('\n'),files);
  }
  const tree=git('rev-parse',rev+'^{tree}');
  eq([tree,...files.map(f=>git('rev-parse',rev+':'+f))],pins[rev]);
  eq(files.map(f=>git('hash-object',f)),pins[rev].slice(1));
  return tree;
}
export async function compileGame(rev){
  const b=await packageFor(rev,revision(rev));
  if(rev===control)eq(b.summary.manifest,'7aeda7e2f71b0799d04e2c5a6491854efd010f7fab12269c474db8db381a5cb0');
  return b;
}
export function tape(kind){
  assert(['hold','drop'].includes(kind));
  const p=kind==='hold'?plan():release();
  const signature=sha(observer(p,p.commands));
  eq(signature,kind==='hold'?'a24d26b374d21344efbbd97f035b5a663057eb25e56755beee65de3a26e17bd8':
    'cf787de172b0b486fca1cbc340dd41e23141580179183d3186809023ad5ccdce');
  return p;
}
export function readVisit(kind,dir,rev){
  const p=tape(kind);return load(dir,rev,p,p.commands);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,rev,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const b=await compileGame(rev);
  if(op==='plan'){
    eq(dir,undefined);b.site.clean();
    const routes=['hold','drop'].map(k=>{
      const p=tape(k);return [k,p.rows.length,p.commands,sha(observer(p,p.commands)),p.photos];
    });
    console.log(JSON.stringify({build:b.summary,routes}));
  }else{
    assert(dir);const p=tape(op);
    // The common recorder labels all visits after the R573 baseline
    // "trial". The commit, tree, JS and observed input identify each.
    await capture('trial',dir,b,p,p.commands);
  }
}
