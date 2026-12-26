// R716. Do not infer the actor shape from a camera translation. Bind
// every visible catch exposure to the preflighted reconstruction.
// node tools/lib/outrigger-check.mjs guards|replay [out/work/VISITS]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {round} from './creature-geometry.mjs';
import {scope as originalScope} from './quay-scope.mjs';
import {proposal as height} from './quay-source.mjs';
import {replay} from './quay-check.mjs';
import {outrigger,proposal} from './outrigger-source.mjs';
import {candidate,current} from './outrigger-build.mjs';
import {recordings} from './outrigger-run.mjs';
import {sweep} from './outrigger-arc.mjs';
import {ages} from './amber-live.mjs';

const eq=assert.deepStrictEqual;
export const sealed='45c09f08eb33594973db03a3132136fdd862961dd586563ff82545a4fc41c136';
const timed=[0,...ages.slice(0,-1)];
export function scope(){
  const code=proposal();
  eq(sha(code),current.trial);
  // Account for every byte added to the height-only experiment. In
  // particular nothing may replace the physical lens or entry checks.
  function remove(s,mark,added){
    const token=mark+'\n'+added;
    eq(s.split(token).length,2,mark);
    return s.replace(token,()=>mark);
  }
  let s=remove(code,'  let stoppedAtVan = null;',
    '  let unbend = null;\n  function releaseNeck() { if (unbend) unbend(); unbend = null; }');
  for(const mark of ["  session.on('leave', () => {",'  function frame(dt) {'])
    s=remove(s,mark,'    releaseNeck();');
  s=remove(s,'    _m.copy(_f0).invert().multiply(root.matrix).premultiply(_f1).decompose(root.position, root.quaternion, _s);',
    '    if (stoppedAtVan && who === 1) unbend = outrigger(G.creatures.rigs[who], stoppedAtVan, caughtFrom, v.pos, _f1, face, w, c);');
  eq(s,height()+'\n'+outrigger.toString()+'\n');
  const unit=originalScope();
  eq(hash(unit),'1bd43ac33e925ba42c57b812c354999739a6abccb960516e3d6af95eaa929b3c');
  return unit;
}
export async function check(data,verbose=false){
  return (await certified(data,verbose)).checked;
}
export async function certified(data,verbose=false){
  const arc=await sweep(data.after),{summary,rows,ties}=arc;
  eq(hash(summary),sealed);eq(summary.trial,current.trial);
  const packet=[],shot=[];
  const shape={
    packet(k,r,a){
      const t=rows[k];eq(t.k,k);
      eq(r.catch.head.map(round),t.head);eq(r.catch.aim.head,r.catch.head);
      eq([r.catch.shown,r.catch.steps,r.caught.from],[a.catch.shown,a.catch.steps,a.caught.from]);
      packet.push(k);
    },
    shot(k,s,a){
      const t=rows[k];eq(t.k,k);
      eq(s.source.root.map(round),t.root);eq(s.source.bulb.map(round),t.bulb);
      eq(s.source.bulb,s.source.light);
      eq([s.source.visible,s.source.power],[a.source.visible,a.source.power]);
      eq([k,...s.head.map(ranges=>ranges.reduce((n,[,length])=>n+length,0))],ties[shot.length]);
      shot.push(k);
    }
  };
  const verified=await replay(data,verbose,{candidate,current,scope,shape});
  eq(packet,timed);eq(shot,timed);
  return {checked:{...verified,geometry:summary,ties},arc};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['guards','replay'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const r=op==='guards'?{unit:scope()}:await check(await recordings(dir),true);
  console.log('Scope',hash(r.unit),JSON.stringify(r.unit));
  if(op==='replay')console.log('Verified Outrigger',hash(r));
}
