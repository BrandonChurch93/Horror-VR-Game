// R811. Run ONLY in a fresh Node process. Exercise both XR drivers
// with a candidate input change. No writes, no retimed rules and no
// display or collision change. Neither the game nor Vite imports this.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {createHash} from 'node:crypto';

const url=new URL('../src/xr/fix.js',import.meta.url);
const sha=b=>createHash('sha256').update(b).digest('hex');
const before=readFileSync(url,'utf8');
assert.equal(sha(before),'bb0b8d7645bac7a035bb993fa8b65b479b7a442da6b08f5d5047d6ddf3365d78');
const old="    if (p.parts[p.turn]?.kind === 'button') use = p.pressed === p.turn;";
assert.equal(before.split(old).length,2);
const candidate=`    if (p.code === 'J6' && p.parts[p.turn]?.kind === 'button') {
      // A held first key can outlive the picture that showed its ring.
      // Test the physical press against the count at this body step.
      // Use the mounted shares when supplied, otherwise the row's.
      const j = nightJob(p.code);
      const key = p.parts[p.pressed];
      if (j && j.fixedAt < 0 && key && key.kind === 'button') {
        const count = j.prog / j.secs;
        const told = p.real && p.told;
        use = count >= (told ? key.lo : key.begin) && count < (told ? key.upTo : key.end);
      }
    } else if (p.parts[p.turn]?.kind === 'button') use = p.pressed === p.turn;`;
const source=before.replace(old,()=>candidate);
export const trial=sha(source);
const load=`let d;
export function initialize(spec){d=spec}
export function load(u,ctx,next){
  return u===d.url?{format:'module',source:d.source,shortCircuit:true}:next(u,ctx);
}`;
register('data:text/javascript,'+encodeURIComponent(load)+'#daybreak811',{data:{url:url.href,source}});
export function checked(f){
  assert.equal(sha(readFileSync(url)),sha(before));
  assert(f.stock.lib.api.makeFix.toString().includes(candidate),'trial was not loaded');
}
