// Re-read an R461 visit without starting another game. A plot of the
// hand bones is not evidence that those hands appeared in either eye.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {inspectBuild,pins} from './comfort-release.mjs';
import {sight} from './static-night-package.mjs';
import {reference,per,hz,keySteps,plain} from './catch-routes.mjs';
import {contact} from './catch-review.mjs';
import {seed,wide,route,expected} from './report-route.mjs';
import {digest,sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const eq=assert.deepEqual;
export const modes=['flat','desktop','stereo'];
export const hit=contact('statue'); // QA 12 selects the picture three steps after the rounded sound cue
const {meta,trace}=reference(seed);
const {plan:{off,arrive},body:stop}=meta;
eq([seed,arrive,off,stop,hit,meta.caught,meta.batches,meta.room,meta.who],[5,378,3240,3376,53,56.25,226,'sculpture','statue']);

function traffic(r,key,pkg){
  const {game}=pkg.summary,b=pins(game),i=r.identity;
  const xr=key==='stereo',size=xr?{width:1280,height:640}:wide;
  const query={mode:'live',tier:key==='desktop'?'desktop':'quest',seed,sound:0,...(xr?{xrlight:'right'}:{})};
  eq([r.key,r.query,r.size,r.errors,r.bad],[key,query,size,[],[]]);
  eq([i.game,i.served,i.manifest,i.files],[game,b.js,b.manifest,b.files]);
  assert(i.version&&i.card);
  eq(r.requests[0].url,'/?'+new URLSearchParams(query));
  for(const k of ['index.html',b.asset])eq(r.requests.filter(v=>v.key===k).length,1);
  const seen=new Set();
  for(const {key:k,url,method,rejected,n,type,hash,status} of r.requests){
    const f=pkg.files.get(k);assert(f,k);assert(!seen.has(k)||k===sight,k);seen.add(k);
    eq([method,rejected,n,type,hash,status],['GET',null,f.b.length,f.type,f.hash,200]);
    if(k!=='index.html')eq(url,'/'+k);
  }
}

function sticks(r,wait){
  const {entry,end,device,p}=r,{rows,feed}=end;
  eq(device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq([entry.arrive,entry.off],[arrive,off]);
  assert(Math.hypot(entry.stand[0]-13.9,entry.stand[1]-33.9)<.001);
  eq(rows.length,meta.batches);
  for(const [j,row] of rows.entries()){
    const [k,t,x,z,,,torch,awake,,,,events,sounds]=row;
    const foot=trace.feet[k],beat=trace.rows[j];
    eq([k,t,awake],[j*per,beat[1],beat[3]]);
    assert(Math.hypot(x-foot[1],z-foot[2])<.001,'stick route at '+k);
    eq(events,beat[6]);eq(sounds,beat[7].filter(v=>v.what==='scream'));
    if(k>0&&k!==off)eq(torch,k<off);
  }
  eq(feed.slice(0,3).map(f=>[f.n,f.down,f.phase]),[[0,false,'title'],[wait,false,'title'],[0,true,'night']]);
  let steps=0;
  for(const [j,v] of feed.entries()){
    const start=steps-wait;
    assert(Number.isInteger(v.n)&&v.n>=0&&v.n<=hz);steps+=v.n;
    eq(v.steps,steps);if(j)eq(v.pic,feed[j-1].pic+1);
    if(j<3)continue;
    const move=p.moves.find(m=>start>=m.from&&start<m.to);
    if(move)assert(start+v.n<=move.to);
    eq(v.axes,!move?[0,0]:move.code==='KeyD'?[1,0]:[0,-1]);
    eq(v.down,start>=off);
  }
  eq(steps,wait+stop+keySteps.return);
}

function walk(r,xr,cut){
  const {end,frames}=r,wait=xr?XR.words.startAfter*hz:0;
  eq(r.p,{seed,moves:route('edge').moves,off,arrive,stop});
  if(xr)sticks(r,wait);
  else{
    eq([r.entry,r.device,end.start,end.stopped],[{base:0,number:1,history:0},null,seed,true]);
    eq(end.transitions,[['night',1,0],['caught',1,stop],['title',1,stop]]);
    eq(plain(end.trace),trace);
  }
  const {result:v}=end;
  eq([v.night,v.seed,v.reason,v.caughtBy,v.endT,v.jobsFixed,v.win,v.line],
    [1,seed,'caught',meta.who,meta.caught,0,false,expected(v).line]);
  eq(frames.map(f=>f.offset),[-per,-1,...Array.from({length:cut+1},(_,k)=>k),keySteps.return-1,keySteps.return]);
  for(const f of frames){
    const k=f.offset,phase=k<0?'night':k<keySteps.return?'caught':'title';
    eq([f.steps,f.seed,f.phase],[stop+wait+k,seed,phase]);
    assert(Math.abs(f.alpha-(xr?0:.5))<1e-7);
    eq(f.black,Number(k>=cut&&phase==='caught'));
    eq(!!f.pose,k<cut);
    if(phase==='caught')eq([f.body,f.t,f.caught.who],[stop,meta.caught,meta.who]);
    if(k<0)eq(f.body,stop+k);
    if(!f.pose)continue;
    eq(f.pose.lenses.length,xr?2:1);
    const photo=r.photos.some(s=>s.name==='step'+k);
    for(const [eye,c] of f.pose.lenses.entries()){
      eq(c.viewport,xr?[eye*640,0,640,640]:photo?[0,0,1280,720]:[0,0,320,180]);
      assert(c.draws>0);if(k>=0)eq(c.draws,1);
      assert(c.near>0&&c.minDepth>c.near&&!c.clipped);
    }
  }
}

export async function visit(pkg,dir,key){
  assert(modes.includes(key));
  const path=join(dir,key),bin=read(join(path,'visit.json.gz')),r=JSON.parse(gunzipSync(bin));
  const xr=key==='stereo',cut=keySteps.cut+Number(xr);
  traffic(r,key,pkg);walk(r,xr,cut);
  const shots=[-per,0,16,24,33,42,hit,83,cut];
  eq(r.photos.map(p=>p.name),shots.map(k=>'step'+k));
  eq(readdirSync(path).sort(),['visit.json.gz',...r.photos.map(p=>p.name+'.webp')].sort());
  const pictures=new Map();
  for(const [j,p] of r.photos.entries()){
    const k=shots[j],data=read(join(path,p.name+'.webp')),im=sharp(data),m=await im.metadata();
    eq([p.size,p.crop,p.length,p.stored],[r.size,null,data.length,sha(data)]);
    eq([m.format,m.width,m.height],['webp',r.size.width,r.size.height]);
    const rgb=await im.removeAlpha().raw().toBuffer(),hash=sha(rgb);
    eq([p.full,p.rgb],[hash,hash]);
    eq(rgb.every(v=>v===0),k===cut);
    if(xr)eq([0,1].map(i=>gl(rgb,m.height,i)),r.frames.find(f=>f.offset===k).gl);
    pictures.set(k,rgb);
  }
  const info={key,cut,archive:sha(bin),identity:r.identity,path:digest(r.p),end:digest(r.end),
    requests:r.requests.length,pictures:r.photos.map(p=>p.full),steps:stop,batches:meta.batches,hit,
    offsets:r.frames.filter(v=>v.pose&&v.offset>=0).length,graph:digest(r.parts)};
  return {r,pictures,info};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [game,dir,...keys]=process.argv.slice(2),pkg=inspectBuild(game);
  for(const key of keys.length?keys:modes){
    const {info}=await visit(pkg,dir,key);
    console.log('REACH VISIT',key,info.archive,info.offsets,info.requests,digest(info));
  }
  pkg.site.clean();
}
