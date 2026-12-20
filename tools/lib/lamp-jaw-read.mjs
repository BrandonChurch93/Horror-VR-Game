// Read a saved R447 walk, including the ordinary movement, night ending,
// actual per-eye submissions and lossless native captures.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {inspectBuild,pins} from './comfort-release.mjs';
import {sight} from './static-night-package.mjs';
import {per,hz,keySteps,plain} from './catch-routes.mjs';
import * as lamp from './lamp-jaw-route.mjs';
import {wide,expected} from './report-route.mjs';
import {digest,sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const eq=assert.deepEqual;
const {modes}=lamp;

export function traffic(r,key,pkg,seed=lamp.seed){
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

function sticks(r,wait,{meta,trace}){
  const {entry,end,device,p}=r,{rows,feed}=end;
  const {arrive,at,stop,sprint}=p;
  eq(device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq([entry.arrive,entry.torch],[arrive,true]);
  eq(end.changes,['title','night','caught','title']);
  assert(Math.hypot(entry.stand[0]-at[0],entry.stand[1]-at[1])<.001);
  eq(rows.length,meta.batches);
  for(const [j,row] of rows.entries()){
    const [k,t,id,awake,mode,pos,events,sounds,x,z,torch]=row;
    const foot=trace.feet[k],beat=trace.rows[j];
    eq([k,t,id,awake,mode],[j*per,...beat.slice(1,5)]);
    assert(Math.hypot(x-foot[1],z-foot[2])<.001,'stick route at '+k);
    assert(Math.hypot(pos[0]-beat[5][0],pos[1]-beat[5][1])<.001,'actor route at '+k);
    eq([events,sounds],[beat[6],beat[7]]);
    if(k>0)eq(torch,true);
  }
  eq(feed.slice(0,3).map(f=>[f.n,f.down,f.phase]),[[0,false,'title'],[wait,false,'title'],[0,true,'night']]);
  let steps=0;
  for(const [j,v] of feed.entries()){
    const start=steps-wait;
    assert(Number.isInteger(v.n)&&v.n>=0&&v.n<=hz);steps+=v.n;
    eq(v.steps,steps);if(j)eq(v.pic,feed[j-1].pic+1);
    if(j<3)continue;
    const run=sprint&&start>=sprint.from&&start<sprint.to;
    const move=run?sprint:p.moves.find(m=>start>=m.from&&start<m.to);
    if(sprint){
      eq(v.click,run);
      if(run)eq(v.pace,'run');
      else assert(start>=sprint.to||start+v.n<=sprint.from);
    }
    if(move)assert(start+v.n<=move.to);
    eq(v.axes,move?.axes??[0,0]);eq(v.down,false);
    const expectedSteps=Math.min(steps-wait,stop);
    eq(v.body,expectedSteps);
    const xy=trace.feet[Math.min(expectedSteps,trace.feet.length-1)];
    assert(Math.hypot(v.x-xy[1],v.z-xy[2])<.001,'stick endpoint at '+expectedSteps);
  }
  eq(steps,wait+stop+keySteps.return);
  if(sprint)eq(feed.filter(f=>f.click).reduce((a,f)=>a+f.n,0),sprint.to-sprint.from);
}

function walk(r,xr,cut,route){
  const {p:pathPlan,meta,trace,seed,schedule,hit}=route,{stop,sprint}=pathPlan;
  const {end,frames}=r,wait=xr?XR.words.startAfter*hz:0;
  eq(r.p,pathPlan);
  if(xr)sticks(r,wait,route);
  else{
    eq([r.entry,r.device,end.start,end.stopped],[{base:0,number:1,history:0},null,seed,true]);
    eq(end.transitions,[['night',1,0],['caught',1,stop],['title',1,stop]]);
    eq(plain(end.trace),trace);
  }
  const {result:v}=end;
  eq([v.night,v.seed,v.reason,v.caughtBy,v.endT,v.jobsFixed,v.win,v.line],
    [1,seed,'caught',meta.who,meta.caught,0,false,expected(v).line]);
  eq(frames.map(f=>f.offset),schedule(xr).offsets);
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
      const items=r.parts.geometry;
      const head=items.findIndex(o=>o.type==='SphereGeometry'&&o.position.length===221*3);
      const mouth=items.findIndex(o=>o.color===(sprint?'3a1012':'8f8a86'));
      assert(head>=0&&mouth>=0&&head!==mouth);
      eq(c.draws.length,items.length);
      assert(c.draws.every(n=>Number.isInteger(n)&&n>=0));
      // The initial walk may batch additional low-resolution draws.
      if(k>=0&&k!==0)assert(c.draws[head]<=1&&c.draws[mouth]<=1);
      if(k>=hit){eq([c.draws[head],c.draws[mouth]],[1,1]);}
      assert(c.near>0&&Number.isFinite(c.minDepth));
      if(k>=hit)assert(c.minDepth>c.near&&!c.clipped);
    }
  }
}

export async function visit(pkg,dir,key,route=lamp){
  const {schedule,seed,hit,meta,p:{stop}}=route;
  assert(modes.includes(key));
  const path=join(dir,key),bin=read(join(path,'visit.json.gz')),r=JSON.parse(gunzipSync(bin));
  const xr=key==='stereo',cut=keySteps.cut+Number(xr);
  traffic(r,key,pkg,seed);walk(r,xr,cut,route);
  const {shots}=schedule(xr);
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
    console.log('LAMP VISIT',key,info.archive,info.offsets,info.requests,digest(info));
  }
  pkg.site.clean();
}
