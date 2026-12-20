// Read an R474 Listener visit without opening a new game or trusting a screenshot
// alone. Browser step counts, title keys, body inputs and rules are separate.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {inspectBuild,pins} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {sight} from './static-night-package.mjs';
import {wide,small,expected} from './report-route.mjs';
import {plain,hz,per,rules,map,cfg,routeSound} from './catch-routes.mjs';
import {again,next,stop,first,intro,base,seed,wake,hunt,cut,report,dark,
  samples,leadPhotos,photos,grid,commands} from './listener-restart-route.mjs';

const eq=assert.deepEqual,press=k=>[['keydown',true,false,k,true],['keyup',true,false,k,false]];
const transitions=n=>[['night',n,0],['caught',n,stop],['title',n,stop]];
function at(k,c){
  const i=grid.findIndex(([s])=>s===k);assert(i>=0);
  eq([c.steps,c.pictures],[k,i+3]);assert(Math.abs(c.alpha-.5)<1e-7);
}
async function production(pkg,r,key,id){
  const b=pins(pkg.summary.game),i=r.identity,q={mode:'live',tier:'quest',seed:id,sound:0};
  eq([r.key,r.query,r.size,r.errors,r.bad,r.commands],[key,q,wide,[],[],commands]);
  eq([i.game,i.served,i.manifest,i.files],[b.game,b.js,b.manifest,b.files]);
  assert(i.card&&i.version);eq(r.requests[0].url,'/?'+new URLSearchParams(q));
  const seen=new Set();
  for(const {key:k,url,method,rejected,n,type,hash,status} of r.requests){
    const f=pkg.files.get(k);assert(f,k);assert(!seen.has(k)||k===sight,k);seen.add(k);
    eq([method,rejected,n,type,hash,status],['GET',null,f.b.length,f.type,f.hash,200]);
    if(k!=='index.html')eq(url,'/'+k);
  }
  for(const k of ['index.html',b.asset])eq(r.requests.filter(x=>x.key===k).length,1);
  // These resources use the page seed even when the next night does not.
  const {makeTorchCookie}=await pkg.site.load('src/core/look.js');
  const {buildDust}=await pkg.site.load('src/world/dust.js');
  const {Random}=await pkg.site.load('src/core/random.js');
  const rng=new Random(id),cookie=makeTorchCookie(rng.fresh('torch lens'));
  const dust=buildDust(rng,cfg.tiers.quest.draw.dust,{x0:0,x1:map.W,z0:0,z1:map.H,h:4});
  const a=dust.geometry.attributes;
  eq(r.optics,{cookie:sha(cookie.image.data),dust:sha(a.position.array),wob:sha(a.wob.array)});
}
function night(v,prior,n){
  const id=prior?seed:next,from=prior?0:base,ref=prior?first:again;
  const steps=prior?intro.map(k=>k+stop):samples,shots=prior?leadPhotos.map(k=>k+stop):photos;
  const {frames,end,start}=v,{result:r}=end;
  eq([start.entry,start.armed],[{base:from,number:n,history:n-1},true]);
  eq([end.stopped,end.start,end.transitions],[true,id,transitions(n)]);
  eq([digest(plain(end.trace)),end.lights],[digest(ref.trace),ref.lights]);
  eq([end.trace.feet.length,end.trace.rows.length,end.lights.length],[stop,(stop-1)/per+1,ref.meta.batches]);
  eq(end.trace.rows.flatMap(row=>row[6]),[{type:'caught',who:'listener'}]);
  const cues=end.trace.rows.flatMap(row=>row[7]);
  eq(cues,end.trace.rows.at(-1)[7]);routeSound(cues,'listener');
  eq([r.night,r.seed,r.endT,r.caughtBy,r.reason,r.win,r.jobsFixed],
    [n,id,(stop-1)/hz,'listener','caught',false,0]);
  eq([r.line,r.clock],[expected(r).line,expected(r).clock]);
  eq([r.order,r.clock],[ref.meta.order,ref.meta.clock]);
  eq(frames.map(f=>f.offset),steps.map(k=>k-stop));
  for(const [j,k] of steps.entries()){
    const f=frames[j],o=k-stop,full=shots.includes(k),{width,height}=full?wide:small;
    const phase=o<0?'night':o<report?'caught':'title',black=o>=cut&&o<report;
    at(k+from,f.clock);
    eq([f.seed,f.night,f.phase,f.k,f.width,f.height,!!f.synced,f.body],
      [id,n,phase,from+k,width,height,full,Math.min(k,stop)]);
    eq([f.screen.black,f.screen.hidden,f.screen.title,f.screen.starts.key],
      [Number(black),0,phase==='title',o>report]);
    eq(f.t,Math.floor((Math.min(k,stop)-1)/per)*rules.dt);
    if(phase==='caught')eq(f.caught.who,'listener');else eq(f.caught,null);
    eq(f.roll,f.neck[2]);eq(f.neck[3],'XYZ');
    eq(f.hinges.length,3);
    for(const a of [f.neck,...f.hinges])assert(a.length===4&&a[3]==='XYZ'&&a.slice(0,3).every(Number.isFinite));
    assert(Math.abs(f.env.dust-(f.k+.5)/hz)<1e-7);
    eq(f.env.on,Number(f.env.torch[2]));
    eq(f.visible,k>=wake&&phase!=='title');
    eq(f.draws.length,9);
    for(const mat of f.draws)assert(mat===null||mat.length===16&&mat.every(Number.isFinite));
    if(!f.visible)assert(f.draws.every(v=>v===null));
    if(phase==='title')eq([f.screen.last,f.pose],[r.line,null]);
    else {
      eq(f.pose.shown,f.visible);eq(f.pose.beam,f.env.torch[2]);
      eq(f.pose.calls,Number(!!f.draws[1]));
      if(f.pose.calls)eq(f.pose.head,f.draws[1].slice(12,15));
      if(o===0||o>0&&o<cut)eq(f.pose.beam,true);
    }
    if(phase!=='night')continue;
    const {actor,player,facts:t}=f.game,beam=prior||!dark(k);
    const mode=k<hunt?(k<wake?'dormant':'patrol'):'hunt';
    eq([actor.id,actor.mode,actor.awake,player.hidden,player.tablet,player.crouch],
      ['listener',mode,k>=wake,null,false,false]);
    eq([t[0],t[1],t[2],t[3],t[5],t[6],t[14],f.pose.beam],
      [k,f.t,k>=wake,mode,beam,player.flashlight,actor.heard,beam]);
    const row=ref.lights[Math.floor((k-1)/per)].facts;
    eq(t.slice(7),row.slice(7));eq(t[4],row[4]);
    eq([player.x,player.z,player.eye],ref.positions[k-1]);
    if(k>=wake-1)eq([player.room,t[7]],['storage',false]);
  }
  return r;
}
export async function readVisit(pkg,shelf,key){
  assert(['restart','fresh'].includes(key));
  const dir=join(shelf,key),bytes=read(join(dir,'visit.json.gz')),r=JSON.parse(gunzipSync(bytes));
  const restart=key==='restart',id=restart?seed:next,n=restart?2:1,h=r.history;
  await production(pkg,r,key,id);
  eq(h.keys,restart?[...press(0),...press(base)]:press(base));eq(h.ticks,grid);
  at(base+samples.at(-1),h.clock);
  eq(h.transitions,[['title',0,0],...restart?transitions(1):[],...transitions(n)]);
  eq(h.seams.map(x=>x.slice(0,2)),h.transitions.map(x=>x.slice(0,2)));
  eq(h.seams[0][2],0);
  const results=[];
  if(restart){
    eq([r.prior.start.clock,r.prior.start.last,r.prior.start.roll],[{steps:0,pictures:2,alpha:0},'',0]);
    results.push(night(r.prior,true,1));
    eq(r.start.roll,r.prior.frames.at(-1).roll);
  }else {eq(r.prior,null);eq(r.start.roll,0);}
  eq(r.start.last,results[0]?.line??'');at(base,r.start.clock);
  results.push(night(r,false,n));eq(results,h.nights);
  const names=[...restart?leadPhotos.map(k=>'prior'+k):[],...photos.map(k=>'step'+k)];
  eq(r.photos.map(p=>p.name),names);
  eq(readdirSync(dir).sort(),['visit.json.gz',...names.map(k=>k+'.webp')].sort());
  const images={};
  for(const p of r.photos){
    const buf=read(join(dir,p.name+'.webp')),im=sharp(buf),m=await im.metadata();
    eq([p.size,p.crop,p.length,p.stored],[wide,null,buf.length,sha(buf)]);
    eq([m.format,m.width,m.height],['webp',wide.width,wide.height]);
    const rgb=await im.removeAlpha().raw().toBuffer(),hash=sha(rgb);
    eq([p.full,p.rgb],[hash,hash]);eq(rgb.every(x=>x===0),['prior'+cut,'step'+(stop+cut)].includes(p.name));
    images[p.name]=rgb;
  }
  const record={archive:sha(bytes),requests:r.requests.length,first:restart?digest(r.prior.end):null,
    trace:digest(r.end.trace),rules:digest(r.end.lights),steps:r.end.trace.feet.length,batches:r.end.lights.length,
    transitions:h.transitions,presses:h.keys.length/2,pictures:h.clock.pictures,seams:h.seams,
    screens:Object.fromEntries(r.photos.map(p=>[p.name,p.full])),optics:r.optics};
  return {r,images,record};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [game,shelf,...keys]=process.argv.slice(2),pkg=inspectBuild(game);
  for(const key of keys.length?keys:['restart','fresh']){
    const {record:v}=await readVisit(pkg,shelf,key);
    console.log('VISIT VERIFIED',key,v.archive,v.requests,v.steps,v.batches,v.pictures,Object.keys(v.screens).length,digest(v));
  }
  pkg.site.clean();
}
