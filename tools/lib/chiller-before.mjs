// Run a pre-R672 replay in the R672 checkout without changing files:
// node --import ./tools/lib/chiller-before.mjs tools/lib/chiller-walk.mjs old
// Only the simulation differs between the two sealed game trees.
import {register} from 'node:module';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {delivery,changed,original} from './chiller-id.mjs';
const base=new URL('../../',import.meta.url),target=new URL(delivery.paths[0],base);
const sha=b=>createHash('sha256').update(b).digest('hex');
const source=execFileSync('git',['show',delivery.records+':'+delivery.paths[0]],{cwd:fileURLToPath(base)});
assert.equal(sha(source),original);
assert([original,changed].includes(sha(readFileSync(target))));
register('data:text/javascript,'+encodeURIComponent(`
let data;
export function initialize(payload){data=payload}
export function load(url,ctx,next){
  return url===data.url?{source:data.source,format:'module',shortCircuit:true}:next(url,ctx);
}`),{data:{url:target.href,source:source.toString()}});
