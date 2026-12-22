// R575: compare raw reports. The unchanged R413 harness explicitly asks
// for the untracked prop to snap to eye height minus .45 m. Do not
// change its exit status or discard its other measurements. Prove the
// entire difference, including the one obsolete expectation, separately.
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {hash,rules} from './listener-walk.mjs';
import {parent,joined} from './carry-shared-live.mjs';
const eq=assert.deepEqual,rounded=x=>+x.toFixed(6);
const names=['handanchor','xranchor','xrjoin','xredge'];
function reports(paths){
  return paths.map(f=>{
    const b=read(f),a=f.endsWith('.gz')?gunzipSync(b):b;
    return JSON.parse(a);
  });
}
export function anchors(before,after){
  // Assert the old baseline too. There is no permission for a newly
  // broken return, throw, button or contact, including any of the 40
  // cases in the legacy line that expects the former default position.
  eq([before.head,before.xr,before.paired,before.dirty],[parent,parent,true,false]);
  eq([after.head,after.xr,after.paired,after.dirty],[joined,joined,true,false]);
  const count=x=>[true,false,null].map(value=>x.lines.filter(q=>q.ok===value).length);
  eq(count(before),[17,0,9]);eq(count(after),[16,1,9]);
  const draft=structuredClone(before);
  draft.xr=draft.head=joined;
  const row=draft.lines[10],runs=draft.cases.loss;
  assert(row.text.startsWith('a hand that is lost with a thing in it'));
  eq(runs.length,40);eq(draft.numbers.box,.3);
  const reason='while lost: a throw, a place told, or the thing not beside the body';
  const kinds=new Set();
  for(const q of runs){
    const l=q.lost,b=q.back;
    eq(q.bad,[]);eq(l.thingAt[1],rounded(rules.hand.eye-.45));
    eq([l.holding,l.throws,l.handTold,l.heldTold,l.kept,l.drawnFoot,l.swing,l.buzz],[15,0,0,0,0,null,0,0]);
    eq([b.buzz,b.throws,b.holding,b.speed],[0,b.closed?0:1,b.closed?15:-1,b.closed?null:0]);
    if(!b.closed)eq([b.from,b.sideMm,b.landed],[b.firstHeld,0,[b.firstHeld[0],b.firstHeld[2]]]);
    // The fixture holds N16 at point P in the first two coordinates
    // of the floor plan. A is at 1.20 m, B at .90 m, each directly
    // above the same floor position. The box is .30 m tall in this test.
    const held=draft.cases.carry.find(c=>c.hand===q.hand&&c.code==='N16'&&c.tall===draft.numbers.box).grip;
    const [x,,z]=held.bodyHeld;
    eq(b.firstHeld,[x,rounded(.9-draft.numbers.box),z]);
    eq([x,z],[10.75,28.55]);
    l.thingAt=[x,rounded(1.2-draft.numbers.box),z];
    l.besideBody=0;
    q.bad.push(reason);kinds.add(q.hand+' / '+q.kind);
  }
  eq(kinds.size,40);
  row.ok=false;
  row.value=runs.slice(0,5).map(q=>q.hand+' '+q.kind+': '+reason);
  // Compare every field, not just the text of the failing assertion.
  eq(hash(draft),hash(after));eq(draft,after);
  return {raw:count(after),loss:runs.length,closed:runs.filter(q=>q.back.closed).length,
    dropped:runs.filter(q=>!q.back.closed).length,from:before.cases.loss[0].lost.thingAt,
    now:after.cases.loss[0].lost.thingAt,checked:hash(draft)};
}
export function contracts(old,now){
  const [body,anchor,join,edge]=old;
  eq([body.pass,body.checks.length,body.takeable.alone.places],[true,24,1773]);
  eq(hash(body),hash(now[0]));eq(body,now[0]);
  const control={body:body.checks.length,alone:body.takeable.alone.places,anchor:anchors(anchor,now[1])};
  for(const [i,x,n,m,t] of [[2,join,18,3,324],[3,edge,81,19,2274]]){
    const y=now[i];
    eq([x.base,x.xr,x.dirty],[parent,parent,false]);
    eq([x.lines.length,x.lines.filter(q=>q.ok).length,x.runs.length],[n+m,n,t]);
    const expected={...x,base:joined,xr:joined};
    eq(hash(expected),hash(y));eq(expected,y);
    control[names[i]]={ok:n,notes:m,runs:t,checked:hash(y)};
  }
  return control;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const files=process.argv.slice(2);eq(files.length,8);
  const a=reports(files.slice(0,4)),b=reports(files.slice(4)),verdict=contracts(a,b);
  const edits=[r=>r.lines[10].ok=true,r=>r.cases.loss[0].lost.thingAt[0]+=.001,
    r=>r.cases.loss[1].back.speed++,r=>r.cases.loss[2].lost.buzz++,
    r=>r.cases.loss[3].lost.handTold++,r=>r.cases.loss[4].lost.swing++,
    r=>r.cases.loss[8].lost.holding=-1,r=>r.cases.carry.pop()];
  for(const edit of edits){
    const q=structuredClone(b[1]);edit(q);assert.throws(()=>anchors(a[1],q));
  }
  verdict.negative=edits.length;
  console.log(JSON.stringify(verdict));
  console.log('Loss contract',hash(verdict),'MATCH');
}
