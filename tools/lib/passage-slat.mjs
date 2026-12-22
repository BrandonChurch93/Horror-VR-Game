// R600: compare the same rays in the installed room, the one-board
// opening and the thin slat. Do not promote an unblocked ray to an image.
// node tools/lib/passage-slat.mjs out/work/CRATE out/work/LEAN
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {slat} from './board9-slat.mjs';
import {skipBoard10} from './board10-skip.mjs';
import {trace} from './passage-rays.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const dirs=process.argv.slice(2);eq(dirs.length,2);
const room=JSON.parse(read('data/rooms.json')).sculpture;
const original=read('public/'+room.file),single=skipBoard10(original);
const {bytes,report}=slat(original);
eq([sha(original),sha(single.bytes),sha(bytes)],[room.sha256,report.withoutBoard10,report.output.sha256]);
eq(report.board9.triangles,Array.from({length:16},(_,i)=>528+i));
eq(report.crossrail.triangles,Array.from({length:10},(_,i)=>1792+i));
eq([report.cornersMoved,report.bytesChangedByThisStep],[52,156]);
const changes=(a,b)=>a.reduce((n,x,i)=>n+Number(x!==b[i]),0);
eq([changes(original,single.bytes),changes(single.bytes,bytes),changes(original,bytes)],[32,156,188]);
const damaged=Buffer.from(original);damaged[damaged.length-1]^=1;
for(const input of [damaged,original.subarray(1),single.bytes,bytes])assert.throws(()=>slat(input),/not the pinned room/);
console.log('Slat only',JSON.stringify(report));
const records=[];
for(const [j,mode] of ['crate','lean'].entries()){
  const actual=await trace(mode,dirs[j]),open=await trace(mode,dirs[j],true),narrow=await trace(mode,dirs[j],'slat');
  const list=[actual,open,narrow];
  for(const a of list){
    eq([a.code,a.visit,a.room,a.rows.length],['H14',actual.visit,room.sha256,12]);
  }
  const rows=[];
  for(const [i,row] of actual.rows.entries()){
    const {step,t,head}=row;
    const targets=list.map(a=>a.rows[i]);
    for(const v of targets)eq([v.step,v.t,v.head,v.eyes.length],[step,t,head,2]);
    const eyes=[0,1].map(e=>{
      const x=targets.map(v=>v.eyes[e]),{zone,strong}=x[0];
      for(const y of x)eq([y.zone,y.strong],[zone,strong]);
      const counts=x.map(y=>y.unknown.slice(0,2));
      // Keep the two nonopaque parts separate and track losses as
      // well as gains on the approach and departure.
      const change=counts[2].map((n,k)=>n-counts[0][k]);
      return {zone:zone.slice(0,2),counts,change,stops:x[2].fixed};
    });
    const result={step,t,eyes};rows.push(result);
    console.log('Slat sample',mode,JSON.stringify(result));
  }
  // Pin both weak instants in each eye. A ray that misses the local
  // faces is only a candidate for the next drawing, not a visible pixel.
  const expected=j?[[[1902,0],[1889,0]],[[1781,0],[1767,0]]]:
    [[[191,1098],[191,1091]],[[268,1050],[264,1049]]];
  for(const [k,t] of [179.75,180].entries()){
    const {eyes}=rows.find(r=>r.t===t);
    eq(eyes.map(v=>v.zone),expected[k]);
    eq(eyes.map(v=>v.counts[0]),[[0,0],[0,0]]);
    eq(eyes.map(v=>v.counts[1]),j?[[0,0],[0,0]]:expected[k]);
    eq(eyes.map(v=>v.counts[2]),expected[k]);
    eq(eyes.map(v=>v.stops),[{},{}]);
  }
  // Do not trade another sampled view for those two instants.
  for(const r of rows)for(const eye of r.eyes)assert(eye.change.every(x=>x>=0));
  records.push({mode,rows,digests:list.map(x=>hash(x))});
}
eq(sha(original),room.sha256);eq(original,read('public/'+room.file));
console.log('Slat verified',hash({report,records}));
