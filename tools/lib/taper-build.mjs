// R725. The tested entry came from an in-memory replacement on R708.
// Establish equality to a real installed game by reversing ONLY its build
// stamp and HTML entry URL. Verify the entire manifest, not just requests.
// node tools/lib/taper-build.mjs [game SHA]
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
import {current as recorded} from './taper-run.mjs';

const eq=assert.deepStrictEqual;
const target='src/xr/index.js',base='589b136e17b713208fa5b3504fc0b1931a2cefec';
const blob='a1cf98af041162d5d83154db3c3c7e3600b2854f';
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
  const {rows}=receipt(b);
  eq([next.files,files.size,sha(iwer)],[recorded.files,recorded.files,match.driver]);
  const keep=rows.filter(([p])=>p!==asset&&p!=='index.html');
  eq([keep.length,hash(keep)],[match.unchanged,match.assets]);
  for(const [p,n,h,t] of keep){
    const file=files.get(p);eq([file.b.length,sha(file.b),file.type],[n,h,t]);
  }
  const res=files.get(asset),html=files.get('index.html');
  eq([sha(res.b),sha(html.b)],[next.js,next.html]);
  const js=once(res.b,game.slice(0,7),previous.slice(0,7));
  const page=once(html.b,asset,recorded.asset);
  eq([sha(js),sha(page)],[recorded.js,recorded.html]);
  const canonical=[...keep,['index.html',page.length,sha(page),html.type],
    [recorded.asset,js.length,sha(js),res.type]].sort(byName);
  eq(hash(canonical),recorded.manifest);
  return {fixed:keep.length,assets:hash(keep),driver:sha(iwer),recorded:hash(canonical),manifest:hash(rows)};
}
export async function candidate(root='.',game){
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  // Use the first parent that introduced this blob, not a later records
  // commit. Pass an explicit SHA when testing from a different branch.
  if(game===undefined)game=git('log','--first-parent','-1','--format=%H','--',target);
  assert(/^[a-f0-9]{40}$/.test(game));
  const [expectedTree,records,owner,...extra]=git('log','-1','--format=%T %P',game).split(' ');
  eq([records,extra],[base,[]]);
  eq(sha(readFileSync(join(root,target))),recorded.trial);
  const b=await compileCandidate(root,game,{records,owner,paths:[target],blobs:[blob],expectedTree},previous);
  prove(b);b.site.clean();return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert(process.argv.length<=3);
  const b=await candidate('.',process.argv[2]);
  console.log('Installed package',JSON.stringify(b.summary));
  console.log('Normalized package',JSON.stringify(prove(b)));
  b.site.clean();
}
