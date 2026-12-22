// R594, player-view checks. Count what was actually drawn on this eye.
// Never infer characters from a bright colour, a mesh box or the other eye.
// node tools/lib/locker-layers-check.mjs GAME TREE LAYERS_L LAYERS_R MATRIX_L1 MATRIX_R1
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {sha,hash} from './listener-walk.mjs';
import {choose,script,observe,validateDesk,moments,waits,layers,xor} from './locker-layers.mjs';
import {aperture} from './hiding-aperture.mjs';
import {common,transition,rules,same,near} from './hiding-first.mjs';
import {program} from './cover-sample.mjs';
import {plan,hands} from './cover-plan.mjs';
import {load} from './cover-audit.mjs';
import {restoreCells} from './cover-view.mjs';
import {prior} from './locker-gap-live.mjs';
import {deskFace} from './desk-pixels.mjs';
import {office} from './desk-live.mjs';
import {gl} from './xr-edge-pair.mjs';

const eq=assert.deepEqual,n=800,size=6*n*n;
const [game,tree,...dirs]=process.argv.slice(2);eq(dirs.length,4);
const face=deskFace(read('public/rooms/office.glb')),P=await plan();
const steps=[1338,1341,1358,1430];
sharp.cache(false);sharp.concurrency(1);

async function rgb(bytes,key){
  const {data,info}=await sharp(bytes,{failOn:'warning',limitInputPixels:2*n*n}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,data.length,sha(data)],[2*n,n,3,size,key]);
  return data;
}
async function recover(p,q,part){
  eq(p.frames.map(f=>f.omit),layers);validateDesk(p,face);
  const b=part(p.label+'.webp'),first=p.frames[0];eq(sha(b),first.image.webp);
  const base=await rgb(b,first.image.rgb),all=[];
  for(const [k,f] of p.frames.entries()){
    eq([f.frame,f.words,f.handle],[q.frame+1+k,q.words,q.edge.handle]);
    // Layers.set(31) stores an unsigned 32-bit value. Derive it from
    // the named omission, independently of the frame's sequence number.
    const off=(1<<31)>>>0;
    eq(f.masks,[f.omit.includes('text')?off:1,f.omit.includes('handle')?off:1]);
    eq([f.draws.omit,f.draws.skipped,f.draws.error],[false,0,0]);assert(f.draws.canvas>0);
    assert(/^[0-9a-f]{64}$/.test(f.image.raw));
    let a=base;
    if(f.image.delta){
      const pack=part(p.label+'-'+k+'.gz');eq(sha(pack),f.image.delta);
      a=xor(gunzipSync(pack,{maxOutputLength:size}),base);assert(!a.equals(base));
    }
    eq(sha(a),f.image.rgb);
    eq([0,1].map(e=>gl(a,n,e)),f.gl);all.push(a);
  }
  assert(all.at(-1).equals(base));return all;
}

// Multi-source flood with eight neighbours. Gap is centre to centre in
// pixels in the maximum-coordinate metric. A shared sample is 0, touching
// edges or corners are 1. No contributing pixels gives null, not a pass.
function distance(ink,w){
  const d=new Uint16Array(ink.length).fill(w),list=new Uint32Array(d.length);
  let end=0;
  for(let i=0;i<ink.length;i++)if(ink[i]){d[i]=0;list[end++]=i;}
  assert(end>0);
  for(let at=0;at<end;at++){
    const i=list[at],x=i%w,y=Math.floor(i/w);
    for(let dy=Math.max(-1,-y);dy<=Math.min(1,w-y-1);dy++)
      for(let dx=Math.max(-1,-x);dx<=Math.min(1,w-x-1);dx++){
        const j=i+dx+dy*w;
        if(d[j]===w){d[j]=d[i]+1;list[end++]=j;}
      }
  }
  eq(end,w*w);return d;
}
{
  const t=new Uint8Array(25);t[0]=t[18]=1;
  const d=distance(t,5);
  for(let i=0;i<25;i++){
    const x=i%5,y=Math.floor(i/5);eq(d[i],Math.min(Math.max(x,y),Math.max(Math.abs(x-3),Math.abs(y-3))));
  }
}
const changed=(a,b,j)=>a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2];
const rect=()=>[n,n,-1,-1];
function extend(box,x,y){
  box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
}
function projected(eye,world,vertices){
  const m=new Matrix4().fromArray(eye.projection)
    .multiply(new Matrix4().fromArray(eye.view)).multiply(new Matrix4().fromArray(world));
  const out=rect();
  for(const v of vertices){
    const a=new Vector3(...v).applyMatrix4(m);assert(Math.abs(a.z)<1);
    extend(out,n*(1+a.x)/2,n*(1-a.y)/2);
  }
  return out;
}
const within=(q,x,y)=>x+1>=q[0]&&y+1>=q[1]&&x<=q[2]&&y<=q[3];
function measure(p,a,e,statue){
  const [game,noText,noHandle,neither,noDesk,noTextDesk,noHandleDesk,bare]=a;
  const geo=p.eyes[e],{width,height}=XR.words.prompt;
  eq(geo.viewport,[e*n,0,n,n]);eq(p.planes[0].name,'xr words prompt');
  const board=projected(geo,p.planes[0].world,[-1,1].flatMap(x=>[-1,1].map(y=>[x*width/2,y*height/2,0])));
  const strip=projected(geo,p.desk.world,face.vertices);
  const box=p.bounds[e];assert(box.whole&&box.ahead);
  for(const [i,v] of [box.across[0],box.down[0],box.across[1],box.down[1]].entries())
    assert(Math.abs(v*n-board[i])<1,'projected board drift');
  const ink=new Uint8Array(n*n),bounds=rect(),window=p.inside?aperture(p.hide,p.head,e):null;
  const idx=i=>3*(i+Math.floor(i/n)*n+e*n);
  let letters=0;
  for(let i=0;i<n*n;i++)if(changed(game,noText,idx(i))){
    const x=i%n,y=Math.floor(i/n);
    assert(within(board,x,y));extend(bounds,x,y);ink[i]=1;letters++;
  }
  const d=distance(ink,n),sample=()=>({pixels:0,overlap:0,gap:null});
  const result={handle:sample(),desk:sample()};
  if(window){result.clear=sample();result.rim=sample();}
  if(statue)result.figure=sample();
  let handleOnDesk=0,deskCovered=0,handleCovered=0;
  function add(q,i){
    q.pixels++;if(ink[i])q.overlap++;q.gap=Math.min(q.gap??n,d[i]);
  }
  for(let i=0;i<n*n;i++){
    const j=idx(i);
    // Text is not in either member of the two pairs. Opaque text cannot
    // make an actual handle or desk behind a letter disappear from the test.
    const handle=changed(noText,neither,j),desk=changed(noText,noTextDesk,j);
    if(handle){add(result.handle,i);if(!changed(game,noHandle,j))handleCovered++;}
    if(desk){
      assert(within(strip,i%n,Math.floor(i/n)),'unrelated mesh changed');
      add(result.desk,i);if(!changed(game,noDesk,j))deskCovered++;
    }
    if(changed(noTextDesk,bare,j)&&changed(neither,bare,j))handleOnDesk++;
    // If neither object is drawn at a pixel, removing the other one cannot
    // change what the lettering covers there.
    if(!changed(neither,bare,j)&&!changed(noTextDesk,bare,j)){
      assert(!changed(game,noHandleDesk,j)&&!changed(noText,bare,j));
    }
    if(window){
      const which=window.point(i);
      if(which<2)add(which?result.rim:result.clear,i);
    }
    if(statue&&changed(statue[0],statue[1],j))add(result.figure,i);
  }
  assert(result.desk.pixels>0);if(p.inside)assert(result.handle.pixels>0);
  if(statue)assert(result.figure.pixels>0);
  return {eye:hands[e],letters,bounds,...result,handleOnDesk,handleCovered,deskCovered};
}
async function verify(c,earlier,hand){
  const {v,part,visit}=c,config=choose(P,hand),r=config.rows[0],t=config.times;
  eq([v.summary.game,v.summary.tree],[game,tree]);common(v,config,v.summary);
  eq([v.base,v.program,v.hook],[sha(program(config)),sha(script(config)),sha(observe.toString())]);
  eq(v.requests.filter(a=>a.key==='rooms/office.glb').map(a=>a.hash),[office]);
  eq(v.views.map(p=>p.label),moments);eq(v.views.map(p=>p.step),steps);
  const attempt=v.visits[0],{log}=attempt,by=Object.fromEntries(log.map(f=>[f.key,f]));
  eq([attempt.code,attempt.auto,attempt.open,attempt.absent],['H22',true,true,false]);
  eq(earlier.v.summary,prior);eq(earlier.v.config.name,'matrix-'+hand+'-1');
  const original=earlier.v.visits.find(b=>b.code==='H22'),old=earlier.v.views.find(s=>s.label===r.id+'-view');
  const take=f=>[f.key,f.step,f.n,f.t,f.pos,f.hand,f.squeeze,f.use,f.trigger,f.phase,f.x,f.z,f.rig,f.cut,f.bounds,f.words,f.edge];
  eq(log.filter(f=>!f.key.startsWith('wait')).map(take),original.log.map(take));
  let step=0,frame=v.begin.frame;
  for(const f of log){
    if(step<waits)eq([f.key,f.n,f.squeeze],['wait'+step,Math.min(waits-step,60),0]);
    step+=f.n;
    eq([f.step,f.asked,f.frame,f.missing,f.draws.omit,f.draws.error],[step,step,++frame,null,true,0]);
    if(moments.includes(f.key))frame+=layers.length;
  }
  const requests=[],events=[];
  for(const mode of ['in','out']){
    const trial=mode==='in'?attempt.entry:attempt.exit;
    eq([trial.kind,trial.falsePress],['release',false]);
    transition({mode,r,by,t,trial,sent:by[mode+'-finish'],requests,events,matrix:true});
  }
  near(by['out-half'].edge.d,r.push/2);eq(by['out-half'].edge.held,true);
  rules(v,t,step,requests,events);
  const rows=[];
  for(const [index,p] of v.views.entries()){
    const q=by[p.label];eq([p.step,p.clock,p.bounds,p.inside,p.stand],[q.step,q.t,q.bounds,index<3,index===0]);
    same(p.planes[1].world.slice(12,15),q.edge.handle);
    const a=await recover(p,q,part);let statue=null;
    if(p.stand){
      eq([p.step,p.clock,p.hide,p.subject,p.head],[old.step,old.clock,old.hide,old.subject,old.frames[0].head]);
      const saved=earlier.part(old.label+'.webp');eq(sha(saved),old.webp);
      assert(a[0].equals(await rgb(saved,old.frames[0].image.rgb)),'different first player view');
      const pack=earlier.part(old.label+'.cells.gz');eq(sha(pack),old.packed);
      const raw=gunzipSync(pack,{maxOutputLength:148*n*n/8});eq(sha(raw),old.cells);
      statue=restoreCells(raw,n);
    }
    const eyes=[0,1].map(e=>measure(p,a,e,statue));
    const row={hand,step:q.step,label:q.key,words:q.words,texture:sha(p.texture),rgb:sha(a[0]),eyes};
    rows.push(row);console.log('Layer',JSON.stringify(row));
  }
  c.complete();return {visit,prior:earlier.visit,hand,steps:step,frames:frame-v.begin.frame,events:v.events.length,
    packets:log.length,requests:v.requests.length,draws:v.views.length*layers.length,rows};
}
const visits=dirs.map(load),records=[];
eq(visits[0].v.summary,visits[1].v.summary);
for(const [i,hand] of hands.entries())records.push(await verify(visits[i],visits[i+2],hand));
const digest=hash(records);
console.log('Layer totals',JSON.stringify(records.map(({rows,...q})=>q)));
console.log('Locker evidence',digest);
