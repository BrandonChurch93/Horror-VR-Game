// R695. Keep the original seed-nine input through the third hide.
// Divide held inputs for camera cadence; never subdivide a trigger.
import assert from 'node:assert/strict';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {trim,pair} from './crossing-route.mjs';
import {extend,start,first,fault} from './wick-exit.mjs';
import {watch} from './bolt-route.mjs';
const eq=assert.deepStrictEqual;
export const order=['early','wait'];
export const contact=20026,free=30526,out=30586;
export const atDoor=[30472,30473,30476,30477,30478];
const common=[17806,18001,watch,19861,19862,19951,20011,contact-1,contact];
const leave=[20161,20162,fault-1,fault,30451,30452,...atDoor,30481,30489,30501,free-1,free,free+1,free+17,out];
export function locker(mode){
  assert(order.includes(mode));
  const base=extend(mode),caught=mode==='early',last=caught?contact:out;
  const windows=base.windows.filter(([,b])=>b<=last);
  const marks=caught?common:[...common,...leave];
  // Same packets even with the screen down at the earlier check.
  // Four frames per new open window, only the last one captured.
  const splits=[...marks,watch+21,watch+41];
  if(!caught)splits.push(watch+5*hz+21,watch+5*hz+41,fault+21,fault+41);
  const p=trim(base,last,splits.sort((a,b)=>a-b));
  eq([hash(p.rows.slice(0,first)),p.timeline[first-1].k,p.seed,p.third],[start,watch,9,'H6']);
  eq(p.timeline.filter(q=>p.rows[q.i].left.buttons[4]).map(q=>q.k),windows.flat());
  for(const [a,b] of windows.slice(2)){
    const ticks=p.timeline.filter(t=>t.k>=a&&t.k<b);
    eq([b-a,ticks.map(t=>t.k),ticks.filter(t=>marks.includes(t.k)).map(t=>t.k)],
       [hz,[a,a+20,a+40,b-1],[b-1]]);
    assert(ticks.slice(1).every(t=>p.rows[t.i].n>=rules.stage.feed.every));
  }
  // The same inside edge already used for the tent, now in H6.
  return {...p,mode,last,caught,marks,flap:caught?[]:atDoor,windows};
}
export function isolate(){
  const a=locker('early'),b=locker('wait');
  eq([hz,per,watch,fault],[60,15,19801,30391]);
  return pair(a,b,[[19802,1,0],[19862,1,0]]);
}
export const route=locker;
