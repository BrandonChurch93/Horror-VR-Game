// R634: the view while resting, looking slightly up and returning to
// level. Same input as 'ahead' except for the headset's pitch.
// node tools/lib/tent-glance.mjs record ROOT stock|PIN out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {plan as thrown} from './gauntlet-lure.mjs';
import {stock,plan,program,run} from './tent-sight.mjs';
import {compile} from './tent-build.mjs';
const eq=assert.deepStrictEqual;
export function raise(){
  const p=plan('ahead'),rows=structuredClone(p.rows);
  let count=0;
  for(const {i,k} of p.timeline){
    if(k<=40051||k>=40351)continue;
    const r=rows[i],t=Math.min((k-40051)/150,(40351-k)/150);
    eq([r.n,r.head.slice(3)],[5,[0,0,0,1]]);
    const a=3*t*(Math.PI/360);
    r.head.splice(3,4,Math.fround(Math.sin(a)),0,0,Math.fround(Math.cos(a)));
    count++;
  }
  eq(count,59);
  eq(hash(rows.map((r,i)=>({...r,head:p.rows[i].head}))),p.commands);
  // Preserve the original live scene, no teleport, no change to the world.
  const marks=[39338,39406,39481,40051,40101,40151,40201,40251,40301,40351,43186];
  return program('glance',thrown('reach'),rows,marks,[40201]);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,version,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  const p=raise();
  console.log(p.mode,p.commands,sha(p.code),p.rows.length,p.study);
  if(op==='record'){
    const pin=version==='stock'?stock:JSON.parse(read(version));
    const b=await compile(root,pin.game);eq(b.summary,pin);await run(dir,p,b);
  }else eq(op,'plan');
}
