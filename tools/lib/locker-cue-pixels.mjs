// R583. Read the saved stereo pairs. A world plane reaching the edge is
// different from a letter reaching it; neither measure is a reading test.
import assert from 'node:assert/strict';
import {readFileSync,realpathSync,readdirSync,lstatSync} from 'node:fs';
import {join,resolve,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {inspectEyes,sight} from './vigil-xr-sight.mjs';
import {checks,layers} from './locker-cue-live.mjs';

const eq=assert.deepEqual,scoped=(s,i)=>s.label+(i?'-xor'+i:'')+'.webp';
const files=['observations.json.gz','visit.json.gz'];
const ink=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const warm=(a,i)=>a[i]>=120&&a[i]>=a[i+1]&&a[i+1]>a[i+2]&&a[i+2]>=60;
const pair=fn=>[0,1].map(fn);
function bytes(dir,name){
  eq(basename(name),name);const p=join(dir,name);
  eq(realpathSync(p),resolve(p));assert(lstatSync(p).isFile());
  return readFileSync(p);
}

// References are explicit, one level, to the pinned direct original.
// Never choose a similar-looking file because the requested one is missing.
export function readFrame(dir,prior,v,name){
  assert(/^[a-z0-9-]+\.webp$/.test(name)&&!name.startsWith('check-'));
  const old=v.reuse?.includes(name)??false;
  if(old)assert(!readdirSync(dir).includes(name));
  return bytes(old?prior:dir,name);
}
function archive(v,dir,prior,normal,extra){
  const actual=new Set(files),source=new Map(files.map(f=>[f,bytes(dir,f)])),used=[];
  for(const s of normal)for(const [j,f] of s.frames.entries()){
    if(!f.image.webp)continue;
    const name=scoped(s,j);
    assert(!source.has(name));source.set(name,readFrame(dir,prior,v,name));
    if(v.reuse.includes(name))used.push(name);else actual.add(name);
  }
  for(const s of extra)for(const [j] of s.frames.entries()){
    const name=s.label+(j?'-'+j+'.gz':'.webp');
    assert(!actual.has(name));actual.add(name);
  }
  eq(readdirSync(dir).sort(),[...actual].sort());eq(used.sort(),v.reuse);
  return {source,retained:actual.size};
}
async function decode(dir,s,n){
  const data=[];
  for(const [j,f] of s.frames.entries()){
    const key=j?'delta':'base';
    eq(Object.keys(f.image).sort(),[key,'raw','rgb'].sort());
    assert(/^[0-9a-f]{64}$/.test(f.image.raw));
    const b=bytes(dir,s.label+(j?'-'+j+'.gz':'.webp'));
    eq(sha(b),f.image[key]);
    let image;
    if(!j){
      const a=sharp(b,{failOn:'warning',limitInputPixels:2*n*n}),m=await a.metadata();
      eq([m.format,m.width,m.height,m.depth],['webp',2*n,n,'uchar']);
      image=await a.removeAlpha().raw().toBuffer();
    }else{
      image=gunzipSync(b,{maxOutputLength:6*n*n});
      for(let i=0;i<image.length;i++)image[i]^=data[0][i];
    }
    eq([image.length,sha(image)],[6*n*n,f.image.rgb]);
    eq(pair(e=>gl(image,n,e)),f.gl,s.label+' '+layers[j]+' GL');
    data.push(image);
  }
  return data;
}

// Check both directions: an opaque letter can erase the indication that
// there was a handle behind it. The no-letter drawing must show the SAME
// affected pixels as the ordinary drawing when the handle is omitted.
function coverage(r,n,normal,controls,old,prior){
  const [empty,bare,gloveless,door,handleless,room,vacant,last]=controls;
  assert(last.equals(normal),'failed restoration');
  const subjects=[['hands',bare,gloveless],['handle',door,handleless],['actors',room,vacant]];
  const min=x=>Math.floor(n*(x-.0005)),max=x=>Math.ceil(n*(x+.0005));
  const within=({across:[l,u],down:[t,b]},x,y)=>x>=min(l)&&x<=max(u)&&y>=min(t)&&y<=max(b);
  return pair(e=>{
    let first=n,right=-1,top=n,foot=-1,count=0,letters=0,edge=0;
    let warmFirst=n,warmRight=-1,oldInk=0,oldWarmRight=-1,oldEdge=0,changed=0;
    const margins=subjects.map(([subject])=>({subject,shown:0,hidden:0,overlap:0,disagree:0}));
    const id='eye '+e+' at '+r.game.steps;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x),text=ink(normal,empty,i);
      if(text){
        count++;
        assert(within(r.inside[e],x,y),id+' ink outside the board');
        first=Math.min(first,x);right=Math.max(right,x);
        top=Math.min(top,y);foot=Math.max(foot,y);
        if(!x||!y||x===n-1||y===n-1)edge++;
        if(warm(normal,i)){
          letters++;warmFirst=Math.min(warmFirst,x);warmRight=Math.max(warmRight,x);
        }
      }
      if(old){
        // Same camera, night and drawing. In these two shots the only
        // change may lie in the OLD or NEW projected text region.
        if(ink(old,empty,i)){
          oldInk++;
          assert(within(prior.inside[e],x,y),id+' unexplained background change');
          if(warm(old,i)){oldWarmRight=Math.max(oldWarmRight,x);if(x===n-1)oldEdge++;}
        }
        if(ink(old,normal,i))changed++;
      }
      for(let j=0;j<subjects.length;j++){
        const [,neither,without]=subjects[j],q=margins[j];
        const before=ink(empty,neither,i),after=ink(normal,without,i);
        if(before)q.hidden++;if(after)q.shown++;
        if(before!==after)q.disagree++;
        if((before||after)&&(text||ink(without,neither,i)))q.overlap++;
      }
    }
    assert(letters>0&&count>=letters,id+' no warm letters');eq(edge,0,id+' ink on border');
    const moved=r.i<=1086;
    if(moved){
      // An existing contact in an unchanged grip photo is a separate
      // finding. A new pose with any overlap is not a successful fix.
      for(const q of margins)eq([q.overlap,q.disagree],[0,0],id+' '+q.subject+' under instruction');
    }
    const diff=old?{changed,oldInk,oldWarmRight,oldEdge}:null;
    if(old){
      assert(changed>0&&oldInk>0);
      eq([oldWarmRight,oldEdge],e?[n-20,0]:[n-1,7],id+' original edge');
    }
    return {bounds:[first,top,right,foot],space:Math.min(first,top,n-1-right,n-1-foot),count,letters,
      warmFirst,warmRight,rightMargin:n-1-warmRight,edge,margins,diff};
  });
}

// Tamper only with new byte copies. A one-level RGB difference under a
// real letter is enough to fail, including when the letter would hide it.
function falsify(r,n,frame,controls){
  const i=frame.findIndex((x,j)=>x!==controls[0][j]);assert(i>=0);
  const tests=[[1,/hands under/],[3,/handle under/],[5,/actors under/],[7,/failed restoration/]];
  for(const [j,why] of tests){
    const copy=controls.slice();copy[j]=Buffer.from(copy[j]);copy[j][i]^=1;
    assert.throws(()=>coverage(r,n,frame,copy),why);
  }
  return tests.map(([i])=>layers[i]);
}

export async function inspectPixels(v,p,extra,dir,base,prior){
  const previous=await inspectEyes(base.v,base.plan,prior);
  const reference=sight(base.v,base.plan,previous),n=v.eye;
  const {source,retained}=archive(v,dir,prior,v.shots,extra);
  const photos=await examine(v,dir,'statue',source);
  const before=new Map(base.v.shots.map((s,i)=>[s.label,{s,photo:previous[i]}]));
  const same=[],different=[],added=[],rows=[],negative=[];
  let matches=0,deltas=0;
  for(const [j,s] of v.shots.entries()){
    const r=v.log[s.index],f=photos[j],old=before.get(s.label);
    if(r.phase==='night'){
      eq([r.game.tablet,r.player.tablet,r.draws.other],[false,false,0]);
      for(const a of s.frames)eq([a.feed,a.draws.other],[r.recorder.feed,0]);
    }
    if(!old)added.push(s.step);
    else{
      const t=old.s;eq([s.step,s.index,s.head,s.parts],[t.step,t.index,t.head,t.parts]);
      eq(s.frames.map(f=>f.mask),t.frames.map(f=>f.mask));
      const moved=v.mode==='locker'&&[1083,1086].includes(s.index);
      for(const [k,a] of s.frames.entries()){
        const b=t.frames[k];eq(a.image.rgb!==b.image.rgb,moved,s.label+' shared pixels '+k);
        if(moved)deltas++;else{matches++;eq(a.gl,b.gl,s.label+' old GL');}
      }
      if(!moved)eq(f.eyes,old.photo.eyes,s.label+' same measured effect');
      (moved?different:same).push(s.label);assert(before.delete(s.label));
    }
    if(f.eyes)eq(f.eyes.map(q=>q.grid.eye),['left','right']);
  }
  const locker=v.mode==='locker';
  eq([before.size,different,added],[0,locker?['step-36782','step-36812']:[],locker?[36792,36802]:[]]);
  eq(extra.map(s=>s.index),locker?checks:[]);
  for(const s of extra){
    const i=s.index,r=v.log[i],sample=v.shots.find(a=>a.index===i);
    const [normal]=await unpack(sample,key=>source.get(key),n);
    const controls=await decode(dir,s,n);
    const old=base.v.shots.find(a=>a.index===i),changed=different.includes(sample.label);
    const orig=changed?(await unpack(old,key=>bytes(prior,key),n))[0]:null;
    const eyes=coverage(r,n,normal,controls,orig,base.v.log[i]);
    if(i===checks[0])negative.push(...falsify(r,n,normal,controls));
    rows.push({i,step:s.step,eyes,images:hash(s.frames.map(q=>q.image.rgb))});
  }
  const selected=photos.map(f=>[f.label,f.step,f.phase,f.black,f.eyes?.map(q=>[q.changed,q.headStrong,q.grid.changed,q.grid.clears])??null]);
  return {matched:matches,changed:deltas,added,same,different,groups:photos.length,
    retained,reused:v.reuse.length,priorEdge:reference.entry,rows,negative,selected,rgb:hash(photos.map(f=>f.rgb))};
}
