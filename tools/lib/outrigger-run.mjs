// R716. A new readback on each controller tape, not a composite. Only
// deduplicate identical frames against the verified R714 dictionary.
// node tools/lib/outrigger-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {record,pair} from './quay-run.mjs';
import {candidate,current} from './outrigger-build.mjs';
export const folder='out/work/outrigger563';
export const recordings=(dir=folder)=>pair(dir,null,current);
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,root=process.cwd(),...extra]=process.argv.slice(2);
  assert.deepEqual(extra,[]);assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {after}=op==='run'?await record(dir,root,candidate,current):await recordings(dir);
  console.log('Outrigger',hash(after.store),JSON.stringify(after.store));
}
