// R657. Read the unmodified stereo image first. The later held draws
// isolate the Listener, grip, text or tablet, and must restore the live RGB.
// A projected head and an audible enemy are not evidence of a visible one.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {original} from './rail-stride-fit.mjs';
import {measure as chase} from './lobby-chase-pixels.mjs';
import {measure as display,subject} from './valve-glance-pixels.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {cloud} from './refuge-run.mjs';
import {managed,order} from './refuge-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),sides=f=>[f(0),f(1)];
const fade=hz*XR.dark.cut;
function levels(bytes,n,e){
  let peak=0,lit=0,sum=0;
  for(let y=0;y<n;y++)for(let i=3*(2*y+e)*n,last=i+3*n;i<last;i+=3){
    const c=Math.max(bytes[i],bytes[i+1],bytes[i+2]);
    peak=Math.max(peak,c);lit+=+(c>0);sum+=bytes[i]+bytes[i+1]+bytes[i+2];
  }
  return {peak,lit,mean:round(sum/(3*n*n))};
}
// Count the changed samples inside the cleared second text line only,
// using the eye's own projection. This is a display check, not OCR.
function line(s,b,n,e){
  const {faces,eyes}=s.draw,project=plane(eyes[e],faces.strip,n);
  const [x,y,r,f]=project.box;
  assert(project.worst<=1);
  let count=0,changed=0;
  const a=b.bare??b.held;
  for(let j=Math.floor(y);j<Math.ceil(f);j++)for(let i=Math.floor(x);i<Math.ceil(r);i++){
    const uv=project.inside(i,j);
    if(!uv||Math.floor(uv[1]*4)!==1)continue;
    assert(i>=0&&i<n&&j>=0&&j<n);
    count++;const u=3*(n*(2*j+e)+i);
    if(a[u]!==b.clear[u]||a[u+1]!==b.clear[u+1]||a[u+2]!==b.clear[u+2])changed++;
  }
  assert(changed>0);
  return {count,changed};
}
export async function sample(p,s,q,b){
  const n=p.eye,m=p.mode,k=s.step,age=s.age??0,id=[m,k,age].join(':');
  eq([n,k,s.clock,age,s.frames[0].frame],[640,q.game.steps,q.clock,q.catch?.steps??0,q.count],id);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' redraw mismatch');
  const base={m,k,age,phase:q.phase,cover:q.game.phase,mode:q.actors[2].mode,t:q.t,
    prompt:q.prompt,torch:q.game.torch,live:s.frames[0].rgb,lens:hash(s.draw.eyes),
    black:q.caught?.black??false,dark:round(q.veil.dark),cut:round(q.veil.cut),
    range:sides(e=>levels(b.live,n,e))};
  if(m==='probe'){
    const tablet=await display(p,s,q,b);
    eq([k,s.draw.drawn,s.draw.strip[1],q.water,tablet.worked,tablet.same],
      [7637,true,'Nothing broken right now.',[],6,true]);
    return {...base,strip:s.draw.strip,eyes:sides(e=>({line:line(s,b,n,e),seen:tablet.eyes[e].enemy.seen}))};
  }
  const a=await chase(p,s,q,b);
  const button=q.edge?.code==='H4'&&q.edge.mode==='in'&&!!q.bar&&q.game.phase==='free';
  eq([!!b.grip,!!b.bareGrip,s.parts,a.both],[button,button&&!!q.prompt,19,true],id);
  if(button)eq(q.bar,q.sheetGrip);
  for(const [i,eye] of a.eyes.entries()){
    if(button){
      const {seen,plain,prompt}=subject(b,'Grip',n,i,[]);
      eye.grip={seen,plain,prompt};
    }
    if(q.veil.dark===1)eq([base.range[i].peak,eye.seen.changed],[0,0],id);
  }
  return {...base,ink:a.ink,actor:a.actor,shown:a.shown,eyes:a.eyes,
    hand:q.grasp.grip,held:!!q.cur?.held,button,used:!!q.intent.use,hidden:q.hide.on};
}
const get=(list,m,k,t=0)=>{
  const rows=list.filter(v=>v.m===m&&v.k===k&&v.age===t);
  eq(rows.length,1,[m,k,t].join(':'));return rows[0];
};
export function check(views,visits,prior){
  const at=(...x)=>get(views,...x),list=m=>views.filter(v=>v.m===m);
  const tab=at('probe',7637),walk=prior.shots.find(s=>s.step===7637);
  eq(tab.lens,hash(walk.draw.eyes));eq(tab.strip,walk.draw.strip);
  // Compare like-for-like devices only. The full new read is checked
  // independently, not approved on the strength of the old one.
  const {probe}=visits;
  const sameDevice=probe.card===prior.card&&probe.version===prior.version;
  const report={tablet:{sameDevice,matched:sameDevice?tab.live===walk.frames[0].rgb:null,
    lines:tab.eyes.map(e=>e.line)},states:{},clips:[],overlap:[],grip:[],catch:[],cover:[],chase:[]};
  for(const m of order){
    const p=managed(m),v=list(m);
    eq(v.map(r=>r.k),p.marks);
    eq(v.filter(r=>r.phase==='caught').map(r=>r.age),p.caught?[0,...p.ages]:[]);
    eq(new Set(v.map(r=>r.k+r.age)).size,v.length);
  }
  for(const r of views){
    const {m,k,age,eyes}=r;if(m==='probe')continue;
    const enemy=eyes.map(e=>e.seen.strong),head=eyes.map(e=>e.seen.headStrong);
    for(const [e,d] of eyes.entries()){
      report.states[d.state]=(report.states[d.state]??0)+1;
      if(d.crop?.out)report.clips.push([m,k,age,e,d.crop.out,d.crop.all]);
      if(d.words?.both)report.overlap.push([m,k,age,e,d.words.both,d.words.lost,d.words.lostHead]);
    }
    if(r.button)report.grip.push([m,k,r.held,eyes.map(e=>[e.grip.seen.strong,e.grip.prompt?.lost??0])]);
    if(r.phase==='caught'){
      const cut=m==='early'?Math.max(0,1-(5+age)/fade):0;
      eq([r.cut,r.dark],[round(cut),r.black?1:round(cut)]);
      report.catch.push([m,age,r.dark,r.range.map(z=>z.peak),enemy,head]);
    }else if(r.cover==='hidden'){
      eq([m,r.hidden],['hide',true]);
      report.cover.push([k,r.mode,r.dark,eyes.map(e=>e.state),enemy,head]);
    }else if(eyes.some(e=>e.seen.changed||e.open?.changed))
      report.chase.push([m,k,eyes.map(e=>e.state),enemy,head]);
  }
  for(const k of [7833,7857])eq(at('hide',k).live,at('sprint',k).live);
  for(const k of [8564,8578]){
    const h=at('hide',k),o=at('palm',k);
    eq([h.lens,h.hand,h.actor,h.live],[o.lens,o.hand,o.actor,o.live]);
  }
  const h=at('hide',8580),o=at('palm',8580);
  eq([h.lens,h.hand,h.actor],[o.lens,o.hand,o.actor]);
  eq([h.button,h.held,h.used,o.button,o.held,o.used],[true,true,true,true,false,false]);
  eq([at('hide',8581).cover,at('palm',8581).cover],['entering','free']);
  eq([at('hide',9436).cover,at('palm',9436).cover],['hidden','free']);
  eq([at('early',8611,85).black,at('early',8611,84).black],[true,false]);
  return report;
}
export async function analyse(w='out/work'){
  const {receipt,visits,views,totals,stats}=await cloud(w,sample);
  eq([totals.logs,totals.shots,totals.drift],[5,72,0]);
  const report=check(views,visits,original(w,'flood503','walk'));
  return {receipt,totals,stats,report,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['scan','write','read'].includes(op));sharp.cache(false);sharp.concurrency(1);
  const out=await analyse(),file='out/work/pixels504.json';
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
