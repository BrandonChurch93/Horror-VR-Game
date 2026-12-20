// R492, part 2. Check the normal-speed catches, not the staged catch in
// the first visit. Read CLOSED reports only. No game or renderer here.
// node tools/lib/xr-impact-read.mjs CANDIDATE
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {candidate,sha} from './xr-split-evidence.mjs';

const eq=assert.deepEqual;
const C=JSON.parse(read('config/rules.json')).stage.catch;
const who=['statue','lamp','listener'],names=['Statue','Lamplighter','Listener'];
const degree=Math.PI/180;
const edge=Number(read('src/main.js','utf8').match(/const camera = new THREE\.PerspectiveCamera\([^,]+,[^,]+, ([.\d]+),/)[1]);
eq([hz,edge],[60,.05]);
const approx=(a,b,d)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=d,a+' vs '+b);
const whole=(x,lo,hi)=>assert(Number.isSafeInteger(x)&&x>=lo&&x<=hi,'out of range: '+x);
const digits=(x,n)=>Math.round(x*10**n)/10**n;
const eyeGap=.063; // IWER's default; also reported by the headset entry checks

// The 20 cm wide trunk and flap are centred on the midpoint of the eyes.
// Both eyes are inside this width, so the closest distance can be found in
// the side elevation alone. These lengths are the R190 fixture in xr/index.
// Do not use its hand answers, skin matrices or triangle queries as inputs.
export function fixture(j){
  for(const e of j.eyes)assert(e.length===3&&e.every(Number.isFinite));
  eq(j.eyes.length,2);
  approx(Math.hypot(...j.eyes[0].map((x,i)=>x-j.eyes[1][i])),eyeGap,1e-6);
  const span=Math.hypot(.2,.3),aim=90+Math.atan2(.3,.2)/degree;
  approx(j.aim,aim,1e-10);
  // At rest: 19 cm vertically to the upper edge, 30 cm ahead.
  // Through the eye: the skin is 1 cm from the centre of the flap.
  // Four degrees short: normal distance to the midplane less half thickness.
  assert(span<.4&&.4-span>.01&&.1-eyeGap/2>.01);
  const expected=[Math.hypot(.19,.3),.01,span*Math.sin(4*degree)-.01];
  const limits=[0,aim,aim-4];
  eq(j.poses.length,3);
  let worst=0,checks=0;
  const rows=j.poses.map((p,i)=>{
    approx(p.deg,limits[i],1e-10);
    const inside=i===1?['flap']:[];
    eq(p.want.length,2);
    for(const w of p.want){
      approx(w.nearest,expected[i],1e-6);
      eq([w.part,w.inside],['flap',inside]);
    }
    const label='flap 0.2 x 0.02 x 0.4',cuts=[];
    for(const [k,how,n] of [['closed','skin',24],['open','shapes',22]]){
      eq(p[k].length,2);
      const count=[];
      for(const e of p[k]){
        eq([e.near,e.parts,e.lines,e.part,e.inside],[edge,2,144,label,inside.map(()=>label)]);
        eq(e.joints,{meshes:1,triangles:n,corners:n*3,inside:how,shapes:2});
        approx(e.nearest,expected[i],.0005);
        assert(Math.abs(e.nearest-expected[i])<.0005);
        worst=Math.max(worst,Math.abs(e.nearest-expected[i]));
        eq(e.nearest<edge,i>0);
        whole(e.cut,i===2?1:0,i===2?e.lines:0);
        eq(e.cutPart,i===2?label:null);
        count.push(e.cut); checks++;
      }
      cuts.push(count);
    }
    eq(cuts[0],cuts[1]);
    return {degrees:limits[i],expectedM:expected[i],inside,cutRays:cuts[0]};
  });
  return {rows,checks,maxErrorM:worst};
}

// A head ray may land on a surface in front of that head. A changing
// cell may be an arm or a shadow. Only bound their intersection; the
// report saves no per-cell mask. Never combine different instants or eyes.
function cells(q,n){
  whole(n,1,6400);approx(q,Math.round(q*n)/n,0);assert(q>=0&&q<=1);
  return Math.round(q*n);
}
export function coverage(p){
  eq([p.oneStep,p.shown,p.leftOut,p.dark,p.head.length],[true,true,true,0,2]);
  return p.head.map((h,e)=>{
    const changed=cells(e?p.right:p.left,6400),any=cells(e?p.anyRight:p.anyLeft,6400);
    assert(any>=changed);whole(h.n,0,6400);
    const lit=h.n?cells(h.lit,h.n):0;
    if(!h.n)eq([h.mean,h.meanDark,h.lit],[null,null,null]);
    else assert([h.mean,h.meanDark].every(k=>Number.isFinite(k)&&k>=0&&k<=255));
    return {changed,any,head:h.n,lit,common:[Math.max(0,changed+lit-6400),Math.min(changed,lit)]};
  });
}

export function impact(f,i){
  const {near:n,walk:w,series,shotAt:s,lungeOff:o}=f;
  eq([f.who,f.by,f.eye],[who[i],who[i],[320,320]]);
  // The suite allows <1% of the repeat to change. Keep any such
  // difference visible in this report, not an assumption of equality.
  assert(Number.isFinite(f.noise)&&Number.isFinite(f.noiseAny));
  assert(f.noise>=0&&f.noise<.01&&f.noiseAny>=f.noise&&f.noiseAny<=1);
  const lo=w[0][0],hi=w.at(-1)[0];
  // The handover runs two steps per draw. Record if step 0 was skipped.
  // Missing zero is not evidence about it, even if all later steps pass.
  whole(lo,0,1);eq(hi,Math.round((C.turn+C.face)*hz));
  eq([n.read,n.from,n.to,n.gaps,n.inside,n.close,n.cut,n.mostCut,n.steps.length],
    [w.length,lo,hi,0,[],[],[],null,w.length]);
  eq([o.from,o.to,o.read],[lo,hi,w.length]);
  const min=[Infinity,Infinity],closest=[[],[]];
  let maxAngleError=0;
  for(const [k,row] of w.entries()){
    const [step,off,far,side,up]=row;
    eq(step,lo+k);eq(row.length,5);assert(row.every(Number.isFinite));
    assert(far>0&&side>=0&&side<=180&&Math.abs(up)<=90&&off>=0&&off<=180);
    // The test keeps the head level. Each of these three angles is stored
    // rounded to .01 degrees. Allow at most their combined rounding error.
    const angle=Math.acos(Math.cos(side*degree)*Math.cos(up*degree))/degree;
    approx(off,angle,.015001);maxAngleError=Math.max(maxAngleError,Math.abs(off-angle));
    const a=n.steps[k];
    eq([a.length,a[0],...a.slice(3)],[6,step,0,0,'|']);
    for(let e=0;e<2;e++){
      const d=a[1+e];assert(Number.isFinite(d)&&d>=edge);
      eq(d,digits(d,3));
      if(d<min[e]){min[e]=d;closest[e]=[];}
      if(d===min[e])closest[e].push(step);
    }
  }
  const {d,step,part}=n.least;
  whole(step,lo,hi);assert(typeof part==='string'&&part.length>0&&d>=edge);
  eq(digits(d,3),Math.min(...min));assert(n.steps[step-lo].slice(1,3).includes(digits(d,3)));
  const begin=Math.round(C.turn*hz/2),last=(C.turn/2+C.face*(i?C.lunge:C.gutter))*hz;
  const end=Math.ceil(last-1e-6),threshold=Math.round(last)+2;
  const at=q=>{
    whole(q.step,lo,hi);
    eq(w[q.step-lo],[q.step,digits(q.off,2),digits(q.far,3),digits(q.side,2),digits(q.up,2)]);
  };
  for(const q of [o.start,o.middle,o.end,o.mostInLunge,o.mostAfter,o.leastAfter])at(q);
  eq([o.start.step,o.middle.step,o.end.step,o.after],[begin,Math.round((begin+end)/2),end,hi-end+1]);
  const arc=w.slice(begin-lo,end-lo+1).map(v=>v[1]),post=w.slice(end-lo).map(v=>v[1]);
  eq([digits(o.mostInLunge.off,2),digits(o.mostAfter.off,2),digits(o.leastAfter.off,2)],
    [Math.max(...arc),Math.max(...post),Math.min(...post)]);
  whole(o.mostInLunge.step,begin,end);whole(o.mostAfter.step,end,hi);whole(o.leastAfter.step,end,hi);
  whole(o.over5After,post.filter(x=>x>5).length,post.filter(x=>x>=5).length);
  const samples=series.map((p,k)=>{
    eq(p.steps,lo+4*k);
    eq(w[p.steps-lo].slice(1,3),[digits(p.off,2),digits(p.far,3)]);
    return {at:p.steps,eyes:coverage(p)};
  });
  whole(hi-samples.at(-1).at,0,3);assert(samples.length>=10);
  for(const key of ['left','right','anyLeft','anyRight']){
    const maximum=Math.max(...series.map(p=>p[key]));
    eq([f.most[key],f.most[key+'AtStep']],[maximum,series.find(p=>p[key]===maximum).steps]);
  }
  const p=series.find(q=>q.steps>=threshold);
  eq(p,f.atLungeEnd);eq(p.steps,s);assert(p.far<=.5&&p.off<=5);
  const bright=series.find(q=>q.steps>=threshold&&q.lightOn&&q.lightOut);
  eq(f.lightOnAt,series.filter(q=>q.lightOn).length);
  assert(bright&&Number.isFinite(bright.aimOff)&&bright.aimOff>=0&&bright.aimOff<=2);
  eq(f.lightOnHead,{step:bright.steps,head:bright.head,aimOff:bright.aimOff,lightFrom:bright.lightFrom});
  for(const h of bright.head)assert(h.n>=20&&h.mean-h.meanDark>8);
  const firstBoth=test=>samples.find(r=>r.eyes.every(test))?.at??null;
  return {who:f.who,firstStep:lo,lastStep:hi,steps:w.length,firstHeadRaysBoth:firstBoth(e=>e.head>0),
    repeatDifference:{over8:f.noise,over1:f.noiseAny},
    firstGuaranteedCommonBoth:firstBoth(e=>e.common[0]>0),sampleCount:samples.length,
    end,shotAt:s,litAt:bright.steps,shot:coverage(p),maxAngleError,nearest:n.least,
    nearestRoundedM:min,firstRoundedMinimum:closest.map(rows=>rows[0]),marginM:d-edge};
}

export function inspect(r){
  eq([r.part.part,r.part.of,r.pass,r.passed,r.failed,r.notJudged,r.verdict],[2,3,true,8,0,0,'PASS']);
  eq(r.checks.map(c=>c.check),[...names.flatMap(x=>[
    "the catch, measured: how much of each eye the "+x+"'s stand-in fills (R79)",
    "the catch, measured: no part of the "+x+"'s stand-in comes into the eyes at any step of the catch (R162)"]),
    'the check reads a figure that is one mesh on joints where its joints have moved it (R190)','no page error']);
  for(const c of r.checks)eq([c.judged,c.pass],[true,true]);
  eq(r.catchFills.map(f=>f.who),who);const results=r.catchFills.map(impact);
  eq(r.pictures.map(p=>[p.tag,p.phase,p.catchStep]),[['title','title',null],
    ...results.map(q=>['catch-'+q.who,'caught',q.shotAt])]);
  for(const [i,p] of r.pictures.entries())assert(Number.isSafeInteger(p.step)&&p.step>(r.pictures[i-1]?.step??0));
  return {results,control:fixture(r.joints)};
}

// An additional picture diagnostic, independent of actor masking. Find
// the first and last row/column that are not entirely black in each
// stereo still. No inference about the cause of any black area.
export async function stills(root,records){
  const out=[];
  for(const p of records){
    const b=read(join(root,p.path));eq(sha(b),p.sha256);
    const im=sharp(b,{failOn:'warning',limitInputPixels:640*320});
    const m=await im.metadata();
    eq([m.format,m.width,m.height,m.depth,m.channels],['png',640,320,'uchar',4]);
    const rgba=await im.raw().toBuffer(),eyes=[];
    for(let e=0;e<2;e++){
      let count=0,white=0;
      const pixels=Buffer.alloc(320*320*3),bounds=[320,320,-1,-1];
      for(let y=0;y<320;y++)for(let x=0;x<320;x++){
        const i=((2*y+e)*320+x)*4,u=rgba.readUIntBE(i,3);eq(rgba[i+3],255);
        pixels.writeUIntBE(u,(y*320+x)*3,3);
        if(!u)continue;
        count++;white+=Number(u===0xffffff);
        bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
        bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
      }
      assert(count>0);eyes.push({sha:sha(pixels),nonBlack:count,white,bounds});
    }
    assert.notEqual(eyes[0].sha,eyes[1].sha);
    out.push({...p,eyes});
  }
  eq(new Set(out.map(p=>p.sha256)).size,out.length);return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const c=candidate(process.argv[2]),{runs:[r],result,pictures}=c.reports(2);
  const info=inspect(r),shots=await stills(c.root,pictures);
  console.log(JSON.stringify({identity:c.identity,result,...info,shots,
    scope:'Part 2 only. Reported nearest surfaces, not new geometry measurements. Four-step light samples are not exact onset, recognition, or hardware tests.'},null,2));
}
