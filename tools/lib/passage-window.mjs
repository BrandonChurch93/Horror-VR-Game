// R600. Two questions, kept separate: was the actual failure caused by
// grid alignment, and which lines would change if just one board went?
// node tools/lib/passage-window.mjs out/work/CRATE out/work/LEAN
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {trace} from './passage-rays.mjs';
import {skipBoard10} from './board10-skip.mjs';
import {load} from './passage-live.mjs';
import {matchLean} from './passage-check.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {contrast,sensitivity} from './xr-booth-meter.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const dirs=process.argv.slice(2);eq(dirs.length,2);
const room=JSON.parse(read('data/rooms.json')).sculpture;
const base=read('public/'+room.file),{report,bytes}=skipBoard10(base);
eq([sha(base),sha(bytes),report.input.sha256],[room.sha256,report.output.sha256,room.sha256]);
eq([report.trianglesBefore,report.drawnAfter,report.corners,report.bytesChanged],[2746,2730,32,32]);
eq(report.skipped,Array.from({length:16},(_,i)=>592+i));
const wrong=Buffer.from(base);wrong[wrong.length-1]^=1;
for(const b of [wrong,base.subarray(1),bytes])assert.throws(()=>skipBoard10(b),/not the pinned room/);
console.log('Isolated plank',JSON.stringify(report));

const visits=[load(dirs[0],'crate'),load(dirs[1],'lean')];
const shared=matchLean(visits[0].v,visits[1].v,visits[1].plan);
const output=[];
for(const [j,{v}] of visits.entries()){
  const dir=dirs[j],mode=v.mode;
  const installed=await trace(mode,dir),trial=await trace(mode,dir,true);
  const records=[];
  eq([installed.code,trial.code,installed.visit,installed.rows.length],['H14','H14',trial.visit,12]);
  eq(trial.rows.length,installed.rows.length);
  for(const [i,{step,t,eyes,head}] of installed.rows.entries()){
    const b=trial.rows[i];eq([step,t,head],[b.step,b.t,b.head]);
    eq(eyes.length,2);eq(b.eyes.length,2);
    const opened=eyes.map((old,e)=>{
      const now=b.eyes[e];
      eq([old.zone,old.strong],[now.zone,now.strong]);
      assert(!now.fixed.north10&&!now.masked.north10);
      // Keep clear, feathered and fully opaque shell zones separate.
      // A miss against local triangles is not proof of visible pixels.
      const delta=now.unknown.map((count,k)=>count-old.unknown[k]);
      assert(delta.every(m=>m>=0));
      assert(delta[0]+delta[1]<=(old.fixed.north10??0)&&delta[2]<=(old.masked.north10??0));
      return {delta,before:old.fixed,after:now.fixed};
    });
    let offsets;
    if([179,179.75,180,181,182,183,184].includes(t)){
      const shot=v.shots.find(s=>s.step===step);
      const [normal,without,returned]=await unpack(shot,f=>read(join(dir,f)),v.eye);
      assert(normal.equals(returned));
      offsets=sensitivity(normal,without,v.eye,contrast(normal,without,v.eye));
      if(t===180||t===179.75)eq(offsets.map(o=>o.originsClearing),[0,0]);
    }
    const row={step,t,opened,offsets};records.push(row);
    if(offsets)console.log('Window sample',mode,JSON.stringify(row));
  }
  const peak=records.find(r=>r.t===180).opened;
  if(mode==='crate'){
    eq(peak.map(r=>r.before),[{north10:1318},{north10:1313}]);
    eq(peak.map(r=>r.after),[{},{}]);
    eq(peak.map(r=>r.delta.slice(0,2)),[[268,1050],[264,1049]]);
  }else{
    eq(peak.map(r=>r.before),[{north9:1781},{north9:1767}]);
    eq(peak.map(r=>r.after),peak.map(r=>r.before));
    eq(peak.map(r=>r.delta),[[0,0,0],[0,0,0]]);
  }
  output.push({mode,installed:hash(installed),trial:hash(trial),records});
}
eq(sha(base),sha(read('public/'+room.file)));
console.log('Window verified',hash({shared,report,output}));
