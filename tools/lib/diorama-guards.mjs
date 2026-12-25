// R685. A bad measurement must fail the corresponding positive check.
// Mutate one field on a private copy, never a page or a retained visit.
// node tools/lib/diorama-guards.mjs [out/work/diorama532]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {open} from './diorama-run.mjs';
import {schedule} from './diorama-live.mjs';
import {isolate} from './diorama-route.mjs';
import {entry} from './diorama-check.mjs';
import {sample,pane} from './diorama-eyes.mjs';
import {observe} from './valve-glance-check.mjs';
import {current} from './keyway-id.mjs';
import {hash} from './listener-walk.mjs';

export function challenge({result}){
  const refused=[];
  function test(name,source,inspect,change){
    const before=hash(source);
    inspect(source);
    const copy=structuredClone(source);
    change(copy);
    assert.notEqual(hash(copy),before,name+' must change something');
    assert.throws(()=>inspect(copy),{code:'ERR_ASSERTION'},name);
    assert.equal(hash(source),before);
    refused.push(name);
  }
  const still=schedule('still'),pull=v=>v.log.find(r=>r.game.steps===4189);
  const night=(name,mode,change)=>{
    const p=schedule(mode);
    test(name,result[mode].v,v=>observe(v,p,current),change);
  };
  night('missing right view','still',v=>{pull(v).views=1;});
  night('missing right readback','lean',v=>{v.shots[0].frames[0].gl.pop();});
  night('grip timing','still',v=>{pull(v).clock++;});
  night('early cut','early',v=>{v.log.at(-2).caught.black=true;});
  night('extra chase step','seen',v=>{v.interruption.step++;});
  night('wrong catcher','seen',v=>{v.log.at(-1).caught.who='listener';});
  const hidden=b=>b.findIndex(x=>x.witness.hidden===15);
  test('entry sight',result.still.v.beats,b=>entry(b,false),b=>{
    b[hidden(b)-1].witness.node=3252;
  });
  test('missing discovery',result.seen.v.beats,b=>entry(b,true),b=>{
    const f=b[hidden(b)];f.events=f.events.filter(e=>e.type!=='found');
  });
  test('stick mixed with head input',schedule('stick'),q=>isolate(still,q,'stick'),q=>{
    q.rows[q.timeline.find(x=>x.k===5041).i].head[2]=-.18;
  });
  const o=result.still.observations.find(x=>x.s.step===5041);
  const read=s=>sample(still,{...o,s});
  test('wrong lens',o.s,read,s=>{s.draw.eyes[1].vp[0]=0;});
  test('missing skull',o.s,read,s=>{s.head[0]=[];});
  test('different redraw',o.s,read,s=>{s.frames.at(-1).rgb='0'.repeat(64);});
  // An infinite plane, a reversed gaze or a ray past the end of a
  // segment must not count as a look through the glass.
  assert.deepEqual(pane([38,1,16],[0,0,-1]),[38,1,14.78]);
  assert.equal(pane([38,1,16],[0,0,1]),null);
  assert.equal(pane([38,1,16],[0,0,-1],1),null);
  assert.equal(pane([38,3,16],[0,0,-1]),null);
  assert.equal(pane([41,1,16],[0,0,-1]),null);
  assert.equal(new Set(refused).size,refused.length);
  return refused;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const refused=challenge(await open(process.argv[2]));
  for(const name of refused)console.log('Rejected',name);
  console.log('Refused',refused.length,'corruptions',hash(refused));
}
