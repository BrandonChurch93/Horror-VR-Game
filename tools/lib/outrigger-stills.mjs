// R716. Only full stereo views from the moving recordings. The two
// 1 m trials use the same lens matrices. Bare or masked redraws are
// excluded, including in the three-way comparison at the leading edge.
// node tools/lib/outrigger-stills.mjs labels
// node tools/lib/outrigger-stills.mjs write|read out/work/VISITS out/work/PAGES
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {current as installed} from './sunrise-build.mjs';
import {current as height} from './quay-build.mjs';
import {pair} from './quay-run.mjs';
import {measure as oldEyes} from './quay-eyes.mjs';
import {encode} from './quay-stills.mjs';
import {heading} from './second-xr-stills.mjs';
import {current} from './outrigger-build.mjs';
import {recordings} from './outrigger-run.mjs';
import {certified} from './outrigger-check.mjs';
import {measure} from './outrigger-eyes.mjs';
const eq=assert.deepStrictEqual,k=3466,mode='light';
const label={before:'Installed    /    Low view',height:'First trial    /    Height only',after:'Second trial    /    Bent neck'};
const tap=(age,which='after')=>[which,age,label[which],(age/hz).toFixed(2)+' s after contact'];
export const spec=[
  [1511,'First glimpse of the Lamplighter at the van in three emulated VR runs',
    [tap(6,'before'),tap(6,'height'),tap(6)]],
  [1512,'Lamplighter at the van sill with two neck poses in emulated VR',
    [tap(12,'height'),tap(12)]],
  [1513,'The jaw opening and the bulb swinging toward the guard in emulated VR',
    [tap(17),tap(22),tap(42)]],
  [1514,'Last lit view at the van with the bulb hidden and in view in emulated VR',
    [tap(84,'height'),tap(84)]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [which,,left,right] of rows)heading(left,right,which!=='after');
}
function choose(takes,meter,renderer,[which,age,left,right]){
  const record=takes[which],{v,observations}=record.result[mode];
  const find=t=>t.result.light.observations.filter(o=>o.s.step===k&&o.s.age===age);
  const raw=find(record);eq(raw.length,1);
  const [{s,b,r}]=raw,live=sha(b.live),other=which==='height'?'after':which;
  const row=meter[which].focus.find(x=>x.age===age)[other];
  eq(observations.length,25);eq(v.card,renderer);
  eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length],
    ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,3*1280*640]);
  eq([v.summary,v.eye,r.player.room,r.phase,row.black,r.game.tablet,r.game.torch,r.catch.steps],
    [{before:installed,height,after:current}[which],640,'dock','caught',false,false,true,age]);
  eq(row.veil,r.veil.dark);assert(row.veil<1&&b.live.some(x=>x!==0));
  if(which!=='before'){
    eq(row.height,1);eq(row.veil,0);
    eq(s.draw.eyes,find(takes.height)[0].s.draw.eyes);
    eq(s.draw.eyes,find(takes.after)[0].s.draw.eyes);
  }else eq(row.height,.3);
  eq([which,age,left,right],tap(age,which));
  const info={which,mode,k,age,t:r.t,phase:r.phase,player:r.game.phase,lamp:r.actors[1].mode,torch:r.game.torch,
    frame:r.count,left,right,live,projection:hash(s.draw.eyes),visit:record.store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,which!=='after'),b.live])};
}
export async function plates(op,dir,dest){
  const data=await recordings(dir),{checked,arc}=await certified(data);
  const measured=await measure(data,false,arc);
  const first=await pair(process.env.QUAY??'out/work/quay562'),prev=await oldEyes(first);
  eq(hash(prev),'1eba800da81ca113385daa4afee3f11d57c26d1c455b3f800b3a26c3613012ab');
  eq(first.before.store,data.before.store);
  const takes={...data,height:first.after},meter={before:measured,after:measured,height:prev};
  const {store,result}=data.after,{game,tree,manifest}=current,renderer=result.dark.v.card;
  assert(renderer.includes('SwiftShader'));
  for(const t of Object.values(takes))eq([t.result.light.v.card,t.result.dark.v.card],[renderer,renderer]);
  const receipt={game,tree,manifest,hz,renderer,store,baseline:data.before.store,original:installed.manifest,
    heightOnly:first.after.store,heightManifest:height.manifest,priorMeasure:hash(prev),
    control:hash(checked),measure:hash(measured)};
  return encode(op,dest,spec,receipt,q=>choose(takes,meter,renderer,q));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='labels')labels();else await plates(op,dir,dest);
}
