// R550. Frozen desktop controls. The walker supplied the movement tapes,
// not a source for the browser. Only the key and integer mouse events are
// played; no prompts, positions, timers or audio are read for steering.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {seed,hz as recorded,departStep,tapes,compact} from './first-fault-keys.mjs';
import {beyond} from './pipe-window-return.mjs';

export const alarm={name:'alarm',seed,events:[[1470,'press','Tab'],[1575,'press','Tab']],
  marks:[[60,'desk'],[1546,'before'],[1561,'pipe'],[1575,'read'],[1590,'away']]};
const frames={
  quiet:[
    [1561,'pipe'],[2175,'hall'],[2341,'first',true],[2356,'unseen',true],[2370,'ease'],
    [3000,'north'],[4095,'west'],[4560,'storage'],[4728,'valve'],[4921,'held'],
    [5100,'last'],[5101,'fixed'],[5200,'clear'],[5281,'behind',true],[5356,'passing'],
    [5371,'near'],[5431,'beside'],[5536,'search',true],[5971,'quiet'],[6316,'after']
  ],
  flee:[
    [1561,'pipe'],[2341,'first'],[2355,'split'],[2370,'turn'],[2416,'run'],[2495,'tree'],
    [2518,'offer'],[2524,'enter'],[2565,'dark'],[2596,'inside'],[2626,'same',true],
    [2656,'outside',true],[2716,'watch',true],[2851,'search',true],[3016,'still'],
    [3226,'quiet'],[3724,'after']
  ],
  late:[
    [1561,'pipe'],[2341,'first'],[2355,'split'],[2370,'turn'],[2416,'run'],[2495,'tree'],
    [2518,'same'],[2552,'offer'],[2558,'enter'],[2596,'dark'],[2625,'last'],
    [2626,'caught'],[2638,'reach'],[2656,'close'],[2671,'face']
  ]
};

export function planFor(name){
  assert.deepEqual([seed,recorded,departStep],[666,hz,26.5*hz]);
  if(name==='alarm')return alarm;
  if(name==='return')return beyond(planFor('flee'));
  if(!Object.hasOwn(frames,name))return JSON.parse(read(name));
  const tape=tapes[name==='quiet'?'ease':name].tape;
  const all=compact(tape),moves=compact(tape,['Tab']);
  assert.deepEqual(all.filter(q=>q[2]==='Tab'),[[1470,'down','Tab'],[1471,'up','Tab'],
    [1575,'down','Tab'],[1576,'up','Tab']]);
  assert(moves[0][0]===departStep&&moves.every(([,op,v])=>op!=='move'||
    (Number.isInteger(v[0])&&Math.abs(v[0])<=120&&v[1]===0)));
  const events=[...alarm.events,...moves];
  if(name==='quiet'){
    // Check the repair on the tablet. Lower it, then turn around over 48
    // fixed steps and tip the light down a little. Stand still throughout.
    events.push([5150,'press','Tab'],[5220,'press','Tab']);
    for(let i=0;i<24;i++)events.push([5230+i*2,'move',[i===23?47:60,i<12?9:0]]);
  }
  return {name,seed,events,marks:frames[name]};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert.equal(process.argv.length,3);
  console.log(JSON.stringify(planFor(process.argv[2])));
}
