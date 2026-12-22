// R597. Compare real movement samples, component-by-component contact,
// actual instance draws and both eyes. A zero crossing count is NOT a grip.
// node tools/lib/rim-check.mjs PACKAGE_JSON [route old-directory new-directory]...
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Quaternion,Euler,Vector3} from 'three';
import {load} from './cover-audit.mjs';
import {card} from './locker-gap-live.mjs';
import {driver} from './van-xr-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {plan} from './cover-plan.mjs';
import {observeCopies} from './office-crockery.mjs';
import {instance,requests,frame} from './office-compare.mjs';
import {hash,sha} from './listener-walk.mjs';
import {surface,measure,oldLevel,toleranceMM} from './rim-surface.mjs';
import {visits,hook,angles} from './rim-live.mjs';
import {BODY_HZ} from '../../src/core/time.js';
const eq=assert.deepEqual,json=x=>JSON.parse(JSON.stringify(x));
const gravity=JSON.parse(read('config/rules.json')).hand.gravity;
const pins={left:oldLevel[0],right:oldLevel[1],
  toss:'d249b3fc5bb63567be3ad1ac869500d691ca3df076be039d84d16c3995f06bb3',
  low:'abceff31a81b3f796a68ba44cb7f9b1b8f3be0cf833c8b72b07b2fb25ee9f22f',
  high:'84860b4a56955f62b1a27c3c0c05bc88e9b10163375c56523450b0f63a247600'};
const span=rows=>rows.length?[Math.min(...rows),Math.max(...rows)]:null;
const same=(a,b,why)=>eq(hash(a),hash(b),why);
function near(a,b,d=5e-6){
  eq(a.length,b.length);
  for(const [i,x] of a.entries())assert(Math.abs(x-b[i])<d,[i,x,b[i]].join(' '));
}
function packets(r,v,pkg){
  const old=requests(r,false);
  eq(v.summary,pkg);eq(pkg.files,131);
  eq([v.script,v.version,v.card,v.iwer,v.errors,v.failed,v.blocked,v.stop],
     [pkg.js,'159.0.8154.6',card,driver,[],[],[],null]);
  const taken=k=>v.requests.filter(q=>q.key===k).map(q=>q.hash);
  eq(taken(pkg.asset),[pkg.js]);eq(taken('index.html'),[pkg.html]);
  eq(taken('props/mugs.glb'),['72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3']);
  for(const q of v.requests)eq([q.rejected,q.method,q.status],[null,'GET',200]);
  eq(v.requests.filter(q=>![pkg.asset,'index.html','props/mugs.glb'].includes(q.key))
    .map(q=>[q.key,q.n,q.hash]).sort(),old);
  // The whole tape must match, including all input and sound events.
  for(const k of ['scope','config','version','card','iwer','program','base','meter','first','initial','begin','events','stop','final'])
    same(v[k],r[k],v.config.name+': '+k);
}
function held(f,hand){
  const {visual:v}=f.pad;
  eq([f.thing.holding,f.thing.air,f.thing.broken,f.model.carries],[30,false,false,'N31']);
  if(!f.shown){
    assert(f.missing,'hidden hand without a loss');
    eq([v.glove,f.held],[undefined,null]);return;
  }
  const a=new Matrix4().fromArray(v.anchor);
  near(v.anchor.slice(12,15),f.gripWorld);
  if(f.missing==='grip'){
    // Input can still have a pointing ray but no tracked grip. The copy
    // stays on the kept pose, not on that ray. Check it against the prior
    // frame and the unmodified game, not against a missing controller.
    eq(f.held,null);near(v.whole.at,f.foot);
  }else{
    near(f.held,f.gripWorld);
    near(f.model.at,f.gripWorld.map((x,i)=>x-(i===1?f.tall/2:0)));
    near(v.whole.at,f.gripWorld.map((x,i)=>x-(i===1?f.tall:0)));
  }
  eq([a.determinant()<0,v.glove?.hand,v.glove?.scale],[hand==='right',hand,1e6]);
  assert(v.lamp.length===16&&v.lamp.every(Number.isFinite));
}
function locker(v,rows){
  eq(v.visits.map(a=>a.id),['ray','source','intact']);
  const trips=[];
  for(const [i,a] of v.visits.entries()){
    const at=k=>a.log.find(f=>f.key===k);
    const trip=[at('in-last').step,at('out-last').step];
    eq([a.entry.continued,a.exit.continued],[i===2,i===2]);
    for(const [j,way] of ['in','out'].entries()){
      const x=at(way+'-arrive'),lost=at(way+'-gap');
      eq([x.step,x.phase,x.spot],[trip[j]+1,j?'free':'hidden',j?null:'H22']);
      eq([lost.missing,lost.shown],[i===0?'ray':i===1?'source':null,i===2]);
      if(i!==2){
        eq(lost.pad.connected,i===0);eq(at(way+'-returned').shown,true);
        eq(lost.pad.visual.glove,undefined);
      }
    }
    trips.push(trip);
  }
  eq(trips,[[600,705],[960,1065],[1290,1365]]);
  eq([rows.length,rows.at(-1).step,rows.at(-1).pulses,v.final.player.holding],[101,1385,6,'N31']);
  return trips;
}
function throwProof(which,v,rows){
  const release=rows.filter(f=>f.n&&f.release),air=rows.filter(f=>f.thing.air);
  const crashes=v.events.filter(e=>e.input.throws.length),land=v.events.flatMap(e=>e.sounds.filter(s=>s.what==='landed'));
  const noise=v.events.flatMap(e=>e.noise.filter(n=>n.what==='thrown'));
  const broken=rows.filter(f=>f.thing.broken),step=broken[0]?.step??null;
  if(which==='left'||which==='right'){
    eq([air.length,release.length,crashes.length,land.length,noise.length,broken.length],[0,0,0,0,0,0]);
    return {trips:locker(v,rows)};
  }
  eq(release.length,1);
  const f=release[0],t=f.thrown,drop=which.startsWith('tilt');
  eq(f.step,air[0].step);eq(t.thing,30);
  near(f.gripWorld,t.from);near(t.foot,t.from.map((x,i)=>x-(i===1?f.tall:0)));
  const prev=rows[rows.indexOf(f)-1];
  eq(prev.thing.holding,30);
  if(drop){
    near(prev.pad.visual.whole.at,t.foot);eq([t.speed,t.dir],[0,[0,-1,0]]);
  }
  // Compare the released stack to the hand pose at release followed
  // by one actual gravity step. Not the stale, pre-swing position.
  const first=t.foot.map((x,i)=>x+t.dir[i]*t.speed/Math.hypot(...t.dir)/BODY_HZ-(i===1?gravity/BODY_HZ**2:0));
  near(first,f.thing.at);near(first,f.pad.visual.whole.matrix.slice(12,15));
  for(const [i,g] of air.entries()){
    eq(g.step,f.step+i);eq([g.thing.holding,g.thing.broken,g.model],[-1,false,null]);
  }
  if(step!==null)eq(step,f.step+air.length);
  if(drop){
    eq([f.step,step,air.length,crashes.length,crashes[0].step,land.length,noise.length],[501,530,29,1,540,1,1]);
    for(const [i,g] of air.entries()){
      const d=gravity*(i+1)*(i+2)/(2*BODY_HZ**2);
      near(g.thing.at,t.foot.map((x,j)=>j===1?x-d:x));
    }
  }else{
    const high=which==='high';
    eq([crashes.length,land.length,noise.length],[1,1,1]);
    eq([land[0].kind,land[0].thing,noise[0].node,noise[0].loud],['shatter','N31',7385,true]);
    eq([f.step,step,crashes[0].step],which==='toss'?[491,540,540]:high?[4091,4172,4185]:[4091,4140,4140]);
    if(which!=='toss'){
      const tick=t=>v.events.find(e=>e.t===t);
      eq([v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null],
        high?['night',82,'H22',null]:['caught',70.5,'H22','listener']);
      eq(tick(69.75).ear.slice(0,3),high?['hunt',7385,-1]:['hunt',7832,21]);
      if(high)eq([tick(71.25).ear[0],tick(81.25).ear[0]],['search','patrol']);
    }
  }
  return {release:f.step,firstDropMM:(t.foot[1]-first[1])*1000,air:air.length,break:step,
    crash:crashes.map(c=>c.t),landing:land.length,loud:noise.length};
}
function differences(a,b){
  eq([a.length,b.length],[1280*640*3,1280*640*3]);const n=[0,0];
  for(let j=0;j<a.length;j+=3)if(a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2])n[+(j%(1280*3)>=640*3)]++;
  return n;
}
export async function photos(a,b,map){
  const pictures=[];
  eq(a.v.shots.length,b.v.shots.length);
  for(const [i,s] of b.v.shots.entries()){
    const ref=a.v.shots[i],f=map.get(s.label);
    eq([s.label,s.step,s.frames.length,s.frames[0].frame,f.cut],[ref.label,ref.step,1,f.frame,0]);
    eq(s.frames[0].rig,ref.frames[0].rig);eq(s.step,f.step??f.elapsed);
    const [old]=await unpack(ref,a.part,640),[now]=await unpack(s,b.part,640);
    const pixels=differences(old,now);
    if(!f.thing||f.thing.broken||!f.thing.moved&&f.thing.holding!==30)eq(pixels,[0,0],s.label);
    if(['outside-level','outside-mix','ray-take','ray-across','ray-at-door','toss-wind'].includes(s.label))
      assert(pixels.every(n=>n>0),s.label+' should change in both eyes');
    pictures.push({label:s.label,step:s.step,pixels,rgb:sha(now)});
  }
  a.complete();b.complete();return pictures;
}
function wrist(rows){
  const test=rows.filter(f=>f.step>=478&&f.step<=487&&f.n);
  eq(test.map(f=>f.key),angles.map(a=>a[0]));
  for(const [i,f] of test.entries()){
    const [,y,x,z]=angles[i],deg=Math.PI/180;
    const want=new Quaternion().setFromEuler(new Euler(x*deg,y*deg,z*deg,'YXZ'));
    near(f.trace.rayTurn,want.toArray());eq([f.squeeze,f.shown,f.n],[1,true,1]);
    eq(f.trace.grip.length,1);assert(f.trace.grip[0].every(Number.isFinite));
  }
  const last=test.at(-1),gap=rows.find(f=>f.key==='gap'),back=rows.find(f=>f.key==='back-on');
  eq([gap.trace.grip,gap.missing,gap.n,back.step],[[null],'grip',0,488]);
  for(const f of [gap,back])eq(f.pad.visual.whole.matrix,last.pad.visual.whole.matrix);
  near(last.gripWorld,back.gripWorld);
  assert(Math.hypot(...last.gripWorld.map((x,i)=>x-gap.gripWorld[i]))>.04);
  return test.map(f=>f.step);
}
function summarize(poses){
  const shape=p=>p.nearest?.part+' / '+p.nearest?.area;
  const at=poses.filter(p=>p.status==='close');
  const faults=poses.filter(p=>p.status!=='close').map(p=>[p.step,p.key,p.status,p.cup,p.handle]);
  const distance=span(at.map(p=>p.nearest.mm));
  return {n:poses.length,ok:at.length,parts:[...new Set(at.map(shape))].sort(),distance,
    cup:span(poses.map(p=>p.cup)),handle:span(poses.map(p=>p.handle)),faults,
    first:poses[0]?.nearest??null,signature:hash(poses)};
}
function motion(before,after){
  // Separate motion of the tracked reference from motion of the skin.
  // Compare the mesh's frame relative to its original tracked parent.
  const local=f=>new Matrix4().fromArray(f.anchor).invert().multiply(new Matrix4().fromArray(f.glove.world));
  const a=local(before),b=local(after),u=a.elements,v=b.elements;
  const shift=Math.hypot(...u.slice(12,15).map((x,i)=>x-v[i+12]))*1e3;
  const angle=new Quaternion().setFromRotationMatrix(a).angleTo(new Quaternion().setFromRotationMatrix(b))*180/Math.PI;
  return [+shift.toFixed(5),+angle.toFixed(5)];
}
// Recover the actual skinned vertices in the tracked grip's frame. The
// recorder stored them relative to the *moving cup*, not to the glove.
// Compare like with like even when the hand swings on the release step.
function releaseShape(p,q){
  const frame=f=>new Matrix4().fromArray(f.anchor).invert().multiply(new Matrix4().fromArray(f.whole.matrix));
  const a=frame(p),b=frame(q),x=new Vector3(),y=new Vector3();
  const r=p.glove,s=q.glove;eq([r.scale,r.points.length],[s.scale,s.points.length]);
  let d=0;
  for(let i=0;i<r.points.length;i+=3){
    x.fromArray(r.points,i).divideScalar(r.scale).applyMatrix4(a);
    y.fromArray(s.points,i).divideScalar(s.scale).applyMatrix4(b);
    d=Math.max(d,x.distanceTo(y));
  }
  return +(1e3*d).toFixed(6);
}
export function letGo(which,rows){
  const a=rows.findIndex(r=>r.thing.air);
  assert(a>0);const f=rows[a],before=rows[a-1],t=f.thrown;
  eq([before.thing.holding,before.step+1,f.n,f.squeeze],[30,f.step,1,0]);
  const old=before.pad.visual,now=f.pad.visual;
  const [jumpMM,turnDeg]=motion(old,now),skinMM=releaseShape(old,now);
  const first=rows.slice(a,a+12);
  eq(first.length,12);
  let maxErrorMM=0;
  for(const [j,p] of first.entries()){
    const n=j+1,m=p.pad.visual.whole.matrix;
    eq([p.n,p.step,p.thing.air],[1,f.step+j,true]);
    eq(m.slice(0,12),old.whole.matrix.slice(0,12));
    const predicted=t.foot.map((x,i)=>x+t.dir[i]*t.speed*n/Math.hypot(...t.dir)/BODY_HZ
      -(i===1?gravity*n*(n+1)/(2*BODY_HZ**2):0));
    near(predicted,p.thing.at,1e-9);
    const error=Math.hypot(...predicted.map((x,k)=>x-m[12+k]))*1e3;
    assert(error<.005,which+' instance leaves computed trajectory: '+p.step);
    maxErrorMM=Math.max(maxErrorMM,error);
  }
  return {which,step:f.step,jumpMM,turnDeg,skinMM,maxErrorMM:+maxErrorMM.toFixed(7)};
}
export function inspect(rows,model){
  const samples=[],released=[],deltas=[];
  for(const [i,f] of rows.entries()){
    const v=f.pad.visual;
    if(!v.glove)continue;
    const pose={step:f.step,key:f.key,shape:hash(v.glove.points),...measure(model,v.glove)};
    if(f.thing.holding===30)samples.push(pose);
    else{
      assert(f.thing.air);
      released.push(pose);
      deltas.push(motion(rows[i-1].pad.visual,v));
    }
  }
  const release={n:released.length,crossings:released.filter(p=>p.status==='crosses').map(p=>[p.step,p.cup,p.handle]),
    motion:deltas,signature:hash(released)};
  return {samples,released,summary:summarize(samples),release};
}
async function pair(which,oldDir,newDir,p,pkg,model,control){
  const tilting=which.startsWith('tilt'),carry=['left','right'].includes(which);
  const mode=tilting?'tilt':carry?'carry':which;
  const a=load(oldDir),b=load(newDir),r=a.v,v=b.v;
  const [cfg,code]=visits(p,mode)[which.endsWith('right')?1:0];
  eq([v.config,v.hook,v.program],[json(cfg),sha(hook),sha(code)]);
  if(tilting){
    eq(which,cfg.name);eq(r.hook,sha(hook));
  }else{
    eq(a.visit,pins[which]);eq(r.hook,sha(observeCopies));assert(!control);
  }
  if(control){
    eq(a.visit,b.visit);eq(v.summary,pkg);
  }else{
    assert(v.summary.game!==r.summary.game&&v.summary.manifest!==r.summary.manifest);
  }
  packets(r,v,pkg);
  eq([v.config.seed,v.config.eye,v.initial.code,v.initial.name,v.initial.kind,v.initial.takes,v.initial.tall],
     [1,640,'N31','Mugs on the shelf','shatter','mugs',.3]);
  eq(v.shots.map(s=>s.label),cfg.photos);eq(v.visits.length,r.visits.length);
  const map=new Map(),rows=[],tape=[],anchors=[],beams=[];
  for(const [index,x] of v.visits.entries()){
    const {log,watch=[],...meta}=x,{log:l,watch:w=[],...ref}=r.visits[index];
    eq(meta,ref);eq([log.length,watch.length],[l.length,w.length]);
    for(const [list,orig] of [[log,l],[watch,w]])for(const [i,f] of list.entries()){
      const id=x.id+'-'+f.key,take=cfg.photos.includes(id);
      const old=orig[i],now=frame(f,take);same(now,frame(old,take),which+' '+id+' '+i);
      if(take){assert(!map.has(id));map.set(id,f);}
      tape.push(now);
      if(list!==log)continue;
      rows.push(f);instance(f);instance(old);
      const u=old.pad.visual,z=f.pad.visual;
      eq([u.whole,u.broken],[z.whole,z.broken]);beams.push([f.beam,f.torch,f.lit]);
      if(f.thing.holding===30)held(f,cfg.hand);
      if(z.glove){
        eq([z.glove.hand,z.glove.scale],[cfg.hand,1e6]);
        near(z.anchor.slice(12,15),f.gripWorld);
        anchors.push(z.anchor);
      }
      if(tilting)eq([z.anchor,z.lamp],[u.anchor,u.lamp],id+' tracked anchor or torch moved');
      else if(u.glove)near(u.glove.world,z.anchor);
    }
  }
  const take=rows.find(f=>f.key==='take'),offer=rows.find(f=>f.key==='offer');
  eq([take.step,take.squeeze,take.thing.holding,offer.canTake,offer.thing.offer],
     [mode==='low'||mode==='high'?3829:229,1,30,true,30]);
  const tests=tilting?wrist(rows):[];
  const {samples,summary,release}=inspect(rows,model),allHeld=rows.filter(f=>f.thing.holding===30);
  eq([allHeld.length,samples.length,release.n],tilting?[21,21,12]:carry?[95,91,0]:[12,12,12]);
  const run=throwProof(which,v,rows);
  const pictures=control?await originals(a,b,map):await photos(a,b,map);
  const report={which,control:a.visit,verified:b.visit,requests:v.requests.length,frames:tape.length,instances:rows.length,
    matched:hash(tape),packets:v.events.length,events:hash(v.events),held:allHeld.length,anchors:hash(anchors),beams:hash(beams),
    tests,summary,release,run,pictures,result:[v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null]};
  console.log('Rim visit '+which,JSON.stringify(report));
  if(control){
    assert(summary.faults.length&&release.crossings.length,'missed known overlap');
  }else{
    assert(summary.distance&&summary.distance[1]<=toleranceMM);
    eq(summary.faults,[],'no airborne or intersecting hold allowed');
    eq(release.crossings,[],'release cut the stack');
    if(!carry)console.log('Exit pose',JSON.stringify(letGo(which,rows)));
  }
  return report;
}
async function originals(a,b,map){
  const pictures=[];
  for(const [i,s] of a.v.shots.entries()){
    const f=map.get(s.label);eq([s.frames.length,s.step,s.frames[0].frame],[1,f.step,f.frame]);
    const [old]=await unpack(s,a.part,640),[same]=await unpack(b.v.shots[i],b.part,640);
    eq(differences(old,same),[0,0]);pictures.push({label:s.label,step:s.step,rgb:sha(old)});
  }
  a.complete();b.complete();return pictures;
}
export async function replay(description,args){
  const control=description==='controls';
  assert(args.length&&args.length%3===0);
  const pkg=control?load(args[1]).v.summary:JSON.parse(description);
  const model=surface(),p=await plan(),reports=[];
  for(let i=0;i<args.length;i+=3)reports.push(await pair(...args.slice(i,i+3),p,pkg,model,control));
  const id=hash({pkg,shape:model.summary,reports});
  console.log('Rim verified',reports.map(r=>r.which).join(','),id);
  return {id,reports};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  await replay(process.argv[2],process.argv.slice(3));
