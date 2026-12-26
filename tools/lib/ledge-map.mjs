// R728. Reuse the collision and floor tests with the actual installed package.
// No old dist paths, synthetic floors, controller teleports or altered player.
// node tools/lib/ledge-map.mjs [installed game commit]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {world} from './tablet-watch-plan.mjs';
import {survey} from './patrol-map.mjs';
import {patrol} from './patrol-walk.mjs';
import {predict,limits} from './patrol-trip.mjs';
import {candidate} from './ledge-install.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export async function checkMap(game){
  const {files,summary,site}=await candidate('.',game);
  const fixture={root:process.cwd(),load:p=>import(pathToFileURL(resolve(p)).href),
    read:p=>p.startsWith('dist/')?files.get(p.slice(5)).b:read(p)};
  const packed={};
  for(const f of ['nav.json','sight.u8','free.u8']){
    const [name,ext]=f.split('.');
    const names=[...files.keys()].filter(p=>p.startsWith('assets/'+name+'-')&&p.endsWith('.'+ext));
    eq(names.length,1);const buf=files.get(names[0]).b;
    assert(read('data/'+f).equals(buf));packed[f]=sha(buf);
  }
  const data=await world(fixture),grid=survey(fixture,data);
  const floor=grid.wholeFloor(true),route=patrol(data,grid);
  eq(floor.cells,grid.summary.reachable);
  eq(Object.keys(floor.doors).length,data.map.doors.length);
  const trip=predict(data);limits(trip);
  // The old predictor also carries two historical labels. Use its measured
  // fields, never those labels, to describe the installed walk.
  const {doors,collisions,metres,endFromDesk,path}=trip.head;
  site.clean();
  return {game:summary.game,manifest:summary.manifest,packed,grid:grid.summary,floor,
    route,trip:{doors,collisions,metres,endFromDesk,path,frames:trip.frames.length}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert(process.argv.length<=3);
  const result=await checkMap(process.argv[2]);
  console.log('Map',JSON.stringify(result));
  console.log('MAP PASS',hash(result),'on',result.game);
}
