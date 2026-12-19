// QA 20. Recount the two walks from requestAnimationFrame timestamps without
// using the game's lap() function, and test both against the same fixtures.
// node tools/lib/probe-time.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {makeProbe,probeView} from '../../src/core/probe.js';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual, config=file=>JSON.parse(readFileSync(new URL('../../config/'+file+'.json',import.meta.url)));
const {tiers}=config('showcase'),{probe:cfg}=config('measure');
const {rooms}=JSON.parse(readFileSync(new URL('../../data/map.json',import.meta.url)));
const one=n=>Number(n.toFixed(1)), places=n=>Number(n.toFixed(3));
function where(i){
  const [x,,z]=probeView(cfg,i).pos;
  const hit=rooms.filter(r=>r.rects.some(([a,b,c,d])=>x>=a&&x<c&&z>=b&&z<d));
  eq(hit.length,1);
  return hit[0].name;
}

// Report which part of the walk the callback reached. A delay can span a
// doorway, and a queued draw may be from an earlier room. No attribution of
// a CPU or GPU cost to any particular object is possible from RAF alone.
let path;
function route(deltas,slow,hitch,idle){
  path??=Array.from({length:cfg.frames},(_,i)=>where(i));
  eq(deltas.length,path.length-1);
  const stops=[];
  for(const [offset,dt] of deltas.entries()){
    const frame=offset+1,room=path[frame];
    if(room!==stops.at(-1)?.room)stops.push({room,start:frame,slow:0,hitches:0,
      overIdle:idle===null?null:0,elapsed:0,worst:0});
    const row=stops.at(-1);
    row.end=frame; row.elapsed+=dt; row.worst=Math.max(row.worst,dt);
    if(dt>slow)row.slow++;
    if(dt>hitch)row.hitches++;
    if(idle!==null&&dt>idle*cfg.slow)row.overIdle++;
  }
  eq(stops.map(s=>s.room),['Security office','Sculpture court','Armour hall',
    'Great Hall','Lobby','Sculpture court','Security office']);
  return stops.map(({elapsed,worst,...s})=>({...s,ms:places(elapsed),worstMs:one(worst)}));
}

// No first-to-second gap crosses the lap boundary. The incoming timestamp
// can reflect the work of an earlier draw, not an isolated GPU frame time.
export function recount(stamps,facts,n=cfg.frames){
  assert(Number.isSafeInteger(n)&&n>=2);
  eq(stamps.length,n*2);
  assert(stamps.every((x,i)=>Number.isFinite(x)&&x>0&&(!i||x>stamps[i-1])),'bad RAF time');
  assert(['quest','desktop'].includes(facts.setting));
  const pace=tiers[facts.setting].targetFps, goal=1000/pace;
  eq([facts.done,facts.pace,facts.paceMs],[true,pace,one(goal)]);
  return ['first','second'].map((name,k)=>{
    const s=stamps.slice(k*n,k*n+n), deltas=s.slice(1).map((t,i)=>t-s[i]), elapsed=s.at(-1)-s[0];
    const ranked=deltas.toSorted((a,b)=>a-b);
    const median=ranked[Math.floor((n-2)/2)], p95=ranked[Math.floor((n-2)*.95)];
    const slow=goal*cfg.slow, hitch=median*cfg.hitch;
    const fields={pictures:n-1,medianMs:one(median),p95Ms:one(p95),worstMs:one(ranked.at(-1)),
      slow:deltas.reduce((c,d)=>c+Number(d>slow),0),hitches:deltas.reduce((c,d)=>c+Number(d>hitch),0)};
    for(const [key,want] of Object.entries(fields)) eq(facts[name][key],want,name+' '+key);
    const at=deltas.indexOf(ranked.at(-1))+1;
    const counts=facts[name];
    for(const key of ['mostTriangles','mostCalls','callsThere','trianglesThere']) {
      assert(Number.isSafeInteger(counts[key]) && counts[key]>0,key);
    }
    assert(counts.mostTriangles>=counts.trianglesThere && counts.mostCalls>=counts.callsThere);
    for(const key of ['atPicture','callsAtPicture']){
      assert(Number.isSafeInteger(counts[key])&&counts[key]>=0&&counts[key]<n,key);
    }
    const out={...fields,elapsedMs:places(elapsed),fps:places((n-1)*1000/elapsed),worstEndingAt:at};
    if(n===cfg.frames){
      const idle=facts.displayMs;
      assert(idle===null||Number.isFinite(idle)&&idle>0);
      const stops=route(deltas,slow,hitch,idle);
      const sum=key=>stops.reduce((v,r)=>v+r[key],0);
      eq([sum('slow'),sum('hitches'),sum('end')-sum('start')+stops.length],
        [fields.slow,fields.hitches,fields.pictures]);
      assert(Math.abs(sum('ms')-elapsed)<=.0005*stops.length+1e-6);
      const spot=stops.find(s=>s.start<=at&&at<=s.end);
      eq([spot.room,spot.worstMs],[where(at),fields.worstMs]);
      Object.assign(out,{roomAtEnd:spot.room,overIdle:idle===null?null:sum('overIdle'),stops});
    }
    return out;
  });
}

// A full-sized positive fixture with a pause between laps, misses on both
// sides of the thresholds, two tied peaks, and a different median for lap 2.
// Its numbers are deliberately not printed as performance.
export function fixture(setting){
  const tier=tiers[setting], frames=cfg.frames;
  const saved=globalThis.__play;
  globalThis.__play={};
  try{
    const p=makeProbe({cfg,tier,name:setting,display:16}), stamps=[];
    let t=50;
    for(let k=0;k<2;k++) {
      const base=16+5*k;
      for(let i=0;i<frames;i++) {
        t+=i===0?11000:i===11||i===1211?100:i===444?base*cfg.hitch:i===445?base*cfg.hitch+.125:
           i%11===0?30:base;
        stamps.push(t);
        eq(p.took(t,10+(i%33),1+(i%7)),k===1&&i===frames-1);
      }
    }
    const facts=p.finish({size:[1280,720]}),report=recount(stamps,facts);
    eq(report.map(r=>[r.medianMs,r.p95Ms,r.worstMs,r.hitches,r.worstEndingAt]),
       [[16,30,100,3,11],[21,30,100,3,11]]);
    assert(report[0].overIdle>0&&report[0].overIdle<frames-1);
    eq(report[1].overIdle,frames-1);
    let failed=0;
    for(const change of [
      a=>a.stamps.pop(), a=>a.stamps[300]=a.stamps[299],a=>a.stamps[301]=Infinity,
      a=>a.stamps[100]-=50,a=>a.stamps[11]+=.2,a=>a.facts.done=false,a=>a.facts.pace++,
      a=>a.facts.first.slow++,a=>a.facts.second.hitches++, a=>a.facts.first.pictures++,
      a=>a.facts.second.medianMs++,a=>a.facts.first.p95Ms++,a=>a.facts.second.worstMs++,
      a=>a.facts.first.mostCalls=0,a=>a.facts.second.callsAtPicture=frames,a=>a.facts.displayMs=-1
    ]){
      const item=structuredClone({stamps,facts}); change(item);
      assert.throws(()=>recount(item.stamps,item.facts),assert.AssertionError);
      failed++;
    }
    return {setting,frames,failed,control:digest({stamps,facts,report})};
  }finally{
    if(saved===undefined)delete globalThis.__play;else globalThis.__play=saved;
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  console.log('Synthetic clock controls only, no hardware result:');
  for(const name of ['desktop','quest'])console.log(fixture(name));
}
