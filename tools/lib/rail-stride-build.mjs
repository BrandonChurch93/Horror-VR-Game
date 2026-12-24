// R650. Compile only the two installed trees under comparison; do not
// import any executable code from an unaccepted gameplay proposal.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {compile as before} from './rail-focus-build.mjs';
import {game as prior} from './rail-focus-id.mjs';
import {game,delivery} from './rail-stride-id.mjs';
import {receipt} from './service-build.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const oldManifest='b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9';
export function compile(root){
  return compileCandidate(root,game,delivery,prior);
}
export async function compare(base,candidate){
  const a=await before(base),b=candidate;
  eq([a.summary.game,a.summary.manifest,a.summary.files,b.summary.files],[prior,oldManifest,135,135]);
  const rest=p=>receipt(p).rows.filter(([k])=>k!=='index.html'&&k!==p.summary.asset);
  const files=rest(a);eq(files.length,133);eq(files,rest(b));
  for(const [key] of files)assert(a.files.get(key).b.equals(b.files.get(key).b),key);
  const html=p=>p.files.get('index.html').b.toString().replace(p.summary.asset,'ENTRY');
  eq(html(a),html(b));assert.notEqual(a.summary.js,b.summary.js);assert(a.iwer.equals(b.iwer));
  a.site.clean();b.site.clean();
  return hash(files.map(([k,,h])=>[k,h]));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [cmd,root,id,op,dir,...rest]=process.argv.slice(2);
  eq([cmd,id,op,...rest],['package',game,'compare']);
  const b=await compile(root);
  console.log('Unchanged 133 files',await compare(dir,b));
  console.log('Pinned package',JSON.stringify(b.summary));
}
