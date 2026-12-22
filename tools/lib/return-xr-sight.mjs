// R581. Keep the guard's field of view distinct from the Statue's.
// Independently reconstruct travel, hearing, exposure and both eyes.
import assert from 'node:assert/strict';
import {lstatSync,readFileSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {hash,hz,dt,rules,nav,sim} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {repeat} from './return-xr-live.mjs';
import {initial,near,named} from './return-xr-trace.mjs';
export {looking} from './sentry-xr-sight.mjs';

const eq=assert.deepEqual;
export function drawing(v,p){
  const omitted=repeat(p),sum={omitted:omitted.length,skipped:0,canvas:0,other:0,photos:0};
  const ids=new Set(omitted);
  eq(omitted,Array.from({length:910},(_,i)=>i+3).concat(
    Array.from({length:p.late?0:35},(_,i)=>i+p.cut)));
  eq(ids.size,omitted.length);
  function audit({draws:q},idle,id){
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[idle,!idle,idle,0],id);
    for(const k of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(q[k])&&q[k]>=0,id);sum[k]+=q[k];
    }
  }
  for(const [i,r] of v.log.entries())audit(r,ids.has(i),'packet '+i);
  for(const s of v.shots){
    assert(s.index>=p.cut);
    for(const f of s.frames){audit(f,false,s.label);sum.photos++;}
  }
  return sum;
}


// The night camera draws every third picture while the tablet is up.
// The middle diagnostic draw is due for a new feed on BOTH pages.
// On C4 all three images are equal. On C5 the last two show a new feed,
// not the one in the first draw. Verify those pixels without treating
// the change on the tablet as a direct view or a recovered comparison.
function checkPage(v,p,action,key,next,cam,count,calls,tris){
  const a=named(v,p,action),r=named(v,p,key),z=named(v,p,next);
  const s=v.shots.find(t=>t.index===r.i),k=r.game.steps;
  eq([p.mode,k,s.label,s.step,s.clock,s.parts,s.head],
    ['wait',cam===4?36266:36327,'step-'+k,k,r.clock,v.shots[0].parts,[[],[]]]);
  eq([r.phase,r.t,r.rays,r.climate.drawn,r.boardState.shown,r.actors[0].id,r.actors[0].mode],
    ['night',cam===4?604.25:605.25,[0,0],count,cam-1,'statue','patrol']);
  eq([r.climate.words.camera,r.climate.words.noPicture,r.climate.words.jobs],[cam,null,[]]);
  eq([r.count-a.count,rules.stage.feed.pictures,z.count-r.count],[1,3,4]);
  eq([a.recorder.feed.drawn,z.recorder.feed.drawn],[count,cam===4?10:11]);
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
       [r.count+i+1,r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],s.label);
    eq(f.draws.canvas,r.draws.canvas);
    eq([f.draws.other,f.feed.drawn,f.feed.calls,f.feed.triangles],
       [i===1?calls[1]:0,count+Number(i>0),calls[+!!i],tris[+!!i]],s.label);
    if(!i)eq(f.feed,r.recorder.feed);
  }
  eq(s.frames[1].feed,s.frames[2].feed);
  return {r,s};
}
async function officeFeed(v,p,dir){
  const court=checkPage(v,p,'screen-j11','check-court','switch-j11',4,8,[51,51],[158293,158293]);
  eq(new Set(court.s.frames.map(f=>f.image.rgb)).size,1,'C4 restored');
  const {r,s}=checkPage(v,p,'switch-j11','check-next','close-j11',5,10,[34,33],[47790,47354]);
  const files=new Map();
  for(const name of readdirSync(dir)){
    const path=join(dir,name);eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    files.set(name,readFileSync(path));
  }
  const n=v.eye,[before,masked,after]=await unpack(s,name=>{
    assert(name.startsWith(s.label));const bytes=files.get(name);assert(files.delete(name));return bytes;
  },n);
  assert(!before.equals(after)&&masked.equals(after),'C5 redraw reused the updated tablet');
  const regions=[0,1].map(e=>{
    const box=[n,n,-1,-1];let pixels=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      if(before[i]===after[i]&&before[i+1]===after[i+1]&&before[i+2]===after[i+2])continue;
      pixels++;box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
      box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
    }
    return {box,pixels};
  });
  eq(regions,[{box:[395,347,427,392],pixels:763},{box:[330,347,364,391],pixels:705}]);
  const photos=await examine({...v,shots:v.shots.filter(q=>q!==s)},dir,'statue',files);
  photos.splice(v.shots.indexOf(s),0,{label:s.label,phase:r.phase,body:r.game.phase,clock:r.clock,
    step:s.step,t:r.t,actor:r.actors[0].mode,words:r.lines,hidden:r.player.hidden,cut:r.veil.cut,
    black:false,eyes:null,rgb:s.frames[0].image.rgb,
    refresh:{regions,frames:s.frames.map(f=>f.image.rgb),offscreen:s.frames.map(f=>f.draws.other)}});
  return photos;
}

export async function inspectEyes(v,p,dir){
  const photos=p.late?await examine(v,dir,'statue'):await officeFeed(v,p,dir);
  for(const [i,f] of photos.entries()){
    const s=v.shots[i],r=v.log[s.index];
    assert(s.index>=p.cut);
    f.name=r.i===null?null:p.timeline[r.i].label;
    f.mode=f.actor;f.who='statue';
    if(r.phase!=='night')continue;
    const feed=[r.recorder.feed,...s.frames.map(a=>a.feed)];
    if(!r.game.tablet)for(const a of feed)eq(a,feed[0],f.name+' unchanged feed');
    else f.feed=feed.map(a=>a.drawn);
  }
  return photos;
}

// A head ray can hit a body behind glass or through the door. Count a
// warning only if the head touches a changed pixel AND enough of the
// 4 x 4 contrast cells pass in each separate eye, strictly before impact.
export function sight(v,p,photos){
  const hit=v.interruption,night=photos.filter(f=>f.phase==='night'),end=photos.filter(f=>f.phase==='caught');
  const rows=[],paired=[],single=[],projected=[],lunge=[];
  eq(night.map(f=>f.step),p.payload.marks);
  eq(photos.map(f=>f.label),v.shots.map(s=>s.label));
  const skipped=night.filter(f=>!f.eyes).map(f=>[f.step,!!f.refresh]);
  eq(skipped,hit?[]:[[36327,true]],'C5 is the only unscored night sample');
  for(const [i,f] of photos.entries()){
    eq([f.who,f.rgb,f.phase,f.step],['statue',v.shots[i].frames[0].image.rgb,v.log[v.shots[i].index].phase,v.shots[i].step]);
    if(!f.eyes){
      if(f.phase==='night'){
        eq([f.name,f.feed,f.refresh.offscreen],['check-next',[10,10,11,11],[0,33,0]]);
        eq(f.refresh.frames,v.shots[i].frames.map(a=>a.image.rgb));
        eq(f.refresh.regions.map(r=>r.pixels),[763,705]);
      }else assert(f.phase==='title'||f.phase==='caught'&&f.black);
      continue;
    }
    assert(!f.refresh);
    eq(f.eyes.map(e=>e.grid.eye),['left','right']);
    const pass=f.eyes.map(e=>{
      const {grid:g}=e;
      eq(g.clears,g.changed>=12&&g.meanDifference>=16,f.label+' contrast');
      assert(e.headStrong<=e.inside&&e.inside<=e.projected&&e.headStrong<=e.strong);
      return e.headStrong>0&&g.clears;
    });
    rows.push([f.label,...pass]);
    if(f.phase==='night'){
      if(hit)assert(f.step<hit.step);
      if(pass.every(Boolean))paired.push(f.step);
      else if(pass.some(Boolean))single.push(f.step);
      if(f.eyes.some(e=>e.projected))projected.push(f.step);
    }else lunge.push([f.catchStep,...pass]);
  }
  eq(end.filter(f=>f.black).map(f=>f.catchStep),hit?[85,120]:[]);
  eq(photos.filter(f=>f.phase==='title').map(f=>f.black),hit?[false,false]:[]);
  if(hit){
    eq([hit.step,hit.t,hit.catch.steps,night.at(-1).step],[32731,545.5,0,32730]);
    eq(end.map(s=>s.catchStep),[0,...p.after.filter(k=>k<3*hz)]);
    eq(projected,[32605,32641,32659,32671,32686,32701,32713,32716,32726,32730]);
    eq([paired,single],[[32701,32713,32716,32726],[]],'pre-contact samples');
    // A strong torso silhouette doesn't mean the head is on screen.
    // At the very last stride neither eye passes. Don't turn the
    // catch flash or a later frame into advance notice.
    eq(night.at(-1).eyes.map(e=>[e.headStrong,e.grid.changed]),[[3004,8],[2958,7]]);
    eq(lunge,[[0,true,true],[6,false,false],[18,false,false],[36,false,false],[72,true,true],[84,true,true]]);
  }else{
    eq([photos.length,end.length],[night.length,0]);
    eq([projected,paired,single],[[35296,35386,35494],[],[]]);
    eq(night.find(f=>f.name==='check-court').feed,[8,8,9,9]);
    eq(night.filter(f=>f.eyes?.some(e=>e.headStrong>0)),[],'no direct warning');
  }
  return {marked:night.length,rows,projected,paired,single,skipped,lunge,contact:hit?.step??null,
    before:hit?paired.map(k=>hit.step-k):[],pixels:hash(photos.map(f=>f.rgb))};
}

// Reconstruct each actor's partial edge from its recorded feet, not its
// target, since a new target can already have been chosen on this tick.
function link([id,,,n,[x,z]],t){
  const point=j=>[Math.fround(nav.x[j]),Math.fround(nav.y[j])];
  const [a,b]=point(n),dx=x-a,dz=z-b,match=[];
  if(!dx&&!dz)return [n,x,z,null];
  for(let i=nav.indptr[n];i<nav.indptr[n+1];i++){
    const m=nav.indices[i],[u,v]=point(m),sx=u-a,sz=v-b;
    const f=(sx*dx+sz*dz)/(sx*sx+sz*sz);
    if(f<=0||f>1||Math.hypot(dx-f*sx,dz-f*sz)>2**-44)continue;
    const w=Math.fround(nav.weights[i]);match.push([m,w,w*f]);
  }
  eq(match.length,1,id+' partial edge '+t);return [n,x,z,match[0]];
}
const closest=(a,key)=>a.length?a.reduce((x,y)=>x[key]<=y[key]?x:y):null;
const r2=x=>+x.toFixed(2);

// A hidden guard has the graph position of the sentry box through
// the last exit callback. At that instant only the hidden flag drops.
// Reconstruct each patrol twice: pre-move sight and post-move reach.
export function patrol(v,p){
  const {statue:S,catchR:R,music}=rules;
  eq([R,S.seeDark,S.seeLit,music,v.query.sound],[1,8,30,16,0]);
  const rows=[],steps=[],contacts=[],cues=[],lamps=[],screens=[],hunts=[],exposed=[];
  const warnings={statue:[],lamp:[],listener:[]},free=543.75+p.wait;
  let error=0,lastSeen=null;
  for(let i=initial;i<v.beats.length;i++){
    const b=v.beats[i],prev=v.beats[i-1],{t,guard,dist,mode,node,at,hidden,heard,sound}=b.witness;
    const id='senses '+t,covered=t<free,feet=guardAt(...guard,t<=free?10:-1);
    const [statue,lamp,listener]=b.track;
    eq([feet[0],hidden,b.sentry],[b.guardNode,covered?10:-1,[1,0]],id+' box');
    eq([statue[1],lamp[1],lamp[2],listener[1],listener[2]],[true,true,'patrol',true,'patrol'],id+' awake');
    eq([listener[2],listener[3],listener[4],listener[6]],[mode,node,at,heard],id+' Listener');
    const radii=b.track.map(a=>separation(link(a,t),feet));
    const diff=Math.max(Math.abs(radii[2].path-dist),Math.abs(radii[2].direct-b.direct),
      Math.abs(radii[0].path-b.recorder.range));
    near(diff,0,2**-37,id+' post-move');error=Math.max(diff,error);
    const musicNow=[],positions=[];
    for(const [j,a] of b.track.entries()){
      const who=a[0],d=radii[j],q=warnings[who];
      positions.push([who,a[2],r2(a[4][0]),r2(a[4][1]),r2(d.direct)]);
      if(d.path<=music){
        if(q.at(-1)?.[1]!==t-dt)q.push([t,t]);
        q.at(-1)[1]=t;musicNow.push({who,far:r2(d.path),within:music});
      }
    }
    eq(b.sounds.filter(s=>s.what==='creature').map(s=>[s.who,s.mode,s.x,s.z,s.far]),positions,id+' positions');
    eq(b.sounds.filter(s=>s.what==='music'),[{what:'music',near:musicNow}],id+' music');
    const other=b.sounds.filter(s=>!['creature','music','steps','heart','breath','clock'].includes(s.what));
    if(other.length)cues.push([t,other]);
    const pace=b.input.pace,emitted=b.sounds.filter(s=>s.what==='steps');
    eq(heard,130.5,id+' no new hearing');
    if(pace!=='still'){
      const reach=rules.listener.hearRun,range=separation(link(prev.track[2],t),feet).path;
      eq(pace,'run');assert(range>reach,id+' Listener range');
      eq(sound,[{node:b.guardNode,r:reach,loud:true,byPlayer:true,hide:-1,what:pace,self:true}]);
      eq(emitted,[{what:'steps',pace,x:r2(guard[0]),z:r2(guard[1]),wet:false}]);
      steps.push({t,pace,range,reach});
    }else eq(emitted,[],id+' no steps');
    const ml=prev.track[1],before=separation(link(ml,t),feet).direct;
    const light=!!sim.los(ml[3],feet[0]);
    if(light)lamps.push({t,d:before});
    if(b.input.tablet)screens.push(t);
    assert(covered||!light||before>(b.input.tablet?rules.lamp.seeTablet:rules.lamp.lampR),id+' lamp');
    const prior=prev.track[0],pre=separation(link(prior,t),feet),post=radii[0];
    eq([b.input.flash,b.input.sw,b.sensor.strobe,b.recorder.lit],[false,-1,false,false],id+' no beam');
    const moon=nav.moon[feet[0]]===1,line=!!sim.los(prior[3],feet[0]);
    if(moon)exposed.push(t);
    const limit=b.input.tablet||moon?S.seeLit:S.seeDark;
    const saw=!covered&&line&&pre.direct<=limit;
    eq(b.recorder.sees,saw,id+' detection');
    if(saw){
      if(lastSeen===null)hunts.push(t);
      lastSeen=feet[0];
    }
    if(lastSeen!==null)eq(statue[5],lastSeen,id+' memory');
    const caught=saw&&post.direct<=R&&post.path<=R+hiddenReach;
    eq(statue[2],saw?'chase':lastSeen===null?'patrol':'goto',id+' Statue');
    eq(statue[8],lastSeen!==null,id+' pursuit');
    eq(b.events.filter(e=>e.type==='hunt'),hunts.at(-1)===t?[{type:'hunt',who:'statue'}]:[],id+' hunt');
    eq(!!b.caught,caught,id+' catch');
    const item={t,mode:statue[2],pre:pre.direct,post:post.direct,path:post.path,line,limit,
      eye:Math.hypot(statue[4][0]-guard[0],statue[4][1]-guard[1]),covered,saw};
    rows.push(item);
    if(caught)contacts.push(item);
  }
  eq([hunts,contacts.map(q=>q.t)],p.late?[[544.5],[545.5]]:[[],[]]);
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night'||r.t===542)continue;
    const {mode,sees,lit}=r.actors[0],q=rows[r.t/dt-initial];
    eq([mode,sees,lit],[q.mode,q.saw,false],'reported sight '+r.t);
  }
  eq(cues.flatMap(([t,ss])=>ss.filter(s=>s.what==='catch hit').map(s=>[t,s.after])),p.late?[[545.5,.82]]:[]);
  return {trace:hash(rows),n:rows.length,warnings,footsteps:steps.length,step:closest(steps,'range'),error,
    screens,cues,hunts,exposed,contacts,chase:rows.filter(q=>q.saw),statue:closest(rows,'eye'),light:closest(lamps,'d')};
}
