// R680. The two X presses and both endings are tied to B, not to a
// future Git revision. Records have advanced since B was made. Before
// trusting a new merge, check the actual bytes of both production sites.
// This reader never changes the index, any ref, or either build.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {game as played,manifest,delivery} from './lockstep-id.mjs';
import {game as installed} from './casket-id.mjs';

const eq=assert.deepStrictEqual;
const sha=b=>createHash('sha256').update(b).digest('hex');
const digest=rows=>sha(JSON.stringify(rows));
const rowsOf=files=>[...files].map(([path,f])=>[path,f.b.length,f.hash,f.type])
  .sort(([a],[b])=>a<b?-1:a>b?1:0);
const label=id=>'commit:`'+id.slice(0,7)+'`';
const link=asset=>'src="./'+asset+'"';
function single(b,text){
  const i=b.indexOf(text);
  assert(i>=0&&i===b.lastIndexOf(text),'missing or ambiguous build label');
  return i;
}
// Exact byte comparison on each side of the one allowed substitution.
// In particular, do not replace every occurrence of a short hash.
function replacement(old,now,from,to){
  const i=single(old,from);eq(single(now,to),i);
  assert(old.subarray(0,i).equals(now.subarray(0,i)),'bytes before label changed');
  assert(old.subarray(i+from.length).equals(now.subarray(i+to.length)),'bytes after label changed');
}
function inspect({files,summary:s}){
  assert(files instanceof Map);
  eq([s.files,files.size],[135,135]);
  assert(/^[0-9a-f]{40}$/.test(s.game)&&/^[0-9a-f]{40}$/.test(s.tree));
  assert(/^assets\/index-[-\w]+\.js$/.test(s.asset));
  for(const [name,f] of files){
    assert(Buffer.isBuffer(f.b)&&f.b.length>0&&f.type,name);
    eq(sha(f.b),f.hash,name);
  }
  const rows=rowsOf(files);eq(digest(rows),s.manifest);
  const script=files.get(s.asset),html=files.get('index.html');
  eq([script?.type,script?.hash,html?.type,html?.hash],['text/javascript',s.js,'text/html',s.html]);
  single(script.b,s.game.slice(0,7));single(html.b,s.asset);
  return {script:script.b,html:html.b,rest:rows.filter(([n])=>n!==s.asset&&n!=='index.html')};
}
export function sameProgram(a,b){
  const old=inspect(a),now=inspect(b);
  assert.notEqual(a.summary.game.slice(0,7),b.summary.game.slice(0,7));
  assert.notEqual(a.summary.asset,b.summary.asset);
  eq(old.rest.length,133);eq(old.rest,now.rest);
  for(const [name] of old.rest)assert(a.files.get(name).b.equals(b.files.get(name).b),name);
  assert(a.iwer.length&&a.iwer.equals(b.iwer),'XR emulator changed');
  replacement(old.script,now.script,label(a.summary.game),label(b.summary.game));
  replacement(old.html,now.html,link(a.summary.asset),link(b.summary.asset));
  return {played:a.summary.manifest,proposed:b.summary.manifest,unchanged:old.rest.length,
    assets:digest(old.rest),driver:sha(b.iwer)};
}

// Call only on a new isolated two-parent merge. compileCandidate checks
// the tree, both parents, the three XR blobs and the runtime source closure.
export async function compileSuccessor(root,game,{records,owner,expectedTree}){
  assert.notEqual(records,delivery.records);
  for(const id of [game,records,owner,expectedTree])assert(/^[0-9a-f]{40}$/.test(id));
  const {candidate}=await import('./lockstep-build.mjs');
  const {compileCandidate}=await import('./rack-build.mjs');
  const a=await candidate();eq([a.summary.game,a.summary.manifest],[played,manifest]);
  const b=await compileCandidate(root,game,{...delivery,records,owner,expectedTree},installed);
  const result=sameProgram(a,b);
  a.site.clean();b.site.clean();
  console.log('Verified program equivalence',JSON.stringify(result));
  return b;
}

// In-memory fixtures, not a build or a deployment. Re-seal modified
// packages to catch regressions even if both manifests are self-consistent.
function fixture(id,key,edits={}){
  const game=id.repeat(40),asset='assets/index-'+key+'.js',files=new Map();
  function add(k,b,type){b=Buffer.from(b);files.set(k,{b,type,hash:sha(b)});}
  for(let i=0;i<133;i++)add('props/'+i+'.glb',String(i)+(i===4?edits.prop??'':''),'model/gltf-binary');
  add(asset,(edits.before??'')+'()=>({name:s.name,'+(edits.label??label(game))+
    ',three:`187`})'+(edits.after??''),'text/javascript');
  add('index.html','<script '+(edits.link??link(asset))+'></script>'+(edits.html??''),'text/html');
  const summary={game,tree:'f'.repeat(40),asset,files:files.size,manifest:digest(rowsOf(files)),
    js:files.get(asset).hash,html:files.get('index.html').hash};
  return {files,summary,iwer:Buffer.from(edits.driver??'driver')};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),['fixture']);
  const a=fixture('a','old'),b=fixture('b','longer_new');
  eq(sameProgram(a,b).unchanged,133);
  const tests=[{before:' '},{after:';'},{label:'commit:`aaaaaaa`'},{after:';/*bbbbbbb*/'},
    {label:'id:`bbbbbbb`'},{html:' '},{link:link(a.summary.asset)},{prop:'!'},{driver:'new'}];
  for(const change of tests)assert.throws(()=>sameProgram(a,fixture('b','longer_new',change)),assert.AssertionError);
  b.files.get('props/4.glb').b[0]++;
  assert.throws(()=>sameProgram(a,b),assert.AssertionError);
  console.log('Synthetic build-label test: metadata-only pass;',tests.length+1,'rejected changes. No new merge tested.');
}
