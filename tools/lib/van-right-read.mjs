// R494. Reopen the CLOSED observations and stereo pictures. No browser.
// node tools/lib/van-right-read.mjs GAME DIRECTORY right-old|right-new
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {inspectBuild} from './comfort-release.mjs';
import {assets,packets,events} from './van-xr-read.mjs';
import {driver} from './van-xr-live.mjs';
import {reachRead} from './van-xr-pair.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {right,versions,controlFiles,changed,search,samples} from './van-right-route.mjs';
import {hash,sha,hz,per} from './listener-walk.mjs';

const eq=assert.deepEqual;
const get=(dir,k)=>{
  const p=join(dir,k+'.json.gz');eq(realpathSync(p),resolve(p));assert(lstatSync(p).isFile());
  const b=read(p);
  return {sha:sha(b),data:JSON.parse(gunzipSync(b))};
};
export function load(dir,mode){
  const original=get(dir,'observations'),saved=get(dir,'visit'),v=saved.data;
  const route=right(mode),expected=versions[mode];
  // At capture time the recorder destructures frames out of each shot
  // and appends the URL-free list last, after head and parts. Reproduce
  // that ordering for the byte check as well as comparing all values.
  const shots=v.shots.map(({frames,...s})=>({...s,frames:frames.map(({image,...r})=>r)}));
  eq({...v,shots},original.data,'metadata changed during compression');
  eq(hash({...v,shots}),hash(original.data),'closed observations disagree');
  eq([v.mode,v.tape,v.commands,v.script,v.iwer],[mode,route.tape,route.commands,expected.js,driver]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  assert(v.card&&v.version);eq(v.stop,null);
  return {v,dir,mode,route,expected,record:saved.sha,observations:original.sha};
}
export async function inspect(game,dir,mode){
  const item=load(dir,mode),{v,route,expected}=item;
  const pkg=inspectBuild(game);
  try{
    eq([pkg.summary,v.summary.game],[v.summary,expected.game]);
    const wanted=mode==='right-new'?changed:controlFiles;
    for(const [name,id] of Object.entries(wanted))eq(sha(pkg.site.read(name)),id,name);
    const network=assets(v,pkg),timing=packets(v,route),path=events(v),reach=reachRead(v,route);
    const photos=await examine(v,dir);
    return {...item,network,timing,path,reach,photos};
  }finally{pkg.site.clean();}
}
export async function images(item,step){
  const s=item.v.shots.find(t=>t.label==='step-'+step);
  assert(s&&s.step===step);eq(s.frames.map(f=>f.mask),[false,true,false]);
  const raw=await unpack(s,k=>read(join(item.dir,k)),item.v.eye);
  assert(raw[0].equals(raw[2]),'restoration '+step);
  return raw;
}
export const at=(item,k)=>{
  const r=item.v.log.find(r=>r.game.steps===k&&r.i!==null);assert(r,'no step '+k);return r;
};
export const view=(item,k)=>{
  const p=item.photos.find(p=>p.label==='step-'+k);assert(p&&p.step===k,'no view '+k);return p;
};
export function row(p){
  const {step,t,actor,black,eyes}=p;
  return {step,t,actor,black,diff:eyes.map(e=>e.changed),strong:eyes.map(e=>e.strong),
    projected:eyes.map(e=>e.projected),inside:eyes.map(e=>e.inside),squares:eyes.map(e=>e.grid.changed),
    contrast:eyes.map(e=>e.grid.meanDifference),clears:eyes.map(e=>e.grid.clears)};
}
// Count samples, NOT seconds of visibility. These are not continuous frames.
export function bands(rows){
  const spread=fn=>{
    const groups=[];
    for(const p of rows)if(fn(p)){
      const g=groups.at(-1);
      if(g&&g.end+per/hz===p.t){g.end=p.t;g.n++;}
      else groups.push({first:p.t,end:p.t,n:1});
    }
    return {n:groups.reduce((n,g)=>n+g.n,0),groups};
  };
  const nz=x=>x>0;
  return {total:rows.length,any:spread(p=>p.diff.some(nz)),both:spread(p=>p.diff.every(nz)),
    overHead:spread(p=>p.inside.every(nz)),bothContrast:spread(p=>p.clears.every(Boolean)),
    oneContrast:spread(p=>p.clears[0]!==p.clears[1])};
}
export function detail(item){
  const {v,mode,network,timing,path,photos,reach,record,observations}=item;
  const byTime=photos.filter(p=>search.includes(p.step)&&p.phase==='night').map(row);
  const checkpoints=[3477,3537,3552,3567,3582,4167,4182,4335,4365,4380,4395,4425,4440,
    4470,4495,4500,4501,4515,4516,4545,4560,4561,4570,4579,4590];
  const poses=v.log.filter(r=>r.i!==null&&checkpoints.includes(r.game.steps)).map(r=>({
    k:r.game.steps,t:r.t,phase:r.game.phase,hidden:r.player?.hidden,listener:r.actors?.[2]?.mode,
    xyz:[r.head.x,r.head.y,r.head.z],angles:[r.head.yaw,r.head.pitch],spot:r.hide.on,
    board:r.board?.wall,whole:r.inside?.map(x=>x.whole),lean:r.fit.body.lean,floor:r.fit.floor,
    lowest:r.fit.lowest,hand:r.hand,near:r.near,grip:r.controls.left.buttons[1],
    pulses:r.pulses,veil:r.veil,black:photos.find(p=>p.step===r.game.steps)?.black
  }));
  return {mode,record,observations,network,timing,reach,version:v.version,card:v.card,
    commands:v.commands,summary:v.summary,rules:hash(v.beats),events:path.signature,
    input:v.beats.filter(b=>b.input.hide===1||b.input.leave).map(b=>[b.step,b.witness.t,b.input.hide,b.input.leave]),
    search:bands(byTime),matches:byTime.filter(p=>samples.includes(p.step)),byTime,poses,
    final:[v.final.phase,v.final.t,v.final.result],photos:hash(photos)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,5);console.log(JSON.stringify(detail(await inspect(...process.argv.slice(2)))));
}
