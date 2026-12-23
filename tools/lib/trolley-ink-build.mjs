// R627. The actual release script (including commit stamp), not
// a page override or an extra renderer. Run against a separate tree.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {compare,receipt} from './service-build.mjs';
import {compileDelivery} from './between-build.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {schedule,visits} from './trolley-ink-live.mjs';
import {schedule as escape,build} from './after-cover-live.mjs';
import {morning} from './after-cover-morning.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const records='4037e9e741653a14c4ae4dbc015fd4e492450254';
export function plan(mode){
  if(visits.includes(mode))return schedule(mode);
  if(mode==='morning')return morning();
  assert(['glare','sprint','held','sneak'].includes(mode));
  return escape(mode);
}
export async function compile(root,game){
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
  const [base,owner,...others]=git('show','-s','--format=%P',game).split(' ');
  eq([base,others],[records,[]]);
  const paths=git('diff','--name-only',base,game).split('\n');
  assert(paths.includes('src/xr/words.js')&&paths.every(p=>/^src\/xr\/(index|numbers|words)\.js$/.test(p)));
  const blobs=paths.map(p=>git('rev-parse',game+':'+p));
  for(const id of [owner,game]){
    const message=git('show','-s','--format=%B',id).split('\n');
    const last='Co-authored-by: Perplexity <noreply@perplexity.ai>';
    eq([message.at(-1),message.filter(x=>x===last).length],[last,1]);
  }
  return compileDelivery(root,game,{records,owner,paths,blobs});
}
export const low=(dir,key,pin)=>readPinned(dir,plan(key),pin);
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,id,key,dir,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='package'){
    const b=await compile(root,id);
    if(key==='compare'){
      const a=await build();
      console.log('Unchanged 130 files',compare(a,b));
      console.log('Stock receipt',JSON.stringify(receipt(a)));
      console.log('Trial receipt',JSON.stringify(receipt(b)));
    }else eq(key,undefined);
    console.log('Pinned package',JSON.stringify(b.summary));
  }else{
    const pin=JSON.parse(read(id)),p=plan(key);
    if(op==='record'){
      const b=await compile(root,pin.game);eq(b.summary,pin);
      await recordPinned(dir,p,b,pin);
    }else eq(op,'read');
    const {visit,observations,v}=low(dir,key,pin);
    eq(v.summary,pin);console.log(key,visit,observations,sha(p.code),v.log.length,v.shots.length);
  }
}
