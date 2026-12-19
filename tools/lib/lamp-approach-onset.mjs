// R447 / R476. Report the first *framed* opening, not merely the first
// lower lip or dark patch. Use the actual submitted views, including the
// crouch lag and the right eye's viewport offset. No new camera or light.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {builds,pair} from './lamp-approach-check.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {analyse} from './lamp-jaw-shape.mjs';
import {hit,modes} from './lamp-jaw-route.mjs';
import {run} from './lamp-clear-plan.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const features=['head','maw','jaw'];
const series=(a,b)=>Array.from({length:b-a+1},(_,j)=>a+j);
const offsets=[...series(run,12),hit];
const windows=rows=>{
  const out=[];
  for(const k of rows){
    if(out.at(-1)?.[1]===k-1)out.at(-1)[1]=k;
    else out.push([k,k]);
  }
  return out;
};

// A separate implementation of lamp-jaw-shape's vertical run test. Work
// up from the top of the lower lip. A ray that only hits a hidden part
// does not count. The old implementation is the standing-walk oracle.
// At saved RGB slots only, also compare the centre of the interior to
// the centres of its two neighbouring surface runs in the actual image.
// RGB sum is not luminance, recognition, hearing or a comfort score.
export function chains({width:w,height:h,front,cover,bounds},names,lens,photo,stride,planes){
  const [left,top,width,height]=lens.viewport;
  eq([top,width,height],[0,w,h]);
  if(photo)assert(left+w<=stride&&photo.length===3*stride*h);
  const [head,inside,lip]=features.map(n=>names.indexOf(n));
  assert(head>=0&&inside>=0&&lip>=0);
  const projected=new Uint32Array(names.length),exposed=new Uint32Array(names.length);
  const bits=(1<<head)|(1<<inside)|(1<<lip);
  for(let n=0;n<w*h;n++){
    if(front[n]>=0)exposed[front[n]]++;
    let m=cover[n]&bits;
    while(m){projected[31-Math.clz32(m&-m)]++;m&=m-1;}
  }
  const parts={};
  for(const id of [head,inside,lip]){
    assert(exposed[id]<=projected[id]);
    if(exposed[id])assert(lens.draws[id]>0,names[id]+' present but not submitted');
    const name=names[id],cuts=planes[id],sides=[];
    // Use vertex extrema only when ALL corners lie in the depth interval.
    // A hidden jaw can have triangles in the viewport; a missed one cannot.
    if(!cuts.near&&!cuts.far){
      const [x0,x1,y0,y1]=bounds[name];
      if(x1<0)sides.push('left');
      if(x0>w)sides.push('right');
      if(y1<0)sides.push('above');
      if(y0>h)sides.push('below');
    }
    if(sides.length)eq(projected[id],0);
    parts[name]={draws:lens.draws[id],projected:projected[id],front:exposed[id],sides};
  }
  const sample=(x,a,b)=>{
    const index=3*(left+x+stride*Math.floor((a+b)/2));
    assert(index>=0&&index+2<photo.length);
    return photo[index]+photo[index+1]+photo[index+2];
  };
  const spans=[],tones=[];
  let columns=0,longest=0,widest=0,run=0,visible=0,cut=0;
  for(let x=0;x<w;x++){
    const id=y=>front[x+w*y];
    let framed=false,any=false;
    if(id(h-1)===inside)cut++;
    for(let y=h-1;y>=0;y--){
      if(id(y)!==inside)continue;
      any=true;
      const bottom=y;
      while(y>0&&id(y-1)===inside)y--;
      if(y===0||bottom===h-1||id(y-1)!==head||id(bottom+1)!==lip)continue;
      framed=true;
      longest=Math.max(longest,bottom+1-y);
      spans.push([x,y,bottom]);
      if(photo){
        let start=y-1,end=bottom+1;
        while(start>0&&id(start-1)===head)start--;
        while(end<h-1&&id(end+1)===lip)end++;
        tones.push([sample(x,start,y-1),sample(x,y,bottom),sample(x,bottom+1,end)]);
      }
    }
    if(any)visible++;
    if(framed)columns++;
    run=framed?run+1:0;widest=Math.max(widest,run);
  }
  const span={columns,longest,widest,cut,visible};
  assert(columns<=visible&&widest<=columns&&columns<=exposed[lip]);
  assert((columns>0)===(longest>0));
  const rgb=photo?{samples:tones.length,darker:tones.filter(([h,m,j])=>m<h&&m<j).length,
    triplets:digest(tones)}:null;
  return {size:[w,h],parts,span,rgb,mask:sha(front),bands:digest(spans)};
}

function frame(actor,v,k,eye){
  const {r,pictures}=v,{pose}=r.frames.find(f=>f.offset===k),lens=pose.lenses[eye];
  actor.at(pose.transforms);
  let result;
  const {surface,summary}=nearLoss(actor,lens,r.key==='stereo',true,(draw,names,planes)=>{
    eq(names,actor.meshes.map(m=>actor.parts.find(p=>p.mesh===m).name));
    result=chains(draw,names,lens,pictures.get(k),r.size.width,planes);
  });
  eq(surface,{front:result.parts.head.front,projected:result.parts.head.projected});
  if(v.metrics){
    const row=v.metrics.rows.find(t=>t.k===k&&t.eye===eye);
    eq([row.front,row.projected,row.size,row.lost],[surface.front,surface.projected,result.size,summary.lost]);
  }
  return {k,eye,...result};
}

function describe(rows){
  const on=rows.filter(v=>v.k>=0),start=condition=>on.find(condition)?.k??null;
  const test=t=>t.span.columns>0;
  const present=t=>t.parts.maw.front>0&&t.parts.jaw.front>0;
  const when=predicate=>windows(rows.filter(predicate).map(v=>v.k));
  return {firstBoth:start(present),firstFramed:start(test),firstSaved:start(t=>t.rgb&&test(t)),
    notFramed:when(t=>!test(t)),bothUnframed:when(t=>present(t)&&!test(t)),
    noInside:when(t=>!t.parts.maw.front),noLip:when(t=>!t.parts.jaw.front)};
}

// Change in horizontal separation is signed; translation is not. Report
// head-to-eye range separately: a backing-away body can still put a head
// closer to a descending player's eyes. Never count an unsampled jump.
function direction({list,deltas,peaks}){
  const mm=d=>round(1000*d);
  const range=f=>Math.hypot(...f.head.map((x,j)=>x-f.eyes[j]));
  const sequence=series(0,6).map(k=>{
    const i=list.findIndex(f=>f.k===k),a=list[i-1],b=list[i],d=deltas[i-1];
    eq([a.k,b.k,d.k],[k-1,k,k]);
    eq(d.retreat,b.ground-a.ground);
    const head=range(b)-range(a);
    assert(Math.abs(head)<=d.head+d.eyes+1e-10);
    return {k,body:mm(d.body),away:mm(d.retreat),head:mm(d.head),
      headAway:mm(head),range:mm(range(b)),eyes:mm(d.eyes)};
  });
  const peak=key=>sequence.reduce((a,v)=>v[key]>a[key]?v:a);
  const all=peaks.retreat;
  assert(peak('away').away<=mm(all.retreat));
  return {sequence,mostAway:peak('away').k,largestStep:peak('body').k,headAway:peak('headAway').k,
    peakFromRun:[all.k,mm(all.retreat)]};
}

const geometry=({rgb,...rest})=>rest;
async function inspect(pkg,visits){
  const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
  const actor=actorOf(buildCreatures,1),tables=[];
  for(const key of modes){
    const v=visits[key],motion=direction(v.metrics.path);
    const eyes=v.metrics.groups.map(({eye})=>{
      const rows=offsets.map(k=>frame(actor,v,k,eye));
      const summary=describe(rows);
      eq(rows.filter(t=>t.rgb).map(t=>t.k),[run,-1,0,2,hit]);
      assert(rows.at(-1).span.columns>0);
      console.log('Opening',pkg.summary.game.slice(0,7),key,eye,JSON.stringify(summary));
      console.log('First steps: k, interior, jaw, columns, widest, height, dark centres, sampled',
        JSON.stringify(rows.filter(t=>t.k>=-1).map(({k,parts:p,span:s,rgb})=>
          [k,p.maw.front,p.jaw.front,s.columns,s.widest,s.longest,rgb?.darker,rgb?.samples])));
      return {eye,summary,rows};
    });
    if(key==='desktop'){
      eq(eyes[0].rows.map(geometry),tables[0].eyes[0].rows.map(geometry));
      eq(motion,tables[0].motion);
    }else console.log('Movement mm',key,JSON.stringify(motion));
    tables.push({key,archive:v.info.archive,motion,eyes});
  }
  pkg.site.clean();
  return tables;
}

async function standing(pkg,dir){
  const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
  const actor=actorOf(buildCreatures,1),tables=[];
  for(const key of modes){
    const v=await visit(pkg,dir,key),test=await analyse(pkg,v);
    const eyes=test.record[0].eyes.map((_,eye)=>{
      const rows=[];
      for(const f of test.record){
        const m=f.eyes[eye].mask;
        if(!m)continue;
        const row=frame(actor,v,f.k,eye);
        eq(row.span,m.span);eq(row.mask,m.mask);
        eq(features.map(n=>row.parts[n].front),[m.head,m.interior.visible,m.target.visible]);
        rows.push(row);
      }
      eq(rows.filter(t=>t.k>=-1&&t.k<16).map(t=>t.k),[-1,0,3,6,9,12]);
      const summary=describe(rows);
      console.log('Standing sampled poses only',key,eye,JSON.stringify(summary));
      return {eye,summary,rows};
    });
    tables.push({key,archive:v.info.archive,history:test.summary.history,eyes});
  }
  pkg.site.clean();return tables;
}

export async function onset(old,from,trial,to,report,walk,out,save=false){
  const {a,b}=builds(old,trial);
  const {left,right,ok}=await pair(old,from,trial,to,report);
  const before=await inspect(a,left),after=await inspect(b,right);
  const changes=[];
  for(const [n,t] of after.entries())for(const {eye,rows} of t.eyes){
    const previous=before[n].eyes[eye].rows;
    eq(previous.at(-1),rows.at(-1),'altered impact');
    const diff=rows.map((r,j)=>Math.sign(r.span.columns)-Math.sign(previous[j].span.columns));
    const when=d=>windows(offsets.filter((k,i)=>diff[i]===d));
    const result={key:t.key,eye,lost:when(-1),gained:when(1)};
    changes.push(result);console.log('Framed change',JSON.stringify(result));
  }
  // A rejected approach need not run another standing night. Never
  // substitute a different build's walk or imply that it passed.
  const normal=walk==='--crouch-only'?null:await standing(b,walk);
  const bytes=Buffer.from(JSON.stringify({game:a.summary.game,trial:b.summary.game,match:sha(read(report)),
    before,after,changes,standing:normal})+'\n');
  if(save)write(out,bytes,{flag:'wx',flush:true});
  assert(read(out).equals(bytes));
  console.log('ONSET REPLAY',sha(bytes),bytes.length,'bytes');
  // A gain in another eye (or just before the loss) does not offset
  // losing an already framed opening. This is a necessary condition
  // only. It does not certify a readable face or a comfortable catch.
  const checks={headAndMotion:ok,preserved:changes.every(v=>!v.lost.length),standingMeasured:!!normal};
  console.log('ONSET CONDITIONS',JSON.stringify(checks));
  return checks;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,...paths]=process.argv.slice(2);
  assert(['store','read','require'].includes(mode));eq(paths.length,7);
  for(const [j,p] of paths.entries()){
    if(j===5&&p==='--crouch-only')continue;
    eq(dirname(resolve(p)),resolve('out/work'));
  }
  const checks=await onset(...paths,mode==='store');
  if(mode==='require'){
    assert(checks.preserved,'lost a previously framed mouth opening');
    assert(checks.headAndMotion,'head or motion comparison failed');
    assert(checks.standingMeasured,'standing visit missing');
  }
}
