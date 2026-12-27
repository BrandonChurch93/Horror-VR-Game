// R762. Separate processes keep the imported game unambiguous:
// node tools/lib/crossbolt-live.mjs stock face back
// node tools/lib/crossbolt-live.mjs stock halt
// Repeat both with trial in place of stock. With no route names the
// CLI launches those two batches in sequence, never in parallel.
// makeGame + installXR, no stand, model lighting or WebGL context.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {play,prepare,pin} from './bivouac-room.mjs';
import {source,expose,success,refusal} from './crossbolt-cue.mjs';

const eq=assert.deepStrictEqual;
export function comparable(v){
  const ink=v.ink.map(([k,code,acted,colour])=>[k,code,acted,code==='H12'&&acted?success:colour]);
  return {...v,ink};
}
export async function live(mode,keys=['face','back']){
  assert(['stock','trial'].includes(mode));
  assert(keys.length>0&&keys.length<=2&&keys.every(k=>['face','back','halt'].includes(k)));
  eq(new Set(keys).size,keys.length);
  const alt=mode==='trial';
  if(alt)expose();
  const fixture={...await prepare('stock'),mode};
  const {makeWay}=await import('../../src/xr/way.js');
  eq(makeWay.toString().includes('const crossed ='),alt);
  const summary=[];
  for(const hand of ['left','right'])for(const key of keys){
    const v=await play(fixture,hand,key);
    const denied=v.ink.filter(([,id,spent])=>id==='H12'&&spent);
    const accepted=v.ink.filter(([,id,spent])=>id==='H11'&&spent);
    eq([denied.length,accepted.length],[key==='halt'?0:20,key==='face'?0:1]);
    assert(denied.every(r=>r[3]===(alt?refusal:success)));
    assert(accepted.every(r=>r[3]===success));
    eq(v.last.reason,({face:'caught',back:'dawn',halt:'jobs left broken'})[key]);
    eq(v.starts.map(a=>a[0]),[1,2]);
    const record={hand,key,steps:v.steps,frames:v.frames,denied:denied.length,green:accepted.length,
      clock:v.last.clock,reason:v.last.reason,line:v.last.line,changes:v.moves.slice(-2),second:v.second,
      full:hash(v),comparison:hash(comparable(v))};
    console.log('Game',mode,hand,key,hash(record),JSON.stringify(record));summary.push(record);
  }
  console.log('Full',mode,alt?sha(source()):pin,hash(summary),hash(summary.map(v=>v.comparison)));
  return summary;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...keys]=process.argv.slice(2);
  if(keys.length&&keys.length<=2)await live(mode,keys);
  else{
    if(keys.length)eq(keys,['face','back','halt']);
    assert(['stock','trial'].includes(mode));
    // Release the whole fixture between batches. Six sequential worlds
    // in one VM exhausted the default heap on the second chained dawn.
    for(const batch of [['face','back'],['halt']])
      execFileSync(process.execPath,[process.argv[1],mode,...batch],{stdio:'inherit'});
  }
}
