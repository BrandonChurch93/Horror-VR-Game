// R582. Keep the guard's field of view distinct from the Statue's.
// Independently reconstruct travel, hearing, exposure and both eyes.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {hash,hz,dt,per,rules,nav,sim} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {examine} from './van-xr-pixels.mjs';
import {repeat} from './vigil-xr-live.mjs';
import {initial,near} from './vigil-xr-trace.mjs';
export {looking} from './sentry-xr-sight.mjs';

const eq=assert.deepEqual;
export function drawing(v,p){
  const omitted=repeat(p),sum={omitted:omitted.length,skipped:0,canvas:0,other:0,photos:0};
  const ids=new Set(omitted);
  const keep=p.payload.marks,first=p.cut-4;
  // Do not allow dropped pictures at the boundary, through the hand
  // action, at a measured patrol position, at dawn or at the title.
  eq(omitted.slice(0,first),Array.from({length:first},(_,i)=>i+3));
  const fixed=p.mode==='stay',stop=fixed?v.interruption.i:p.timeline.find(t=>t.label==='last-look').i;
  const watch=fixed?p.cut-1:p.timeline.find(t=>t.label==='look-out').i;
  const still=i=>p.rows[i].head.slice(3).every((x,j)=>x===+(j===3));
  eq(omitted.slice(first),p.timeline.filter(t=>t.i>watch&&t.i<stop&&
    !keep.includes(t.k)&&still(t.i-1)&&still(t.i)).map(t=>t.i));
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


// The outside instruction is a world-space board. Its transparent
// margins can extend beyond an eye without losing a single letter.
// Keep a separate measure of the light, warm pixels in these dark
// office views. It is neither OCR nor the creature contrast test.
async function entrySample(dir,f,r,n){
  const b=await sharp(join(dir,f.label+'.webp')).removeAlpha().raw().toBuffer();
  eq([n,b.length,sha(b)],[640,6*n*n,f.rgb]);
  eq([r.cur.code,r.cur.mode,r.game.phase,r.game.tablet],['H22','in','free',false]);
  const eyes=r.inside.map(({across,whole},eye)=>{
    let first=n,last=-1,count=0;
    const atEdge=[];
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+eye)*n+x),red=b[i],green=b[i+1],blue=b[i+2];
      if(red<120||red<green||green<=blue||blue<60)continue;
      first=Math.min(first,x);last=Math.max(last,x);count++;
      if(x===n-1)atEdge.push(y);
    }
    assert(count>0);
    return {across,whole,first,last,count,atEdge,margin:n-1-last};
  });
  return {step:f.step,turn:Math.round(r.game.yaw-r.board.yaw*180/Math.PI),eyes};
}

export async function inspectEyes(v,p,dir){
  const photos=await examine(v,dir,'statue');
  for(const [i,f] of photos.entries()){
    const s=v.shots[i],r=v.log[s.index];
    assert(s.index>=p.cut);
    f.name=r.i===null?null:p.timeline[r.i].label||'recorder-'+s.step;
    f.who='statue';
    if(r.phase!=='night')continue;
    eq([r.game.tablet,r.player.tablet,r.draws.other],[false,false,0]);
    if(p.mode==='locker'&&['see-locker-half','see-locker','offer-locker'].includes(f.name))
      f.entry=await entrySample(dir,f,r,v.eye);
    for(const a of s.frames)eq([a.feed,a.draws.other],[r.recorder.feed,0],s.label+' unchanged feed');
  }
  return photos;
}

// Head projection alone can see through the locker, through a wall, or
// through the black cover during entry. Use actual paired, restored
// draws. Do not substitute a torso silhouette, a lunge or a music cue.
export function sight(v,p,photos){
  const hit=v.interruption,night=photos.filter(f=>f.phase==='night');
  const rows=[],paired=[],single=[],projected=[],body=[],visible=[],lunge=[];
  const covered=[];
  const entry=night.filter(f=>f.entry).map(f=>f.entry);
  // A pinned baseline for the next change, not a passing readability
  // target: both boards extend past the eye, only the left ink touches.
  if(p.mode==='locker'){
    eq(entry.map(q=>q.step),[36782,36812,36842]);
    eq(entry.map(q=>q.turn),[30,30,0]);
    for(const q of entry.slice(0,2)){
      eq(q.eyes.map(e=>[e.whole,e.margin]),[[false,0],[false,19]]);
      eq(q.eyes.map(e=>e.atEdge),[[412,413,414,422,423,424,425],[]]);
    }
    assert(entry[2].eyes.every(e=>e.whole&&e.margin>0));
  }else eq(entry,[]);
  eq(night.map(f=>f.step),p.payload.marks.filter(k=>k<hit.step));
  eq(photos.map(f=>f.label),v.shots.map(s=>s.label));
  for(const [i,f] of photos.entries()){
    const s=v.shots[i],r=v.log[s.index],phase=r.phase;
    eq([f.who,f.rgb,f.phase,f.step],['statue',s.frames[0].image.rgb,phase,s.step]);
    if(!f.eyes){
      assert(phase==='title'||phase==='dawn'||phase==='caught'&&f.black);
      eq(s.frames.length,1);continue;
    }
    eq(s.frames[2].image.rgb,f.rgb);
    eq(f.eyes.map(e=>e.grid.eye),['left','right']);
    const pass=f.eyes.map(e=>{
      const {grid:g}=e;
      eq(g.clears,g.changed>=12&&g.meanDifference>=16,f.label+' contrast');
      assert(e.headStrong<=e.inside&&e.inside<=e.projected&&e.headStrong<=e.strong);
      return e.headStrong>0&&g.clears;
    });
    if(phase==='night'){
      assert(f.step<hit.step);
      if(pass.every(Boolean))paired.push(f.step);
      else if(pass.some(Boolean))single.push(f.step);
      if(f.eyes.some(e=>e.projected))projected.push(f.step);
      if(f.eyes.some(e=>e.changed))body.push(f.step);
      if(f.eyes.some(e=>e.headStrong))visible.push(f.step);
      if(r.game.phase==='hidden')covered.push(f.step);
      rows.push({label:f.name,k:f.step,t:r.t,phase:r.game.phase,veil:r.veil.dark,black:f.black,pass,
        eyes:f.eyes.map(e=>[e.projected,e.strong,e.headStrong,e.grid.changed,e.grid.meanDifference])});
    }else lunge.push([f.catchStep,...pass]);
  }
  eq(rows.length,night.length);
  return {marked:night.length,rows,projected,paired,single,body,visible,covered,lunge,entry,
    stop:hit.step,pixels:hash(photos.map(f=>f.rgb))};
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

// Pre-move detection is measured from the previous patrol position to
// the new guard. The post-move path goes into the music and contact
// checks. Neither distance substitutes for a view through the slats.
export function patrol(v,p){
  const {statue:S,catchR:R,music}=rules;
  eq([R,S.seeDark,S.seeLit,music,v.query.sound],[1,8,30,16,0]);
  const warnings={statue:[],lamp:[],listener:[]},closestEach=[null,null,null];
  const rows=[],steps=[],contacts=[],cues=[],hunts=[],noise=[],passing=[];
  const call=p.labels['before-entry']/hz,hiddenAt=call+Math.ceil(rules.player.hideEnter/dt)*dt;
  let error=0,lastSeen=null,held=0,hunted=0,heart=0;
  for(let i=initial;i<v.beats.length;i++){
    const b=v.beats[i],prev=v.beats[i-1],{t,guard,dist,mode,node,at,hidden,heard,sound}=b.witness;
    const id='patrol '+t,enter=p.mode==='locker'&&t>=call,covered=enter&&t>=hiddenAt;
    const feet=guardAt(...guard,enter?21:-1),[statue,lamp,listener]=b.track;
    eq([b.step,b.guardNode,b.watch.room,b.watch.office,hidden,b.watch.hidden,b.watch.t],
      [i*per,feet[0],feet[0],1,covered?21:-1,covered?21:-1,t],id+' cover');
    eq([statue[1],lamp[1],listener[1]],[true,true,true],id+' awake');
    eq([listener[2],listener[3],listener[4],listener[6]],[mode,node,at,heard],id+' Listener');
    const radii=b.track.map(a=>separation(link(a,t),feet));
    const before=prev.track.map(a=>separation(link(a,t),feet));
    const diff=Math.max(Math.abs(radii[2].path-dist),Math.abs(radii[2].direct-b.direct),
      Math.abs(radii[0].path-b.recorder.range),...radii.flatMap(({path,direct},j)=>{
        const q=b.watch.seen[j];return [Math.abs(q[2]-path),Math.abs(q[3]-direct)];
      }));
    near(diff,0,2**-37,id+' post-move');error=Math.max(diff,error);
    const musicNow=[],positions=[];
    for(const [j,a] of b.track.entries()){
      const who=a[0],d=radii[j],q=warnings[who];
      positions.push([who,a[2],r2(a[4][0]),r2(a[4][1]),r2(d.direct)]);
      if(d.path<=music){
        if(q.at(-1)?.[1]!==t-dt)q.push([t,t]);
        q.at(-1)[1]=t;musicNow.push({who,far:r2(d.path),within:music});
      }
      if(!closestEach[j]||d.direct<closestEach[j].direct)
        closestEach[j]={who,t,mode:a[2],at:a[4],...d};
    }
    eq(b.sounds.filter(s=>s.what==='creature').map(s=>[s.who,s.mode,s.x,s.z,s.far]),positions,id+' positions');
    eq(b.sounds.filter(s=>s.what==='music'),[{what:'music',near:musicNow}],id+' music');
    const hunters=b.track.flatMap((a,j)=>a[8]?[radii[j].path]:[]);
    const beat=musicNow.length||hunters.length||covered;
    const tense=hunters.length>0;
    eq(b.sounds.filter(s=>s.what==='heartbeat'),beat?[{what:'heartbeat',
      near:r2(musicNow.reduce((n,q)=>Math.max(n,1-q.far/q.within),0)),
      hunted:tense,hunter:tense?r2(Math.min(...hunters)):null,hiding:covered}]:[],id+' heart');
    eq(b.sounds.filter(s=>s.what==='breath'),tense||covered?[{what:'breath',how:covered?'held':'fast'}]:[],id+' breath');
    if(covered)held++;if(tense)hunted++;if(beat)heart++;
    const other=b.sounds.filter(s=>!['creature','music','steps','heartbeat','breath'].includes(s.what));
    if(other.length)cues.push([t,other]);
    const pace=b.input.pace,emitted=b.sounds.filter(s=>s.what==='steps');
    eq(heard,130.5,id+' no new hearing');
    if(pace!=='still'){
      const reach=rules.listener.hearSneak,range=before[2].path;
      eq(pace,'sneak');assert(range>reach,id+' Listener range');
      eq(sound,[{node:b.guardNode,r:reach,loud:false,byPlayer:true,hide:-1,what:pace,self:true}]);
      eq(emitted,[{what:'steps',pace,x:r2(guard[0]),z:r2(guard[1]),wet:false}]);
      steps.push({t,pace,range,reach});
    }else eq(emitted,[],id+' no steps');
    if(covered&&t===hiddenAt){
      const range=before[2].path,reach=rules.noise.hideEntry;
      eq(sound,[{node:b.guardNode,r:reach,loud:false,byPlayer:true,hide:21}]);
      assert(range>reach);noise.push({t,range,reach});
    }
    eq([b.input.flash,b.input.tablet,b.input.sw,b.sensor.strobe,b.recorder.lit],[false,false,-1,false,false],id+' lights');
    const prior=prev.track[0],pre=before[0],post=radii[0];
    const moon=nav.moon[feet[0]]===1,line=!!sim.los(prior[3],feet[0]);
    const limit=moon?S.seeLit:S.seeDark;
    const saw=!covered&&line&&pre.direct<=limit;
    const lampSaw=!covered&&before[1].direct<=rules.lamp.lampR&&!!sim.los(prev.track[1][3],feet[0]);
    eq([b.recorder.sees,b.watch.seen[0][0],b.watch.seen[1][0]],[saw,saw,lampSaw],id+' detection');
    eq(b.watch.seen.map(a=>a[4]),[-1,-1,-1],id+' no known hide');
    if(covered&&line&&pre.direct<=limit)passing.push(t);
    const caught=saw&&post.direct<=R&&post.path<=R+hiddenReach;
    if(saw){
      if(lastSeen===null)hunts.push(t);
      lastSeen=feet[0];
    }
    if(lastSeen!==null)eq(statue[5],lastSeen,id+' last sight');
    eq([statue[2],statue[8],lamp[2],listener[2]],[saw?'chase':lastSeen===null?'patrol':'goto',
      lastSeen!==null,'patrol','patrol'],id+' pursuit');
    eq(b.events.filter(e=>e.type==='hunt'),hunts.at(-1)===t?[{type:'hunt',who:'statue'}]:[],id+' hunt');
    eq(!!b.caught,caught,id+' catch');
    const item={t,mode:statue[2],pre:pre.direct,post:post.direct,path:post.path,line,limit,
      eye:Math.hypot(statue[4][0]-guard[0],statue[4][1]-guard[1]),covered,saw};
    rows.push(item);if(caught)contacts.push(item);
  }
  const fixed=p.mode==='stay';
  eq([hunts,contacts.map(q=>q.t),noise.map(q=>q.t),held],
    fixed?[[677.25],[679.25],[],0]:[[],[],[617.25],411]);
  if(!fixed)eq(closestEach[0].t,685.5);
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night'||r.t<(initial*dt))continue;
    const {mode,sees,lit}=r.actors[0],q=rows[r.t/dt-initial];
    eq([mode,sees,lit],[q.mode,q.saw,false],'reported sight '+r.t);
  }
  const picks=rows.filter(r=>p.payload.marks.some(k=>Math.floor((k-1)/per)*dt===r.t));
  return {trace:hash(rows),n:rows.length,warnings,footsteps:steps.length,step:closest(steps,'range'),noise,error,
    closestEach,cues,hunts,passing,contacts,held,hunted,heart,chase:rows.filter(q=>q.saw),statue:closest(rows,'eye'),picks};
}
