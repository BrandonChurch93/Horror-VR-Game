// R659. Measure what made it into each moving eye. Use the same pose with
// the prompt removed, with the tablet removed and with both removed. A
// successful callback or a stale camera target is not a visible picture.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {plane} from './tablet-motion-pixels.mjs';
import {crop,readInk} from './valve-glance-pixels.mjs';
import {measure as chase} from './lobby-chase-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './relay-run.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),eyes=fn=>[fn(0),fn(1)];
const diff=(a,b,k)=>a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2];

// Pixel centres, not bounding rectangles. Report total visible changes,
// attribution to the tablet, and interference from a second instruction.
function surface(s,b,e,n,face,transit,lowering){
  const d=s.draw,p=plane(d.eyes[e],d.faces[face],n);
  const [l,t,r,f]=p.box;
  const calls=d.calls.filter(([m,i])=>m===face&&i===e).length;
  // During a catch the tablet drops out of the eye. Its status strip
  // goes first. Never infer a missing strip from the centre or the clock:
  // its entire projected quad must be below the bottom edge.
  const culled=face==='strip'&&((lowering&&t>=n&&calls===0)||
    (transit&&[17834,17837].includes(s.step)&&d.stack[0][0]===1000));
  if(culled)assert(t>=n,'missing strip still inside the eye');
  eq(calls,culled?0:1,face+' eye '+e);
  const parts=Array.from({length:face==='tiles'?9:face==='strip'?4:1},
    ()=>({pixels:0,visible:0,plain:0,ink:0,lost:0,bright:0,peak:0}));
  const plain=b.bare??b.live,missing=b.noTablet??b.clear;
  eq(!!b.noTablet,!!d.board);assert(missing&&b.clear);
  for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(f));y++)
    for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
      const uv=p.inside(x,y);if(!uv)continue;
      const k=3*(n*(2*y+e)+x),j=Math.floor(uv[face==='tiles'?0:1]*parts.length),a=parts[j];
      const visible=diff(b.live,missing,k),would=diff(plain,b.clear,k);
      const peak=Math.max(b.live[k],b.live[k+1],b.live[k+2]);
      a.pixels++;a.visible+=+visible;a.plain+=+would;a.lost+=+(would&&!visible);
      a.ink+=+diff(b.live,plain,k);
      if(visible){
        a.bright+=+(peak>=128);a.peak=Math.max(a.peak,peak);
      }
    }
  // During the lift, the strip can still be below the bottom edge.
  for(const a of parts)assert((a.pixels||t>=n||(transit&&p.worst>1))&&a.plain>=a.lost&&a.ink>=a.lost);
  return {bounds:p.box.map(round),inFrame:p.worst<=1,parts};
}
// A held display can cross the feed refresh limiter. Keep the original
// moving picture, and localize any difference against the restored view.
function changed(d,b,e,n){
  const p=plane(d.eyes[e],d.faces.picture,n);
  let inside=0,outside=0,peak=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    if(!diff(b.live,b.held,i))continue;
    if(p.inside(x,y))inside++;else outside++;
    for(let j=i;j<i+3;j++)peak=Math.max(peak,Math.abs(b.live[j]-b.held[j]));
  }
  return [inside,outside,peak];
}
function tone(bytes,e,n){
  let peak=0,lit=0,sum=0;
  for(let y=0;y<n;y++)for(let i=3*(2*y+e)*n,last=i+3*n;i<last;i+=3){
    const v=Math.max(bytes[i],bytes[i+1],bytes[i+2]);
    peak=Math.max(peak,v);lit+=+(v>0);sum+=bytes[i]+bytes[i+1]+bytes[i+2];
  }
  return {peak,lit,mean:round(sum/(3*n*n))};
}
export async function sample(p,s,r,b){
  const n=p.eye,m=p.mode,k=s.step,d=s.draw,age=s.age??0,id=[m,k,age].join(':');
  eq([n,k,s.clock,age,s.frames[0].frame],[640,r.game.steps,r.clock,r.catch?.steps??0,r.count],id);
  eq(sha(b.live),s.frames[0].rgb);
  assert(b.held.equals(b.again),id+' layer not restored');
  const same=b.live.equals(b.held);
  // A late exposure in the locker can also cross the limiter in a held
  // comparison. Verify it on the actual shutter log, not on the button.
  if(!((p.glass&&m==='locker'||p.portico)&&k>32160&&d.drawn)){
    eq(!same,m==='restart'&&[21601,21661].includes(k),id+' feed redraw');
    if(!same)eq([d.drawn,!!d.board,r.outage],[true,false,false]);
  }else if(!same)eq([d.drawn,r.outage],[true,false]);
  const base={m,k,age,t:r.t,phase:r.phase,cover:r.game.phase,mode:r.actors[2].mode,
    live:s.frames[0].rgb,lens:hash(d.eyes),same,torch:r.game.torch,prompt:r.prompt,
    position:[r.game.x,r.game.z].map(round),pace:r.game.pace,nightClock:r.nightClock,
    tablet:d.drawn,outage:r.outage,cam:r.game.cam,signal:r.signal?.set??null,
    black:r.caught?.black??false,cut:round(r.veil.cut),dark:round(r.veil.dark),
    range:eyes(e=>tone(b.live,e,n)),exposure:d.camera,
    redraw:same?null:eyes(e=>changed(d,b,e,n))};
  if(base.black||r.veil.dark===1)eq(base.range.map(a=>a.peak),[0,0],id+' cut');
  if(p.chase){
    const a=await chase(p,s,r,b);eq(a.both,same);
    return {...base,shown:a.shown,eyes:a.eyes};
  }
  const ink=await readInk(s);
  eq(!!b.bare,!!ink);eq(!!d.drawn,!!b.clear);
  const face=!d.drawn?null:r.outage?'card':'picture';
  return {...base,face,strip:d.strip,card:d.card,eyes:eyes(e=>{
    const words=crop(d,d.eyes[e],n,ink);
    if(!face)return {words};
    const read=key=>surface(s,b,e,n,key,p.glass,(p.lattice||p.hasp)&&age>0);
    return {words,face:read(face),strip:read('strip'),tiles:read('tiles')};
  })};
}
export function evaluate(views){
  const map=new Map(views.map(q=>[[q.m,q.k,q.age].join(':'),q]));
  eq(map.size,views.length);
  const at=(m,k,age=0)=>{const id=[m,k,age].join(':');assert(map.has(id),id);return map.get(id);};
  const timed=views.filter(q=>q.tablet);
  const faces=timed.map(q=>{
    const {m,k,face,cam,nightClock,strip,card,eyes:a}=q;
    const rising=k===17761||k===21542;
    eq(strip.length,2);
    eq(face,q.outage?'card':'picture');
    eq(card,q.outage?['No picture.','The camera server is down.']:null);
    for(const eye of a){
      eq([eye.face.inFrame,eye.strip.inFrame,eye.tiles.inFrame],[!rising,!rising,true]);
      eq(eye.tiles.parts.length,9);
      if(rising){
        eq(eye.strip.parts.map(x=>x.pixels),[0,0,0,0]);
        assert(eye.face.parts[0].pixels>0);
        if(k===17761)for(const p of [...eye.face.parts,...eye.tiles.parts])eq([p.visible,p.plain],[0,0]);
        continue;
      }
      for(const p of [...eye.face.parts,...eye.tiles.parts])
        assert(p.visible>0&&p.plain>0&&p.bright>0,m+' '+k+' missing face signal');
      // Defect baseline, NOT a legibility pass. At full height in H4
      // "No picture" survives, but the clock and location do not. The
      // second row contributes nothing even with the exit prompt removed.
      if(m==='restart'&&k===17821){
        eq(eye.strip.parts.map(p=>p.bright),[0,0,0,0]);
        eq(eye.strip.parts.slice(1).map(p=>[p.visible,p.plain]),[[0,0],[0,0],[0,0]]);
      }else for(const p of eye.strip.parts.slice(0,2))
        assert(p.visible>0&&p.plain>0&&p.bright>0,m+' '+k+' missing row signal');
    }
    return [m,k,nightClock,cam+1,face,...a.map(o=>[o.face.parts[0].visible,o.face.parts[0].bright,
      o.strip.parts[1].visible,o.tiles.parts.filter(p=>p.visible).length,
      [...o.face.parts,...o.strip.parts,...o.tiles.parts].reduce((s,r)=>s+r.ink,0)])];
  });
  for(const [m,steps] of [['restart',[17761,17821,21542,21601,21602,21661]],['shallow',[21601,21661]],['probe',[7637]]])
    eq(timed.filter(q=>q.m===m).map(q=>q.k),steps);
  for(const k of [21601,21661]){
    const miss=at('shallow',k),hit=at('restart',k);
    eq([miss.lens,miss.cam,miss.position],[hit.lens,hit.cam,hit.position]);
    eq([miss.face,hit.face],['card','picture']);assert.notEqual(miss.live,hit.live);
  }
  const catches=[];
  for(const [m,stop] of [['sprint',9631],['trolley',20596]]){
    const series=views.filter(v=>v.m===m);
    for(const v of series){
      const {k,age,black,eyes}=v;
      eq(black,age===85);
      if(k===stop)eq(v.phase,'caught');else eq(v.phase,'night');
      if(black)eq(v.range.map(q=>q.peak),[0,0]);
      if(age===22)for(const a of eyes)assert(a.seen.strong>0);
      catches.push([m,k,age,...eyes.map(a=>[a.state,a.seen.changed,a.seen.strong,a.seen.headStrong])]);
    }
  }
  const exit=[17913,17919,17925,17926,17940,17955,17970,17971,17972,17985,17986,18165].map(k=>{
    const v=at('restart',k),on=k<17926||k>17970;
    if(!on)eq(v.range.map(a=>a.peak),[0,0]);
    return [k,v.cover,v.cut,v.dark,...v.range.map(a=>a.peak)];
  });
  const words=views.flatMap(v=>v.eyes.flatMap((a,e)=>{
    const w=a.crop??a.words;
    if(!w?.out)return [];
    return [[v.m,v.k,e,w.out,w.all,w.runs.map(l=>[l.left,l.right,l.top,l.foot])]];
  }));
  const redraws=views.filter(v=>!v.same).map(v=>[v.m,v.k,v.age,v.exposure,v.redraw]);
  eq(redraws.map(a=>a.slice(0,4)),[['restart',21601,0,6],['restart',21661,0,9]]);
  const missing=timed.filter(v=>v.eyes.every(a=>a.strip.inFrame)&&
    v.eyes.some(a=>!a.strip.parts[1].visible)).map(v=>[v.m,v.k,v.strip[1]]);
  eq(missing,[['restart',17821,'Broken: Cameras (Security office)']]);
  return {faces,exit,catches,words,redraws,missing};
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(views.length,record.totals.shots);const findings=evaluate(views);
  for(const [k,a] of Object.entries(findings))console.log('Trace',k,JSON.stringify(a));
  return {...record,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  const a=await audit(),b=Buffer.from(JSON.stringify(a)+'\n'),file='out/work/pixels506.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length);
}
