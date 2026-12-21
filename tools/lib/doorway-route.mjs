// R497. Split the display intervals, NOT the inputs. The rules still
// take their normal steps. No tracing code is shipped with the game.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {route,pair} from './cupboard-route.mjs';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
export const waits={early:pair.early.wait,late:pair.late.wait,control:pair.early.wait-per};
export const interval=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>lo+i);
export const duration=Math.ceil(rules.player.hideEnter/rules.dt)*per;
export const fade=Math.round(XR.dark.cut*hz);
const {turn,face,black}=rules.stage.catch;
const last=Math.round(hz*(turn+face)),title=Math.round(hz*(turn+face+black));
eq([hz,per,duration,fade,last,title],[60,15,75,18,84,180]);

// Include every step of the fade after an interruption as well. The
// larger gaps AFTER the fade sample the impact, subsequent cut and title.
export const ending=[...interval(1,fade+3),24,36,54,72,last,last+1,120,title-1,title];
export function expanded(rows){
  return rows.slice(3).flatMap(({n,...v})=>Array(n).fill(v));
}
export function split(p,start,through,marks){
  const rows=[],timeline=[],want=new Set(marks);
  let k=-hz;
  for(const [i,input] of p.payload.rows.entries()){
    const {label,k:end}=p.timeline[i];
    eq(k+input.n,end);
    do{
      // A long slow walk may cross the first measured instant.
      // After the dense interval, a later comparison may fall between
      // two ordinary long waits. Stop on it without changing a pad.
      const next=k<start?Math.min(end,start):k<through?k+1:
        Math.min(end,marks.find(m=>m>k)??end);
      const n=next-k;
      rows.push({...input,n});k+=n;
      timeline.push({label,k,sample:want.has(k)});
    }while(k<end);
    eq(k,end);
  }
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq(rows.slice(0,3),p.payload.rows.slice(0,3));
  eq(expanded(rows),expanded(p.payload.rows));
  eq(timeline.filter(r=>r.k>start&&r.k<=through).map(r=>r.k),interval(start+1,through));
  assert(rows.every(({n})=>n>=0&&n<=hz&&Number.isInteger(n)));
  return {...p,commands:hash(rows),timeline,start,through,
    payload:{...p.payload,rows,marks,after:ending,handsAndFloor:true}};
}

export function plan(mode){
  assert(Object.hasOwn(waits,mode));
  const p=route({wait:waits[mode]});
  if(mode!=='control')eq(p.commands,pair[mode].pin);
  const begin=Math.ceil(p.pull/per)*per+1,close=begin+duration;
  const marks=[p.pull-12,p.pull,begin-1,begin,begin+37,close-1];
  // The control is the identical reach brought forward one rules
  // interval from the early pull. Keep the same measured window.
  marks.push(...interval(close,close+fade+3),2236,2281,2311,2640);
  const take=split(p,p.arrived,Math.max(close+fade+3,2236),[...new Set(marks)].sort((a,b)=>a-b));
  return {...take,begin,close,held:hash(expanded(p.payload.rows))};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  for(const mode of Object.keys(waits)){
    const {commands,payload,begin,close,pull,held}=plan(mode);
    console.log(mode,JSON.stringify({commands,held,rows:payload.rows.length,pull,begin,close,marks:payload.marks}));
  }
}
