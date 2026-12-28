// R810. Test the head and the complete stand-in against BOTH eyes.
// Numeric marks are body steps. c0 is the first caught display, not
// the last walking step. Do not confuse geometry with lit contrast.
// node --max-old-space-size=3900 tools/afterlight-depth.mjs scan sprint walk edge
// node --max-old-space-size=3900 tools/afterlight-depth.mjs glare 18720 18780 18885 c0 c18
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {take,fixtures,verify} from './afterlight-check.mjs';
import {mark} from './crossfire-run.mjs';
import {margins,measure,short} from './crossfire-depth.mjs';
import {hash} from './lib/listener-walk.mjs';
import {markPackets} from './lib/trolley-pass-play.mjs';
export {fixtures};
const eq=assert.deepStrictEqual,range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const list=['lever','red','dim','green','hand: left','way edge inside','frame','feed','strip','tiles'];
const counts=m=>Object.fromEntries(list.filter(k=>m.count[k]).map(k=>[k,m.count[k]]));
function brief(d){
  const reason=a=>[a.rigPlane.out,a.headPlane.out,a.headBlocks];
  return [d.mark,d.body,d.grip,d.marks.map(m=>[counts(m),reason(m.lamp),reason(m.listener)])];
}
// Only the sensor, geometry and pose are read. Use the same installed
// controller driver and the same 42-file fixture as the route tests.
export async function visit(f,key,marks,accept){
  const p=take(key),wanted=new Set(marks),frames=[],read=measure(),test=margins();
  eq(wanted.size,marks.length);
  const run=await verify(f,p,ctx=>{
    if(!wanted.delete(mark(ctx)))return;
    const r=read(ctx),d=r.notes;
    for(const who of ['listener','lamp']){
      eq(test(ctx,who),d.marks.map(m=>{
        const {rigPlane,headPlane}=m[who];return {rigPlane,headPlane};
      }));
    }
    frames.push(d);accept?.(r);
    console.log('Pair',JSON.stringify(short(d)));
  });
  eq([...wanted],[]);eq(frames.map(d=>d.mark),marks);
  const rays=frames.reduce((s,d)=>s+d.marks.reduce((z,m)=>z+m.rays.length,0),0);
  console.log('Depth',key,run.stamp,hash(frames),rays);
  return {stamp:run.stamp,frames,rays};
}

// Split only display holds, and never the approach to H9. Verify the
// reference controls again on that cadence. Keep a record of every
// body step even when the same plane excludes a figure for seconds.
export async function scan(f,key){
  const q=take(key);assert(q.hit);
  const start=q.who==='lamp'?q.labels.firstUp:q.labels.after;
  const p=markPackets(q,[...new Set([...q.marks,...range(start,q.hit)])].sort((a,b)=>a-b));
  const readings=[],test=margins(),runs=[];
  const run=await verify(f,p,c=>{
    if(c.k<start||c.phase==='title'||c.age>18)return;
    eq(c.k+c.age,start+readings.length);
    const data=test(c,q.who);
    readings.push([mark(c),data]);
    const code=data.map(m=>[m.headPlane,m.rigPlane].map(v=>v.out.join('+')||'-').join('/')).join(' ');
    if(code!==runs.at(-1)?.[2])runs.push([mark(c),mark(c),code]);
    else runs.at(-1)[1]=mark(c);
  });
  eq(readings.length,q.hit+19-start);
  console.log('Scan',key,run.stamp,readings.length,hash(readings),JSON.stringify(runs));
  return {run,readings,runs};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,...marks]=process.argv.slice(2);assert(key&&marks.length);
  const f=await fixtures();
  if(key==='scan')for(const k of marks)await scan(f,k);
  else await visit(f,key,marks,({notes:d})=>console.log('Obstacles',JSON.stringify(brief(d))));
}
