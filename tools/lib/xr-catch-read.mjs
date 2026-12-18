// Lead QA only. Read the owner's catch comparisons; never start a browser.
// node tools/lib/xr-catch-read.mjs GAME --prefix LOG [whole bytes]
// node tools/lib/xr-catch-read.mjs GAME --report PART2.json [--pictures]
// node tools/lib/xr-catch-read.mjs --self-test
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [root,mode,file,bytes] = process.argv.slice(2);
const sha = b => createHash('sha256').update(b).digest('hex');
const names = ['statue','lamp','listener'];
const pc = (n,total) => Math.round(n/total*100*10)/10; // same order as xrtest's pc()
const cellCount = (w,h) => Math.floor(w/4)*Math.floor(h/4);
const inRange = (x,n) => Number.isInteger(x) && x >= 0 && x <= n;
function exact(share,n) {
  assert(Number.isFinite(share) && share >= 0 && share <= 1);
  const k = Math.round(share*n);
  assert.equal(k/n,share,'not a whole number of cells');
  return [k,k];
}
// The log prints percentages to one decimal. Invert rounding; never assume
// the centre of a percentage bin was the observed count.
function rounded(percent,n) {
  let lo,hi;
  for (let k=0; k<=n; k++) if (pc(k,n) === percent) { lo ??= k; hi=k; }
  assert(lo !== undefined,'impossible rounded count');
  return [lo,hi];
}
// A: removing the actor changes the cell by >8. B: a ray through the
// centre hits its head proxy AND removing the light dims the cell by >8.
// No per-cell masks in the report. |A ∩ B| is in [a+b−N, min(a,b)],
// clamped at zero. The sets must be from the same step and eye.
function overlap(total,a,b) {
  for (const range of [a,b]) assert(range.length === 2 && range[0] <= range[1] && range.every(x => inRange(x,total)));
  return [Math.max(0,a[0]+b[0]-total),Math.min(a[1],b[1])];
}
function eye(total,changed,n,lit) {
  assert(inRange(n,total) && lit[1]<=n);
  return { changed,headRays:n,brighterUnderBeam:lit,common:overlap(total,changed,lit) };
}
function measure(p,n) {
  assert(p.shown && p.dark === 0 && p.oneStep && p.leftOut && p.head.length === 2);
  return p.head.map((h,e) => {
    const amt = exact(p[e?'right':'left'],n);
    assert(amt[0] <= exact(p[e?'anyRight':'anyLeft'],n)[0]);
    if (!h.n) {
      assert.deepEqual([h.lit,h.mean,h.meanDark],[null,null,null]);
      return eye(n,amt,h.n,[0,0]);
    }
    assert([h.mean,h.meanDark].every(x=>Number.isFinite(x) && x>=0 && x<=255));
    return eye(n,amt,h.n,exact(h.lit,h.n));
  });
}
function fromSeries(f) {
  assert.equal(f.by,f.who);
  const n=cellCount(...f.eye);
  assert(n>0 && f.series.length);
  const rows=f.series.filter(p=>p.shown && p.dark === 0).map(p=>({step:p.steps,eyes:measure(p,n)}));
  const walk=f.walk, near=f.near;
  assert(rows.length && walk.length && near.read===walk.length && near.gaps===0);
  assert.equal(rows[0].step,walk[0][0]);
  assert.equal(near.steps.length,walk.length);
  for (const [i,w] of walk.entries()) {
    assert.equal(w[0],walk[0][0]+i);
    assert.equal(near.steps[i][0],w[0]);
  }
  for (const [i,p] of rows.entries()) assert.equal(p.step,walk[0][0]+4*i);
  assert(inRange(walk.at(-1)[0]-rows.at(-1).step,3));
  const shot=f.series.find(p=>p.steps===f.shotAt);
  assert.deepEqual(shot,f.atLungeEnd);
  assert(shot && f.noise===0 && f.noiseAny===0,'missing or changing repeat without the figure');
  const first=(e,key)=>rows.find(p=>key(p.eyes[e]))?.step ?? null;
  const timing=[0,1].map(e=>({
    firstActorChange:first(e,h=>h.changed[0]>0),
    firstHeadRay:first(e,h=>h.headRays>0),
    firstHeadRayWithLightResponse:first(e,h=>h.brighterUnderBeam[0]>0),
    firstGuaranteedOverlap:first(e,h=>h.common[0]>0)
  }));
  return { who:f.who,cellsPerEye:n,firstStep:walk[0][0],lastStep:walk.at(-1)[0],
    samples:rows.length,timing,shot:f.shotAt,lightSample:f.lightOnHead?.step ?? null,
    shotEyes:measure(shot,n),throughShot:rows.filter(p=>p.step<=f.shotAt) };
}

function fromLine(s) {
  const [,who]=s.match(/caught by: (statue|lamp|listener);/);
  const [,w,h]=s.match(/stand-in left out: true \(each eye (\d+) by (\d+) pixels, in squares of 4 pixels a side;/);
  const [,shot,a,b]=s.match(/when its lunge has ended \(step (\d+)\): ([\d.]+) % and ([\d.]+) %,/);
  const [,light]=s.match(/the light on its head when its lunge has ended \(step (\d+);/);
  const heads=[...s.matchAll(/in the (left|right) eye (\d+) squares show its head, at a mean of [\d.]+ of 255 with the flashlight and [\d.]+ without, ([\d.]+) % of them brighter by more than 8/g)];
  assert.deepEqual(heads.map(v=>v[1]),['left','right']);
  const n=cellCount(+w,+h);
  assert(n>0);
  const summary={who,cellsPerEye:n,shot:+shot,lightSample:+light};
  // The first lit sample can be later than the screenshot. Never mix them.
  if (light!==shot) return {...summary,shotEyes:null,reason:'different steps'};
  return {...summary,shotEyes:heads.map(([,side,count,p],e)=>
    eye(n,rounded(+[a,b][e],n),+count,rounded(+p,+count)))};
}
// A spatial diagnostic on the original PNG, NOT the omission test. Use the
// centre quarter of each dimension, not a segmented head or a JPEG crop.
// Count each shared edge exactly once; never compare across the stereo seam.
function centre(rgb,w,h,e) {
  assert(w>0 && h>0 && w%32===0 && h%32===0 && (e===0 || e===1));
  assert.equal(rgb.length,w*h*6);
  const W=w/16,H=h/16,x0=w*3/8,y0=h*3/8;
  const cells=new Float64Array(W*H),at255=[0,0,0];
  let any255=0,white=0;
  for(let y=0;y<4*H;y++) for(let x=0;x<4*W;x++) {
    const k=3*((y0+y)*w*2+w*e+x0+x);
    const r=rgb[k],g=rgb[k+1],b=rgb[k+2];
    at255[0]+=+(r===255);at255[1]+=+(g===255);at255[2]+=+(b===255);
    any255+=+(Math.max(r,g,b)===255);white+=+(Math.min(r,g,b)===255);
    cells[(y>>2)*W+(x>>2)]+=(.2126*r+.7152*g+.0722*b)/16;
  }
  let pairs=0,above8=0,maxDelta=0,lo=Infinity,hi=-Infinity,total=0;
  for(const [i,v] of cells.entries()) {
    const count=j=>{
      const d=Math.abs(v-cells[j]); pairs++;
      above8+=+(d>8); maxDelta=Math.max(maxDelta,d);
    };
    if(i>=W)count(i-W);
    if(i%W)count(i-1);
    lo=Math.min(lo,v);hi=Math.max(hi,v);total+=v;
  }
  assert.equal(pairs,2*W*H-W-H);
  return {x0,y0,width:4*W,height:4*H,pixels:W*H*16,at255,any255,white,
    cells:W*H,lo,hi,mean:total/cells.length,pairs,above8,maxDelta};
}
async function pictures(report) {
  const {default:sharp}=await import('sharp');
  const frames=[];
  for(const f of report.catchFills) {
    const group=report.pictures.filter(p=>p.tag==='catch-'+f.who);
    assert.equal(group.length,1);
    const p=group[0];
    assert.equal(p.phase,'caught');
    assert.equal(p.catchStep,f.shotAt);
    assert.equal(p.file,'out/work/302second/eye-catch-'+f.who+'.png');
    const png=read(join(root,p.file));
    const src=sharp(png);
    assert.equal((await src.metadata()).format,'png');
    const {data,info}=await src.removeAlpha().raw().toBuffer({resolveWithObject:true});
    const [w,h]=f.eye;
    assert.deepEqual([info.width,info.height,info.channels],[2*w,h,3]);
    frames.push({who:f.who,step:p.catchStep,png:sha(png),rgb:sha(data),
      centres:[0,1].map(eye=>centre(data,w,h,eye))});
  }
  return {scope:'Central quarter of each dimension. Adjacent 4x4 cell differences within one PNG, not actor omission or a recognition score. 255 is the output value, not proof of the cause.',frames};
}
function selfTest() {
  const rgb=Buffer.alloc(32*32*6);
  for(let y=0;y<32;y++) for(let x=0;x<64;x++) {
    const k=3*(64*y+x);
    if(x>=32)rgb.fill(255,k,k+3);
    else if(x>=16)rgb[k]=255;
  }
  const l=centre(rgb,32,32,0),r=centre(rgb,32,32,1);
  assert.deepEqual([l.pairs,l.above8,l.white,l.at255],[4,2,0,[32,0,0]]);
  assert.deepEqual([r.pairs,r.above8,r.white,r.at255],[4,0,64,[64,64,64]]);
  assert.throws(()=>centre(rgb,32,32,2));
  // Exhaust every pair of masks on four cells, including disjoint sets.
  for(let a=0;a<16;a++) for(let b=0;b<16;b++) {
    const bits=m=>m.toString(2).replaceAll('0','').length;
    const [lo,hi]=overlap(4,[bits(a),bits(a)],[bits(b),bits(b)]);
    assert(lo<=bits(a&b) && bits(a&b)<=hi);
  }
  for(const n of [1,6,311,6400]) for(const count of [0,1,Math.floor(n/2),n]) {
    const [min,max]=rounded(pc(count,n),n); assert(min<=count && count<=max);
    assert.deepEqual(exact(count/n,n),[count,count]);
  }
  assert.throws(()=>exact(.3,4)); assert.throws(()=>rounded(50,3));
  const head={n:2,lit:1,mean:99,meanDark:5}, none={n:0,lit:null,mean:null,meanDark:null};
  const p={shown:true,dark:0,leftOut:true,oneStep:true,left:.25,right:1,anyLeft:.5,anyRight:1,head:[none,head]};
  const f={by:'lamp',who:'lamp',eye:[8,8],series:[{...p,steps:0},{...p,steps:4,head:[head,head],left:1,anyLeft:1}],
    walk:[[0],[1],[2],[3],[4]],near:{read:5,gaps:0},noise:0,noiseAny:0,shotAt:4};
  f.near.steps=structuredClone(f.walk); f.atLungeEnd=f.series[1];
  assert.deepEqual(fromSeries(f).timing.map(t=>t.firstHeadRay),[4,0]);
  assert.deepEqual(fromSeries(f).shotEyes.map(h=>h.common),[[2,2],[2,2]]);
  assert.throws(()=>fromSeries({...f,noise:.001}));
  assert.throws(()=>fromSeries({...f,series:[f.series[1]]}));
  assert.throws(()=>measure({...p,oneStep:false},4));
  console.log('Synthetic masks, rounding, separate eyes, gaps, movement and step controls passed.');
}

if(root==='--self-test') selfTest();
else {
  assert(mode==='--prefix' || mode==='--report');
  const log=mode==='--prefix', data=read(file), length=log ? Number(bytes ?? data.lastIndexOf(10)+1) : data.length;
  const raw=data.subarray(0,length);
  const tool=fileURLToPath(new URL('./xr-parts-read.mjs',import.meta.url));
  const head=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
  const source=sha(read(join(root,'tools/xrtest.mjs')));
  assert.equal(source,'e073fc7e464de7d05518700d85ec8532967d6615015baa7b7a66403e8c480daf');
  const control=JSON.parse(execFileSync(process.execPath,[tool,root,...(log ?
    ['--prefix','2',file,String(length)]:['--reports',file])],{encoding:'utf8'}));
  let catches,still;
  if(log) {
    assert.equal(sha(raw),control.reading.sha256);
    const lines=raw.toString().split('\n');
    assert(lines[0].includes('XRTEST part 2 of 3') && lines[0].includes(head.slice(0,7)),'check the run heading');
    catches=lines.filter(s=>s.startsWith('PASS  the catch, measured: how much of each eye')).map(fromLine);
  } else {
    assert(bytes===undefined || bytes==='--pictures');
    const r=JSON.parse(raw);
    assert.equal(sha(raw),control.readings[0].sha256);
    assert.equal(r.part.part,2);
    assert.deepEqual(r.catchFills.map(f=>f.who),names);
    catches=r.catchFills.map(fromSeries);
    if(bytes==='--pictures')still=await pictures(r);
  }
  assert(catches.length && catches.every((c,i)=>c.who===names[i]));
  console.log(JSON.stringify({head,source,bytes:length,sha256:sha(raw),
    scope:log?'Partial log only. Counts bounded using rounded percentages. First samples unknown.':
      'First recorded samples every fourth step, not exact onset. No conclusion between samples.',
    limit:'Common cells: head-proxy ray, beam response and actor difference, not a face identification or a physical headset test.',
    catches,still},null,2));
}
