// R580. Check both displays and the natural patrol before and during
// the Statue encounter. A ray hit through a wall is not a warning.
import assert from 'node:assert/strict';
import {lstatSync,readFileSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {hash,hz,dt,map,rules,nav,sim} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {repeat} from './sentry-xr-live.mjs';
import {initial,near,named} from './sentry-xr-trace.mjs';

const eq=assert.deepEqual;
export function drawing(v,p){
  const omitted=repeat(p),sum={omitted:omitted.length,skipped:0,canvas:0,other:0,photos:0};
  const ids=new Set(omitted);
  eq(omitted.slice(0,660),Array.from({length:660},(_,i)=>i+3));
  eq(ids.size,p.late?835:814);
  eq(omitted.slice(660),p.timeline.filter(t=>t.k>p.labels.slit&&
    t.k<=(p.late?530*hz+1:510*hz)-hz).map(t=>t.i));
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

// As on the R577 Workshop feed, the security camera can update during
// a held draw. Prove exactly when and where that happened. Keep all
// three reads, but NEVER score such a sample as a creature comparison.
async function activeFeed(v,p,dir){
  const a=named(v,p,'armour-switch'),r=named(v,p,'armour-feed'),next=named(v,p,'live-last');
  const s=v.shots.find(q=>q.index===r.i);
  eq([p.mode,s.label,s.step,s.clock,s.parts,s.head],
    ['dash','step-31894',r.game.steps,r.clock,v.shots[0].parts,[[],[]]]);
  eq([r.phase,r.t,r.rays,r.climate.drawn,next.climate.drawn,r.boardState.shown],
    ['night',531.5,[0,0],8,9,2]);
  eq([r.climate.words.camera,r.climate.words.noPicture,r.climate.words.jobs],[3,null,[]]);
  eq([r.count-a.count,rules.stage.feed.pictures,next.count-r.count],[1,3,4]);
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
       [r.count+i+1,r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],s.label);
    eq(f.draws.canvas,r.draws.canvas);
    if(i===1)assert(f.draws.other>r.draws.other);
    else eq(f.draws.other,r.draws.other);
  }
  const files=new Map();
  for(const name of readdirSync(dir)){
    const path=join(dir,name);
    eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    files.set(name,readFileSync(path));
  }
  const [before,masked,after]=await unpack(s,name=>{
    assert(name.startsWith(s.label));const bytes=files.get(name);assert(files.delete(name));return bytes;
  },v.eye);
  assert(!before.equals(after)&&masked.equals(after),'one refresh during the masked read');
  const n=v.eye,regions=[0,1].map(e=>{
    const box=[n,n,-1,-1];let pixels=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      if(before[i]===after[i]&&before[i+1]===after[i+1]&&before[i+2]===after[i+2])continue;
      pixels++;box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
      box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
    }
    return {box,pixels};
  });
  eq(regions,[{box:[323,325,328,348],pixels:112},{box:[258,325,263,348],pixels:111}]);
  const photos=await examine({...v,shots:v.shots.filter(q=>q!==s)},dir,'statue',files);
  photos.splice(v.shots.indexOf(s),0,{label:s.label,phase:r.phase,body:r.game.phase,clock:r.clock,
    step:s.step,t:r.t,actor:r.actors[0].mode,words:r.lines,hidden:r.player.hidden,cut:r.veil.cut,
    black:false,eyes:null,rgb:s.frames[0].image.rgb,
    refresh:{regions,frames:s.frames.map(f=>f.image.rgb),offscreen:s.frames.map(f=>f.draws.other)}});
  return photos;
}
export async function inspectEyes(v,p,dir){
  const photos=p.late?await examine(v,dir,'statue'):await activeFeed(v,p,dir);
  for(const [i,f] of photos.entries()){
    const s=v.shots[i],r=v.log[s.index];assert(s.index>=p.cut);
    f.name=r.i===null?null:p.timeline[r.i].label;
    f.mode=f.actor;f.who='statue';
  }
  return photos;
}
// The rules have already advanced while the view shows an interpolated
// actor. Check each rig against the other driver and measure the turn
// from the eyes. These coordinates alone never count as a warning.
export function looking(v,p,ref){
  const roots=[],lines=[],cm=x=>+x.toFixed(2)||0,subject=0;
  const place=map.creatures.find(q=>q.id==='statue').wake;
  const height=Math.max(0,...map.furn.filter(f=>f.shape==='rect'&&f.x0<=place.x&&place.x<=f.x1&&
    f.y0<=place.y&&place.y<=f.y1).map(f=>f.h));
  eq(height,.5);
  for(const {i,k,shown} of ref.frames.slice(p.cut-2)){
    const r=v.log[i];
    if(r.phase!=='night'){eq(shown,null);continue;}
    const posed=shown.map(({id,awake,x,z,up},j)=>({name:id,shown:j===0||awake,at:[cm(x),j?0:cm(height*up),cm(z)]}));
    eq(r.figures,posed,'drawn positions '+k);roots.push(posed);
    if(!p.payload.marks.includes(k))continue;
    const {x,z,yaw,pitch}=r.head,fig=shown[subject],dx=fig.x-x,dz=fig.z-z;
    const [id,awake,mode,,at]=v.beats[r.t/dt].track[subject];
    eq([id,awake,mode],['statue',fig.awake,r.actors[subject].mode]);
    const bearing=Math.atan2(-dx,-dz)*180/Math.PI;
    const relative=((bearing-yaw+540)%360+360)%360-180;
    lines.push({k,t:r.t,id,from:[x,z],yaw,pitch,drawn:[fig.x,fig.z],at,
      offset:Math.hypot(at[0]-fig.x,at[1]-fig.z),distance:Math.hypot(dx,dz),relative});
  }
  eq(lines.map(l=>l.k),p.payload.marks);
  return {count:3*roots.length,roots:hash(roots),lines};
}

export function sight(v,p,photos){
  const h=v.interruption,night=photos.filter(f=>f.phase==='night'),end=photos.filter(f=>f.phase==='caught');
  const rows=[],paired=[],single=[],projected=[],lunge=[];
  eq(night.map(f=>f.step),p.payload.marks);
  eq(photos.map(f=>f.label),v.shots.map(s=>s.label));
  eq(night.filter(f=>!f.eyes).map(f=>[f.step,!!f.refresh]),p.late?[]:[[31894,true]]);
  for(const [i,f] of photos.entries()){
    eq(f.who,'statue');
    eq(f.rgb,v.shots[i].frames[0].image.rgb);
    if(!f.eyes){assert(f.phase==='title'||f.phase==='caught'&&f.black||f.phase==='night'&&f.refresh);continue;}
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
      if(pass.every(Boolean))paired.push(f.step);
      else if(pass.some(Boolean))single.push(f.step);
      if(f.eyes.some(e=>e.projected))projected.push(f.step);
    }else lunge.push([f.catchStep,...pass]);
  }
  eq(end.filter(f=>f.black).map(f=>f.catchStep),h?[85,120]:[]);
  eq(photos.filter(f=>f.phase==='title').map(f=>f.black),h?[false,false]:[]);
  if(h){
    eq([h.step,h.t,h.catch.steps,night.at(-1).step],[32761,546,0,32760]);
    eq(end.map(s=>s.catchStep),[0,...p.after.filter(k=>k<3*hz)]);
    const approach=[32613,32641,32701,32731,32760];
    eq([paired,projected,single],[approach,approach,[]],'last views before contact');
    // These are after contact, NOT warnings. Preserve the dim part
    // of the lunge and the right eye miss at 0.6 s.
    eq(lunge,[[0,true,true],[6,true,true],[18,false,false],[36,true,false],[72,true,true],[84,true,true]]);
  }else{
    eq([photos.length,end.length],[night.length,0]);
    eq(night.filter(f=>f.body==='entering').map(f=>[f.step,f.black,f.cut]),[[21196,true,1]]);
    eq(projected,[21196,21260,30661,31021,32221,32281,32341,32401,32461,32491,32521]);
    eq([paired,single],[[32281],[]],'one sampled two-eye contrast pass through the slit');
    eq(night.filter(f=>f.eyes?.every(e=>e.headStrong>0)).map(f=>f.step),projected.slice(1));
    eq(night.filter(f=>f.eyes?.some(e=>e.grid.clears)).map(f=>f.step),paired);
  }
  return {marked:night.length,rows,projected,paired,single,lunge,contact:h?.step??null,
    before:h?paired.map(k=>h.step-k):[],pixels:hash(photos.map(f=>f.rgb))};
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
// Recompute hearing, music and contact from the graph and the start
// and end of each quarter-second move. Never use the look direction
// to decide whether the Statue could see the player.
export function patrol(v,p){
  const S=rules.statue,R=rules.catchR,music=rules.music;
  eq([R,S.seeDark,S.seeLit,music,v.query.sound],[1,8,30,16,0]);
  const due=rules.wakes.at(-1),wake=p.late?530:510,rows=[],steps=[],starts=[],contacts=[],cues=[],lamps=[],screens=[];
  const clearances=[],turns=[],hunts=[];
  eq([due,rules.wakeClear,rules.wakeWait,rules.wakeTell],[510,20,20,5]);
  const warnings={statue:[],lamp:[],listener:[]};
  let error=0,awoke=null,grace=null,lastSeen=null;
  for(let i=initial;i<v.beats.length;i++){
    const b=v.beats[i],prev=v.beats[i-1],{t,guard,dist,mode,node,at,hidden,heard,sound}=b.witness;
    const id='senses '+t,inBox=!p.late&&t>=352.75,covered=inBox&&t>=354;
    const feet=guardAt(...guard,inBox?10:-1),[statue,lamp,listener]=b.track;
    eq([feet[0],hidden,b.sentry],[b.guardNode,covered?10:-1,[1,0]],id+' box');
    eq([statue[1],lamp[1],lamp[2],listener[1]],[t>=wake,true,'patrol',true],id+' awake');
    eq([listener[2],listener[3],listener[4],listener[6]],[mode,node,at,heard],id+' Listener');
    const radii=b.track.map(a=>separation(link(a,t),feet));
    const diff=Math.max(Math.abs(radii[2].path-dist),Math.abs(radii[2].direct-b.direct));
    near(diff,0,2**-37,id+' post-move');error=Math.max(diff,error);
    const musicNow=[],positions=[];
    for(const [j,a] of b.track.entries()){
      if(!a[1])continue;
      const who=a[0],d=radii[j],q=warnings[who];
      positions.push([who,a[2],r2(a[4][0]),r2(a[4][1]),r2(d.direct)]);
      if(d.path<=music){
        if(q.at(-1)?.[1]!==t-dt)q.push([t,t]);
        q.at(-1)[1]=t;musicNow.push({who,far:r2(d.path),within:music});
      }
    }
    eq(b.sounds.filter(s=>s.what==='creature').map(s=>[s.who,s.mode,s.x,s.z,s.far]),positions,id+' positions');
    eq(b.sounds.filter(s=>s.what==='music'),[{what:'music',near:musicNow}],id+' music');
    const other=b.sounds.filter(s=>['wake','in hiding','sting','hunt starts','scream','catch hit','fault starts'].includes(s.what));
    if(other.length)cues.push([t,other]);
    const pace=b.input.pace,emitted=b.sounds.filter(s=>s.what==='steps');
    if(pace!=='still'){
      const reach=pace==='run'?rules.listener.hearRun:rules.listener.hearSneak;
      eq(heard,130.5,id+' not heard');
      const range=separation(link(prev.track[2],t),feet).path;
      assert(range>reach);
      eq(sound,[{node:b.guardNode,r:reach,loud:pace==='run',byPlayer:true,hide:-1,what:pace,self:true}]);
      eq(emitted,[{what:'steps',pace,x:r2(guard[0]),z:r2(guard[1]),wet:false}]);
      steps.push({t,pace,range,reach});
    }else eq(emitted,[],id+' no steps');
    const ml=prev.track[1],before=separation(link(ml,t),feet).direct;
    const light=!!sim.los(ml[3],feet[0]);
    if(light)lamps.push({t,d:before});
    if(b.input.tablet){
      assert(!light||before>rules.lamp.seeTablet,id+' lit screen near lamp');screens.push(t);
    }
    // Opening uses the previous graph distance, before this tick's
    // player movement. If the guard is too close the wake is deferred,
    // then the creature waits through its tell before it can see.
    if(t>=due&&awoke===null){
      const f=prev.witness,at=guardAt(...f.guard,f.hidden);
      const range=separation(link(prev.track[0],t),at).path,nearby=range<=rules.wakeClear;
      clearances.push([t,range]);
      if(!nearby||t>=due+rules.wakeWait){
        awoke=t;grace=t+(nearby?rules.wakeTell:0);
      }
    }
    eq(b.events.filter(a=>a.type==='wake'),awoke===t?[{type:'wake',who:'statue'}]:[],id+' wake');
    eq(statue[1],awoke!==null,id+' wait');
    if(awoke===null){assert(!b.caught);continue;}
    const prior=prev.track[0],pre=separation(link(prior,t),feet),post=radii[0];
    eq([b.input.flash,b.input.sw,nav.moon[feet[0]],b.sensor.strobe],[false,-1,0,false],id+' darkness');
    assert(!b.sounds.find(e=>e.what==='creature'&&e.who==='statue').still,id+' no beam');
    const line=!!sim.los(prior[3],feet[0]),limit=b.input.tablet?S.seeLit:S.seeDark;
    const saw=t>=grace&&!covered&&line&&pre.direct<=limit;
    if(t<grace)eq(statue[4],prior[4],id+' tell');
    if(saw){
      if(lastSeen===null)hunts.push(t);
      lastSeen=feet[0];
    }
    // Losing contact is not the end of the hunt. Follow the last
    // known node until the player is visible again or it is reached.
    if(lastSeen!==null){
      eq(statue[5],lastSeen,id+' memory');
      if(!saw)assert(statue[3]!==lastSeen,id+' not a search yet');
    }
    const caught=saw&&post.direct<=R&&post.path<=R+hiddenReach;
    eq(statue[2],saw?'chase':lastSeen===null?'patrol':'goto',id+' Statue');
    eq(statue[8],lastSeen!==null,id+' one pursuit');
    eq(b.events.filter(e=>e.type==='hunt'),hunts.at(-1)===t?[{type:'hunt',who:'statue'}]:[],id+' hunt');
    eq(!!b.caught,caught,id+' catch');
    const item={t,mode:statue[2],pre:pre.direct,post:post.direct,path:post.path,line,limit,
      eye:Math.hypot(statue[4][0]-guard[0],statue[4][1]-guard[1]),covered,saw};
    rows.push(item);
    if(prior[2]!==statue[2])turns.push(item);
    if(saw&&prior[2]!=='chase')starts.push(item);
    if(caught)contacts.push(item);
  }
  eq([awoke,grace,hunts],p.late?[530,535,[540.25]]:[510,510,[]]);
  eq(turns.map(q=>[q.t,q.mode]),p.late?[[530,'patrol'],[540.25,'chase'],[541.25,'goto'],[544,'chase']]:[[510,'patrol']]);
  eq(starts.map(q=>q.t),p.late?[540.25,544]:[]);
  eq(contacts.map(q=>q.t),p.late?[546]:[]);
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night'||r.t<awoke)continue;
    const {mode,sees,lit}=r.actors[0],q=rows[(r.t-awoke)/dt];
    eq([mode,sees,lit],[q.mode,q.saw,false],'reported sight '+r.t);
  }
  eq(cues.flatMap(([t,ss])=>ss.filter(s=>s.what==='catch hit').map(s=>[t,s.after])),p.late?[[546,.82]]:[]);
  return {trace:hash(rows),n:rows.length,warnings,footsteps:steps.length,step:closest(steps,'range'),error,
    screens,cues,awoke,grace,clearance:clearances[0],held:clearances.length-1,hunts,turns,starts,contacts,
    statue:closest(rows,'eye'),light:closest(lamps,'d')};
}
