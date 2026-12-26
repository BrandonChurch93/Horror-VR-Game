// R722. Read the two real eye matrices and the analytic head projection
// from the recorded catch. Static room coverage is not an occlusion test:
// neither the moving lid nor the depth of the lunging figure is in this pass.
// node tools/lib/clasp-depth.mjs out/work/NEW
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {fixed,distances} from './parallax-depth.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './sunrise-build.mjs';

const eq=assert.deepStrictEqual;
export function coverage(camera,runs,faces){
  const {depth,owner,names}=distances(camera,faces);
  let pixels=0,hits=0,end=0,min=Infinity,max=0;
  for(const [a,n] of runs){
    assert(Number.isInteger(a)&&Number.isInteger(n)&&a>=end&&n>0&&a+n<=depth.length);
    end=a+n;
    pixels+=n;
    for(let j=a;j<end;j++){
      if(names[owner[j]]!=='sarcophagus')continue;
      const z=1/depth[j];
      assert(z>0&&Number.isFinite(z));
      min=Math.min(min,z);max=Math.max(max,z);hits++;
    }
  }
  return {pixels,hits,other:pixels-hits,depthMetres:hits?[min,max].map(v=>+v.toFixed(6)):null};
}
export async function inspect(dir){
  const file=join(dir,'room.json.xz');
  const db=JSON.parse(execFileSync('xz',['-dc','--',file],{maxBuffer:240*1024**2}));
  const visits=db.visits.filter(v=>v.mode==='sneak');
  eq(visits.length,1);
  const [v]=visits,visit=sha(JSON.stringify(v)+'\n');
  eq([visit,v.summary,v.eye],[db.records.sneak,current,640]);
  const {faces,stamp}=await fixed({recording:false});
  const triangles=faces.filter(f=>f.name==='sarcophagus').length;
  eq(triangles,58);
  const samples=[];
  for(const age of [12,22,27,42,72,84]){
    const rows=v.shots.filter(s=>s.step===39046&&s.age===age);
    eq(rows.length,1);
    const [s]=rows,r=v.log[s.index];
    eq([r.phase,r.caught.who,r.catch.steps,r.night,s.actor,s.draw.mode,s.draw.eyes.length,s.head.length],
       ['caught','statue',age,1,0,'moving',2,2]);
    const eyes=s.draw.eyes.map((camera,e)=>coverage(camera,s.head[e],faces));
    samples.push({age,projection:hash(s.draw.eyes),eyes});
  }
  return {visit,stamp,triangles,samples};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=await inspect(process.argv[2]);
  console.log('Static coverage',hash(a),JSON.stringify(a));
}
