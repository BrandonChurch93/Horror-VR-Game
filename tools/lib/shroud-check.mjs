// R658. Treat both installs as fresh games. The only difference
// allowed in an active session is the H4 entry fade during contact.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {hash,hz} from './listener-walk.mjs';
import {software as validate} from './coat-check.mjs';
import {game as stock} from './impact-id.mjs';
import {game} from './shroud-id.mjs';
import {base,schedule,pairs} from './shroud-live.mjs';
import {replay as wheel} from './valve-glance-check.mjs';
import {earlier} from './valve-glance-live.mjs';
import {guard} from './refuge-check.mjs';
import {replay as rail,compareEntry} from './impact-check.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
const interrupted=r=>r.phase==='caught'&&r.caught.who==='listener'&&
  r.game.phase==='entering'&&r.game.hidden===3;
const duration=hz*XR.dark.cut;
eq(duration,18);
export async function replay(v,p,e,expected){
  assert([game,stock].includes(expected.game));
  const m=base(p.mode);
  eq([v.mode,v.summary.game],[p.mode,expected.game]);
  if(m!==p.mode)eq(expected.game,stock);
  // The paired status is a property of the package, never of the AI.
  const q={...p,mode:m},visit={...v,mode:m};
  if(m==='flight'||m==='again')return rail(visit,q,e,expected);
  const stats=await wheel(visit,q,e,expected);
  if(m==='probe'){
    eq([v.first.seed,v.log.at(-1).prompt,p.last],[666,'Cloakroom rail: rail empty',2640]);
    return stats;
  }
  eq([stats.earned,stats.fixed,stats.held],[6,125.25,24]);
  const detail=guard(visit,q,expected.game===game);
  if(m==='early'){
    // Night 1180 also uses H21 on the way to the valve. Count the
    // interrupted transition from the first H4 packet, not the first hide.
    const first=v.log.find(r=>r.game.phase==='entering'&&r.game.hidden===3);
    eq([first.phase,first.game.steps,v.log[first.i-1].game.phase],['night',8581,'free']);
    const hit=v.log.find(interrupted);
    eq([hit.clock-first.clock,hit.clock-v.log[hit.i-1].clock,hit.game.steps],[30,5,8611]);
    for(const r of v.log.slice(hit.i)){
      eq([r.rig.y,r.rig.yaw,r.fit.body.lift,r.controls.head,r.catch.steps],
        [hit.rig.y,hit.rig.yaw,hit.fit.body.lift,hit.controls.head,r.clock-hit.clock]);
      assert(interrupted(r));
    }
    eq([v.log.at(-1).catch.steps,v.log.at(-1).veil.dark],[85,1]);
  }
  return {...stats,...detail};
}
export function compare(a,b,m){
  eq([a.summary.game,b.summary.game],[stock,game]);
  const report=compareEntry(a,b,m,interrupted,duration-5);
  const ages=m==='early'?b.shots.filter(s=>s.step===8611&&(s.age??0)<13).map(s=>s.age??0):[];
  eq(report.altered.map(x=>x[1]),ages,m+' changed ages');
  if(m==='early')for(const k of [0,1,6,12])assert(ages.includes(k));
  return report;
}
export function comparisons(visits){
  const results=pairs.map(m=>compare(visits[earlier(m)],visits[m],m));
  eq(results.reduce((n,r)=>n+r.altered.length,0),13);
  eq(results.reduce((n,r)=>n+r.identical.length,0),54);
  return results;
}
export async function software(roots,cases){
  await validate(roots,cases,schedule,replay);
  const results=cases.map(spec=>{
    const m=spec.split(':')[0];
    const [a,b]=roots.map(([dir])=>JSON.parse(gunzipSync(read(join(dir,m+'-visit.json.gz')))));
    const result=compare(a,b,m);
    console.log('Paired software',JSON.stringify(result));return result;
  });
  console.log('Software pairs',results.length,hash(results));
}
