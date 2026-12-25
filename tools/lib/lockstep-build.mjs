// Compare the exact R679 entry module against the complete R676 site,
// not a later working directory or a partially archived build.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {compileCandidate} from './rack-build.mjs';
import {game as prior,manifest as previous} from './casket-id.mjs';
import {candidate as installed} from './casket-build.mjs';
import {receipt} from './service-build.mjs';
import {hash,sha} from './listener-walk.mjs';
import {game,manifest,delivery} from './lockstep-id.mjs';

const eq=assert.deepStrictEqual,w=fileURLToPath(new URL('../../out/work',import.meta.url)),file=w+'/trial526.package';
export async function compile(root){
  const a=await installed(w+'/trial523');
  const b=await compileCandidate(root,game,delivery,prior);
  eq(b.summary.manifest,manifest);
  eq([a.summary.game,a.summary.manifest,a.summary.files,b.summary.files],[prior,previous,135,135]);
  const rest=p=>receipt(p).rows.filter(([k])=>k!=='index.html'&&k!==p.summary.asset);
  const unchanged=rest(a);eq(unchanged.length,133);eq(unchanged,rest(b));
  for(const [key] of unchanged)assert(a.files.get(key).b.equals(b.files.get(key).b),key);
  const html=p=>p.files.get('index.html').b.toString().replace(p.summary.asset,'ENTRY');
  eq(html(a),html(b));assert.notEqual(a.summary.js,b.summary.js);assert(a.iwer.equals(b.iwer));
  a.site.clean();b.site.clean();
  console.log('Unchanged 133 files',hash(unchanged.map(([k,,h])=>[k,h])));
  return b;
}
export async function candidate(root=w+'/trial526',id=game){
  eq(id,game);const b=await compile(root);
  eq(b.summary,JSON.parse(fs.readFileSync(file)));
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,id,...args]=process.argv.slice(2);
  eq([id,...args],[game]);assert(['package','check'].includes(op));
  const b=await compile(root),text=JSON.stringify(b.summary);
  if(op==='package'){
    eq(fs.realpathSync(root),w+'/trial526');fs.writeFileSync(file,text+'\n',{flag:'wx',flush:true});
  }
  eq(fs.readFileSync(file,'utf8'),text+'\n');
  console.log('Identity',sha(text+'\n'));
  console.log('Pinned package',text);
}
