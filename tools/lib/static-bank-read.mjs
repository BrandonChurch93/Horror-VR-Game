// QA 21. Check observations offline, including one real module error.
// node tools/lib/static-bank-read.mjs RECORD SHA256 [--controls] [--strict]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {game,sha,digest} from './locker-night.mjs';
import {mounts,worker,missing,media,byName} from './static-night-package.mjs';
import {built} from './probe-plan.mjs';
import {makeBank} from '../../src/audio/bank.js';
import {N} from '../../src/audio/numbers.js';

const eq=assert.deepEqual,hex=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x);
const {names,rate}=makeBank();
// This is a control from the pre-repair game, not the latest source file.
// Keep the exact bytes pinned even when replaying it from a later checkout.
const legacy=[632,'7b8840d67d0a49ff2165dd13fa625ccfb79bf6734639e018312c637ca6200353'];
export function validateBank(r){
  eq([r.kind,r.game,r.manifest,r.version,r.base,r.seed,r.names,r.unbundled],
    ['isolated-bank',game,built,'8.4.2','./',N.seed,names,worker]);
  // Pin the isolated Vite entry and emitted bytes as well as the production tree.
  // This control is specific to the locked tools and local Chromium.
  eq([r.fixture,digest(r.inventory),r.chromium],
    ['8d57ab5d6944daea0a9afae6ee7b1c4c5fdc4aae061d9573b876b9b3f59cee03',
     '48e4044128dc41c5c6bdb76d3410e1046d7efee0a4913d1544b58ddde5eafa03','159.0.8154.6']);
  eq([names.length,new Set(names).size],[216,216]);
  const keys=['index.html',r.entry,r.unbundled,r.bundled];
  eq(new Set(keys).size,4);
  assert(/^assets\/qa21-test-[\w-]+\.js$/.test(r.entry));
  assert(/^assets\/bank-worker-[\w-]+\.js$/.test(r.bundled));
  eq(r.inventory.map(t=>t[0]),keys.toSorted());
  eq(r.inventory.toSorted(byName),r.inventory);
  for(const [key,len,hash] of r.inventory){
    assert(Number.isSafeInteger(len)&&len>0&&hex(hash));
    if(key===worker)eq([len,hash],legacy);
    if(key===r.bundled)assert(hash!==legacy[1]&&len>legacy[0]);
  }
  const get=(key,dest)=>{
    const [,length,hash]=r.inventory.find(t=>t[0]===key);
    return [key,200,media(key),length,hash,dest];
  };
  eq(r.visits.map(v=>[v.mount,v.mode]),[[mounts[0],'bundled'],[mounts[1],'bundled'],
    [mounts[1],'raw'],[mounts[1],'absent'],[mounts[1],'throws']]);
  const baseline=r.visits[3].rows;
  eq(baseline.map(t=>t[0]),names);
  let channels=0,samples=0;
  for(const [name,loop,gain,seconds,arrays] of baseline){
    assert(typeof loop==='boolean'&&Number.isFinite(gain)&&gain>0&&seconds>0,name);
    assert([1,2].includes(arrays.length));
    for(const [len,hash] of arrays){
      assert(Number.isSafeInteger(len)&&len>0&&hex(hash),name);
      eq(len/rate,seconds);
      channels++;samples+=len;
    }
  }
  for(const v of r.visits){
    const ok=v.mode==='bundled',bad=v.mode==='raw',sent=ok||bad;
    eq([v.blocked,v.errors,v.consoleErrors,v.ready,v.after,v.rate],[[],[],[],names.length,names.length,rate]);
    eq(v.events,{calls:Number(v.mode!=='absent'),starts:sent?[{seed:r.seed}]:[],
      errors:Number(bad),replies:ok?[...names,'#done']:[],terminations:Number(sent),
      all:Number(!ok),finished:1,late:0});
    eq(v.puts,ok?names:[]);
    const expected=[get('index.html','document'),get(r.entry,'script')];
    if(sent)expected.push(get(ok?r.bundled:worker,'worker'));
    // The local server saw Sec-Fetch-Dest: worker on both the worker and
    // its unresolved module import. The page entry is the script request.
    if(bad)expected.push([missing,404,'text/plain',0,sha(Buffer.alloc(0)),'worker']);
    eq(v.requests,expected);
    eq(v.rows,baseline);
  }
  return {game,version:r.version,chromium:r.chromium,inventory:digest(r.inventory),fixture:r.fixture,
    channels,samples,rate,names:names.length,digest:digest(baseline),bundled:2,fallback:3,
    result:'Isolated worker and fallbacks agree. R449 still FAIL in the game. Live site UNKNOWN.'};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [file,pin,...args]=process.argv.slice(2);
  const data=readFileSync(file);
  eq(sha(data),pin);
  const r=JSON.parse(data),result=validateBank(r);
  if(args.includes('--controls')){
    const tests=[
      t=>t.kind='game',t=>t.game='bad',t=>t.manifest='bad',t=>t.seed++,t=>t.names.reverse(),
      t=>t.inventory.pop(),t=>t.unbundled=t.bundled,t=>t.visits.pop(),t=>t.visits[1].mount='/',
      t=>t.fixture='0'.repeat(64),t=>t.chromium='1.2.3.4',t=>t.visits[2].requests[3][5]='script',
      t=>t.visits[0].requests[1][5]='worker',t=>t.visits[0].requests[2][5]='script',
      t=>t.visits[0].blocked.push('url'),t=>t.visits[0].requests[2][2]='text/html',
      t=>t.visits[0].events.calls++,t=>t.visits[0].events.terminations--,t=>t.visits[1].events.all++,
      t=>t.visits[0].events.replies.pop(),t=>t.visits[1].events.starts[0].seed++,t=>t.visits[1].puts.reverse(),
      t=>t.visits[2].requests[3][1]=200,t=>t.visits[2].events.errors--,t=>t.visits[2].events.all++,
      t=>t.visits[2].rows[0][4][0][1]='0'.repeat(64),t=>t.visits[3].rows[0][4][0][0]++,
      t=>t.visits[3].ready--,t=>t.visits[4].events.all--,t=>t.visits[4].events.late++,
      t=>t.visits[4].rows[1][2]/=2,t=>t.visits[3].rows.reverse()
    ];
    for(const change of tests){
      const bad=structuredClone(r);
      change(bad);
      assert.throws(()=>validateBank(bad),assert.AssertionError);
    }
    console.log('Rejected',tests.length,'altered bank controls.');
    eq(validateBank(r),result);eq(sha(readFileSync(file)),pin);
  }
  console.log(result);
  console.log('Control digest',digest(result));
  // This remains a reproduction of a failed production path, never a pass.
  if(args.includes('--strict'))process.exitCode=2;
}
