// R510. A jaw vertex can be behind a plane far below the visible
// picture. Test actual lost front surfaces, not just vertex depths.
// node tools/lib/listener-catch-clearance.mjs DASH STORAGE_STEREO STORAGE_REPORT.gz
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {nearLoss} from './creature-camera.mjs';
import {storage,eyes} from './listener-catch-eyes.mjs';
import {replay} from './listener-catch-replay.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
function spans(ks){
  const intervals=[];
  for(const k of ks){
    const r=intervals.at(-1);
    if(r&&r[1]===k-1)r[1]=k;
    else intervals.push([k,k]);
  }
  return intervals;
}
function readDepth(){
  const batch=[];
  function inspect(a,c,k,i,stats,front){
    eq(2*k+i,batch.length);
    const {surface,summary}=nearLoss(a,c,true,true,(draw,names,parts)=>{
      eq(names.slice(1,5),['head','jaw','ear 0','ear 1']);
      eq(draw.front,front);
      eq(parts[1].near,0);
      eq(parts[2].near>0,stats.margin[1]<0);
      eq(parts.slice(3,5).map(r=>r.inside),stats.ears.map(e=>e[2]));
    });
    eq(surface.front,stats.mesh.pixels);
    const {lost,counts,extent,clipped,unclipped}=summary;
    eq(Object.values(counts).reduce((a,n)=>a+n,0),lost);
    assert(clipped.fg>0&&unclipped.fg>0);
    batch.push({k,i,lost,counts,extent,clipped,unclipped});
  }
  function result(rows){
    eq([batch.length,rows.length],[170,85]);
    const each=eyes.map((name,i)=>{
      const parts=rows.map(r=>r.lenses[i]),witness=batch.filter(x=>x.i===i);
      const period=fn=>spans(parts.flatMap((l,k)=>fn(l,k)?[k]:[]));
      const missing=witness.filter(w=>w.lost>0);
      const least=[0,1,2,3].map(n=>parts.map((l,k)=>[k,l.margin[n]]).sort((a,b)=>a[1]-b[1])[0]);
      return {name,least,jawCrosses:period(l=>l.margin[1]<0),
        lost:missing.reduce((s,q)=>s+q.lost,0),lostSteps:spans(missing.map(x=>x.k)),firstLoss:missing[0]??null,
        projected:period(l=>l.ears.every(q=>q[0]>0&&q[2]===8)),
        bothSeen:period(l=>l.ears.every(q=>q[1]>0)),
        bothBehind:period(l=>l.ears.every(q=>q[3]==='behind head')),
        headEdges:['left','top','right','bottom'].map((side,j)=>period(l=>l.mesh.edges[j]>0))};
    });
    return {each,lenses:batch.length,projection:hash(rows),rays:hash(batch)};
  }
  return {inspect,result};
}
export async function clearance(dash,dir,file){
  const a=readDepth(),s=readDepth();
  const {rows,case:note}=await replay(dash,false,a.inspect);
  const anti=a.result(rows);
  eq(anti.projection,note.projection);
  eq(note.checkedLenses,16);
  const legacy=await storage(dir,file,s.inspect),store=s.result(legacy.rows);
  const pair=[anti,store];
  for(const [j,room] of pair.entries()){
    for(const eye of room.each){
      eq(eye.least[0],[28,j ? .092339 : .094051]);
      eq(eye.bothSeen,[[0,20]]);
      assert(eye.bothBehind.some(([lo,hi])=>lo<=24&&hi>=24));
    }
  }
  return {antiquities:anti,storage:store,
    inputs:[note.visit,legacy.visit,legacy.report],matched:note.matched,checks:note.checks,seal:hash(pair)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,5);
  console.log('Clearance',JSON.stringify(await clearance(...process.argv.slice(2))));
}
