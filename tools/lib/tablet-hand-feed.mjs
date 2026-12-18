// R429. Does the camera part of a held view also change when *all three*
// draws use the original lettering? Compare to the completed list run.
// node tools/lib/tablet-hand-feed.mjs RESULT_LABEL ORDINARY_TAG
import a from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {hash} from './tablet-warning-fixture.mjs';
import {unpack} from './tablet-hand-store.mjs';

const [result,tag]=process.argv.slice(2),eq=a.deepEqual;
const valid=t=>typeof t==='string'&&/^[a-z0-9-]+$/i.test(t);
a(valid(result)&&valid(tag));
const root='out/work/',summary=JSON.parse(read(root+'tablet-hand-'+result+'.json'));
const original=summary.places.pa.tag;
a(valid(original)&&original!==tag);
const dir=t=>root+'tablet-warning-'+t,report=t=>read(dir(t)+'/report.json');
const bytes=report(tag),ref=report(original),r=JSON.parse(bytes),base=JSON.parse(ref);
eq(hash(ref),summary.reports[original]);
eq([r.test,base.test,r.complete,base.complete],['unmodified feeds','carried list',true,true]);
eq([r.errors,r.network,r.work],[[],[],[]]);
for(const k of ['place','seed','stand','tune','head','hz','size','tier','iwer','rev','tree','script','bundle','payload']){
  eq(r[k],base[k],k);
}
eq([r.rev,r.tree,r.bundle],[summary.rev,summary.tree,summary.bundle]);
eq(r.rows.map(z=>z.id),['empty','one','two']);
eq(r.inputs,base.inputs.filter(([step])=>step<=r.rows.at(-1).step));
let previous=0,cost=0,proven=0,open=0;
const [width,height]=r.size;
eq([width,height],[1600,800]);
function compare(p,q,eye){
  let changed=0,peak=0;
  for(let y=0;y<height;y++)for(let x=eye*width/2;x<(eye+1)*width/2;x++){
    const i=3*(width*y+x),d=Math.max(Math.abs(p[i]-q[i]),Math.abs(p[i+1]-q[i+1]),Math.abs(p[i+2]-q[i+2]));
    if(d)changed++;
    peak=Math.max(peak,d);
  }
  return {changed,peak};
}
for(const [index,z] of r.rows.entries()){
  const before=base.rows[index],{picture,observed,exposures,...state}=z;
  const {picture:source,observed:old,...reference}=before;
  eq(state,reference,'held state or source text differs on '+z.id);
  eq(observed,{live:old.live,second:old.live,third:old.live});
  eq(hash(read(dir(tag)+'/'+z.id+'-bar.png')),state.textures.bar.file.digest);
  const live=await unpack(dir(tag),z.id,picture,...r.size);
  const control=await unpack(dir(original),z.id,source,...r.size);
  eq(Object.keys(live),['live','second','third']);
  eq(Object.keys(control),['live','blank','again']);
  for(const e of exposures){
    a(Number.isInteger(e.frame)&&e.frame>previous&&e.camera===z.cam);
    a(Number.isInteger(e.drawn)&&e.drawn>=cost);
    previous=e.frame;cost=e.drawn;
  }
  const end=exposures.slice(-3);
  eq(end.map(e=>e.step),Array(3).fill(z.step));
  const counts=end.map(e=>e.drawn),frames=end.map(e=>e.frame);
  console.log('Camera',z.cam,'step',z.step,'[body, XR draw, feed count]',JSON.stringify(exposures.map(q=>[q.step,q.frame,q.drawn])));
  for(const eye of [0,1]){
    const expected=summary.eyes.find(e=>e.tag===original&&e.id===z.id&&e.eye===z.views[eye].eye);
    const d=(p,q)=>compare(p,q,eye);
    const initial=d(live.live,control.live),second=d(live.second,control.again),third=d(live.third,control.again);
    const drift=d(live.live,live.second),settled=d(live.second,live.third);
    const match=!initial.changed&&!second.changed&&!third.changed;
    const updated=counts[1]>counts[0]&&counts[2]===counts[1];
    if(match){
      eq([drift.changed,drift.peak],[expected.restored,expected.restoreMax]);
      eq(settled.changed,0);
    }
    // Require exact buffer matches and a feed update, not merely the
    // same number of differences or a matching rectangular extent.
    const replicated=match&&updated&&drift.changed>0&&expected.extra.feed===drift.changed;
    if(replicated)proven++;
    if(!match||(drift.changed&&!replicated))open++;
    console.log(z.id,expected.eye,JSON.stringify({frames,counts,initial,second,third,drift,settled,replicated}));
  }
}
eq(hash(report(tag)),hash(bytes));eq(hash(report(original)),hash(ref));
console.log('R429 ordinary pictures:',proven,'eye changes reproduced at refresh;',open,'unmatched;',hash(bytes));
if(open)process.exitCode=2;
