// R571. Keep R570's route, measured starting pose and rule checkpoints.
// X.after(0) consumes one emulated display sample but no body update.
// Never put the player at a coordinate or write to the night's counters.
// node PATH/tree-xr-split.mjs [displaced | case...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {route,play,summary} from './tree-xr-rim.mjs';
import {hash,per,hz} from './listener-walk.mjs';
import {eye,seed} from './tree-xr-route.mjs';

const eq=assert.deepEqual;
export const names=['displaced','same','first','held','good','retake','early-open','lamp','ray','only'];
export function plan(hand='left',name='displaced'){
  assert(names.includes(name));
  const r=route(hand,'resume'),{rows,marks:m,timeline}=r;
  const first=m['missing-at-take'],second=m['missing-midway'];
  eq([first,second,per,hz,seed],[225,241,15,60,666]);
  for(const i of [first,second]){
    const a=rows[i],next=rows[i+1],open=rows[i+2],take=rows[i+3];
    const {loss,...at}=a;eq(loss,{kind:'grip',side:hand});eq(at,next);
    eq([a.n,a[hand].buttons[1],open.n,open[hand].buttons[1],take.n],[per,1,1,0,1]);
    a.n=0;
    if(name==='good'||name==='first'&&i===second||name==='held'&&i===first)delete a.loss;
    if(name==='lamp')a.loss={side:r.query.xrlight,kind:'grip'};
    if(name==='ray'||name==='only')a.loss.kind=name;
    // Close on target, lose the position on a subsequent zero-step sample,
    // then either open before the body step or take it again there.
    if(name==='retake'||name==='early-open'){
      next.n=0;next[hand].buttons[1]=0;
      open[hand].buttons[1]=name==='retake'?1:0;
      open.n=per+1;
      take[hand].buttons[1]=1;
    }
  }
  if(name==='displaced'){
    // Return closed 30 degrees farther along the rim for one rules interval.
    // This is a real controller pose from later in the same turn, not a
    // change to either the hand model or the angular state of the wheel.
    rows[second+1][hand].pos=rows[second+9][hand].pos.slice();
    const cm=100*Math.hypot(...rows[second+1][hand].pos.map((v,k)=>v-rows[second][hand].pos[k]));
    assert(Math.abs(cm-29.2*Math.sin(Math.PI/12))<.001);
  }
  let k=0;
  for(const t of timeline){if(t.i>=3)k+=rows[t.i].n;t.k=k;}
  eq([timeline[first-1].k,timeline[first].k,timeline[second].k,timeline.at(-1).k],
     [7556,7556,7753,8012]);
  for(const i of [first,second])eq(timeline[i].k,timeline[i-1].k);
  const pictures=['ready-hand','missing-at-take','back-closed','take-rim','half-turn-wheel',
    'missing-midway','tracked-closed','second-open','grip-again','end-turn','after-wheel'];
  const photos=Object.fromEntries(pictures.map(tag=>[m[tag],tag]));
  eq(Object.values(photos),pictures);
  const allow=[...new Set([0,1,2,...pictures.flatMap(tag=>[m[tag]-1,m[tag]])])].sort((a,b)=>a-b);
  return {...r,name,commands:hash(rows),payload:{rows,photos,allow,compare:[],age:0,tail:[],eye,seed}};
}
export async function run(picks=names){
  const {engine}=await import(pathToFileURL(resolve('tools/lib/dock-throw-replay.mjs')).href);
  const {api}=await engine();
  for(const name of picks)for(const hand of ['left','right']){
    const p=plan(hand,name),v=await play(api,p),s=summary(v);
    for(const i of [225,241]){
      const q=v.frames.find(f=>f.i===i),b=v.frames.find(f=>f.i===i-1);
      eq([q.k,q.t,q.held,q.work,q.lets,q.takes],[b.k,b.t,b.held,b.work,b.lets,b.takes]);
    }
    eq(s.callbacks,Math.ceil(8012/per));eq(v.frames.length,43);
    console.log(JSON.stringify(s));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await run(process.argv.length>2?process.argv.slice(2):names);
