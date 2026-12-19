// Verify saved R474 nights offline. The page's clock, inputs, displayed
// steps, camera, actual report and visible cut are independent witnesses.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {inspectBuild,pins} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {sight} from './static-night-package.mjs';
import {wide,expected,seed} from './report-route.mjs';
import {plain,hz,per,rules,map,cfg,keySteps,routeSound} from './catch-routes.mjs';
import {again,next,stop,first,intro,base,marks,samples,leadPhotos,photos,ticks,follow,commands} from './statue-restart-route.mjs';

const eq=assert.deepEqual,cut=keySteps.cut,report=keySteps.return;
const press=k=>[['keydown',true,false,k,true],['keyup',true,false,k,false]];
const small={width:wide.width/4,height:wide.height/4};
const transitions=(n,k)=>[['night',n,0],['caught',n,k],['title',n,k]];
const grid=[...ticks,...follow.map(([k,full])=>[k+base,full])];
const page=k=>{const i=grid.findIndex(([s])=>s===k);assert(i>=0);return i+3;};
const now=(k,c)=>{eq([c.steps,c.pictures],[k,page(k)]);assert(Math.abs(c.alpha-.5)<1e-7);};
function checkTraffic(pkg,r,key,id){
  const b=pins(pkg.summary.game),i=r.identity,q={mode:'live',tier:'quest',seed:id,sound:0};
  eq([r.key,r.query,r.size,r.errors,r.bad,r.commands],[key,q,wide,[],[],commands]);
  eq([i.game,i.served,i.manifest,i.files],[b.game,b.js,b.manifest,b.files]);assert(i.card&&i.version);
  eq(r.requests[0].url,'/?'+new URLSearchParams(q));
  const seen=new Set();
  for(const {key:k,url,method,rejected,n,type,hash,status} of r.requests){
    const f=pkg.files.get(k);assert(f,k);assert(!seen.has(k)||k===sight,k);seen.add(k);
    eq([method,rejected,n,type,hash,status],['GET',null,f.b.length,f.type,f.hash,200]);
    if(k!=='index.html')eq(url,'/'+k);
  }
  for(const k of ['index.html',b.asset])eq(r.requests.filter(x=>x.key===k).length,1);
}
async function optics(pkg,id){
  const {makeTorchCookie}=await pkg.site.load('src/core/look.js');
  const {buildDust}=await pkg.site.load('src/world/dust.js');
  const {Random}=await pkg.site.load('src/core/random.js');
  const rng=new Random(id),cookie=makeTorchCookie(rng.fresh('torch lens'));
  const dust=buildDust(rng,cfg.tiers.quest.draw.dust,{x0:0,x1:map.W,z0:0,z1:map.H,h:4});
  const attrs=dust.geometry.attributes;
  return {cookie:sha(cookie.image.data),dust:sha(attrs.position.array),wob:sha(attrs.wob.array)};
}
function night(r,previous,n){
  const id=previous?seed:next,limit=previous?stop:marks.loss,from=previous?0:base;
  const ref=previous?first:again,steps=previous?intro.map(k=>k+stop):samples;
  const shots=previous?leadPhotos.map(k=>k+stop):photos;
  const {frames,end}=r,{result}=end;
  eq([end.stopped,end.start,end.transitions],[true,id,transitions(n,limit)]);
  eq(digest(plain(end.trace)),digest(ref.trace));
  eq([end.trace.feet.length,end.trace.rows.length,end.lights.length],[limit,(limit-1)/per+1,(limit-1)/per+1]);
  eq(end.trace.rows.flatMap(row=>row[6]),[{type:'caught',who:'statue'}]);
  const cues=end.trace.rows.flatMap(row=>row[7]);
  eq(cues,end.trace.rows.at(-1)[7]);routeSound(cues,'statue');
  if(!previous)eq(digest(end.lights),digest(again.lights));
  eq([result.night,result.seed,result.endT,result.caughtBy,result.reason,result.win,result.jobsFixed],
    [n,id,(limit-1)/hz,'statue','caught',false,0]);
  eq([result.line,result.clock],[expected(result).line,expected(result).clock]);
  eq(frames.map(f=>f.offset),steps.map(k=>k-limit));
  for(const [j,k] of steps.entries()){
    const f=frames[j],offset=k-limit,full=shots.includes(k),{width,height}=full?wide:small;
    const phase=offset<0?'night':offset<report?'caught':'title';
    now(k+from,f.clock);
    eq([f.seed,f.night,f.phase,f.k,f.width,f.height,!!f.synced,f.body],
      [id,n,phase,from+k,width,height,full,Math.min(k,limit)]);
    eq([f.screen.black,f.screen.hidden,f.screen.title,f.screen.starts.key],
      [Number(offset>=cut&&offset<report),0,phase==='title',offset>report]);
    eq(f.t,Math.floor((Math.min(k,limit)-1)/per)*rules.dt);
    if(phase==='caught')eq(f.caught.who,'statue');
    else eq(f.caught,null);
    if(phase==='title'){eq(f.screen.last,result.line);eq(f.pose,null);}
    else{
      assert(f.pose.shown);
      if(offset<cut&&(full||previous&&offset>=0)){
        eq([f.pose.calls,f.pose.clipped],[1,0]);assert(f.pose.minDepth>f.pose.near);
      }
    }
    if(previous)continue;
    assert(Math.abs(f.env.dust-(f.k+.5)/hz)<1e-7);
    eq(f.env.dustOn,Number(f.env.flash[2]));
    if(phase!=='night')continue;
    const {actor,player,facts}=f.game;
    eq([facts[0],facts[1],facts[2],facts[6],facts[7],facts[8]],
      [k,f.t,k>=marks.wake,k>=marks.held&&k<marks.run,false,f.pose.beam]);
    eq([actor.id,actor.awake,actor.lit,player.hidden,player.tablet,f.env.flash[2]],
      ['statue',facts[2],facts[6],null,false,f.pose.beam]);
    if(k>=marks.aim){
      eq([player.x,player.z,player.room,f.pose.calls,f.corners.length],[13.9,33.9,'sculpture',1,96]);
      eq(f.pose.beam,k!==marks.dark&&k<=marks.off);
      if(k>=marks.ready)eq(facts[5],k!==marks.dark&&k<marks.run);
    }
  }
  return result;
}
export async function loadVisit(pkg,shelf,key){
  assert(['restart','fresh'].includes(key));
  const dir=join(shelf,key),bytes=read(join(dir,'visit.json.gz')),r=JSON.parse(gunzipSync(bytes));
  const restart=key==='restart',id=restart?seed:next,n=restart?2:1;
  checkTraffic(pkg,r,key,id);eq(r.optics,await optics(pkg,id));
  eq(r.history.keys,restart?[...press(0),...press(base)]:press(base));
  eq(r.history.ticks,grid);now(base+samples.at(-1),r.history.clock);
  eq(r.history.transitions,[['title',0,0],...restart?transitions(1,stop):[],...transitions(n,marks.loss)]);
  const results=[];
  if(restart){
    eq(r.prior.start,{entry:{base:0,number:1,history:0},clock:{steps:0,pictures:2,alpha:0},last:'',armed:true});
    results.push(night(r.prior,true,1));
  }else eq(r.prior,null);
  eq([r.entry.armed,r.entry.entry,r.entry.last],[true,{base,number:n,history:n-1},results[0]?.line??'']);
  now(base,r.entry.clock);results.push(night(r,false,n));eq(results,r.history.nights);
  const names=[...restart?leadPhotos.map(k=>'prior'+k):[],...photos.map(k=>'step'+k)];
  eq(r.photos.map(p=>p.name),names);
  eq(readdirSync(dir).sort(),['visit.json.gz',...names.map(k=>k+'.webp')].sort());
  const images={};
  for(const p of r.photos){
    const buf=read(join(dir,p.name+'.webp')),im=sharp(buf),m=await im.metadata();
    eq([p.size,p.crop,p.length,p.stored],[wide,null,buf.length,sha(buf)]);
    eq([m.format,m.width,m.height],['webp',wide.width,wide.height]);
    const rgb=await im.removeAlpha().raw().toBuffer(),hash=sha(rgb);
    eq([p.full,p.rgb],[hash,hash]);eq(rgb.every(x=>x===0),['prior'+cut,'step'+(marks.loss+cut)].includes(p.name));
    images[p.name]=rgb;
  }
  const record={archive:sha(bytes),requests:r.requests.length,first:restart?digest(r.prior.end):null,
    trace:digest(r.end.trace),rules:digest(r.end.lights),steps:r.end.trace.feet.length,batches:r.end.lights.length,
    transitions:r.history.transitions,presses:r.history.keys.length/2,pictures:r.history.clock.pictures,
    screens:Object.fromEntries(r.photos.map(p=>[p.name,p.full])),optics:r.optics};
  return {r,images,record};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [game,shelf,...keys]=process.argv.slice(2),pkg=inspectBuild(game);
  for(const key of keys.length?keys:['restart','fresh']){
    const {record:v}=await loadVisit(pkg,shelf,key);
    console.log('NIGHT VERIFIED',key,v.archive,v.requests,v.steps,v.batches,v.pictures,Object.keys(v.screens).length,digest(v));
  }
  pkg.site.clean();
}
