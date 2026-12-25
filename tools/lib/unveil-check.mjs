// R701. Compare R700 and the production candidate, including every
// input, simulation, camera, display and diagnostic redraw.
// DIORAMA=out/work/diorama532 node tools/lib/unveil-check.mjs [game root]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {order,contacts} from './parting-route.mjs';
import {program} from './parting-run.mjs';
import {controls,verify} from './parting-check.mjs';
import {current as original} from './aperture-build.mjs';
import {current,candidate} from './unveil-build.mjs';
import {pair} from './unveil-run.mjs';

const eq=assert.deepStrictEqual;
export const affected=[0,1,6,12];
const release=(mode,r)=>mode==='near'&&r.phase==='caught'&&r.game.steps===contacts.near&&affected.includes(r.catch.steps);

// The first title alone can precede the asynchronous glove load, as
// in R699. Derive both allowed states from the old, pinned recording.
// Don't drop either title packet or compare pictures with missing gloves.
function opening(a,b){
  const [f,g]=a.log;
  eq([f.gloves,g.gloves,hash(f),hash(g)],['blocks','gloves',
    '6517f76f2d0fec261d0ed4da72442a911f0dbbeff1accda558018f2efb5d3255',
    '6f2a1433d41a646b86422db6a84c842a431f57f3181a005b31538a4ec7e9c909']);
  const ready={...f,drawn:g.drawn,gloves:g.gloves,draws:{...f.draws,canvas:62},
    fit:{...f.fit,lowest:g.fit.lowest,curls:g.fit.curls}};
  eq(hash(ready),'3c6f2e628975e5c47cc18780617ce9d03f65a5b682ff891477ac1832418823ff');
  const first=b.log[0].gloves==='gloves'?ready:f;
  eq(first,b.log[0]);eq(g,b.log[1]);
  return first;
}

export function packet(mode,r,q,skipped){
  const free=release(mode,r);
  const expected={...r,count:r.count-skipped};
  if(free){
    eq([r.game.phase,r.result.caughtBy,r.fit.body.dark,r.caught.black,r.veil.edge],
      ['free','statue',0,false,0]);
    assert(r.veil.cut>0&&r.veil.cut===r.veil.dark);
    expected.veil={...r.veil,cut:0,dark:0};
    expected.draws={...r.draws,canvas:r.draws.canvas-2};
  }
  eq(q,expected,mode+' packet '+r.i);
  return free;
}

// Compare every layer with source RGB, not just numbers of visible
// pixels. A released live frame must equal the corresponding old
// stopped redraw without its dark plane. Compare the no-Statue layers
// separately so even a scene change behind the Statue fails this check.
export function picture(mode,prior,now,skipped){
  const {frames:before,...shape}=prior.s,{frames:after,...actual}=now.s;
  const k=shape.step,a=shape.age??0,key=mode+' '+k+'+'+a;
  eq(actual,shape,key+' geometry');
  const free=release(mode,prior.r);
  const list=free?before.filter(f=>!f.mode.startsWith('unveiled')):before;
  eq(after.map(f=>f.mode),list.map(f=>f.mode),key+' layers');
  if(free){
    eq(before.map(f=>f.mode),['live','held','pursuer','unveiled','unveiledPursuer','again']);
    assert(!prior.b.live.equals(now.b.live),key+' still covered');
  }
  for(const [j,f] of list.entries()){
    const ref=free?(f.mode==='pursuer'?'unveiledPursuer':'unveiled'):f.mode;
    const from=before.find(t=>t.mode===ref),to=after[j];
    const frame=before[0].frame+j-skipped;
    const want={...f,frame,gl:from.gl,rgb:from.rgb,draws:from.draws};
    if(f.copy===null)want.png=from.png;
    eq(to,want,key+' '+f.mode);
    assert(now.b[f.mode].equals(prior.b[ref]),key+' '+f.mode+' bytes');
  }
  return {k,a,free,read:after.length,omitted:before.length-after.length};
}

function traffic(v){
  const {asset,html,js}=v.summary;
  const key=k=>v.requests.filter(r=>r.key===k);
  eq([key('index.html').map(r=>r.hash),key(asset).map(r=>r.hash)],[[html],[js]]);
  const other=v.requests.filter(r=>r.key!==asset&&r.key!=='index.html').map(r=>hash(r)).sort();
  return {other:hash(other),requests:v.requests.length,distinct:new Set(v.requests.map(r=>r.key)).size};
}
export function compare(mode,{before,after}){
  const a=before.v,b=after.v,p=program(mode);
  const stats=[observe(a,p,original),observe(b,p,current)];
  for(const item of [before,after])eq(sha(JSON.stringify(item.v)+'\n'),item.visit);
  eq([a.summary,b.summary],[original,current]);
  eq([a.mode,a.shots.length,a.log.length],[mode,b.shots.length,b.log.length]);
  const network=traffic(a);eq(network,traffic(b));
  const fixed=({summary,script,log,shots,requests,...rest})=>hash(rest);
  eq(fixed(a),fixed(b),mode+' device, rules, feeds or ending');
  const first=opening(a,b),edits=[],seen=[];
  let skipped=0,index=0,read=0;
  for(const [i,r] of a.log.entries()){
    const free=packet(mode,i?r:first,b.log[i],skipped);
    const old=before.observations[index];
    if(old?.s.index!==i){assert(!free);continue;}
    const now=after.observations[index++];
    eq([old.r.i,now.r.i],[i,i]);
    const row=picture(mode,old,now,skipped);
    eq(row.omitted,free?2:0);read+=row.read;
    if(free)edits.push(row.a);
    skipped+=row.omitted;seen.push(row);
  }
  eq(edits,mode==='near'?affected:[]);
  eq([index,index,read,read+skipped],[before.observations.length,after.observations.length,stats[1].frames,stats[0].frames]);
  eq(stats[1],{...stats[0],frames:read});
  return {mode,original:before.visit,visit:after.visit,archive:hash(after.store),title:[a.log[0].gloves,b.log[0].gloves],
    stats:stats[1],network,nonDisplay:fixed(a),controls:hash(b.log.map(r=>r.controls)),
    cameras:hash(b.cameras),rules:hash(b.beats),lenses:hash(b.shots.map(s=>s.draw.eyes)),
    edits,unchanged:index-edits.length,skipped,layers:hash(seen)};
}

export async function check(root=process.cwd()){
  const {api}=await engine(),site=await candidate(root),visits=[];
  try{
    const control=await controls(api);
    for(const mode of order){
      const data=await pair(mode),comparison=compare(mode,data);
      const play=await verify(mode,data.after.v,program(mode),api,site,current);
      eq(play.stats,comparison.stats);
      eq(play.net.requests,comparison.network.requests);
      eq(play.net.distinct,comparison.network.distinct);
      visits.push({comparison,play});
      console.log('Match',JSON.stringify(comparison));
      console.log('Visit',JSON.stringify(play));
    }
    console.log('Replayed',hash({control,visits}));
    return {control,visits};
  }finally{site.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,...other]=process.argv.slice(2);eq(other,[]);
  sharp.cache(false);sharp.concurrency(1);
  await check(root);
}
