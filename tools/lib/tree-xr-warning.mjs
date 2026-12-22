// R562. The chair replay hears a warning as the guard crosses the Hall.
// Ease back at the next packet, without moving the guard or the Listener.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hz,hash} from './listener-walk.mjs';
import {onwardToOffice,approach} from './tree-xr-chairs.mjs';
const eq=assert.deepEqual,start=35533;
const chair='28fa1912a31aa68785b8ee15fd6d331f6f21f2b6db464cb0328d7ba13a5af29f';

export function atWarning(){
  const p=onwardToOffice('ease');eq(p.commands,chair);
  // The walk reached the music callback at step 35490 (591.5 s).
  // 35533 is the next packet boundary; it is fixed before the run.
  const i=p.timeline.findIndex(q=>q.k===start)+1;
  assert(i>0&&p.timeline[i-2].k<35490);
  let k=start;
  const rows=p.rows.slice(0,i),timeline=p.timeline.slice(0,i);
  const labels=Object.fromEntries(Object.entries(p.labels).filter(([,v])=>v<=k));
  for(const v of p.timeline.slice(i)){
    const old=p.rows[v.i],q=structuredClone(old);
    const slow=v.k<=p.labels.to54;
    if(slow){
      const a=q.left.axes;
      eq(Math.hypot(...a.slice(2)),1);
      a[2]/=2;a[3]/=2;
    }
    for(let n=q.n*(slow?2:1);n;){
      const m=Math.min(n,hz);n-=m;k+=m;
      const label=n?'':v.label;
      if(label)labels[label]=k;
      timeline.push({i:rows.length,k,label});rows.push({...structuredClone(q),n:m});
    }
  }
  return {...p,mode:'warning',rows,timeline,labels,commands:hash(rows)};
}

export function describe(ref){
  const series=ref.beats.filter(b=>b.step>=35490),last=series.at(-1);
  const near=series.reduce((a,b)=>b.dist<a.dist?b:a);
  const row=b=>[b.step,b.t,b.mode,b.heard,+b.dist.toFixed(3),b.input.pace,b.guard.map(x=>+x.toFixed(2))];
  const noticed=series[0];eq(noticed.t,591.5);
  assert(noticed.events.some(e=>e.type==='aware'&&e.who==='listener'));
  const cue=noticed.sounds.find(e=>e.what==='music');
  return {warning:row(noticed),cue,near:row(near),last:row(last),
    changes:series.flatMap((q,i)=>!i||q.mode!==series[i-1].mode||q.input.pace!==series[i-1].input.pace?[row(q)]:[]),
    firstHeard:series.find(b=>b.heard>=591.5)?.t??null};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),out=[];
  for(const plan of [onwardToOffice('ease'),atWarning()]){
    const {ref,out:q}=await approach(api,plan);
    const v={...q,...describe(ref),same:[hash(plan.rows.filter((_,i)=>plan.timeline[i].k<=start)),
      hash(ref.steps.slice(0,start)),hash(ref.beats.filter(b=>b.step<start))]};
    console.log(JSON.stringify(v));out.push(v);
  }
  const [walk,ease]=out;
  eq(walk.same,ease.same);eq(walk.cue,ease.cue);
  eq(walk.firstHeard,593.25);
  console.log('Verified warning response',hash(out));
}
