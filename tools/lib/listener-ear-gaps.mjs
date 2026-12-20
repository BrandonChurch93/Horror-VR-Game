// R447: read a second Quest emulator run at the *missed* instants.
// This is evidence for a rejected trial. It is not an acceptance test.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {sha} from './locker-night.mjs';
import {listenerEars} from './comfort-release.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {strict,project,setup} from './listener-ear-check.mjs';
import {actorOf} from './creature-geometry.mjs';
import * as route from './listener-ear-route.mjs';

const eq=assert.deepEqual,names=['left','right'];
export async function replayGaps(pkg,first,shelf,measures,proof){
  const bytes=read(measures),data=JSON.parse(gunzipSync(bytes));
  eq(sha(bytes),proof.measures[1]);eq(pkg.summary,data.build);eq(data.build.game,listenerEars.game);
  const walk=proof.walks.find(t=>t.key==='stereo');
  eq(first.info.archive,walk.archives[1]);
  const revisit=await visit(pkg,shelf,'stereo',{...route,schedule:route.gaps});
  const {r,pictures,info}=revisit,old=first.r;
  for(const k of ['p','key','entry','end','query','size','identity','device','parts'])eq(r[k],old[k],k);
  const requests=v=>v.requests.map(t=>JSON.stringify([t.key,t.hash,t.n,t.url])).sort();
  eq(requests(r),requests(old));
  // The additional framebuffer readbacks are the only allowed change.
  const poses=v=>v.frames.map(({gl,...f})=>f);
  eq(poses(r),poses(old));eq(r.frames.length,91);
  for(const k of [route.hit,info.cut])assert(pictures.get(k).equals(first.pictures.get(k)));
  assert.throws(()=>strict(data),/left missing ears/);
  const misses=names.map((n,j)=>{
    const {summary,rows}=data.eyes[n];
    eq(proof.views.find(t=>t.name===n).trial,summary);
    eq(rows.length,85);
    const lost=[];
    for(const {k,ears} of rows){
      const inner=ears[j],outer=ears[1-j];
      assert(outer.visible>0&&outer.side===n);
      if(inner.visible){eq(inner.side,names[1-j]);continue;}
      assert(inner.sent===1&&inner.projected>0&&inner.margin>0&&inner.framing.inside>0);
      const {head,jaw=0}=inner.behind;
      eq(head+jaw,inner.projected);
      lost.push({k,head,jaw});
    }
    eq(lost.map(t=>t.k),j?[28,54,55,60,64,65,66,70,71,76]:[33,34,37,38,39,65,66]);
    eq(summary.both,rows.length-lost.length);
    return lost;
  });
  const both=misses[0].filter(a=>misses[1].some(b=>b.k===a.k)).map(t=>t.k);
  eq(both,[65,66]);
  const actor=actorOf((await pkg.site.load('src/creatures/standins.js')).buildCreatures,2);
  setup(actor,r.parts);
  const checks=[];
  for(const [k,rgb] of pictures){
    if(k===info.cut)continue;
    const p=r.frames.find(f=>f.offset===k).pose;
    actor.at(p.transforms);
    const visible=names.map((n,i)=>{
      const {sample}=project(actor,p,p.lenses[i],true);
      eq({k,...sample},data.eyes[n].rows[k]);
      return sample.ears[i].visible;
    });
    checks.push({k,visible,rgb:sha(rgb)});
    console.log('Ear repeat',k,'inside edges, left then right',...visible,sha(rgb));
  }
  eq(checks.map(t=>t.visible),[[644,39],[345,0],[0,61],[0,0],[0,0],[412,946]]);
  const missing=new Set(misses.flat().map(t=>t.k));
  eq(missing.size,15);
  const extra={first:first.info.archive,repeat:info.archive,misses,both,checks,
    stereoStepsWithAllFour:info.cut-missing.size};
  return {revisit,extra};
}
