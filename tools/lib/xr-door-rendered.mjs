// Cross-check the compiled replay against the source modules in a fresh
// process. Do not infer motion or a physical touch from the screenshots.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,digest,js} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {near,wrap,distance,other} from './xr-shelter-stick.mjs';
import {entry} from './static-night-package.mjs';
import {drive,doorLab,visits,codes,alarm} from './xr-door-route.mjs';
import {readRoute,boundary} from './xr-door-check.mjs';
import {eye,frames} from './xr-door-screen.mjs';
import {clearance} from './xr-door-clearance.mjs';
const eq=assert.deepEqual;
const clean=a=>JSON.parse(JSON.stringify(a));
const rel=(a,b)=>a.map((x,i)=>x-b[i]);
const pose=(a,b,e=.0001)=>{eq(a.length,b.length);near(distance(a,b),0,e);};
const mm=x=>Math.round(x*1000);
const feet=s=>[s.x,s.z];
const rad=d=>d*Math.PI/180;
const at=(s,l)=>s.trace.find(v=>v.label===l);

function compare(lab,key,s,a,r){
  const {trace,requests,views,beats,feed,start,finish}=s;
  const {door,test,commands,events,stats,samples}=a,{side,code,role,light,hand}=test;
  const {m,leaf}=lab,{map,rules}=m.data;
  eq([s.key,s.plan,s.test,s.query,s.identity,s.eye,s.served,s.iwer,s.bad,s.errors],
    [key,digest(a),test,a.query,lab.identity,eye,js,sha(read('node_modules/iwer/build/iwer.min.js')),[],[]]);
  eq(r.receipt,s.plan);eq(test,visits[key]);
  eq(requests.filter(v=>v.dest==='document').map(v=>v.key),['index.html']);
  eq(requests.filter(v=>v.key===entry).map(v=>v.hash),[js]);
  for(const q of requests){
    const f=m.pkg.files.get(q.key);
    assert(f);eq([q.method,q.rejected,q.status,q.hash,q.type,q.n],['GET',null,200,f.hash,f.type,f.b.length]);
  }
  eq([start.game.steps,start.source,start.game.phase,start.first.player.room,start.light,
    start.first.seed,start.eyes,start.first.faults,start.first.effects.fireDoors],
    [0,'VR sticks and hands','free','office',light,a.query.seed,2,[],false]);
  pose(feet(start.game),[map.start.x,map.start.y]);
  eq(s.events,events);eq(beats.length,Math.ceil(stats.steps/m.period));
  const bang=events[1],tick=i=>i*m.period+1;
  for(const [i,b] of beats.entries()){
    const t=tick(i);
    eq([b.step,b.t,b.fire,b.alarm,b.bang],[t,i*rules.dt,t>=alarm,t===alarm?['J10']:[],t===bang.step?[code]:[]]);
    if(t>=alarm){
      const q=samples[t-alarm];
      pose(feet(b),feet(q));
      eq(b.room,t<bang.step?events[0].room:bang.room);
    }
  }
  const changes=beats.filter((b,i)=>i&&b.step>=alarm&&b.room!==beats[i-1].room);
  eq(changes.map(b=>b.step),[bang.step]);
  eq(trace.length,commands.length);
  const schedule=[0];
  for(const q of commands)for(let i=0;i<q.count;i+=60)schedule.push(Math.min(60,q.count-i));
  eq(feed.map(f=>f[0]),schedule);
  let total=0,last=-1;
  for(const [steps,cumulative,picture] of feed){
    total+=steps;eq(cumulative,total);assert(picture>last);last=picture;
  }
  eq(total,stats.steps);
  const hip=at(s,'hips'),stand=at(s,'arrival');
  const {up,ahead}=lab.api.XR.torch;
  for(const [i,c] of commands.entries()){
    const v=trace[i],p=v.pair,fire=v.step>=alarm;
    eq([v.step,v.label,v.source,v.eyes,v.grab,v.use,v.torch,v.pace,v.gloves],
      [c.step,c.label,start.source,2,false,false,c.lit,c.pace,'on'],c.label);
    near(wrap(v.look-c.look),0,.0001);
    pose(feet(v),feet(c));pose(v.hand,c.hand);pose(v.from,c.from);
    for(const k of ['left','right']){
      const pos=v.inRig[k===light?'right':'left'];
      pose(pos,c.pose[k]);pose(rel(pos,v.pads[k]),s.offsets[k]);
    }
    eq([v.fire,v.shut,v.t,v.faults.map(f=>[f.code,f.brokeAt,f.fixedAt])],
      [fire,fire?codes:[],Math.floor((v.step-1)/m.period)*rules.dt,fire?[['J10',26.25,-1]]:[]]);
    eq([p.shown,p.code,p.x,p.z,p.hinges],[true,code,door.x,door.z,door.hinges]);
    if(v.step<alarm)eq([p.degrees,p.push],[leaf.stands[code],0]);
    if(v.step<stand.step)continue;
    if(v.step<=hip.step){pose(feet(v),feet(stand));eq(v.pace,'still');}
    near(wrap(rad(v.rig.yaw)-v.look),0,.0001);
    pose(feet(v.rig),feet(v.view));
    for(const [local,world] of [[v.inRig.left,v.hand],[v.inRig.right,v.from]]){
      pose([v.rig.x+side*local[0],v.rig.y+local[1],v.rig.z+side*local[2]],world);
    }
    // "lens" in the raw file is hands.torch.at: the model's *foot*.
    // The source for the door sensor is intent.beam.from, not that foot.
    near(distance(v.lens,v.from),Math.hypot(up,ahead),.0001);
    pose(rel(v.point,v.hand),rel(stand.point,stand.hand));
    pose(rel(v.lens,v.from),rel(stand.lens,stand.from));
    if(v.step<alarm-1)continue;
    const q=samples[v.step-alarm+1];
    const flat=[v.view,{x:v.hand[0],z:v.hand[2]},{x:v.from[0],z:v.from[2]}]
      .map(k=>[k.x-door.x,(k.z-door.z)*side]);
    flat.forEach((k,j)=>pose(k,q.flat[j]));
    eq(boundary(flat,door.half,leaf),boundary(q.flat,door.half,leaf));
    eq([p.push,p.degrees],[q.push,q.angles],key+' '+v.label);
    eq(v.room,v.step<bang.step?events[0].room:bang.room);
  }
  const first=at(s,'first'),outside=at(s,'outside'),wide=at(s,'wide');
  const gap=p=>mm(side*(p[2]-door.z));
  const sensor=v=>role==='grip'?v.hand:v.from;
  eq([gap(sensor(outside)),gap(sensor(first)),gap(sensor(wide))],[1001,999,850]);
  near(distance(first.pads[hand],outside.pads[hand]),.002,.00001);
  pose(first.pads[other(hand)],outside.pads[other(hand)]);
  assert(distance(first.point,first.hand)<.15&&distance(first.point,first.hand)>.09);
  eq([s.glass.found,s.glass.shows,s.glass.wornBy.length],[true,leaf.glass,1]);
  eq(s.pairs.map(p=>[p.code,p.push,p.degrees,p.shown]),codes.map(c=>[c,0,[0,0],true]));
  eq([finish.t,finish.player.room,finish.player.hidden,finish.over,finish.effects.fireDoors,
    finish.doors.shut,finish.faults.map(f=>f.code),finish.creatures.some(c=>c.awake)],
    [beats.at(-1).t,bang.room,null,false,true,codes,['J10'],false]);
  pose(feet(finish.player),feet(trace.at(-1)),.001);
  eq(views.map(v=>v.label),frames[key]);
  last=-1;
  for(const f of views){
    const v=at(s,f.label);
    eq([f.step,f.rig,f.angles],[v.step,v.rig,v.pair.degrees]);
    assert(f.frame>last);last=f.frame;
    near(f.head.eyesApart,.063,.0001);
  }
  return {key,code,side,hand,role,light,sensorMm:gap(sensor(first)),tipMm:gap(first.point),
    rayMm:gap(first.from),tailMm:gap(first.lens),eyeMm:mm(side*(first.view.z-door.z)),across:r.crossed,
    bang:bang.step,delay:r.delay,rooms:stats.rooms,frames:views.length,commands:trace.length,
    requests:requests.length,beats:beats.length,plan:s.plan,glass:s.glass};
}

function rejectEdits(lab,key,s,a,r){
  const edits={
    double:v=>v.events.push(v.events[1]),missed:v=>{v.beats.find(b=>b.bang.length).bang=[];},
    early:v=>{v.events[1].step--;},wrongRoom:v=>{at(v,'through').room='office';},
    sideways:v=>{at(v,'first').rig.x+=.003;},hand:v=>{at(v,'first').hand[2]+=.002;},
    glove:v=>{at(v,'first').point[2]+=.02;},tail:v=>{at(v,'first').lens[1]-=.03;},
    ray:v=>{at(v,'first').from[0]+=.002;},pad:v=>{at(v,'outside').pads[a.test.hand][2]+=.002;},
    released:v=>{at(v,'shut').pair.degrees[0]=1;},glass:v=>{v.glass.shows+=.01;},
    stuck:v=>{at(v,'through').pair.degrees[1]=0;},view:v=>{v.views[0].head.eyesApart=0;},
    served:v=>{v.requests.find(q=>q.key===entry).hash='';},steps:v=>{v.feed.pop();},
    finish:v=>{v.finish.player.x+=.01;}
  };
  for(const [name,edit] of Object.entries(edits)){
    const clone=structuredClone(s);edit(clone);
    assert.throws(()=>compare(lab,key,clone,a,r),assert.AssertionError,name);
  }
  return Object.keys(edits);
}

export async function recorded(lab,base,key,mutate=false){
  assert(Object.hasOwn(visits,key));
  const dir=join(base,key),bytes=read(join(dir,'visit.json')),s=JSON.parse(bytes);
  const focus=[];
  const a=clean(drive(lab,visits[key],q=>{
    if(['closed','outside','first','swing','wide','shut'].includes(q.label))focus.push(q);
  })),r=readRoute(a,lab);
  const result=compare(lab,key,s,a,r),pixels=new Map();
  // The source replay identifies what the prompt refers to. Printed words
  // in the two actual eyes can then be checked without drawing a new frame.
  eq(focus.map(f=>f.step),[1647,1648,1649,1656,1663,1700]);
  for(const f of focus){
    const v=at(s,f.label);eq([v.step,v.pace,v.grab,v.use],[f.step,'still',false,false]);
    if(key==='workshop'){
      eq([f.kind,f.index,f.text],['switch',2,'Left trigger: light on']);
      const sw=lab.m.data.nav.switches[f.index];
      eq([sw.room,sw.x,sw.y],['workshop',36.9,9.8]);
      assert(Math.hypot(sw.x-v.x,sw.y-v.z)<lab.m.data.rules.hand.use);
    }
  }
  result.sourceFocus=focus;
  eq(readdirSync(dir).sort(),['visit.json',...frames[key].map(l=>l+'.png')].sort());
  for(const f of s.views){
    const png=read(join(dir,f.label+'.png'));eq(sha(png),f.stored);
    const im=sharp(png,{limitInputPixels:eye*eye*2,failOn:'warning'}),m=await im.metadata();
    eq([m.format,m.width,m.height,m.channels],['png',eye*2,eye,3]);
    const b=await im.raw().toBuffer();
    eq([sha(b),[0,1].map(e=>gl(b,eye,e))],[f.rgb,f.gl]);
    let sum=0;
    for(let y=0;y<eye;y++)for(let x=0;x<3*eye;x++){
      const i=6*eye*y+x;sum+=Math.abs(b[i+eye*3]-b[i]);
    }
    eq(sum/(eye*eye)/3,f.unlike);assert(sum>0&&f.gl.every(q=>q.mean>0));
    pixels.set(f.label,b);
  }
  result.receipt=sha(bytes);
  result.clearance=clearance(lab,s);
  const first=result.clearance.results[1];
  eq(first.planeMm,result.role==='grip'?result.tipMm:result.rayMm);
  if(mutate)console.log('Rejected',key,rejectEdits(lab,key,s,a,r).join(', '));
  return {result,s,pixels};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,base,mode,report,...keys]=process.argv.slice(2);
  assert(keys.length&&new Set(keys).size===keys.length&&['save','read','test'].includes(mode));
  const lab=await doorLab(dir);
  try{
    const results=[];
    for(const key of keys){
      const {result}=await recorded(lab,base,key,true);results.push(result);
      const {clearance:{point,results:points},...brief}=result;
      console.log(JSON.stringify(brief));
      console.log(key,point,'step/angle, plane, closest moving, closest if shut (mm)',
        points.map(f=>[f.step,f.angle,f.planeMm,f.nearestMm,f.closedMm]));
    }
    if(mode==='save')write(report,JSON.stringify(results)+'\n',{flag:'wx'});
    if(mode!=='test'){
      const b=read(report);eq(JSON.parse(b),results);
      console.log('Stereo report SHA-256',sha(b));
    }
  }finally{await lab.close();}
  process.exit(0);
}
