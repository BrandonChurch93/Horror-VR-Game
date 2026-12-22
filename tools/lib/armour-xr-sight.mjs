// R579. Two views of the guard's choice at the Armour hall. Test the
// original stereo pixels, never the diagnostic difference or the JPG.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,realpathSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {hash,hz,dt,map} from './listener-walk.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {repeat} from './armour-xr-live.mjs';

const eq=assert.deepEqual;
export function drawing(v,p){
  const omitted=repeat(p),sum={omitted:omitted.length,skipped:0,canvas:0,other:0,photos:0};
  eq(omitted,Array.from({length:497},(_,i)=>i+3));
  function audit({draws:q},idle,id){
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[idle,!idle,idle,0],id);
    for(const k of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(q[k])&&q[k]>=0,id);sum[k]+=q[k];
    }
  }
  for(const [i,r] of v.log.entries())audit(r,i>=3&&i<p.cut-1,'packet '+i);
  for(const s of v.shots){
    assert(s.index>=p.cut);
    for(const f of s.frames){audit(f,false,s.label);sum.photos++;}
  }
  return sum;
}

// Same leave-out contract as R493 but the subject on the second route
// is the Lamplighter. Its bulb's light alone is NOT evidence of a face.
export async function inspectEyes(v,p,dir){
  const [actor,who]=p.late?[2,'listener']:[1,'lamp'];
  const archive=new Set(['observations.json.gz','visit.json.gz']);
  const get=name=>{
    const file=join(dir,name);
    assert(!archive.has(name)&&lstatSync(file).isFile());archive.add(name);
    eq(realpathSync(file),resolve(file));return readFileSync(file);
  };
  let parts,index=-1;
  const photos=[];
  for(const s of v.shots){
    const r=v.log[s.index],id=s.label;
    assert(s.index>index&&s.index>=p.cut);index=s.index;
    eq([s.clock,s.step],[r.clock,r.game.steps],id);
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq(s.frames.map(f=>f.mask),compare?[false,true,false]:[false],id+' restore');
    if(compare){
      parts??=s.parts;assert(parts>0);eq(s.parts,parts);
      eq(r.actors[actor].id,who);
    }else eq([s.parts,s.head],[undefined,undefined]);
    for(const [i,f] of s.frames.entries()){
      eq([f.frame,f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
        [r.count+i+1,r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],id+' clock held');
    }
    const [normal,removed,repeated]=await unpack(s,get,v.eye);
    const black=normal.every(x=>x===0);
    if(r.caught?.black)assert(black,id+' catch cut');
    const eyes=compare?score(normal,removed,repeated,v.eye,s.head,r.rays):null;
    const a=r.figures?.[actor],k=s.step;
    photos.push({label:id,phase:r.phase,body:r.game.phase,clock:s.clock,step:k,catchStep:r.catch?.steps,
      name:r.i===null?null:p.timeline[r.i].label,t:r.t,who,mode:r.actors?.[actor]?.mode,drawn:a?.shown,at:a?.at,
      cut:r.veil.cut,black,words:r.lines,eyes,rgb:s.frames[0].image.rgb});
  }
  eq(readdirSync(dir).sort(),[...archive].sort());
  return photos;
}

// The rules have already advanced while the view shows an interpolated
// actor. Check each rig against the other driver and measure the turn
// from the eyes. These coordinates alone never count as a warning.
export function looking(v,p,ref){
  const roots=[],lines=[],cm=x=>+x.toFixed(2)||0,subject=p.late?2:1;
  const place=map.creatures.find(q=>q.id==='statue').wake;
  const height=Math.max(0,...map.furn.filter(f=>f.shape==='rect'&&f.x0<=place.x&&place.x<=f.x1&&
    f.y0<=place.y&&place.y<=f.y1).map(f=>f.h));
  eq(height,.5);
  for(const {i,k,shown} of ref.frames.slice(p.cut-2)){
    const r=v.log[i];
    if(r.phase!=='night'){eq(shown,null);continue;}
    const posed=shown.map(({id,awake,x,z},j)=>({name:id,shown:j===0||awake,at:[cm(x),j?0:height,cm(z)]}));
    eq(r.figures,posed,'drawn positions '+k);roots.push(posed);
    if(!p.payload.marks.includes(k))continue;
    const {x,z,yaw,pitch}=r.head,fig=shown[subject],dx=fig.x-x,dz=fig.z-z;
    const [id,awake,mode,,at]=v.beats[r.t/dt].track[subject];
    eq([id,awake,mode],[p.late?'listener':'lamp',true,r.actors[subject].mode]);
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
  for(const [i,f] of photos.entries()){
    eq(f.who,p.late?'listener':'lamp');
    eq(f.rgb,v.shots[i].frames[0].image.rgb);
    if(!f.eyes){assert(f.phase==='title'||f.phase==='caught'&&f.black);continue;}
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
    eq([h.step,h.t,h.catch.steps,night.at(-1).step],[17716,295.25,0,17715]);
    eq(end.map(s=>s.catchStep),[0,...p.after.filter(k=>k<3*hz)]);
    eq([paired,projected,single],[[17711,17715],[17711,17715],[]],'sampled warning on the turn');
    eq(lunge,[0,6,18,36,72,84].map(k=>[k,true,true]),'after contact, not a warning');
  }else{
    eq([photos.length,end.length],[night.length,0]);
    eq(night.filter(f=>f.body==='exiting').map(f=>[f.step,f.black,f.cut]),[[18340,true,1]]);
    // Pin the observed crossing, not the light or a projected position.
    // The head is projected behind the sheet and later disappears
    // behind the exhibit while the rest of the figure still contrasts.
    const visible=[19234,19741,19756,19771,19786,19801,19816];
    const tail=[19831,19846,19861];
    eq([paired,single],[visible,[]],'Lamplighter in both eyes');
    eq(projected,[18291,18299,18302,18340,18394,...visible,...tail]);
    eq(night.filter(f=>f.eyes.every(e=>e.grid.clears)).map(f=>f.step),[...visible,...tail]);
    for(const f of night.filter(f=>!visible.includes(f.step))){
      eq(f.eyes.map(e=>e.headStrong),[0,0],f.label+' not a head sighting');
    }
  }
  return {marked:night.length,rows,projected,paired,single,lunge,contact:h?.step??null,
    before:h?paired.map(k=>h.step-k):[],pixels:hash(photos.map(f=>f.rgb))};
}
