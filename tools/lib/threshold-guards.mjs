// R667. A second reader, independent of the game, walk, UI projections,
// primary image decoder and rules replay. Only compare RGB on like hardware.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {evidence,eye,aligned} from './shrine-guards.mjs';
import {game} from './threshold-id.mjs';
import {game as prior} from './stoop-id.mjs';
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
const A=evidence(514,'threshold',game,labels,prior),views=[],deltas={},seen=new Map();
let shots=0,frames=0,packets=0,stopped=0,words=0,compared=0,matched=0;
// Matching controller angles alone wouldn't catch a re-aimed game camera.
// Compare both *rendered* lenses and every transform component except the
// separately verified vertical translation, including the spacing of the eyes.
const optics={eyes:0,heightOnly:0};
function lens(s,r){
  eq(s.draw.eyes.length,2);
  return s.draw.eyes.map(({vp,proj,view},side)=>{
    eq(vp,[side*640,0,640,640]);
    eq([proj.length,view.length,view[13]],[16,16,r.head.y]);
    assert(proj.every(Number.isFinite)&&view.every(Number.isFinite));
    return [vp,proj,view.slice(0,13),view.slice(14)];
  });
}
// Reject differences in pose packets, player, controls, results and clocks.
// Preserve the prior tiny, field-specific cross-browser trig allowances.
assert.throws(()=>aligned({fx:1},{fx:1-1e-12},'input',{}),/input.fx drift/);
assert.throws(()=>aligned({yaw:1},{yaw:1+1e-10},'head',{}),/head.yaw drift/);
function software(v){
  const copy=JSON.parse(gunzipSync(readFileSync('out/work/threshold514-control/early-visit.json.gz')));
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
      head:aligned(s.head,r.head,'head',errors)}),'early display '+j);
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
for(const [i,m] of labels.entries()){
  const v=A.visit(i),stock=m.startsWith('old'),ending=ends[i],door=i>=1&&i<=4,won=ending===43186;
  packets+=v.log.length;
  if(m==='early')software(v);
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
    if(stock){
      assert(!seen.has(key));seen.set(key,{rgb,clock:r.clock,turn:[r.head.yaw,r.head.pitch],lenses,y:r.head.y});
    }else{
      const a=seen.get(key);assert(a);seen.delete(key);
      eq([r.clock,r.head.yaw,r.head.pitch],[a.clock,...a.turn]);
      eq(lenses,a.lenses,m+' rendered gaze '+key);optics.eyes+=lenses.length;
      if(door&&r.phase==='caught'){
        eq([a.y,r.head.y],[1.62,Math.fround(1.62)]);
        optics.heightOnly+=lenses.length;
      }else eq(r.head.y,a.y,m+' unrelated height '+key);
      const change=door&&s.step===ending&&(q.age<=72||q.age===180);
      if(!change)assert(rgb.equals(a.rgb),m+' outside the handoff '+key);
      if(change){
        const d=diff(a.rgb,rgb);
        if(q.age===0)eq(d[0],readings.map(x=>x[0]));
        (deltas[m]??=[]).push([q.age,...d]);
      }
      if(a.rgb.equals(rgb))matched++;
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
    const k=v.interruption.i,prev=v.log[k-1];
    eq([prev.fit.body.lift,prev.fit.body.hideEye,prev.veil.cut],[0,null,0]);
    for(let j=0;j<23;j++){
      const r=v.log[k+j],b=r.fit.body;
      eq([r.game.steps,r.phase,r.catch.steps,r.clock-prev.clock,b.dark,r.caught.black],
        [ending,'caught',j,j+1,0,false]);
      const shift=stock?1.62-prev.head.y:0;
      eq([b.lift,b.hideEye,r.head.y],[shift,stock?1.62:null,prev.head.y+shift]);
      const want=stock?Math.max(0,(18-j)/18):0;
      for(const x of [r.veil.dark,r.veil.cut])assert(Math.abs(x-want)<1e-12);
    }
  }
}
eq([shots,views.length,packets,compared],[347,346,12277,1409]);
eq(optics,{eyes:shots-1,heightOnly:2*2*(23+1+3)}); // two eyes, two catches, +0…22, +72 and three black frames
console.log('Rendered gaze',JSON.stringify(optics));
for(const m of ['early','miss'])eq(deltas[m].map(a=>a[0]),[...Array.from({length:23},(_,i)=>i),72,180]);
console.log('Live RGB differences',JSON.stringify(deltas));
console.log('Independent pairs',shots,'frames',frames,'files',A.finish(frames),'with pursuer check',stopped,
  'with prompt check',words,'packets',packets,'compared',compared,'identical',matched,sha(JSON.stringify([views,deltas,optics])));
