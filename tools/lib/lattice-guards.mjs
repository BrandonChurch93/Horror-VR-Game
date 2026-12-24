// R669. Reconstruct the two eye buffers from the receipt a second way.
// No game playback, common pixel meter or route code. Count in 4 by 4
// squares, excluding any RGB triplet affected by the bare bulb redraw.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {evidence} from './shrine-guards.mjs';
const eq=assert.deepStrictEqual,n=640;
const rev='4fba1ddfbad12b6c7bd16346b87737934d281e48';
const modes=['probe','dark','read','wait'];
const delta=(a,b,i)=>Math.abs((a[i]+a[i+1]+a[i+2])-(b[i]+b[i+1]+b[i+2]));
const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const Y=(a,k)=>(.2126*a[k]+.7152*a[k+1]+.0722*a[k+2])/16;

// The shadow of a projected head does not imply visibility. Count the
// pixels over its projected footprint separately from the entire figure.
export function count(images,side,s,q,off){
  const e=q.eyes[side],m=off?e.shellOff:e;
  const a=images.get(off?'slot':'live'),z=images.get(off?'slotPursuer':'pursuer');
  const b=images.get(off?'slotBulb':'bulb');
  const dots=new Set();
  for(const [at,len] of s.head[side]){
    assert(at>=0&&len>0&&at+len<=n*n);
    for(let i=at;i<at+len;i++){assert(!dots.has(i));dots.add(i);}
  }
  const body=[0,0,0,0],bulb=[0,0],all=[0,0,0,0];
  let cells=0,total=0,lit=0,peak=0;
  for(let top=0;top<n;top+=4)for(let left=0;left<n;left+=4){
    let shown=0,empty=0;
    for(let v=top;v<top+4;v++)for(let u=left;u<left+4;u++){
      const i=3*(v*2*n+side*n+u);
      const bright=Math.max(a[i],a[i+1],a[i+2]);
      lit+=+(bright>0);peak=Math.max(peak,bright);
      const mesh=changed(a,b,i);
      shown+=Y(a,i);empty+=Y(mesh?a:z,i);
      if(mesh){bulb[0]++;bulb[1]+=+(delta(a,b,i)>9);}
      if(!changed(a,z,i))continue;
      const hit=+dots.has(v*n+u),strong=+(delta(a,z,i)>9);
      all[0]++;all[1]+=strong;all[2]+=hit;all[3]+=hit*strong;
      if(!mesh){body[0]++;body[1]+=strong;body[2]+=hit;body[3]+=hit*strong;}
    }
    const d=Math.abs(shown-empty);
    if(d>12){cells++;total+=d;}
  }
  const list=x=>[x.changed,x.strong,x.inside,x.headStrong];
  const mean=cells?+(total/cells).toFixed(1):0;
  const g=m.body.grid;
  eq([cells,mean,cells>=12&&mean>=16],[g.changed,g.meanDifference,g.clears]);
  eq([body,bulb,dots.size],[list(m.body),[m.bulb.changed,m.bulb.strong],m.body.projected]);
  if(!off)eq([all,lit,peak],[list(e.all),q.range[side].lit,q.range[side].peak]);
  return [body,bulb,dots.size,cells,mean,lit,peak];
}

// The recorded view is camera.matrixWorld, not its inverse. Cast through
// the same pixel centres as xr.headIn. This is a map check, not a depth
// reading: do not label a single wall the sole cause of a missing figure.
function partition(s,wall){
  const mid=(wall.x0+wall.x1)/2;
  assert(s.source.root[0]<wall.x0);
  return s.draw.eyes.map(({view,proj},e)=>{
    const world=new Matrix4().fromArray(view),unproject=new Matrix4().fromArray(proj).invert();
    const eye=new Vector3().setFromMatrixPosition(world),d=new Vector3();
    assert(eye.x>wall.x1);
    let rays=0,hits=0;
    for(const [begin,len] of s.head[e])for(let i=begin;i<begin+len;i++){
      d.set(2*(i%n+.5)/n-1,1-2*(Math.floor(i/n)+.5)/n,.5)
        .applyMatrix4(unproject).applyMatrix4(world).sub(eye);
      const t=(mid-eye.x)/d.x,y=eye.y+t*d.y,z=eye.z+t*d.z;
      rays++;
      if(t>0&&y>=0&&y<=wall.h&&z>=wall.y0&&z<=wall.y1)hits++;
    }
    assert(rays>0);eq(hits,rays,'head rays through part3 at '+s.step+' eye '+e);
    return hits;
  });
}

// At the first glimpse check the actual pixels, including the bulb.
// With the instruction still up, removing only the tablet must restore
// the dark run, and every lost strong pixel must be under the tablet.
function glimpse(dark,images){
  const live=images.get('live'),absent=images.get('pursuer'),off=images.get('noTablet');
  assert(off.equals(dark.live));
  return [0,1].map(e=>{
    let whole=0,covered=0,remaining=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      const before=delta(off,dark.absent,i)>9,after=delta(live,absent,i)>9;
      if(before){
        whole++;
        if(!after){assert(changed(live,off,i));covered++;}
      }
      if(after){assert(before);remaining++;}
    }
    return [whole,covered,remaining];
  });
}
export async function check(){
  sharp.cache(false);sharp.concurrency(1);
  const {visit,decode,book,finish}=evidence(516,'lattice',rev,modes);
  const map=JSON.parse(readFileSync(new URL('../../data/map.json',import.meta.url)));
  const walls=map.furn.filter(f=>f.id==='part3');
  eq(walls.length,1);
  const [wall]=walls;
  eq([wall.room,wall.kind,wall.shape],['paintings','wall','rect']);
  const dark=new Map(),paired=[],gap=[];
  const compare=[4800,4801,4816,4831,4846,4861,4875,4876];
  let first=null;
  const seen=[],off=[],events=[];
  let frames=0;
  for(const [i,mode] of modes.entries()){
    const v=visit(i);
    eq([v.first.seed,v.first.night],[12,1]);
    const contacts=v.beats.filter(x=>x.witness.knows===19).map(x=>x.witness.t);
    eq(contacts,mode==='read'?[81.25,81.5]:[]);
    const lifts=v.log.filter(x=>x.controls?.left?.buttons[4]===1).map(x=>x.game.steps);
    eq(lifts,mode==='read'?[4800]:mode==='wait'?[5055]:[]);
    events.push([mode,contacts,lifts]);
    for(const s of v.shots){
      const q=book.views[seen.length],r=v.log[s.index];
      eq([q.m,q.k,q.age,q.t,q.phase,q.live,q.cover,q.mode,q.root],
        [mode,s.step,s.age??0,r.t,r.phase,s.frames[0].rgb,r.game.phase,r.actors[1].mode,s.source.root]);
      const images=await decode(mode,s);frames+=images.size;
      for(const key of ['held','again'])assert(images.get(key).equals(images.get('live')));
      const id=[mode,s.step,s.age??0];
      seen.push([id,...[0,1].map(e=>count(images,e,s,q,false))]);
      if(images.has('slot'))off.push([id,...[0,1].map(e=>count(images,e,s,q,true))]);
      if(mode==='dark'&&s.step>=4531&&s.step<=5026&&(s.step-4531)%15===0&&
          q.eyes.every(e=>!e.all.changed)){
        gap.push([q.t,...partition(s,wall)]);
        if(s.step===4756)assert(images.get('slot').equals(images.get('slotPursuer')));
      }
      if(!compare.includes(s.step))continue;
      if(mode==='dark'){
        dark.set(s.step,{s,q,live:images.get('live'),bare:images.get('bare'),absent:images.get('pursuer')});
      }else if(mode==='read'){
        const ref=dark.get(s.step);
        eq([s.draw.eyes,q.t],[ref.s.draw.eyes,ref.q.t]);
        const same=s.step<4876;
        eq([images.get('noTablet').equals(ref.live),images.get('clear').equals(ref.bare)],[same,same]);
        if(!same){eq([ref.q.mode,q.mode],['search','open']);continue;}
        eq([s.head,s.source],[ref.s.head,ref.s.source]);
        if(s.step===4816)first=glimpse(ref,images);
        paired.push([s.step,...[ref.q,q].map(row=>row.eyes.every(e=>e.body.grid.clears))]);
      }
    }
  }
  eq(gap.map(r=>r[0]),[78.5,78.75,79,79.25,79.5,79.75,80]);eq(gap[3].slice(1),[114,115]);
  eq(paired,compare.slice(0,-1).map(k=>[k,k>=4831,k>=4846]));
  eq(first,[[119,119,0],[149,0,149]]);
  eq([seen.length,off.map(r=>r[0][1])],[107,[4546,4576,4756,4876,4936]]);
  eq(seen.length,book.views.length);
  const files=finish(frames);
  console.log('Occlusion',JSON.stringify({gap,paired,first}));
  const hash=createHash('sha256').update(JSON.stringify({seen,off,events})).digest('hex');
  console.log('Independent eyes',seen.length,off.length,frames,files,hash);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
