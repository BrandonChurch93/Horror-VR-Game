// R477. Evidence independent of the result we want from the switches.
// Missing samples, a button reported up, and commands made to a covered
// controller are distinct. Never use a command in place of a gamepad.
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {pins} from './comfort-release.mjs';
import {local} from './inset-saved.mjs';
import {route,photos} from './stick-route.mjs';
import {other} from './held-controls.mjs';
import {replies} from './mist-check.mjs';
import {decode} from './mist-save.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sha} from './locker-night.mjs';

const eq=assert.deepEqual;
export const hands=['right','left'];
export const near=(a,b,label,tol=1e-6)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&
  Math.abs(a-b)<tol,label+': '+a+' vs '+b);
export async function limits(pkg){
  const rules=JSON.parse(pkg.site.read('config/rules.json')), {XR}=await pkg.site.load('src/xr/numbers.js');
  const {BODY_HZ:hz,BODY_PER_RULE:per,RULES_HZ:rulesHz}=await pkg.site.load('src/core/time.js');
  const {eye,crouch}=rules.hand, {sneak,walk,run}=rules.player, {walkAt,dead}=XR.stick;
  const {time,share}=XR.crouch;
  eq([hz,per,rulesHz],[60,15,4]);eq([eye,crouch],[1.62,1]);eq([sneak,walk,run],[1,2,4]);
  assert(dead>0&&dead<.5&&walkAt>.5&&walkAt<1&&crouch/eye<share);
  eq(XR.words.startAfter*hz,60);eq(time,.12);
  const map=JSON.parse(pkg.site.read('data/map.json'));
  const {x,y:z,room}=map.start,door=map.doors.find(d=>d.a===room&&d.b==='sculpture');
  eq([room,x,z,door.x,door.y],['office',23,37.4,20,37.5]);
  return {hz,per,rulesHz,eye,crouch,time,share,speeds:{still:0,sneak,walk,run},
    x,z,yaw:Math.atan2(x-door.x,z-door.y)};
}

export function samples(a,light,{hz,per,rulesHz}){
  eq(a.actions,route(light,hz));eq(a.frames.map(f=>f.tag),a.actions.map(c=>c.tag));
  eq(a.frames.filter(s=>s.raw).map(f=>f.tag),photos[light]);
  eq([a.actions.length,new Set(a.frames.map(s=>s.tag)).size],[178,178]);
  eq(a.history.screen,['title','night']);
  let k=0,rest=false,rests=0,wakes=0;
  const lost={paused:0,missing:0,untracked:0};
  for(const [i,f] of a.frames.entries()){
    const {tag,n,click,tilt,side,gap,photo}=a.actions[i];
    const menu=gap==='menu',gone=gap==='gone',pose=gap==='pose',first=menu&&!rest;
    k+=n;lost.paused+=+menu;lost.missing+=+gone;lost.untracked+=+pose;
    if(menu!==rest){if(menu)rests++;else wakes++;rest=menu;}
    const night=i>=2,phase=night?'night':'title',steps=night?k-hz:0;
    eq([f.frame,f.k,f.views,f.phase,f.screen,f.night],[i+1,k,2,phase,phase,+night],tag+' screen');
    eq([f.nightSteps,f.reads,f.game.steps,f.ruleCount],[steps,steps,steps,Math.ceil(steps/per)],tag+' steps');
    if(night)eq([f.seed,f.t],[83,steps?Math.floor((steps-1)/per)/rulesHz:0],tag+' night');
    eq(f.visibility,{now:menu?'visible-blurred':'visible',resting:menu,rests,wakes},tag+' focus');
    eq(f.sources,menu?[]:gone?[other(side)]:['left','right'],tag+' sources');
    for(const s of hands){
      const absent=gone&&side===s,down=click===s;
      const pad=[+(tag==='start'&&s!==light),+down,down,0,s==='left'&&tilt?-tilt:0];
      eq(f.pads[s],absent||menu?null:pad,tag+' live '+s);
      // A loss or the first blurred display clears IWER's private
      // buttons, not its last axis value. Neither the zero nor that
      // remembered tilt is a report to the game without a source.
      eq(f.controllers[s],absent||first?[0,0,false,0,pad[4]]:pad,tag+' internal '+s);
    }
    eq([f.masked,f.wish.hands],[pose?2:0,pose||gone?1:2],tag+' hand loss');
    // The drawn hands are in role order (work, light). The buttons
    // and axes above are always in physical order. -1 is no feed.
    eq(f.handViews,[other(light),light].map(h=>h!==side||!(pose||gone)),tag+' glove visibility');
    eq([f.light,f.settingsWrites,f.boards,f.visible],[light,0,[false,false],-1],tag+' panels');
    eq([f.wish.turn,f.wish.grab,f.wish.use,f.wish.tablet,f.wish.flashlight,f.beam],
      [0,false,false,false,true,true],tag+' unrelated wishes');
    eq([f.game.phase,f.game.pitch,f.game.holding,f.game.hidden,f.game.tablet,f.game.cam,f.game.torch],
      ['free',0,-1,-1,false,0,true],tag+' unrelated actions');
    eq([!!f.png,!!f.raw,!!f.gl],[photo,photo,photo],tag+' exposure');
    // The XR camera midpoint, the individual views and the drawn rig are
    // independently recorded. Verify all three before trusting any height.
    eq(f.eyes.map(v=>v.length),[3,3]);
    const [l,r]=f.eyes;
    near(Math.hypot(...l.map((x,j)=>x-r[j])),.063,tag+' stereo');
    near(f.head.eyesApart,.063,tag+' interocular');
    for(const [j,axis] of ['x','y','z'].entries()){
      near((l[j]+r[j])/2,f.head[axis],tag+' midpoint '+axis);
      near(f.head[axis],f.rig[axis]+(axis==='y'?1.62:0),tag+' drawn rig '+axis);
    }
    near(l[1],r[1],tag+' level eyes');
    const yaw=(night?f.game.yaw:180)*Math.PI/180;
    near(r[0]-l[0],.063*Math.cos(yaw),tag+' left/right order x');
    near(r[2]-l[2],-.063*Math.sin(yaw),tag+' left/right order z');
    near(f.head.yaw,yaw*180/Math.PI,tag+' look');
    near(f.rig.yaw,f.head.yaw,tag+' orientation');
    near(f.head.pitch,0,tag+' pitch');near(f.head.roll,0,tag+' roll');
    for(const dim of ['X','Z'])near(f.game['shown'+dim],f.head[dim.toLowerCase()],tag+' shown '+dim);
  }
  eq([k,rests,wakes],[1719,5,5]);
  return lost;
}

export async function observe(pkg,prefix,light){
  const dir=prefix+'-'+light,release=pins(pkg.summary.game);
  local(dir);
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes,{maxOutputLength:4e6}));
  eq([a.errors,a.title,a.hand,a.release,a.served],[[],[true,'statue',true,0],light,release,release.js]);
  eq(a.entry,{device:'Meta Quest 3',height:1.62,light});
  eq(a.query,{mode:'live',tier:'quest',seed:83,sound:0,xrlight:light});
  eq(a.device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  eq(a.size,{width:1280,height:640});assert(a.version&&a.card);
  replies(a.requests,{release,m:{pkg}});
  eq(readdirSync(dir).sort(),['session.json.gz',...Object.values(a.files).map(f=>f.path)].sort());
  const shots=a.frames.filter(f=>f.raw),cache=new Map();
  eq([...new Set(shots.map(f=>f.raw))].sort(),Object.keys(a.files).sort());
  for(const f of shots){
    const {raw,width,height,png}=f;
    eq([width,height,a.files[raw].width,a.files[raw].height],[1280,640,1280,640]);
    assert(/^[0-9a-f]{64}$/.test(png));
    const rgb=await decode(dir,a.files,raw,cache);
    eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)],f.tag+' framebuffer');
    assert(f.gl.every(e=>e.lit>0&&e.mean>0),f.tag+' black eye');
  }
  const frames=Object.fromEntries(a.frames.map(f=>[f.tag,f]));
  function rgb(tag){const b=cache.get(frames[tag].raw);assert(b,tag);return b;}
  const meta={dir,session:sha(bytes),light,game:release.game,version:a.version,card:a.card,device:a.device,
    requests:a.requests.length,draws:a.frames.length,pairs:shots.length,distinct:cache.size};
  return {a,frames,rgb,meta};
}
