// Compare the two unmodified game modules. way.js owns a static import
// of the room list: changing the object passed to ownThings alone would
// not test either the relocated handle or the way the slide is chosen.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import {run} from './tree-xr-replay.mjs';
import {points} from './coat-route.mjs';
import {game} from './coat-id.mjs';
import {game as previous} from './rail-stride-id.mjs';
const eq=assert.deepStrictEqual;
const roots=new Map([[game,'trial498'],[previous,'trial497']]);
export async function simulate(engine,p,build,folder='out/work'){
  assert(roots.has(build));assert(p.watchRail);
  const root=resolve(folder,roots.get(build));eq(realpathSync(root),root);
  const room=JSON.parse(read(join(root,'data/rooms.json')));
  const file=f=>pathToFileURL(join(root,'src/xr/'+f+'.js'));
  for(const key of ['numbers','way'])eq(read(file(key)),read('src/xr/'+key+'.js'));
  const {makeWay}=await import(file('way'));
  const {readOptions,XR}=await import(file('numbers'));
  const old=XR.hands.light;
  try{
    readOptions('?xrlight='+p.query.xrlight);
    const v=run({...engine.api,makeWay},p,room);
    const f=v.frames.find(f=>f.k===p.labels.rail);
    if(f){
      eq(f.focus,'H21');
      if(p.query.seed===666)eq(f.cur,null);
      else eq(f.cur.rest,points[build===game?'coat':'gap']);
    }
    return v;
  }finally{readOptions('?xrlight='+old);}
}
