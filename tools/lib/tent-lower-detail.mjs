// R635. Instrument three unmasked B passes without touching their commands.
// node tools/lib/tent-lower-detail.mjs record ROOT PIN ahead|soon|late NEW_DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {compile} from './tent-lower-build.mjs';
import {program,run,readVisit} from './tent-sight.mjs';
import {plan as thrown} from './gauntlet-lure.mjs';
import {inputs} from './tent-eyes.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const extra=['ahead','soon','late'];
export function plan(key){
  assert(extra.includes(key));
  const p=inputs(key),grip=key!=='ahead';
  const study=grip?[key==='soon'?p.t.full-1:p.t.closes]:[40201];
  const observed=program(key,thrown(grip?'short':'reach'),p.rows,p.marks,study,grip);
  for(const k of ['commands','contact','who','marks','rows','timeline','after','payload','query'])eq(observed[k],p[k],k);
  eq(p.study,[]);eq(observed.commands,hash(p.rows));assert(observed.code!==p.code);
  return observed;
}
export const open=(dir,key,pin)=>readVisit(dir,plan(key),pin);
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,file,key,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='record'){
    const pin=JSON.parse(read(file)),b=await compile(root,pin.game);eq(b.summary,pin);
    await run(dir,plan(key),b);
  }else{
    eq(op,'plan');
    for(const k of extra){const p=plan(k);console.log(k,p.commands,sha(p.code),p.study);}
  }
}
