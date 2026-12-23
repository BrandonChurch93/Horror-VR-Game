// R637. Operate only on reconstructed, unlabelled lossless stereo RGB.
// A ray through the head does not mean it was visible. Nor does a few
// pixels changing elsewhere mean the face cleared a panel or the sill.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {unpack} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast,apart} from './xr-booth-meter.mjs';
import {sha,hash} from './listener-walk.mjs';
import {readVisit} from './box-live.mjs';
import {study,visits} from './box-search.mjs';
const eq=assert.deepStrictEqual,n=640,layers=['shell','grip','words'];
const parts=['live',...layers];
const same=(a,b,i)=>a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2];
const change=(a,b,i)=>a[i]-b[i]+a[i+1]-b[i+1]+a[i+2]-b[i+2];
const box=b=>b[2]<0?null:b;
function add(b,x,y){
  b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);
  b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);
}
// Addresses in the unaltered layer-off image which demonstrably carry
// the actor, but carry *no RGB difference at all* with that layer back
// in place. Keep these distinct from pixels made only a little dimmer.
function blocked([a,b],[c,d],e,runs){
  const head=new Uint8Array(n*n);
  for(const [p,l] of runs)head.fill(1,p,p+l);
  let pixels=0,inHead=0,strong=0,headStrong=0,soft=0,layerChanged=0,headLayer=0;
  let black=0,blackInHead=0,actorRGB=0,roomRGB=0,difference=0;
  let visibleDelta=0,hiddenDelta=0;
  const bounds=[n,n,-1,-1],headBox=[n,n,-1,-1];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=((2*y+e)*n+x)*3,h=head[y*n+x];
    if(h)add(headBox,x,y);
    if(!same(a,c,i)){layerChanged++;headLayer+=h;}
    if(same(c,d,i))continue;
    const live=Math.abs(change(a,b,i)),noLayer=Math.abs(change(c,d,i));
    if(same(a,b,i)){
      pixels++;inHead+=h;add(bounds,x,y);
      // Exact black in both player images is different from two nearby
      // colours becoming indistinguishable after rounding. Report the
      // matching exposed picture and background without lifting either.
      if(a[i]===0&&a[i+1]===0&&a[i+2]===0){
        black++;blackInHead+=h;difference+=noLayer;
        actorRGB+=c[i]+c[i+1]+c[i+2];roomRGB+=d[i]+d[i+1]+d[i+2];
      }
      if(noLayer>9){strong++;headStrong+=h;}
    }else if(live<=9&&noLayer>9)soft++;
    if(change(a,b,i)!==change(c,d,i)){
      visibleDelta++;hiddenDelta+=h;
    }
  }
  const mean=v=>black?v/(3*black):null;
  return {pixels,inHead,strong,headStrong,soft,layerChanged,headLayer,black,blackInHead,
    exposed:mean(actorRGB),background:mean(roomRGB),absoluteContrast:mean(difference),
    changedEffect:visibleDelta,headEffect:hiddenDelta,bounds:box(bounds),headBox:box(headBox)};
}
// File read-back is also used for stills: never read a difference image
// as though it were a photograph. A zero XOR is represented by no file.
export async function decode(dir,s,seen=null){
  const get=name=>{
    if(seen){assert(!seen.has(name));seen.add(name);}
    const p=join(dir,name);
    eq(fs.realpathSync(p),resolve(p));assert(fs.lstatSync(p).isFile());
    return fs.readFileSync(p);
  };
  return unpack(s,get,n);
}
function checkDraw(f){
  assert(f.draws.canvas>0&&!f.draws.omit&&!f.draws.error&&!f.draws.skipped);
  eq(f.gl.map(q=>[q.eye,q.width,q.height]),[['left',n,n],['right',n,n]]);
}
async function atTick({v,dir},k,seen){
  const find=key=>v.shots.find(s=>s.label===key+'-'+k);
  const s=find('step'),r=v.log[s.index],f=s.frames[0];
  eq([s.step,r.k,r.now.k,s.identical,r.figure.shown,r.now.inside,r.game.torch,r.grip.code,r.grip.mode],
    [k,k,k,true,true,10,false,'H11','out']);
  eq([r.phase,r.now.mode,r.pulses,r.grip.held,f.frame,s.clock],['night','search',1,false,r.frame,r.clock]);
  eq([f.veil.dark,f.veil.cut],[0,0]);assert(s.parts>0&&s.head.length===2);
  eq(s.poses.map(q=>q[0]),['xr hide','way edge inside','xr words prompt']);
  eq(s.restores.map(q=>q.key),['live-listener',...layers.flatMap(l=>[l+'-listener',l])]);
  const meta=q=>[q.head,q.rig,q.torch,q.veil,q.hide,q.words,q.catch,q.edge];
  const pairs={},draws=new Set(),stats={};
  checkDraw(f);
  for(const part of parts){
    const group=part==='live'?s:find(part);
    eq([group.index,group.step,group.clock],[s.index,k,s.clock]);
    const temp=await decode(dir,group,seen);
    const fs=group.frames.slice(-2);
    eq(fs.map(x=>x.mask),[part==='live'?0:part,part+'-listener']);
    if(group.frames.length===3){
      eq(group.frames[0],f);assert(temp[0].equals(pairs.live[0]));
    }
    for(const q of fs){checkDraw(q);eq(meta(q),meta(f));draws.add(q.frame);}
    const restore=key=>s.restores.find(q=>q.key===key);
    const back=restore(part+'-listener');
    eq(back.gl,fs[0].gl);assert(back.frame>fs[1].frame&&fs[1].frame>fs[0].frame);
    if(part!=='live'){
      const final=restore(part);eq(final.gl,f.gl);assert(final.frame>back.frame);
    }
    const [whole,gone]=pairs[part]=temp.slice(-2);
    // A red gain could cancel a blue loss in the channel-sum metric.
    // Verify the actual per-channel actor contribution before ruling out
    // either foreground layer. Never compare one renderer to the other.
    if(part==='grip'||part==='words'){
      const [a,b]=pairs.live;
      for(let i=0;i<whole.length;i++)if(whole[i]-gone[i]!==a[i]-b[i])
        assert.fail(part+' changes actor channel at '+[v.mode,k,i].join(':'));
    }
    const grid=contrast(whole,gone,n),strong=apart(whole,gone,n);
    stats[part]=s.head.map((runs,e)=>{
      const m=compareEye(whole,gone,n,e,runs);
      eq(m.strong,strong[e].changed);
      return {...m,grid:grid[e],...(part==='live'?{}:{blocked:blocked(pairs.live,pairs[part],e,runs)})};
    });
  }
  for(const q of s.restores){checkDraw(q);assert(!draws.has(q.frame));draws.add(q.frame);}
  eq(draws.size,15);
  const values=Object.fromEntries(parts.map(part=>[part,stats[part].map(v=>[v.changed,v.strong,v.inside,v.headStrong,
    v.grid.changed,v.grid.meanDifference,v.grid.clears,v.blocked?.inHead??null,v.blocked?.pixels??null])]));
  console.log(v.mode,k,r.now.t,'rule',r.now.actor,'shown',r.figure.at,'cells',JSON.stringify(values));
  return {step:k,t:r.now.t,actor:r.now.actor,shown:r.figure,head:r.head,grip:r.grip,words:f.words,
    corners:s.corners,poses:s.poses,restores:s.restores.length,parts:s.parts,stats};
}
export async function audit(q){
  const {v,dir,p}=q,seen=new Set(['visit.json.gz']),samples=[],rest=[];
  eq(v.eye,n);
  for(const k of study)samples.push(await atTick(q,k,seen));
  for(const s of v.shots.filter(s=>!study.includes(s.step)||s.label.startsWith('end-'))){
    const r=v.log[s.index];eq([s.clock,s.frames.length,s.frames[0].frame],[r.clock,1,r.frame]);
    checkDraw(s.frames[0]);
    const [rgb]=await decode(dir,s,seen);
    const black=rgb.every(x=>x===0);
    rest.push({label:s.label,clock:s.clock,step:s.step,rgb:sha(rgb),phase:r.phase,black});
  }
  eq(fs.readdirSync(dir).sort(),[...seen].sort());
  eq(v.shots.length,study.length*parts.length+rest.length);
  const out={mode:p.mode,visit:q.visit,observations:q.observations,files:seen.size,samples,rest};
  console.log('Pixels',p.mode,seen.size,'files',samples.length,'instants',samples.reduce((a,r)=>a+r.restores,0),
    'restorations',hash(out));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...modes]=process.argv.slice(2);
  for(const key of modes.length?modes:visits){
    const data=await audit(readVisit(join(w,'box484-'+key),key));
    console.log('Report',JSON.stringify(data));
  }
}
