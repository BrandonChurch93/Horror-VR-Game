// R638 regression test. Use the two same-renderer recordings per route.
// The cloud still corroborates normal play, not an actor subtraction.
// node tools/lib/corner-verify.mjs out/work
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {trial as stock} from './shield-build.mjs';
import {load,route} from './corner-views.mjs';
import {pair,desk} from './corner-pair.mjs';
const eq=assert.deepStrictEqual;

export function sight(report){
  const {mode,grids,restores,off,outside,callbacks,end}=report;
  assert(['search','patrol'].includes(mode));
  const upright=mode==='search';
  eq([restores,off,outside,callbacks,end],upright?[35,10,6,200,'title']:[35,10,2,259,'night']);
  eq(grids.map(x=>x.step),[2805,2806,2821,2836,2851]);
  const samples=[];
  for(const [i,row] of grids.entries()){
    eq(row.t,46.5+i*.25);
    eq(row.loss,[false,false]);
    const eyes=[];
    for(const e of [0,1]){
      const before=row.was[e],after=row.now[e],uncovered=row.shellOff[e];
      // Stats: changed, strong, in the projected head area, strong there,
      // grid contrast. Compare the controller, prompt and no-shell layers
      // separately in pair(). A head-area hit is not recognition.
      if(i<2)eq(after,before);
      if(i===2||i===3){
        assert(after[0]>before[0]&&after[1]>before[1]);
        assert(after[2]>0&&after[3]>0&&after[4]===true);
        if(i===3)eq([before[0],after[2]],[0,uncovered[2]]);
      }
      if(i===4){
        // This is a known limit of this particular opening, not a pass
        // for full visibility. Surface any change for a separate review.
        eq([before[0],after[0]],[0,0]);assert(uncovered[0]>0);
      }
      eyes.push([before[0],after[0],after[2],uncovered[0]]);
    }
    samples.push([row.t,...eyes]);
  }
  return samples;
}

export async function verify(w){
  const evidence={};
  for(const k of ['search','patrol','right','statue']){
    const r=await pair(w,k);
    evidence[k]=r;
    console.log('Route',k,hash(r));
  }
  const {search,patrol,right,statue}=evidence;
  const upright=sight(search),lean=sight(patrol);
  eq([right.callbacks,right.events,right.outside,right.end],[259,patrol.events,4,'night']);
  eq(right.rows.filter(x=>x.rear).map(x=>[x.step,x.delta]),[[3211,[0,0]]]);
  eq([right.wall.views,right.wall.faces,right.wall.tests],[16,14,224]);
  assert(right.wall.nearest>0);
  eq([statue.packets,statue.callbacks,statue.images,statue.end],[914,2169,9,'night']);
  const marked=statue.rows.filter(x=>x.statue);
  eq(marked.map(x=>x.step),[32341,32461,32491,32521]);
  for(const row of statue.rows)eq(row.delta,[0,0]);
  for(const {statue:s} of marked){
    eq(s.altered,0);eq(s.was,s.now);assert(s.now.every(q=>q[0]>0));
  }
  const miss=load(join(w,'corner485-old-right'),route('miss'),stock);
  const desktop=desk(w);
  eq([desktop.end,desktop.audio.count],['night',1]);
  const rows={upright,lean,miss:miss.visit,desktop,wall:right.wall,
    statue:marked.map(x=>[x.step,...x.statue.now.map(v=>v[0])]),
    pairs:Object.fromEntries(Object.entries(evidence).map(([k,v])=>[k,hash(v)]))};
  console.log('Evidence',JSON.stringify(rows));
  console.log('Verified partial sightline',hash(rows),'47 and 47.25 s; still masked at 47.5 s');
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...rest]=process.argv.slice(2);assert(w);eq(rest,[]);
  await verify(w);
}
