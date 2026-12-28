// R791. Compose the exit experiment with the unchanged R790 entry
// experiment, without intercepting the installed module graph.
// node tools/lib/pushbar-game.mjs [brush|wide|quiet|dash]
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {sha} from './listener-walk.mjs';
import {room} from './baffle-room.mjs';
import {variant as entry,keys,compare} from './vernier-game.mjs';

const eq=assert.deepStrictEqual;
const url=k=>new URL('./'+k+'.mjs',import.meta.url);
eq(sha(readFileSync(url('vernier-game'))),'9238d9dc332b90da627897a61ba5ea9370489945e1655a678d3e860cd217a610');
eq(sha(readFileSync(url('vernier-stop'))),'ba1ca577642592281dedd2cdae028b406cf76cc8223efec2f109fe80c195ccfa');
export function variant(pull=url('vernier-stop').href,push=url('pushbar-stop').href){
  const {source,urls}=entry(pull);
  for(const k of Object.keys(urls))urls[k]=urls[k].replace('?vernier','?pushbar');
  source.index=source.index.replaceAll('?vernier','?pushbar');
  const original='    c.d = d;\n    return d >= c.need - 1e-9 ? pulse() : false;';
  eq(source.way.split(original).length,2);
  const extra=[
    "    if (c.code === 'H23' && c.mode === 'out') {",
    '      if (taking) c.insideGrip = takeBar(c, hand, flags, along);',
    '      if (pushed(c, flags, along)) { c.d = c.need; return pulse(); }',
    '    }',original
  ].join('\n');
  source.way='import {takeBar,pushed} from '+JSON.stringify(push)+';\n'+source.way.replace(original,()=>extra);
  return {source,urls};
}

export async function fixtures(){
  const stock=await room(),{source,urls}=variant();
  const data=Object.fromEntries(Object.keys(urls).map(k=>[urls[k],source[k]]));
  const loader='let m;export function initialize(x){m=x}export function load(u,c,next){'+
    'return Object.hasOwn(m,u)?{format:"module",shortCircuit:true,source:m[u]}:next(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{data});
  const {installXR}=await import(urls.index);
  assert(installXR!==stock.lib.installXR);
  eq((await import('../../src/xr/index.js')).installXR,stock.lib.installXR);
  return {stock,trial:{...stock,lib:{...stock.lib,installXR}}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,...more]=process.argv.slice(2);eq(more,[]);
  const f=await fixtures();
  for(const k of key?[key]:keys)await compare(f,k);
}
