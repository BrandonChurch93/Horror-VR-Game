// R507. Combine four independent comparisons and a fifth interrupted visit.
// MODE folders are named PREFIX-MODE. No browser or write to a recording.
// node tools/lib/tablet-guard-series.mjs R505_EARLY R506_PREFIX NEW_PREFIX
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {target,pins} from './tablet-guard-target.mjs';
import {load} from './tablet-motion-store.mjs';
import {original,compare,thrown} from './tablet-guard-read.mjs';
import {breaks,faults} from './tablet-guard-faults.mjs';

const eq=assert.deepEqual;
export const modes=['early','left','right','rail'];
export function argumentsFor(key,prior,old,prefix){
  const args=[key,old+'-'+(key==='throw'?'rail':key),prefix+'-'+key];
  if(key==='early')args.push(prior);
  if(key==='rail')args.push(old+'-omit');
  return args;
}
export async function series(prior,old,prefix){
  const runs={},rows=[],ids=new Set(),warn='Cloakroom rail: rail empty';
  for(const key of modes){
    const [mode,dir,dest,extra]=argumentsFor(key,prior,old,prefix);
    const orig=await original(mode,dir,extra),now=await load(dest);
    const r=compare(mode,now,orig),p=r.proof;
    const denied=faults(now,orig);
    eq(r,compare(mode,now,orig));eq(p.mode,key);eq(p.game,target.game);
    eq([p.packets,p.samples,p.camera.steps.length],pins[mode].counts);
    eq(p.current,[now.visit,now.obs]);eq(p.source,pins[mode].before);
    eq(p.images.counts.moving,p.samples);eq(p.images.counts.held,p.samples);
    eq(p.images.counts.restored,p.images.counts.notice??p.images.counts.action);
    if(mode!=='rail')eq(p.images.counts.seconds,p.images.counts.action);
    for(const sig of [...p.current,...p.source]){
      assert(!ids.has(sig)&&/^[a-f0-9]{64}$/.test(sig));ids.add(sig);
    }
    // The live camera observer counts BOTH the visible prompt on entry and
    // the actual draw calls. Neither can be present in the new lens.
    const oldCalls=orig.base.v.cams.filter(c=>c.calls.length).map(c=>c.step);
    const oldPrompt=orig.base.v.cams.filter(c=>c.prompt.length).map(c=>c.step);
    eq(oldCalls,oldPrompt);eq(p.camera.removed,oldCalls);
    assert(now.v.cams.every(c=>!c.prompt.length&&!c.calls.length));
    const summary={mode,signature:r.signature,denied,proof:p};
    rows.push(summary);
    runs[mode]={...now,...r};
    if(mode==='rail')runs.before=orig.base;
  }
  const alarm=await thrown(old+'-rail',prefix+'-throw');
  const denied=breaks(alarm.v,runs.before.v);
  const {signature,proof}=alarm;
  eq([proof.game,proof.state.at,proof.state.warning],[target.game,39,warn]);
  eq(proof.source,pins.rail.before);
  const results=rows.map(r=>r.proof),[a,l,r,h]=results;
  eq(results.map(p=>p.images.all),[343,123,123,82]);
  eq(results.map(p=>p.camera.removed.length),[7,8,8,3]);
  eq(results.map(p=>p.images.changes.length),[0,0,0,10]);
  eq(results.map(p=>p.camera.changed),[[],[],[],[39,112,254]]);
  eq([a.timing.locked,a.timing.end,a.timing.ticks],[122,7444,497]);
  eq(a.timing.drawn,[[7173,7219],[7368,7414]]);
  eq(a.timing.up,[[7173,7203],[7368,7398]]);
  eq(a.timing.whole,[[7173,7206],[7368,7401]]);
  for(const [i,{timing:t}] of [l,r].entries()){
    eq([t.hand,t.light,t.work,t.sweep,t.turns,t.at,t.lower,t.fixed],
       [i?'right':'left',i?'left':'right',6,120,24,242,243,9.5]);
  }
  eq(h.timing,{press:37,reappeared:163,expiry:187,up:23,hidden:23});
  // The pixel effect on the old lens is not the foreground overlap.
  const hit=(p,k,id,j)=>p.overlap.find(o=>o.k===k)[id].map(v=>v[j]);
  eq(hit(a,7204,'action',0),[765,1060]);eq(hit(a,7204,'seconds',0),[235,232]);
  eq(hit(a,7205,'action',2),[50,126]);eq(hit(a,7205,'seconds',2),[11,53]);
  eq(hit(l,242,'action',0),[411,324]);eq(hit(r,242,'action',0),[189,217]);
  eq(hit(r,242,'action',2),[94,135]);eq(hit(h,163,'notice',0),[583,754]);
  const count=fn=>results.reduce((n,p)=>n+fn(p),0);
  const dif=h.images.changes.flatMap(d=>d.eyes);
  const total={
    packets:count(p=>p.packets),decisions:count(p=>p.events),
    moving:count(p=>p.samples),pairs:count(p=>p.images.all),
    exposures:count(p=>p.camera.steps.length),withPromptBefore:count(p=>p.camera.removed.length),
    withPromptNow:modes.reduce((n,m)=>n+runs[m].v.cams.filter(c=>c.calls.length||c.prompt.length).length,0),
    changedFeed:count(p=>p.camera.changed.length),changedPairs:count(p=>p.images.changes.length),
    changedLive:count(p=>p.images.moving.length),changedHeld:count(p=>p.images.held.length),
    minimum:Math.min(...dif.map(e=>e.count)),maximum:Math.max(...dif.map(e=>e.count)),
    peak:Math.max(...dif.map(e=>e.peak)),rejected:denied.length+rows.reduce((n,r)=>n+r.denied.length,0)
  };
  eq([total.changedLive,total.changedHeld,total.minimum,total.maximum],[6,4,7,11]);
  const audit={game:target,rows,exception:{signature,proof,denied},total};
  return {runs,audit,signature:hash(audit)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,3);
  const {audit,signature}=await series(...args);
  console.log('Series',JSON.stringify({audit,signature}));
  console.log('Totals',JSON.stringify(audit.total));
}
