// R656. Measure the live image and its own same-pose redraws. The
// two catch pictures are live only: no invented actor isolation there.
// node tools/lib/flood-pixels.mjs scan|write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {cloud} from './flood-run.mjs';
import {measure} from './valve-glance-pixels.mjs';
import {plane} from './tablet-motion-pixels.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6),eyes=f=>[f(0),f(1)];
const pixel=(x,y,e,n)=>3*((2*y+e)*n+x);
const change=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
// The actual bar in src/game/tablet.js has four equal rows. Compare
// samples inside each projected row, not an axis-aligned screen crop.
function bar(s,b,e,n){
  const {draw:d}=s,lens=d.eyes[e],bare=b.bare??b.held;
  const counts={};
  for(const name of ['picture','strip','tiles']){
    const geom=plane(lens,d.faces[name],n),bins=name==='tiles'?9:name==='strip'?4:1;
    const samples=Array.from({length:bins},()=>[]),changed=Array(bins).fill(0);
    const [l,t,r,f]=geom.box;
    for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(f));y++)
      for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
        const uv=geom.inside(x,y);if(!uv)continue;
        const i=pixel(x,y,e,n),row=Math.floor(uv[name==='strip'?1:0]*bins);
        if(change(bare,b.clear,i))changed[row]++;
        samples[row].push(bare[i],bare[i+1],bare[i+2]);
      }
    counts[name]={whole:geom.worst<=1,changed,samples:samples.map(a=>a.length/3),
      digest:samples.map(a=>sha(Buffer.from(a)))};
  }
  return counts;
}
// Colour samples in the small enclosure of the projected signal box.
// These are not material IDs and are not used to infer the rules state.
function colour(b,lamp,e,n){
  if(!lamp?.front)return null;
  const [l,t,r,f]=lamp.box;
  // Preserve the initial strict test. The game's #30d060 is rendered
  // as mint (G below twice B), not primary green. Also count dominant
  // green with at least 64 levels of separation from blue. Compare it
  // before and after the tablet is drawn at exactly this same pose.
  let red=0,green=0,mint=0,uncovered=0,lost=0;
  const bright=(a,i)=>a[i+1]>=128&&a[i+1]>=2*a[i]&&a[i+1]-a[i+2]>=64;
  for(let y=Math.max(0,Math.ceil(t-.5));y<Math.min(n,Math.ceil(f-.5));y++)
    for(let x=Math.max(0,Math.ceil(l-.5));x<Math.min(n,Math.ceil(r-.5));x++){
      const i=pixel(x,y,e,n),a=b.live,R=a[i],G=a[i+1],B=a[i+2];
      if(R>=128&&R>=2*G&&R>=2*B)red++;
      if(G>=128&&G>=2*R&&G>=2*B)green++;
      const shown=bright(a,i),free=bright(b.clear??b.bare??b.held,i);
      mint+=+shown;uncovered+=+free;lost+=+(free&&!shown);
    }
  return {red,green,mint,uncovered,lost};
}
function entry(x){
  if(!x)return null;
  const {changed,strong,box,projected,headStrong}=x.seen;
  return {changed,strong,box,projected,headStrong,plain:x.plain.strong,clear:x.clean.strong,
    words:x.prompt,tablet:x.tablet};
}
async function sample(p,s,q,b){
  const m=p.mode,k=s.step,n=p.eye,live=s.frames[0].rgb;
  const v=await measure(p,s,q,b);
  const contact=q.phase==='caught';
  eq([n,v.same,!!b.again,s.frames.at(-1).rgb],[640,contact?null:true,!contact,live]);
  if(contact)eq([k,s.frames.length],[6766,1]);
  else eq([s.parts,b.live.equals(b.again)],[19,true]);
  const sides=v.eyes.map((a,e)=>{
    eq(a.drift,0);
    const tablet=s.draw.drawn?bar(s,b,e,n):null;
    const signal=colour(b,a.lamp,e,n);
    return {enemy:entry(a.enemy),rim:entry(a.rim),wall:a.wall,signal,crop:a.crop,over:a.over,tablet};
  });
  return {m,k,t:q.t,phase:q.phase,live,draw:s.draw.drawn,strip:s.draw.strip,
    pose:hash(s.draw.eyes),pace:q.game.pace,torch:q.game.torch,head:[q.game.yaw,q.game.pitch].map(round),
    mode:q.actors[2].mode,position:[q.game.x,q.game.z].map(round),water:q.water,
    colour:s.lamp.colour,grip:v.grip,work:v.worked,angle:v.angle,prompt:q.prompt,eyes:sides};
}
const select=(list,m,k)=>{
  const a=list.filter(x=>x.m===m&&x.k===k);eq(a.length,1,m+' '+k);return a[0];
};
function printChanges(pair,e){
  const {walk:w,palm:h}=pair;
  eq(w.geom,h.geom);eq(w.lens,h.lens);
  const n=640,strip=plane(w.lens,w.geom,n),[l,t,r,f]=strip.box;
  const bins=Array.from({length:4},()=>({all:0,different:0,strong:0,core:0,peak:0}));
  for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(f));y++)
    for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
      const uv=strip.inside(x,y);if(!uv)continue;
      const z=uv[1]*4,j=Math.floor(z),p=bins[j],i=pixel(x,y,e,n);
      const d=Math.abs((w.b[i]-h.b[i])+(w.b[i+1]-h.b[i+1])+(w.b[i+2]-h.b[i+2]));
      p.all++;
      if(change(w.b,h.b,i))p.different++;
      if(d>9){p.strong++;if(Math.abs(z-j-.5)<.375)p.core++;}
      p.peak=Math.max(p.peak,d);
    }
  return bins;
}
function matched(visits,views,pair){
  const {probe,walk,run,palm,back}=visits;
  const pose=(v,k)=>v.shots.find(s=>s.step===k);
  const at=(m,k)=>select(views,m,k);
  const a=at('walk',4729);
  for(const m of ['run','probe'])eq({...at(m,4729),m:'walk'},a);
  const exposures=v=>v.cameras.map(c=>[c.step,c.hash]);
  eq(exposures(palm),exposures(walk));
  for(const v of [probe,run,back])eq(exposures(v),exposures(walk).slice(0,3));
  const matched=[];
  for(const s of palm.shots){
    const k=s.step,w=pose(walk,k),r=walk.log[w.index],h=palm.log[s.index];
    eq([w.draw.eyes,r.grasp,r.t,r.game.torch,r.game.tablet],[s.draw.eyes,h.grasp,h.t,h.game.torch,h.game.tablet]);
    // No request yet; leaving the grip open has had no effect here.
    if(k===7155)eq(w.frames[0].rgb,s.frames[0].rgb);
    matched.push(k);
  }
  const fixed=at('walk',7637),open=at('palm',7637);
  eq(pose(walk,7637).draw.faces,pose(palm,7637).draw.faces);
  eq([fixed.strip[0],open.strip[0]],Array(2).fill('1:03 AM    Camera 1 of 9: Lobby'));
  const rows=eyes(e=>{
    const d=fixed.eyes[e].tablet,h=open.eyes[e].tablet;
    for(const key of ['strip','picture','tiles']){
      eq(d[key].samples,h[key].samples);assert(d[key].changed.every(x=>x>0));
      assert(h[key].changed.every(x=>x>0));
    }
    // Compare the display without the floating instructions, and
    // separately count any instructions covering the displayed faces.
    const x=d.strip.digest.map((r,i)=>r!==h.strip.digest[i]);
    assert(x[1],'second row unchanged in eye '+e);
    const print=printChanges(pair[e],e);
    eq(print.map(p=>p.all),d.strip.samples);
    eq(print.map(p=>p.different>0),x);
    assert(print[1].core>0);
    return {different:x,screen:d.picture.digest[0]===h.picture.digest[0],
      buttons:d.tiles.digest.map((r,i)=>r===h.tiles.digest[i]),rowSamples:d.strip.samples[1],
      over:open.eyes[e].over,print};
  });
  return {matched,rows};
}
export async function analyse(w='out/work'){
  const pair=eyes(()=>({}));
  const {visits,stats,receipt,totals,views}=await cloud(w,async(p,s,q,b)=>{
    if(s.step===7637)for(const [e,lens] of s.draw.eyes.entries())
      pair[e][p.mode]={geom:s.draw.faces.strip,lens,b:b.bare??b.held};
    return sample(p,s,q,b);
  });
  const report=matched(visits,views,pair);
  eq([totals.logs,totals.shots,totals.drift],[5,52,0]);
  const caught=views.filter(v=>v.phase==='caught');
  eq(caught.map(v=>[v.m,v.k]),[['run',6766],['back',6766]]);
  const paired=views.filter(v=>v.phase==='night');
  report.restored=paired.length;
  report.board=paired.filter(v=>v.prompt).map(v=>[v.m,v.k,v.eyes.map(a=>a.crop.out)]);
  report.wheel=paired.filter(v=>v.eyes.some(a=>a.rim.changed)).map(v=>[v.m,v.k,v.eyes.map(a=>a.rim.strong)]);
  report.listener=paired.filter(v=>v.eyes.some(a=>a.enemy.changed)).map(v=>[v.m,v.k,v.eyes.map(a=>a.enemy.strong)]);
  report.signals=paired.filter(v=>v.eyes.some(a=>a.signal?.red||a.signal?.green))
    .map(v=>[v.m,v.k,v.eyes.map(a=>[a.signal?.red??0,a.signal?.green??0])]);
  report.mint=paired.filter(v=>v.eyes.some(a=>a.signal?.mint||a.signal?.uncovered))
    .map(v=>[v.m,v.k,v.eyes.map(a=>[a.signal?.mint??0,a.signal?.uncovered??0,a.signal?.lost??0])]);
  return {receipt,totals,stats,report,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['scan','write','read'].includes(op));sharp.cache(false);sharp.concurrency(1);
  const out=await analyse(),file='out/work/pixels503.json';
  for(const [key,value] of Object.entries(out.report))console.log(key,JSON.stringify(value));
  const b=Buffer.from(JSON.stringify(out)+'\n');
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
    fs.writeFileSync(file,b,{flag:'wx',flush:true});
  }
  if(op!=='scan')eq(fs.readFileSync(file),b);
  console.log('Evidence',sha(b),b.length);
}
