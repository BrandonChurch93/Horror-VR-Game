// R716. Independent saved RGB test. The projected mask, jaw, bulb
// and root now differ from the stock silhouette. Do not exempt the
// camera, veil, light power, room asset, dark route or pre-catch views.
// node tools/lib/outrigger-eyes.mjs [out/work/VISITS]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {inspect} from './quay-eyes.mjs';
import {recordings} from './outrigger-run.mjs';
import {sealed} from './outrigger-check.mjs';
import {sweep} from './outrigger-arc.mjs';
import {ages} from './amber-live.mjs';
const eq=assert.deepStrictEqual;
export async function measure(data,verbose=false,arc=null){
  const {rows,ties,summary}=arc??await sweep(data.after);
  eq(hash(summary),sealed);
  const tested=[];
  const result=await inspect(data,verbose,(q,a)=>{
    const t=rows[q.age];eq(t.k,q.age);
    eq([q.catchHead,q.bulb,q.feet],[t.head,t.bulb,t.root]);
    eq([q.age,...q.eyes.map(e=>e.projected)],ties[tested.length]);
    eq([q.active,q.torch,q.lamp],[a.active,a.torch,a.lamp]);
    assert(t.low>0&&t.sill>0);
    tested.push(t.k);
  });
  eq(tested,[0,...ages.slice(0,-1)]);
  const signals=result.focus.filter(q=>tested.includes(q.age)).map(({age,before,after})=>({
    age,eyes:after.eyes.map((e,i)=>{
      const a=before.eyes[i];
      return {head:[a.head,e.head],bulb:[a.bulb,e.bulb],centre:e.ray};
    })
  }));
  return {...result,signals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await measure(await recordings(process.argv[2]),true);
  console.log('Measured Outrigger',hash(r),JSON.stringify({...r.summary,signals:r.signals}));
}
