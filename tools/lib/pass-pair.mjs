// R643. Live body, hearing and hand equality; separate the rendered creature
// from the rules position. No score from a view outside the two eye frusta.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {schedule,verifyVisit,paths,points} from './pass-live.mjs';
import {returned} from './pass-stage.mjs';
import {stock} from './pass-build.mjs';
import {game} from './pass-id.mjs';
import {readPinned} from './between-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {eyeHashes} from './rack-pair.mjs';
import {eyes} from './shield-pair.mjs';
import {rules,hash,hz,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const near=(a,b,e=2e-10)=>assert(Math.abs(a-b)<e,a+' vs '+b);
const single=({gl,image,draws,eyes,rgb,...keep})=>keep;
const h=x=>/^[0-9a-f]{64}$/.test(x);
const only=(keys,row)=>Object.fromEntries(keys.map(k=>[k,row[k]]));
const baseVisit='142ed8ce2d6e1180b585995d32ea9e257df76f52175920a17b8f99f9a00bbb88';

// Largest change in a single RGB channel, not sum or luminance. Exclusive
// right and bottom edges. These are differences from omitting this mesh,
// which can include shadows and are not a human recognition threshold.
export function impact(a,b){
  eq([a.length,b.length],[640*1280*3,640*1280*3]);
  return [0,1].map(e=>{
    let count=0,over9=0,x0=640,y0=640,x1=-1,y1=-1,peak=0;
    for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const i=3*(y*1280+640*e+x);
      const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
      if(!d)continue;
      count++;if(d>9)over9++;peak=Math.max(peak,d);
      x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
    }
    return {count,over9,box:count?[x0,y0,x1+1,y1+1]:null,peak};
  });
}
export async function readEyes(dir,s,hardware){
  if(!hardware)return unpack(s,k=>read(join(dir,k)),640);
  const out=[];
  for(const [i,f] of s.frames.entries()){
    const label=s.label+(i?'-off':'');
    eq([f.mask,f.image.file,f.image.rgb],[i?2:0,label+'.webp',f.rgb]);
    // The shared decoder accepts a single normal exposure. The real mask
    // was checked above; don't mutate the observation to call the decoder.
    const data=await eyes(dir,{label,frames:[{...f,mask:0}]});
    eq(eyeHashes(data),f.eyes);out.push(data);
  }
  if(s.frames.length===2)eq(impact(...out),s.impact);
  return out;
}
function footprint(s,q,im,hardware){
  const {frames,headRays}=s;
  const views=q.now.figure.space.views;
  eq([views.length,headRays.length,frames.length],[2,2,2]);
  const diff=hardware?s.impact:impact(...im);
  return views.map((v,i)=>{
    const d=diff[i],f=v.high;
    assert(f.length===6&&f.every(Number.isFinite));
    assert(v.count>=v.head&&v.head>=0&&headRays[i]>=0);
    assert(d.count>=d.over9&&d.over9>=0&&d.count<=640**2&&d.peak<=255);
    eq(d.count===0,d.box===null);eq(d.count===0,d.peak===0);eq(d.over9===0,d.peak<=9);
    if(hardware)eq(d.count===0,frames[0].eyes[i]===frames[1].eyes[i]);
    // No plane alone proves occlusion. A projected part can be hidden by
    // the room, the prompt, the near hand or a depth test.
    const planes=['near','far','left','right','bottom','top'].filter((x,j)=>f[j]<0);
    if(planes.length)eq(v.count,0);
    return {faces:v.count,headFaces:v.head,headRays:headRays[i],outside:planes,...d};
  });
}
function translation(a,b,dx,dz){
  eq([a.length,b.length],[16,16]);
  for(let i=0;i<16;i++)near(b[i]-a[i],i===12?dx:i===14?dz:0);
}
// Diagnostic only for the rejected A. The normal gate still demands
// identical interruption metadata. At contact A changes the drawn head,
// not the player's head, the aim angles, the rule result or the eye images.
function rejectedStart(u,v){
  assert.throws(()=>eq(u.interruption,v.interruption),{code:'ERR_ASSERTION'});
  const heads=[u,v].map(r=>{
    const {i,step,t,catch:c}=r.interruption;
    eq([step,t,c.who,c.steps,c.shown],[3016,50.25,2,0,true]);
    eq(c.head,c.aim.head);eq(r.log[i].catch,c);
    eq(r.log[i].k,step);eq(r.log[i-1].k,step-1);eq(r.log[i+1].k,step+12);
    const s=r.shots.find(q=>q.step===step);
    eq(s.index,i);eq(s.frames.map(f=>f.catch),[c]);
    return c.head;
  });
  const [from,to]=heads;
  eq(heads,[
    [12.265863716123146,0.6004708812816488,27.76966634504302],
    [11.824825344739777,0.6004708812816488,27.736099310714195],
  ]);
  const dx=to[0]-from[0],dz=to[2]-from[2],gap=Math.hypot(dx,dz);
  near(gap,0.44231390530496234);
  const prev=r=>r.log[r.interruption.i-1].now.figure.root;
  near(Math.hypot(prev(v)[12]-prev(u)[12]-dx,prev(v)[14]-prev(u)[14]-dz),2.5/hz);
  eq(u.shots.map(s=>s.frames[0].eyes),v.shots.map(s=>s.frames[0].eyes));
  const withoutHead=({catch:c,...rest})=>({...rest,catch:{...c,head:null,aim:{...c.aim,head:null}}});
  eq(withoutHead(u.interruption),withoutHead(v.interruption));
  console.log('Rejected catch start',JSON.stringify({from,to,dx,dz,gap,next:3028,eyes:u.shots.length}));
  return withoutHead;
}
function trace(u,v,p,start){
  const samples=[],lean=[],states=[],hits=[[],[]],overlap=[[],[]],tent=[[],[]],low=[null,null],origin=[null,null];
  const {mode}=p,change=paths[mode]==='knock199'||mode==='back';
  let peak=0,rate=0,first=null,last=null,prev;
  const strip=({draws,now,...row})=>{
    const {canvas,skipped,other,...audit}=draws;
    if(!now)return {...(start&&row.k===3016?start(row):row),draws:audit};
    const {figure,...rest}=now;
    return {...row,draws:audit,now:rest};
  };
  eq(u.log.length,v.log.length);
  for(const [i,b] of v.log.entries()){
    const a=u.log[i],k=b.k,record=strip(a);
    eq(record,strip(b),mode+' control/camera/prop drift at '+k);
    states.push(record);
    const x=a.now?.figure,y=b.now?.figure;
    if(!x||!y){eq(x,y);continue;}
    eq([x.visible,y.visible],[true,true]);
    const dx=y.root[12]-x.root[12],dz=y.root[14]-x.root[14],d=Math.hypot(dx,dz);
    translation(x.root,y.root,dx,dz);
    assert(d<=1.1+1e-10);
    if(!change||k<2736||k>3456)eq(x,y,mode+' outside the pass '+k);
    if(d>0){
      assert(dx<0);first??=k;last=k;peak=Math.max(peak,d);lean.push([k,dx,dz]);
    }
    if(prev){
      const speed=hz*Math.hypot(dx-prev.dx,dz-prev.dz)/(k-prev.k);
      assert(speed<=2.5+1e-9,'abrupt shift at '+k);rate=Math.max(rate,speed);
    }
    prev={dx,dz,k};
    if(k<2710||k>3440)continue;
    const through=[];
    const [gx,gz]=a.now.at;
    for(const [j,f] of [x,y].entries()){
      const {box,gap,hits:n,meshes,faces}=f.space;
      eq([f.box,meshes,faces],[box,9,448]);
      assert(gap>=0&&Number.isFinite(gap)&&n>=0);
      if(f.cross.length)assert(gap<1e-10);
      if(gap<1e-10)hits[j].push(k);
      if(gap<rules.hand.body)overlap[j].push(k);
      if(n)tent[j].push([k,n]);
      if(!low[j]||gap<low[j].gap)low[j]={k,gap};
      const centre=Math.hypot(f.root[12]-gx,f.root[14]-gz);
      if(!origin[j]||centre<origin[j].centre)origin[j]={k,centre};
      through.push([f.root,box,gap,n,f.cross]);
    }
    for(let j=0;j<2;j++)for(let m=0;m<3;m++)near(y.box[j][m]-x.box[j][m],m===0?dx:m===2?dz:0);
    if(p.inspect.includes(k)){
      for(const j of [0,1]){
        const s=x.space.views[j],t=y.space.views[j];
        eq([s.lens,s.eye],[t.lens,t.eye]);
      }
      eq([x.space.shape.length,y.space.shape.length],[9,9]);
      x.space.shape.forEach((t,j)=>translation(t,y.space.shape[j],dx,dz));
    }
    samples.push([k,...through]);
  }
  eq(!!lean.length,change);
  if(paths[mode]==='knock199'){
    if(mode==='level')eq(samples.map(row=>row[0]),Array.from({length:731},(_,i)=>2710+i));
    const count=(rows)=>rows.filter(k=>k>=2970&&k<=3090).length;
    eq(samples.filter(([k])=>k>=2970&&k<=3090).length,121);
    eq(hits.map(count),[55,0]);
    assert(tent[0].length&&low[1].gap>rules.hand.body);
    eq([hits[1],overlap[1],tent[1]],[[],[],[]]);
  }
  const spans=ks=>ks.reduce((out,k)=>{
    if(out.length&&out.at(-1)[1]+1===k)out.at(-1)[1]=k;
    else out.push([k,k]);return out;
  },[]);
  return {states:hash(states),poses:hash(samples),samples:samples.length,origin,low,first,last,peak,rate,lean:hash(lean),
    hits:hits.map(a=>a.length),body:overlap.map(a=>a.length),tent:tent.map(a=>a.length),
    inside:tent.map(a=>spans(a.map(([k])=>k))),sides:tent.map(a=>a.reduce((n,[,q])=>n+q,0))};
}
export async function verifyPair(a,b,mode,hardware=false,diagnoseA=false){
  const {v,p}=b,u=a.v;eq([p.mode,a.p.mode],[mode,mode]);
  eq([u.summary,v.summary.game],[stock,game]);
  const keys=['card','version','device','query','program','sceneReader','eye','first','final','interruption','commands','iwer'];
  const start=diagnoseA&&hardware&&mode==='back'?rejectedStart(u,v):null;
  if(start)keys.splice(keys.indexOf('interruption'),1);
  eq(only(keys,u),only(keys,v));
  eq(v.device,'Meta Quest 3');assert(hardware?/NVIDIA.+T4/.test(v.card):/SwiftShader/.test(v.card));
  const facts=verifyVisit(u,p);eq(facts,verifyVisit(v,p));
  eq(u.ticks,v.ticks);eq(u.beats,v.beats);
  const motion=trace(u,v,p,start),changed=[],same=[],data={},keyDiff={};
  eq(u.shots.length,v.shots.length);
  for(const [i,t] of v.shots.entries()){
    const s=u.shots[i],k=t.step;
    eq([s.label,s.step,s.clock,s.index],[t.label,k,t.clock,t.index]);
    const compareFrame=start&&k===3016?f=>start(single(f)):single;
    eq(s.frames.map(compareFrame),t.frames.map(compareFrame));
    const order=[[a,s,'base'],[b,t,'trial']],rgb=[],study=p.inspect.includes(k);
    for(const [q,shot,side] of order){
      eq(shot.frames[0].draws,q.v.log[shot.index].draws);
      const raw=!hardware||returned(side,mode,k)?await readEyes(q.dir,shot,hardware):null;
      rgb.push(raw);
      if(study){
        const metrics=footprint(shot,q.v.log[shot.index],raw,hardware);
        (data[k]??=[]).push(metrics);
      }
    }
    const [x,y]=rgb;
    const digest=(z,pix)=>hardware?z.frames[0].eyes:eyeHashes(pix[0]);
    const before=digest(s,x),after=digest(t,y);
    const keep=before.map((d,j)=>d===after[j]);
    if(x&&y){
      keyDiff[k]=impact(x[0],y[0]);
      eq(keep,keyDiff[k].map(d=>!d.count));
    }
    if(hardware){
      const [m,n]=[s.frames[0],t.frames[0]];
      eq(m.rgb===n.rgb,keep.every(Boolean));eq(m.image.webp===n.image.webp,keep.every(Boolean));
      for(const f of [m,n])assert(f.eyes.every(h));
    }
    if(keep.every(Boolean))same.push(k);else changed.push([k,...keep.map(z=>!z)]);
    if(study){
      const m=s.frames[1],n=t.frames[1];
      eq(m.image.rgb,n.image.rgb,'the room changed without the Listener '+mode+' '+k);
      if(x&&y)assert(x[1].equals(y[1]));
    }
    if(!['aisle','down','level','back'].includes(mode)||k<=2592||mode==='back'&&k>=3028)
      assert(keep.every(Boolean),'unrelated eye change '+mode+' '+k);
  }
  const samples=Object.values(data);
  const counts=[0,1].map(j=>({
    projected:samples.filter(t=>t[j].every(e=>e.faces)).length,
    signal:samples.filter(t=>t[j].every(e=>e.count)).length,
    over9:samples.filter(t=>t[j].every(e=>e.over9)).length,
    onlyOne:samples.filter(t=>t[j].filter(e=>e.count).length===1).length,
    bottom:samples.filter(t=>t[j].every(e=>e.outside.includes('bottom'))).length,
    near:samples.filter(t=>t[j].every(e=>e.outside.includes('near'))).length,
    head:samples.filter(t=>t[j].every(e=>e.headRays)).length,
    zero:samples.filter(t=>t[j].every(e=>!e.count)).length,
    blocked:samples.filter(t=>t[j].some(e=>e.faces&&!e.count)).length,
  }));
  const result={base:a.visit,trial:b.visit,mode,packets:v.log.length,steps:v.ticks.length,callbacks:v.beats.length,
    commands:p.commands,original:p.original,events:facts.events,ticks:facts.ticks,last:facts.result.last,
    motion,counts,changed,same,study:hash(data),pictures:hash(keyDiff)};
  console.log('Frame study '+mode,JSON.stringify(data));
  console.log('Eye deltas '+mode,JSON.stringify(keyDiff));
  console.log('Matched '+mode,JSON.stringify(result));
  return {result,data,keyDiff};
}
export function local(dir){
  const p=schedule('aisle');
  const visits=['base','trial'].map((side,i)=>{
    const pack=JSON.parse(read(join(dir,'trial'+(489+i)+'.package')));
    return readPinned(join(dir,'pass490-'+side+'-aisle'),p,pack);
  });
  eq(visits[0].visit,baseVisit);return visits;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...rest]=process.argv.slice(2);eq(rest,[]);
  const [a,b]=local(dir),{result,data}=await verifyPair(a,b,'aisle');
  eq(Object.keys(data).map(Number),points);
  console.log('Software pair',hash(result),result.counts[1].signal,'of',points.length,'turned samples');
}
