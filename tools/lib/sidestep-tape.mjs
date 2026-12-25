// R683, second pass only. Observe the last six running steps and
// preserve the original controller record, including its old boundaries.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {tape} from './casket-live.mjs';
import {pictures,action} from './effigy-live.mjs';
import {cross} from './effigy-route.mjs';
import {sample} from './relay-route.mjs';
import {watchOffice,managed as hasp} from './hasp-live.mjs';
import {recordEnding} from './daybreak-live.mjs';

const eq=assert.deepStrictEqual;
export const added=[36400,36401,36402,36403,36404];
export const boundary=1244;
// The old packet covers 36396 to 36405. It is held unchanged; do
// not merge it with a neighbour even when the buttons happen to match.
export function joinRows(rows,old){
  const block=rows.slice(boundary,boundary+1+added.length),ref=old[boundary];
  eq(block.map(r=>r.n),[5,1,1,1,1,1]);eq(ref.n,10);
  for(const q of block)eq({...q,n:ref.n},ref);
  for(const h of [ref.left,ref.right])assert(h.buttons.every(x=>!x));
  const before=rows.slice(0,boundary),after=rows.slice(boundary+block.length);
  const joined=[...before,{...block[0],n:block.reduce((s,r)=>s+r.n,0)},...after];
  eq(joined,old);return hash(joined);
}
export function strideTape(mode){
  eq(mode,'dash');
  const prev=tape(mode),marks=[...pictures.dash,...added].sort((a,b)=>a-b);
  eq(prev.timeline[boundary-1].k,36395);eq(prev.timeline[boundary].k,36405);
  const p=sample(cross(action.dash),marks);
  const q=watchOffice(recordEnding(p,mode,marks,{eye:640,letters:true},36406,hasp('secure').rows,0));
  for(const k of ['mode','query','eye','age','ages','extra','last','phase','caught','enemy','seed'])eq(q[k],prev[k]);
  eq(q.timeline.slice(boundary,boundary+6).map(t=>t.k),[...added,36405]);
  eq(q.timeline.filter(t=>!added.includes(t.k)).map((t,i)=>({...t,i})),prev.timeline);
  eq(q.marks.filter(k=>!added.includes(k)),prev.marks);
  eq(joinRows([...q.rows,...q.extra],[...prev.rows,...prev.extra]),prev.commands);
  eq([q.program,q.commands,q.marks.length,q.rows.length+q.extra.length],
    [sha(q.code),hash([...q.rows,...q.extra]),25,1266]);
  return q;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const a=tape('dash'),b=strideTape('dash'),r=[...b.rows,...b.extra],old=[...a.rows,...a.extra];
  const changed=structuredClone(r);changed[boundary+2].left.axes[3]=0;
  assert.throws(()=>joinRows(changed,old),assert.AssertionError);
  const wrong=structuredClone(r);wrong[boundary].n--;
  assert.throws(()=>joinRows(wrong,old),assert.AssertionError);
  console.log('Rejoined',joinRows(r,old),'rejected a stick change and a missing tick');
  console.log('Dense',b.commands,b.program,b.marks.length,r.length);
}
