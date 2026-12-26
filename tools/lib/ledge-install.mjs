// R728. Rebuild the game with the three recorded R727 modules, no Vite
// substitution. Only undo the revision literal and its hashed script URL
// in memory for comparison. Never edit the output served to the player.
// node tools/lib/ledge-install.mjs [game SHA]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {match} from './keyway-id.mjs';
import {compileCandidate} from './rack-build.mjs';
import {sha,hash} from './listener-walk.mjs';
import {receipt} from './service-build.mjs';
import {byName} from './static-night-package.mjs';
import {current as recorded} from './ledge-build.mjs';

const eq=assert.deepStrictEqual;
const base='6c53a3ee7ec733eddd6430b5aed0fa0116e255e9';
const paths=['src/xr/index.js','src/xr/numbers.js','src/xr/words.js'];
const blobs=[
  'cd0d7acd81be53841b7d76a697b872e8aa1fd56b',
  '8f1b67906b2604f6939b39e08fb00c86d214bddc',
  'affb85b5c147fbb1885ade2eea3eedac4e46bce3'
];
export const previous=recorded.game;
function once(b,from,to){
  const string=b.toString();
  eq(string.split(from).length,2);assert(!string.includes(to));
  const bytes=Buffer.from(string.replace(from,()=>to));
  assert(Buffer.from(bytes.toString().replace(to,()=>from)).equals(b));
  return bytes;
}
export function prove(b){
  const {summary:next,files,iwer}=b;
  const {game,asset}=next;
  assert(/^[0-9a-f]{40}$/.test(game));
  assert(/^assets\/index-[-\w]+\.js$/.test(asset));
  const {rows}=receipt(b);
  eq([next.files,files.size,sha(iwer)],[recorded.files,recorded.files,match.driver]);
  const keep=rows.filter(([p])=>p!==asset&&p!=='index.html');
  eq([keep.length,hash(keep)],[match.unchanged,match.assets]);
  for(const [p,n,h,t] of keep){
    const file=files.get(p);eq([file.b.length,sha(file.b),file.type],[n,h,t]);
  }
  const res=files.get(asset),html=files.get('index.html');
  eq([sha(res.b),sha(html.b)],[next.js,next.html]);
  const stamp=game.slice(0,7),prior=previous.slice(0,7);
  // The enclosing quotes also have to match the old program, so an
  // accidental occurrence in binary data or a number is not a stamp.
  assert(res.b.includes('commit:`'+stamp+'`'));
  const js=once(res.b,stamp,prior);
  const page=once(html.b,asset,recorded.asset);
  eq([sha(js),sha(page)],[recorded.js,recorded.html]);
  const canonical=[...keep,['index.html',page.length,sha(page),html.type],
    [recorded.asset,js.length,sha(js),res.type]].sort(byName);
  eq([canonical.length,hash(canonical)],[recorded.files,recorded.manifest]);
  eq(hash(rows),next.manifest);
  return {fixed:keep.length,assets:hash(keep),driver:sha(iwer),recorded:hash(canonical),manifest:hash(rows)};
}
export async function candidate(root='.',game){
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  // Use the first parent that introduced these files, not a later records
  // commit. Pass an explicit SHA when testing from a different branch.
  if(game===undefined)game=git('log','--first-parent','-1','--format=%H','--',...paths);
  assert(/^[a-f0-9]{40}$/.test(game));
  const [expectedTree,records,owner,...extra]=git('log','-1','--format=%T %P',game).split(' ');
  eq([records,extra],[base,[]]);
  eq(hash(paths.map(k=>[k,sha(readFileSync(join(root,k)))])),recorded.trial);
  const b=await compileCandidate(root,game,{records,owner,paths,blobs,expectedTree},previous);
  prove(b);b.site.clean();return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert(process.argv.length<=3);
  const b=await candidate('.',process.argv[2]);
  console.log('Installed package',JSON.stringify(b.summary));
  console.log('Normalized package',JSON.stringify(prove(b)));
  b.site.clean();
}
