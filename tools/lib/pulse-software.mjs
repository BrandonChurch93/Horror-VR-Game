// Separate same-renderer control. Never compare T4 pixels with SwiftShader.
// A saved control is legitimate only for the identical original package,
// route, browser, emulator and recorded input. compare() checks those fields.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {read,record} from './repair-line-live.mjs';
import {plan} from './repair-line-route.mjs';
import {audit} from './repair-line-audit.mjs';
import {compile,stock} from './pulse-build.mjs';
import {control} from './pulse-proof.mjs';
import {game} from './pulse-id.mjs';
import {hash} from './listener-walk.mjs';

const [op,from,to,...extra]=process.argv.slice(2);
assert.deepEqual(extra,[]);
const mode='release';
if(op==='record'){
  const b=await compile(from,game);
  assert.deepEqual(b.summary,JSON.parse(readFileSync(from+'.package')));
  await record(to,plan(mode),b);
}else{
  assert.equal(op,'check');
  const a=read(from),b=read(to);
  assert.deepEqual(a.v.summary,stock);
  assert.equal(b.v.summary.game,game);
  for(const q of [a,b])assert(q.v.card.includes('SwiftShader'));
  const x=await audit(from,to,mode);
  const y=await control('',mode,from,to);
  assert.deepEqual(x.paired,y.pair);
  assert(y.pass&&y.noShrink&&y.noHit);
  assert.deepEqual([y.count,y.moved,y.edges],[136,136,3264]);
  console.log('Software clearance',JSON.stringify(y));
  console.log('Software PASS',hash([x,y]),a.visit,b.visit);
}
