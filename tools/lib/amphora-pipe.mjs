// R511. The same approach as R509 slow, but continue beyond the last
// recorded step. Capture one common boundary picture, then only new
// moments. No new game observer. "slow" records the R509 approach;
// the complete input digest identifies the particular R511 ending.
// node tools/lib/amphora-pipe.mjs [push|open|short NEW_DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {basename} from 'node:path';
import {hash,sha} from './listener-walk.mjs';
import {expanded} from './doorway-route.mjs';
import {capture,route,scriptFor} from './amphora-live.mjs';
import {continueFrom,variants} from './amphora-after.mjs';

const eq=assert.deepEqual;
export function extended(ending){
  assert(variants.includes(ending));
  const p=route('slow'),tail=continueFrom(ending),{rows,end,commands}=tail;
  const marks=[p.end,...tail.marks],timeline=tail.timeline.map(t=>({...t,sample:marks.includes(t.k)}));
  eq(rows.slice(0,p.payload.rows.length),p.payload.rows);
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq([p.end,expanded(rows).length,hash(rows),timeline.length],[13186,end,commands,rows.length]);
  const payload={...p.payload,marks,rows};
  return {mode:p.mode,ending,query:p.query,timeline,payload,commands,end};
}
export function seal(p){
  const js=scriptFor(p.payload);
  new Function('return '+js);
  assert(!/\.stand\(|\.put\(|\.place\(|\.startNight\(/.test(js));
  return {approach:p.mode,ending:p.ending,commands:p.commands,program:sha(js),
    packets:p.payload.rows.length,marks:p.payload.marks};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [ending,out,...args]=process.argv.slice(2);
  eq(args,[]);
  if(!ending){
    const plans=variants.map(extended);eq(new Set(plans.map(q=>q.commands)).size,plans.length);
    for(const p of plans)console.log('Continuation',JSON.stringify(seal(p)));
  }else{
    const p=extended(ending);
    assert(basename(out).endsWith('-pipe-'+p.ending));
    console.log('Continuation',JSON.stringify(seal(p)));
    await capture(p.mode,p,out);
  }
}
