// R503. A real regrip at 45 degrees, then a one-metre run to recover
// the lost time. Switch the hand light twice WITHOUT splitting a frame.
// node tools/lib/stall-dash-route.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {schedule} from './tap-cover-replay.mjs';
import {poses,prefix} from './tap-cover-route.mjs';
import {expanded} from './doorway-route.mjs';

const eq=assert.deepEqual;
export const modes=['sprint','beam'],press=[583,585];
export function route(mode){
  assert(modes.includes(mode));
  const {p,list}=schedule('sprint');
  const idx=i=>p.idx(i)+Number(i>=579);
  const trigger=press.map(idx),walk=idx(579)-1,run=idx(579);
  eq([p.seed,p.code,p.extra,p.delay,hz,per],[32,'J12',2,15,60,15]);
  eq([walk,run,trigger],[581,582,[586,588]]);
  eq(list.slice(0,walk),p.list.slice(0,walk));
  eq(list.slice(run+1),p.list.slice(walk+1));
  eq([walk,run].map(i=>[list[i].n,list[i].left.axes.slice(2),list[i].left.buttons[3]]),
    [[12,[-1,0],0],[15,[-1,0],1]]);
  eq(list[run].n*rules.player.run,hz);
  // The same neutral wrist and stick roll past the opening on both
  // runs. Two rising edges, with a full released input between them.
  for(const i of poses.map(idx)){
    const {n,right}=list[i];
    eq([n,right.rot,right.axes,right.buttons],[per,[0,0,0,1],[null,null,1,0],[0,0,0,0,0,0,0]]);
    if(mode==='beam'&&trigger.includes(i)){
      list[i]=structuredClone(list[i]);list[i].right.buttons[0]=1;
    }
  }
  const rows=list.slice(0,idx(650)+1);
  const look=[walk,...[573,578,579,...poses,590,597,598,605,606,640,650].map(idx)];
  let k=-hz;
  const timeline=rows.map(({n},i)=>{
    assert(Number.isInteger(n)&&n>=(i<3?0:1)&&n<=hz);
    return {k:k+=n,sample:look.includes(i)};
  });
  const step=i=>timeline[idx(i)].k,marks=timeline.filter(t=>t.sample).map(t=>t.k);
  eq([rows.length,k,marks.length,timeline[walk].k],[654,23376,look.length,22634]);
  eq([2,550,573,578,579,580,583,584,585,587,598,600,605,606,640,650].map(step),
    [0,22450,22576,22622,22649,22664,22709,22724,22739,22769,22827,22831,22906,22936,23326,23376]);
  eq(hash(rows.slice(0,551)),prefix);eq(new Set(marks).size,look.length);
  const held=expanded(rows);eq(held.length,k);
  return {...p,mode,idx,step,list,walk,run,trigger,commands:hash(rows),held:hash(held),end:k,
    timeline,payload:{...p.payload,rows,marks}};
}
export function pair(){
  const [a,b]=modes.map(route);
  eq([a.timeline,a.payload.marks,a.tape],[b.timeline,b.payload.marks,b.tape]);
  const neutral=structuredClone(b.list);
  for(const i of a.trigger){
    eq(neutral.slice(i-1,i+2).map(r=>r.right.buttons[0]),[0,1,0]);
    neutral[i].right.buttons[0]=0;
  }
  eq(neutral,a.list,'nothing but the trigger');
  return [a,b];
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const p of pair())console.log('Route',JSON.stringify({mode:p.mode,commands:p.commands,
    held:p.held,packets:p.payload.rows.length,marks:p.payload.marks,trigger:p.trigger,steps:p.end}));
}
