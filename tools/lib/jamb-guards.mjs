// R668. A second reader, independent of the game, walk, UI projections,
// primary image decoder and rules replay. Only compare RGB on like hardware.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {evidence,eye,aligned} from './shrine-guards.mjs';
import {game} from './hinge-id.mjs';
import {game as prior} from './threshold-id.mjs';
const eq=assert.deepStrictEqual,sha=b=>createHash('sha256').update(b).digest('hex');
const labels=['probe','oldEarly','early','oldMiss','miss','oldSave','save','oldSeen','seen'];
const ends=[0,41911,41911,41926,41926,43186,43186,41911,41911];
const endStates=[
  [41907,41911,null,null,[[41805,'hunt'],[41910,'caught']]],
  [41922,41926,null,null,[[41805,'hunt'],[41925,'caught']]],
  [41700,41701,41776,41793,[]],
  [41701,41716,41791,41808,[[41790,'found'],[41790,'hunt'],[41910,'caught']]]
];
eq(process.argv.slice(2),[]);
sharp.cache(false);sharp.concurrency(1);
const A=evidence(515,'jamb',game,labels,prior),views=[],deltas={},seen=new Map();
let shots=0,frames=0,packets=0,stopped=0,words=0,compared=0,matched=0;
// Matching controller angles alone wouldn't catch a re-aimed game camera.
// Compare all sixteen entries, including vertical translation and eye separation.
const optics={eyes:0,casts:0,ink:0,misses:[],covered:[0,0,0]};
function lens(s,r){
  eq(s.draw.eyes.length,2);
  return s.draw.eyes.map(({vp,proj,view},side)=>{
    eq(vp,[side*640,0,640,640]);
    eq([proj.length,view.length,view[13]],[16,16,r.head.y]);
    assert(proj.every(Number.isFinite)&&view.every(Number.isFinite));
    return [vp,proj,view];
  });
}
// Reject differences in pose packets, player, controls, results and clocks.
// Preserve the prior tiny, field-specific cross-browser trig allowances.
assert.throws(()=>aligned({fx:1},{fx:1-1e-12},'input',{}),/input.fx drift/);
assert.throws(()=>aligned({yaw:1},{yaw:1+1e-10},'head',{}),/head.yaw drift/);
function software(v){
  const copy=JSON.parse(gunzipSync(readFileSync('out/work/jamb515-control/miss-visit.json.gz')));
  assert(/SwiftShader/.test(copy.card));
  eq([copy.summary,copy.device,copy.commands,copy.interruption.step,copy.log.length],
    [v.summary,v.device,v.commands,v.interruption.step,v.log.length]);
  const errors={};
  for(const field of ['beats','nextBeats']){
    eq(copy[field].length,v[field].length);
    for(const [j,x] of copy[field].entries()){
      const y=v[field][j];eq({...x,input:aligned(x.input,y.input,'input',errors)},y,field+' '+j);
    }
  }
  const fields=r=>[r.controls,r.game,r.actors,r.player,r.alerts,r.night,r.phase,r.result,r.reports,
    r.veil,r.cur,r.near,r.grasp,r.pulses,r.last,r.prompt,r.asked,r.head];
  for(const [j,r] of v.log.entries()){
    const s=copy.log[j];
    eq(fields(r),fields({...s,game:aligned(s.game,r.game,'game',errors),
      head:aligned(s.head,r.head,'head',errors)}),'miss display '+j);
    compared++;
  }
  console.log('Derived differences',JSON.stringify(errors));
}
// Count all live pixels with an RGB difference between installed and
// proposed clients; this is distinct from the omitted-pursuer test.
function diff(a,b){
  eq([a.length,b.length],[1280*640*3,1280*640*3]);
  const count=[0,0],strong=[0,0],peak=[0,0];
  for(let i=0;i<a.length;i+=3){
    const x=b[i]-a[i],y=b[i+1]-a[i+1],z=b[i+2]-a[i+2];
    if(!x&&!y&&!z)continue;
    const side=Math.floor(i/(3*640))%2;
    count[side]++;strong[side]+=+(Math.abs(x+y+z)>9);
    peak[side]=Math.max(peak[side],Math.abs(x),Math.abs(y),Math.abs(z));
  }
  return [count,strong,peak];
}
// Project the actual light texel centres through the recorded camera.
// Solve the eye system by elimination. No Three.js or game transforms.
const v4=[0,1,2,3];
const xy=(m,p)=>v4.map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12]*p[3]);
function inverse(m){
  const a=v4.map(i=>[...v4.map(j=>m[i+j*4]),...v4.map(j=>+(i===j))]);
  for(const i of v4){
    let pivot=i;
    for(let j=i+1;j<4;j++)if(Math.abs(a[j][i])>Math.abs(a[pivot][i]))pivot=j;
    [a[i],a[pivot]]=[a[pivot],a[i]];const d=a[i][i];assert(Math.abs(d)>1e-10);
    for(let j=0;j<8;j++)a[i][j]/=d;
    for(const j of v4)if(i!==j){
      const f=a[j][i];for(let h=0;h<8;h++)a[j][h]-=f*a[i][h];
    }
  }
  return v4.flatMap(j=>a.map(r=>r[j+4]));
}
const pixels=async(s,q,images)=>{
  const {width:w,height:h,png}=s.letters,n=640;
  eq(q.letters,sha(png));
  const {data,info}=await sharp(Buffer.from(png.split(',')[1],'base64')).raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,s.draw.board.size],[w,h,4,[.9,.225]]);
  const base=images.get('bare'),live=images.get('live');
  const layers=['bareHands','bareGrip','barePursuer'].map(k=>images.get(k));
  const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
  const checks=[];
  for(const [e,{proj,view}] of s.draw.eyes.entries()){
    let x0=Infinity,x1=-Infinity,out=0,inside=0;
    const inv=inverse(view);
    for(let j=0;j<w*h;j++){
      const i=j*4;
      if((data[i]&data[i+1]&data[i+2]&data[i+3]&128)===0)continue;
      const pos=xy(s.draw.board.world,[.9*((j%w+.5)/w-.5),.225*(.5-(Math.floor(j/w)+.5)/h),0,1]);
      const [x,y,z,d]=xy(proj,xy(inv,pos));
      assert(d>Math.abs(z));
      const u=n*(x/d+1)*.5;
      x0=Math.min(x0,u);x1=Math.max(x1,u);
      if(x< -d||x>=d||y>d||y<= -d)out++;else inside++;
    }
    const eye=q.eyes[e];
    const endpoints=eye.words.runs.flatMap(r=>r.extent);
    eq([eye.words.runs.length,eye.words.runs.map(r=>r.row).join(' ')],[3,q.prompt]);
    eq([out,inside+out,[+x0.toFixed(3),+x1.toFixed(3)]],
       [eye.words.out,18744,[Math.min(...endpoints),Math.max(...endpoints)]]);
    optics.casts++;optics.ink+=out+inside;
    if(out)optics.misses.push([q.m,s.step,e,out]);
    const counts=layers.map((b,t)=>{
      const indexes=[];let total=0,bright=0;
      for(let j=0;j<n*n;j++){
        const index=j%n+n*(2*Math.floor(j/n)+e),k=index*3;
        if(!changed(base,b,k))continue;
        total++;
        if(changed(base,live,k)){
          indexes.push(index);
          bright+=+(live[k]>127&&live[k+1]>127&&live[k+2]>127);
        }
      }
      const a=eye.masks;
      eq([total,indexes,indexes.length,bright],[a.sizes[t],a.hits[t],a.over[t],a.solid[t]]);
      if(q.m==='miss')optics.covered[t]+=indexes.length;
      return indexes;
    });
    checks.push(counts);
  }
  return checks;
};
for(const [i,m] of labels.entries()){
  const v=A.visit(i),stock=m.startsWith('old'),ending=ends[i],door=i>=1&&i<=4,won=ending===43186;
  packets+=v.log.length;
  if(m==='miss')software(v);
  for(const s of v.shots){
    const r=v.log[s.index],images=await A.decode(m,s),q=A.book.views[shots++],rgb=images.get('live');
    eq([s.step,s.clock,s.index,s.draw.mode,s.frames[0].frame,s.frames[0].mode,r.views,q.m,q.k,q.live],
      [r.game.steps,r.clock,r.i,'moving',r.count,'live',2,m,s.step,sha(rgb)]);
    frames+=images.size;
    if(!i)continue;
    eq([q.age,q.phase,q.player,q.nightClock,q.cover,q.action,q.black,q.prompt],
      [s.age??0,r.phase,r.player.hidden,r.nightClock,r.game.phase,r.actors[0].mode,r.caught?.black??false,r.prompt]);
    if(images.has('pursuer'))stopped++;
    if(images.has('bare'))words++;
    const readings=[0,1].map(j=>eye(images,s,j,q));
    views.push([m,s.step,q.age,...readings]);
    const key=s.step+':'+q.age;
    const lenses=lens(s,r);
    const watch=!!(q.m.toLowerCase().endsWith('miss')&&s.step>=41915&&s.step<=41925||
      q.m.toLowerCase().endsWith('early')&&s.step===41910);
    eq(images.has('bareGrip'),watch);
    const coverage=watch?await pixels(s,q,images):null;
    const plain=watch?images.get('bare'):null;
    if(stock){
      assert(!seen.has(key));seen.set(key,{rgb,clock:r.clock,turn:[r.head.yaw,r.head.pitch],lenses,y:r.head.y,coverage,plain});
    }else{
      const a=seen.get(key);assert(a);seen.delete(key);
      eq([r.clock,r.head.yaw,r.head.pitch],[a.clock,...a.turn]);
      eq(lenses,a.lenses,m+' rendered gaze '+key);optics.eyes+=lenses.length;
      eq(r.head.y,a.y,m+' eye height '+key);
      if(plain){
        assert(plain.equals(a.plain),m+' world '+key);
        for(const [side,eye] of coverage.entries())for(const [j,pixels] of eye.entries()){
          const prior=new Set(a.coverage[side][j]);
          for(const p of pixels)assert(prior.has(p),m+' added overlap '+key+' eye '+side+' layer '+j+' pixel '+p);
        }
      }
      const change=m==='miss'&&s.step>=41918&&s.step<=41925;
      eq(!rgb.equals(a.rgb),change,m+' live pair '+key);
      if(change){
        const d=diff(a.rgb,rgb);
        assert(d[0].every(x=>x>0));
        (deltas[m]??=[]).push([s.step,...d]);
      }else matched++;
    }
  }
  if(!i)continue;
  if(!stock)eq(seen.size,0);
  const [show,home,pull,leave]=v.log.slice(-4),report=home.reports[0];
  eq([show.title[1],home.phase,home.game.steps,home.title[1],home.veil.dark,report.caughtBy,report.jobsFixed,report.jobs,report.win],
    [report.line,'title',ending,report.line,0,won?null:'statue',3,['J4','J11','J7'],won]);
  eq([home,pull,leave].map(r=>[r.controls.left.buttons[0],r.seed,r.night,r.game.steps]),
    [[0,1180,1,ending],[1,1181,2,0],[0,1181,2,15]]);
  eq([leave.player.room,leave.alerts,leave.result,leave.reports],['office',[],null,home.reports]);
  const command=v.beats.filter(b=>b.step>41149&&b.input.hide>=0);
  const seq=v.log.filter(r=>r.night===1&&r.game.steps>41149);
  const first=fn=>seq.find(fn)?.game.steps??null;
  const entry=first(r=>r.game.phase==='entering'),hide=first(r=>r.game.phase==='hidden');
  const clear=first(r=>r.game.phase==='hidden'&&r.veil.dark===0);
  const full=first(r=>r.pulses===7);
  eq(command.map(b=>[b.step,b.input.hide]),[[entry-1,17]]);eq(entry,Math.ceil(full/15)*15+1);
  const hunts=v.beats.filter(b=>b.step>41149).flatMap(b=>b.events
    .filter(e=>['found','hunt','caught'].includes(e.type)).map(e=>{eq(e.who,'statue');return [b.step,e.type];}));
  eq([full,entry,hide,clear,hunts],endStates[Math.floor((i-1)/2)]);
  if(door){
    const k=v.interruption.i,prev=v.log[k-1],span=v.log.slice(k,-4);
    eq([prev.fit.body.lift,prev.fit.body.hideEye,prev.veil.cut],[0,null,0]);
    eq(span.map(r=>r.catch.steps),[0,22,72,85,145,179]);
    for(const r of span){
      const age=r.catch.steps,b=r.fit.body;
      eq([r.game.steps,r.phase,r.clock-prev.clock,b.dark,r.caught.black],[ending,'caught',age+1,0,age>=85]);
      eq([b.lift,b.hideEye,r.head.y,r.veil.cut,r.veil.dark],[0,null,prev.head.y,0,+(age>=85)]);
    }
  }
}
eq([shots,views.length,packets,compared,matched],[187,186,12193,1403,85]);
eq([optics.eyes,optics.casts,optics.ink],[186,48,48*18744]);
eq(optics.misses,A.book.findings.clips.map(([m,k,t,i,n])=>[m,k,i,n]));
assert(optics.misses.length&&optics.misses.every(a=>a[0]==='oldMiss'));
eq(deltas.miss.map(a=>a[0]),[41918,41919,41920,41921,41922,41923,41924,41925]);
console.log('Rendered gaze',JSON.stringify(optics));
console.log('Live RGB differences',JSON.stringify(deltas));
console.log('Independent pairs',shots,'frames',frames,'files',A.finish(frames),'with pursuer check',stopped,
  'with prompt check',words,'packets',packets,'compared',compared,'identical',matched,sha(JSON.stringify([views,deltas,optics])));
