// Validate what the release served, the session, each input and both
// framebuffers independently of whether the player's action was correct.
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {local} from './inset-saved.mjs';
import {controls,other} from './held-controls.mjs';
import {replies} from './mist-check.mjs';
import {decode} from './mist-save.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sha} from './locker-night.mjs';
const eq=assert.deepEqual;

export function samples(a,hand,mode){
  eq(a.actions,controls(hand,60,mode));
  eq(a.frames.map(f=>f.tag),a.actions.map(c=>c.tag));
  eq(new Set(a.frames.map(f=>f.tag)).size,a.frames.length);
  eq([a.frames.length,a.actions.filter(c=>c.photo).length],mode==='play'?[109,52]:[13,4]);
  let k=0,rest=false,rests=0,wakes=0;
  for(const [i,f] of a.frames.entries()){
    const {tag,side,n,button,gap,stick,photo}=a.actions[i];
    const menu=gap==='menu',gone=gap==='gone',pose=gap==='pose';
    k+=n;
    if(rest!==menu){if(menu)rests++;else wakes++;rest=menu;}
    eq([f.frame,f.k,f.views],[i+1,k,2],tag+' display');
    eq(f.visibility,{now:menu?'visible-blurred':'visible',resting:menu,rests,wakes},tag+' focus');
    eq(f.sources,menu?[]:gone?[other(side)]:['left','right'],tag+' sources');
    // A disappearing input source and a reported zero are different.
    // The emulator's private source still exists in both cases. The
    // transition to blurred zeroes it once. The later repeated command
    // can reach that private object, never the game's inputSources.
    for(const s of ['left','right']){
      const off=menu||(gone&&s===side);
      const pad=['trigger','lower','upper'].map(b=>+(s===side&&button===b));
      pad.push(s==='left'?stick:0);
      eq(f.pads[s],off?null:pad,tag+' '+s+' live pad');
      eq(f.privatePads[s],off&&tag!=='again'?[0,0,0,0]:pad,tag+' '+s+' internal pad');
    }
    eq([f.masked,f.wish.hands],[pose?2:0,(pose||gone)?1:2],tag+' tracking');
    eq([f.wish.pace,f.wish.turn,f.wish.crouch,f.wish.grab],['still',0,false,false],tag+' unrelated movement');
    eq([!!f.png,!!f.raw,!!f.gl],[photo,photo,photo],tag+' exposure');
  }
}

export async function observe(dir,pkg,release,hand,mode){
  local(dir);
  const bytes=read(join(dir,'session.json.gz'));
  const a=JSON.parse(gunzipSync(bytes,{maxOutputLength:2e6}));
  eq([a.errors,a.title,a.hand,a.release,a.served,a.mode],[[],[true,'statue',true,0],hand,release,release.js,mode]);
  eq(pkg.summary.game,release.game);
  eq(a.entry,{device:'Meta Quest 3',key:'horror-vr-game.vr.settings',height:1.62,hand});
  eq(a.query,{mode:'live',tier:'quest',seed:83,sound:0,xrlight:hand});
  eq(a.device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  eq(a.size,{width:1280,height:640});assert(a.card&&a.version);
  replies(a.requests,{release,m:{pkg}});samples(a,hand,mode);
  eq(readdirSync(dir).sort(),['session.json.gz',...Object.values(a.files).map(f=>f.path)].sort());
  const captured=a.frames.filter(f=>f.raw),cache=new Map();
  eq([...new Set(captured.map(f=>f.raw))].sort(),Object.keys(a.files).sort());
  for(const f of captured){
    const {raw,width,height,png}=f;
    assert(/^[0-9a-f]{64}$/.test(png));
    eq([width,height,a.files[raw].width,a.files[raw].height],[1280,640,1280,640]);
    const rgb=await decode(dir,a.files,raw,cache);
    eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)],f.tag+' GL readback');
    assert(f.gl.every(x=>x.lit>0&&x.mean>0),f.tag+' empty eye');
  }
  const frames=Object.fromEntries(a.frames.map(f=>[f.tag,f]));
  function rgb(tag){const data=cache.get(frames[tag].raw);assert(data,tag);return data;}
  const meta={dir,session:sha(bytes),hand,mode,game:release.game,version:a.version,card:a.card,device:a.device,
    requests:a.requests.length,draws:a.frames.length,pairs:captured.length,distinct:cache.size};
  return {a,frames,rgb,meta};
}

// Count different pixels, not different subpixels. Never apply this to a
// JPEG or declare two views alike just because their means agree.
export function changes(before,after,box=[0,0,640,640]){
  eq(before.length,1280*640*3);eq(before.length,after.length);
  const [u,v,w,h]=box;assert(u>=0&&v>=0&&w>0&&h>0&&u+w<=640&&v+h<=640);
  return [0,1].map(eye=>{
    let pixels=0,x0=640,y0=640,x1=-1,y1=-1;
    for(let y=v;y<v+h;y++)for(let x=u;x<u+w;x++){
      const i=(y*1280+eye*640+x)*3;
      if(before[i]===after[i]&&before[i+1]===after[i+1]&&before[i+2]===after[i+2])continue;
      pixels++;x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
    }
    return {pixels,bounds:pixels?[x0,y0,x1+1,y1+1]:null};
  });
}
