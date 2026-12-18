// Lead QA. Read the final visit of the split emulator run. No second
// browser or altered measurement path. Coordinates come from the reported
// XR camera, not the ideal point in the middle of the two eyes.
// node tools/lib/xr-probe-read.mjs <checkout> <part-3.json> [--self-test]
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { probeView } from '../../src/core/probe.js';
import { XR } from '../../src/xr/numbers.js';
import sharp from 'sharp';

const [dir,report,mode]=process.argv.slice(2);
assert(dir && report && (!mode || mode==='--self-test'));
const sha=b=>createHash('sha256').update(b).digest('hex');
const root=resolve(dir),rev=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
const input=f=>read(join(root,f)), cfg=f=>JSON.parse(input(f));
assert.equal(rev,'8ecbec4b6e2a602e7b6b7004517f0bd011d29b61');
for(const f of ['src/core/probe.js','src/xr/numbers.js','src/xr/probe.js','tools/xrtest.mjs',
  'config/measure.json','config/showcase.json']){
  assert(input(f).equals(read(f)),f);
  assert(input(f).equals(execFileSync('git',['-C',root,'show','HEAD:'+f])),f);
}
const measure=cfg('config/measure.json').probe,quest=cfg('config/showcase.json').tiers.quest;
const bytes=read(report),run=JSON.parse(bytes);
assert(rev.startsWith(run.commit) && run.commit.length>=7);
assert.deepEqual([run.part.part,run.part.of,run.emulator,run.three,run.seed],
  [3,3,'iwer 2.9.2, Meta Quest 3','187',1]);
assert.deepEqual([run.passed,run.failed,run.notJudged,run.verdict],[4,0,0,'PASS']);
assert(run.checks.length===4 && run.checks.every(c=>c.judged && c.pass));
const {width,height}=run.window;
assert.equal(width,2*height);
const device=input('node_modules/iwer/lib/device/XRDeviceBase.js').toString();
const defaults=device.split('const DEFAULTS = {')[1].split('};')[0];
const ipd=Number(defaults.match(/\bipd:\s*([0-9.]+),/)[1]);
assert.equal(ipd,.063);
const owner=input('tools/xrtest.mjs').toString();
assert(owner.includes('new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true })'));
assert.doesNotMatch(owner,/\.(ipd|fovy)\s*=[^=]/);
assert(owner.includes('window.__play.paceFeed(ms, n), [p2.play.paceMs * 3, win]'));
assert(owner.includes("const pic = (pg, tag) => pg.evaluate(() => window.__gameXR.picture('image/jpeg', 0.88))"));
const close=(a,b,eps,why)=>assert(Number.isFinite(a) && Number.isFinite(b) && Math.abs(a-b)<eps,why);
const deg=(a,b)=>Math.abs(((a-b+540)%360)-180);
const round=(n,d=5)=>Number(n.toFixed(d));

function pace({p0,p1,p2,fed,p3}){
  const c=quest.draw.pace;
  assert(p0.play.on && !p0.presenting && !p0.pictures);
  assert(p1.pictures>=5 && p2.pictures>=c.window+6 && p3.pictures>=p2.pictures+3);
  for(const p of [p1,p2,p3]){
    assert(p.presenting && p.xr.can && p.xr.ticks===p.pictures);
    assert.deepEqual(p.play.steps,c.steps);
    assert.equal(p.play.share,p.xr.asked);
    assert.equal(p.play.share,c.steps[p.play.step]);
    assert.equal(p.xr.eyes.length,2);
    assert(p.xr.eyes.every(v=>v.length===2 && v.every(x=>Number.isInteger(x) && x>0)));
    close(p.play.paceMs,1000/quest.targetFps,1e-8,'target');
  }
  assert(fed.share<p2.play.share && fed.share===p3.xr.asked && p3.xr.asks>p2.xr.asks);
  return {injected:c.window,syntheticDurationMS:p2.play.paceMs*3,atPictures:[p1,p2,p3].map(p=>p.pictures),
    requests:[p1,p2,p3].map(p=>p.xr.asked),pixelsBefore:p2.xr.eyes,pixelsAfter:p3.xr.eyes};
}

function trace(p){
  assert(p.done && p.n===p.total && p.phase==='done' && p.armed);
  const frames=p.total/2, first=p.trail.findIndex(([k])=>k===0);
  assert(first>=8 && frames>0 && first+p.total<=p.trail.length);
  const count=Math.floor(frames/p.hold);
  const list=p.glide?Array.from({length:frames},(_,i)=>i):p.places;
  assert(list.length===count && new Set(list).size===count);
  for(const n of list)assert(Number.isInteger(n) && n>=0 && n<frames);
  const changes=[],before=[],pts=[];
  let previous,positionError=0,yawError=0;
  for(const [j,row] of p.trail.entries()){
    const [step,fade,x,y,z,yaw]=row;
    assert(row.length===6 && row.every(Number.isFinite));
    const idx=j-first,walking=idx>=0 && idx<p.total;
    assert.equal(step,walking?idx:-1,'Frame missing or out of order');
    const k=Math.max(0,Math.min(p.total-1,idx))%frames;
    const hold=Math.min(count-1,Math.floor(k/p.hold));
    const offset=k-hold*p.hold;
    const target=!walking || p.glide?0:offset<p.black?1:
      Math.max(0,(p.black+p.rise-offset)/(p.rise+1));
    close(fade,target,.00051,'Unexpected fade');
    const sample=probeView(measure,list[hold],frames);
    // With this device the reported matrix coincides with the left
    // camera. Check the fit from the pose; do not infer the right eye.
    const dx=x-sample.pos[0]+Math.cos(sample.yaw)*ipd/2;
    const dz=z-sample.pos[2]-Math.sin(sample.yaw)*ipd/2;
    const err=Math.hypot(dx,y-sample.pos[1],dz);
    const angle=deg(yaw,sample.yaw*180/Math.PI);
    assert(err<.00009 && angle<.0006,'Pose does not fit the planned eye');
    positionError=Math.max(positionError,err);yawError=Math.max(yawError,angle);
    if(previous){
      const metres=Math.hypot(x-previous[2],y-previous[3],z-previous[4]);
      const degrees=deg(yaw,previous[5]);
      if(metres>.0005 || degrees>.01){
        assert(walking && (p.glide || fade===1),'A visible cut or motion on the board');
        changes.push({step,metres,degrees});
      }
    }
    if(walking)pts.push(row);
    else if(idx<0)before.push(row);
    previous=row;
  }
  assert.equal(changes.length,p.cuts);
  assert.equal(changes.length,2*count-1);
  assert.deepEqual(pts.slice(frames).map(a=>a.slice(1)),pts.slice(0,frames).map(a=>a.slice(1)));
  return {total:p.total,planned:list,boardBefore:before.length,boardAfter:p.trail.length-first-p.total,
    cuts:changes.map(m=>m.step),distances:changes.map(m=>round(m.metres)),largestTurn:round(Math.max(...changes.map(m=>m.degrees))),
    maxOffsetErrorMM:round(positionError*1000),maxYawErrorDeg:round(yawError,6)};
}

function readings({probe:p,seen,moves}){
  const rows=p.trail.filter(([step])=>step>=0);
  assert.equal(seen.length,rows.length);
  const cuts=rows.filter(([n,d])=>n && d===1 && n%p.hold===0).map(r=>r[0]);
  assert.deepEqual(cuts,moves.map(m=>m.at));
  for(const [idx,[n,fade,lit,mean]] of seen.entries()){
    assert(n===idx+1 && fade===rows[idx][1],'Wrong framebuffer sample');
    assert(lit>=0 && lit<=1 && mean>=0 && mean<=255);
    if(fade===1)assert(!lit && !mean,'Expected full black');
    if(fade===0)assert(lit>0 && mean>0);
  }
  const dark=seen.filter(u=>u[1]===1),clear=seen.filter(u=>!u[1]);
  assert.equal(dark.length,(p.cuts+1)*p.black);
  assert.equal(clear.length,p.total-(p.cuts+1)*(p.black+p.rise));
  return {scope:'Left eye only; recorded samples, not a second framebuffer read.',
    dark:dark.length,fading:seen.length-dark.length-clear.length,clear:clear.length,
    minClear:Math.min(...clear.map(u=>u[2])),maxBlack:Math.max(...dark.map(u=>u[2]))};
}

function walk(name,visit){
  const {probe:p,flat,vr}=visit;
  assert.deepEqual(visit.errors,[]);
  assert(!p.glide && p.loadedFor===name && flat.setting===name && vr.setting==='quest');
  assert(vr.done && flat.done && p.text.startsWith(vr.text+'\nPLACES'));
  assert.equal(vr.text.includes('LOADING'),name==='quest');
  assert.deepEqual(vr.drew,[width,height]);
  assert.equal(vr.programs[0],p.started);
  assert.deepEqual(p.heavy,[flat.second.atPicture,flat.second.callsAtPicture]);
  assert(p.heavy.every(k=>p.places.includes(k)));
  const trip=trace(p);
  const b=vr.budget,l=vr.second,limit=quest.budget;
  assert.equal(b.eyes,2);
  assert.deepEqual([b.triangles,b.calls],[l.mostTriangles,l.mostCalls]);
  assert.equal(b.overTriangles,b.triangles>limit.triangles);
  assert.equal(b.overCalls,b.calls>limit.calls);
  for(const lap of [vr.first,vr.second])assert.equal(lap.pictures,p.total/2-1);
  const at=k=>p.places[Math.floor(k/p.hold)];
  return {trip,entered:p.entered,trigger:p.started,end:vr.programs.at(-1),
    newBeforeTrigger:p.started-p.entered,newAfterTrigger:vr.programs.at(-1)-p.started,
    triangles:[b.triangles,limit.triangles],trianglesAt:[l.atPicture,at(l.atPicture)],
    draws:[b.calls,limit.calls],drawsAt:[l.callsAtPicture,at(l.callsAtPicture)],
    boardLines:p.lines.length};
}

const {quest:q,desktop:d,person,glide}=run.probe;
const paceResult=pace(run.pace),a=walk('quest',q),b=walk('desktop',d);
const seen=readings(q),glideTrace=trace(glide.probe);
assert(glide.probe.glide && glide.probe.trail.every(row=>row[1]===0));
assert.deepEqual(glide.errors,[]);assert.deepEqual(person.errors,[]);
assert.deepEqual(person.words,person.probe.startLines.map(l=>l.text));
const full=person.probe;
assert(full.armed && full.phase==='board' && !full.done && full.n===0);
assert.equal(full.total,2*measure.frames);
for(const k of ['hold','black','rise'])assert.equal(full[k],XR.probe[k]);
const shots=[];
assert.deepEqual(run.pictures.map(p=>p.split('/').at(-1)),['eye-probe.png','eye-probe-start.png']);
for(const key of run.pictures){
  assert(/^out\/work\/[a-zA-Z0-9-]+\/eye-probe(?:-start)?\.png$/.test(key));
  const buf=input(key),im=sharp(buf),meta=await im.metadata();
  // The probe's pic() always asks for JPEG. Unlike the other two parts,
  // it does NOT choose an encoding from the suffix of the owner's --shot.
  // Neither board supplies lossless evidence about the cut frames.
  assert.deepEqual([meta.format,meta.width,meta.height],['jpeg',width,height]);
  assert.equal(buf.readUInt16BE(0),0xffd8);assert.equal(buf.readUInt16BE(buf.length-2),0xffd9);
  const eyes=[];
  for(const left of [0,height]){
    const data=await im.clone().extract({left,top:0,width:height,height}).removeAlpha().raw().toBuffer();
    assert.equal(data.length,height*height*3);assert(data.some(x=>x>0));eyes.push(sha(data));
  }
  assert.notEqual(eyes[0],eyes[1]);shots.push({key,format:meta.format,sha:sha(buf),eyes});
}
if(mode==='--self-test'){
  const change=(fn,base,adjust,why)=>{
    const copy=structuredClone(base);adjust(copy);assert.throws(()=>fn(copy),why);
  };
  change(trace,q.probe,p=>p.trail.splice(p.trail.findIndex(r=>r[0]===1),1),/Frame missing/);
  change(trace,q.probe,p=>p.trail.find(r=>r[0]===p.hold)[1]=0,/Unexpected fade/);
  change(trace,q.probe,p=>p.trail[0][2]+=.01,/Pose/);
  change(readings,q,p=>p.seen[0][2]=.01,/Expected full black/);
  change(readings,q,p=>p.seen.reverse(),/Wrong framebuffer/);
  change(pace,run.pace,p=>p.p3.xr.ticks--,assert.AssertionError);
  console.log('Rejected a dropped sample, an exposed cut, a false board pose, a lit cut, reversed sampling and a missed pace tick.');
}else{
  console.log(JSON.stringify({rev,sha:sha(bytes),pace:paceResult,quest:a,desktop:b,seen,
    diagnosticGlide:glideTrace,normalBoard:{frames:full.total,completed:full.n,lines:person.words.length},shots,
    limit:'Short software-rendered emulator visits only. No physical frame rate, player comfort or text recognition measured.'},null,2));
}
