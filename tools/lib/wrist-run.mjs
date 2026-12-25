// R684. Same uncut controller and display schedule, from the title to Night 2.
// A: installed, B: arms only, C: the same arms with the R683 shoulder test.
// The archived shoulder-only control is sidestep530-B.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {folder,save,open} from './sidestep-run.mjs';
import {archive} from './dusk-exposure.mjs';
import {candidate} from './keyway-build.mjs';
import {current} from './keyway-id.mjs';
import {compare} from './valve-glance-stage.mjs';
import {tape} from './casket-live.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export function idFor(tag){
  assert(['A','B','C'].includes(tag));return 'wrist'+tag;
}
export const visit=tag=>open(idFor(tag));
export async function compile(tag,root='.'){
  idFor(tag);
  if(tag==='A')return candidate(root);
  const {wrist}=await import('./wrist-source.mjs');
  return wrist(tag,root);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [tag,...more]=process.argv.slice(2),id=idFor(tag),dir=folder(id);
  assert(!process.env.GAME_GPU&&!existsSync(dir));eq(more,[]);
  sharp.concurrency(1);sharp.cache(false);
  const p=tape('dash'),{v}=archive();
  eq([p.query.seed,p.last,p.eye,p.commands,p.program],[12,36406,640,v.commands,v.program]);
  eq([hash([...p.rows,...p.extra]),sha(p.code)],[v.commands,v.program]);
  if(tag!=='A')eq(visit('A').v.summary,current);
  const result=await compile(tag);
  if(tag==='A')eq(result.summary,current);
  console.log('Wrist package',tag,JSON.stringify(result.summary));
  await compare('.',dir,['dash'],()=>result,tape,(run,d)=>save(id,run,d));
}
