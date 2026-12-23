// R626. Inspect original stereo evidence on its recording host, or
// replay the same check anywhere the whole lossless set is available.
// node tools/lib/after-cover-eyes.mjs out/work/PREFIX sneak sprint [glare held]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {load,visits} from './after-cover-live.mjs';
import {controls,pictures} from './between-eyes.mjs';

export async function inspect(prefix,selected){
  assert(selected.length);const all=[];
  for(const k of selected){
    const item=load(prefix+'-'+k,k),test=await controls(item);
    const {summary,views}=await pictures(item);
    const live=views.filter(q=>q.liveTablet);
    assert(live.length&&live.every(q=>q.matches===null&&!q.lamp&&!q.listener));
    assert.deepStrictEqual(summary.liveOnly,live.map(q=>q.label));
    assert(views.every(q=>q.matches||q.liveTablet));
    console.log('Eyes',JSON.stringify({summary,views,test}));all.push(summary);
  }
  console.log('Eyes verified',selected,hash(all));
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,...modes]=process.argv.slice(2);assert(prefix);
  await inspect(prefix,modes.length?modes:visits);
}
