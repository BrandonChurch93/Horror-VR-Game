// QA only. R515b is a REJECTED night-owner experiment, not a gameplay option.
// Read the one pinned hunk as data. Never run patch, write the tree or
// permit a different diff or an external module in the test process.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
export const sha=b=>createHash('sha256').update(b).digest('hex');
export function checked(path,digest){
  const b=read(path);
  assert.equal(sha(b),digest,'unexpected contents: '+path);return b;
}
const night='src/sim/night.js';
export function source(which){
  assert(['game','return'].includes(which));
  const s=checked(night,'ac35ce2f6fa3b633de0ea57b6df15e809bcfc4bf96f359f1fb561fac8c90a89c').toString();
  if(which==='game')return s;
  const rows=checked(new URL('amphora-reversal.fixture.patch',import.meta.url),
    '3dbb68335d966861fe7cb3bd78bf84d9258c973e51e603aed9b22cdd2328972c').toString().trimEnd().split('\n').slice(3);
  const block=omit=>rows.filter(r=>r[0]!==omit).map(r=>r.slice(1)).join('\n');
  const before=block('+');assert.equal(s.split(before).length,2);
  const result=s.replace(before,()=>block('-'));
  assert.equal(sha(result),'de6f529a184acf3634efc97b3cc8f209e949a5b14c57ee00248ad1fb4a6b2c10');
  return result;
}
export const asModule=s=>'data:text/javascript,'+encodeURIComponent(s);

// Optional witness: log the arguments and result of each call to advance.
// Do NOT ask nextHop for a bearing during the call: it sets the shared hopW.
// The first replay uses no witness. The second must be exactly equivalent.
export const tap=Symbol.for('horror-vr-game/qa/advance');
export function install(which,observe){
  let s=source(which);
  if(observe){
    const signature='function advance(ag, target, speed, dt) {';
    assert.equal(s.split(signature).length,2);
    s=s.replace(signature,()=>[
      signature,
      'const state=()=>[ag.node,ag.tgt??null,ag.budget??0];',
      'const a=state(),arrived=observedStep(ag,target,speed,dt);',
      "globalThis[Symbol.for('horror-vr-game/qa/advance')].push([ag.i??null,target,speed,dt,a,state(),arrived]);",
      'return arrived; }',
      'function observedStep(ag, target, speed, dt) {'
    ].join('\n'));
    assert.equal(globalThis[tap],undefined);
    globalThis[tap]=[];
  }
  if(which==='game'&&!observe)return;
  const code='export async function load(url,ctx,next){if(url!==' + JSON.stringify(pathToFileURL(night).href)
    + ')return next(url,ctx);return {format:"module",shortCircuit:true,source:'+JSON.stringify(s)+'};}';
  register(asModule(code));
}
