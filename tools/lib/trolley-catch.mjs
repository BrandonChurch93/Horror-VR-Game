// R617. See FLOWS.md. Reproduce on the installed H9 trolley only.
// plan CONTROL | record CONTROL NEW | read CONTROL NEW | inspect CONTROL NEW
// read is strict. inspect reports differences; it cannot certify equality.
// CONTROL is a late-retry produced by trolley-right-live.mjs. No creation
// of new frames by the reader. Use the exclusive xrPass slot to record.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {hash,sha,hz} from './listener-walk.mjs';
import {schedule,record} from './trolley-sheet-live.mjs';
import {room,stock} from './trolley-sheet-build.mjs';
import {bearing} from './trolley-sheet-check.mjs';
import {load as oldVisit,build as installed,game,manifest} from './trolley-right-live.mjs';
import {packets} from './trolley-right-check.mjs';
import {pictures} from './trolley-right-eyes.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './trolley-pass-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,w='out/work/',rd=fs.readFileSync,mode='late-retry';
const [op,previous,dir,...args]=process.argv.slice(2);eq(args,[]);
assert(['plan','record','read','inspect'].includes(op));
// The R615 game is authoritative. No R616 trolley, previous machine,
// stored package manifest or file from the rejected trial is needed.
assert(previous&&resolve(dirname(previous))===resolve(w));
const b=await installed(),base=schedule(mode),add=[2,4,5,7,8,9,10,11];
eq([b.summary.game,b.summary.manifest,b.files.get(room).hash,hz],
  [game,manifest,stock,60]);
const after=[...base.after,...add].sort((a,b)=>a-b);
const payload={...base.payload,after},literal=JSON.stringify(base.payload);
eq(base.code.split(literal).length,2);
const code=base.code.replace(literal,()=>JSON.stringify(payload)),p={...base,after,payload,code};
eq(after,[1,2,3,4,5,6,7,8,9,10,11,12,18,36,72,84,85,120,179,180,240]);
eq(sha(code),'06f3ed8befe3b984b5541d63aed07986705a81cbbbb8000760430ec55b1671f3');
eq(p.commands,'5f81e1f0d96d8ea1912bd48cb596f23c6d4c53dd96a0e8cce699ec0c0c31da64');
eq(p.commands,hash(p.rows));eq(p.rows,base.rows);
console.log('R617 program',sha(code),'commands',p.commands,'post-contact samples',after.join(','));
const origin=v=>v.log[2].clock;
const get=(d,n)=>{
  const f=join(d,n);eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());return rd(f);
};
// The two title packets can precede loading the hand meshes. Every
// in-game packet retains its hand data. Absolute frame counters change
// with extra catch displays; packets() independently checks them.
function shared(a,z,extra,diagnose=false){
  for(const k of ['summary','script','card','version','iwer','commands','device','mode','query',
    'before','first','final','beats'])eq(hash(a[k]??null),hash(z[k]??null),k);
  for(const v of [a,z])eq(v.requests.filter(q=>q.key===room).map(q=>q.hash),[stock]);
  const hit=a.interruption.i;eq(z.interruption.i,hit);
  const relative=(r,i)=>{
    const q=structuredClone(r);
    delete q.count;delete q.clock;
    q.draws={omit:r.draws.omit,error:r.draws.error};
    if(i<2){eq(q.phase,'title');delete q.gloves;delete q.drawn;delete q.fit;}
    if(i>hit)delete q.controls.n;
    return q;
  };
  // First trigger and last title packet can share a clock, so index
  // the prefix by command, and only the tail by age.
  const ages=new Map(z.log.slice(hit+1).map(r=>[r.clock-origin(z),r]));
  eq(ages.size,z.log.length-hit-1);
  // After the fatal rule the controller remains motionless. Additional
  // pictures change how much time the throw sampler looks back, not the
  // swing. Recompute that interval from sample times, in integer ticks.
  // Never excuse motion, a different hand, or any difference before death.
  function stationary(v,r){
    const i=v.log.indexOf(r),ticks=v.log.slice(hit-1,i+1).map(s=>s.clock);
    while(ticks.length>2&&(r.clock-ticks[1])/hz>=XR.swing.over)ticks.shift();
    const span=r.clock-ticks[0];
    assert(ticks.slice(1).every((t,k)=>(t-ticks[k])/hz<=XR.swing.late+1e-6));
    const {v:velocity,speed,far,over}=r.swing;
    eq({velocity,speed,far},{velocity:[0,0,0],speed:0,far:0});
    assert(Math.abs(over-span/hz)<1e-10);
    return span;
  }
  const windows=[],pictures=[];
  for(const [i,r] of a.log.entries()){
    const k=r.clock-origin(a),other=i<=hit?z.log[i]:ages.get(k);
    assert(other);eq(other.clock-origin(z),k);
    const x=relative(r,i),y=relative(other,i);
    if(diagnose&&i>hit&&x.swing.over!==y.swing.over){
      assert([6,12].includes(r.catch?.steps),'unexpected swing interval');
      windows.push([r.catch.steps,stationary(a,r),stationary(z,other)]);
      delete x.swing.over;delete y.swing.over;
    }
    const diff=Object.keys({...x,...y}).filter(f=>JSON.stringify(x[f])!==JSON.stringify(y[f]));
    eq(diff,[],'changed packet '+i+' '+diff.join(','));
  }
  const all=new Map(z.shots.map(s=>[s.label,s]));eq(all.size,z.shots.length);
  const visual=s=>[s.step,s.head,s.parts,s.handParts,s.display.identical,s.display.gl,
    s.frames.map(f=>[f.mask,f.image.raw,f.image.rgb,f.gl])];
  for(const s of a.shots){
    const t=all.get(s.label);assert(t);
    eq(t.clock-origin(z),s.clock-origin(a));
    if(diagnose&&hash(visual(s))!==hash(visual(t))){
      const title=s.label==='end-240';
      assert(title||/^end-(12|18|36|72|84)$/.test(s.label),s.label);
      const fixed=u=>[u.step,u.head,u.parts,u.handParts,u.display.identical,u.frames.map(f=>f.mask)];
      eq(fixed(s),fixed(t));
      if(!title){
        eq(s.display.gl,t.display.gl);eq(s.frames.map(f=>f.mask),[false,true,false]);
        for(const j of [0,2])eq([s.frames[j].gl,s.frames[j].image],[t.frames[j].gl,t.frames[j].image]);
      }else eq(s.frames.map(f=>f.mask),[false]);
      pictures.push(s.label);
    }else eq(hash(visual(s)),hash(visual(t)),s.label);
    all.delete(s.label);
  }
  eq([...all.keys()],extra.map(n=>'end-'+n));
  return {packets:a.log.length,samples:a.shots.length,callbacks:z.beats.length,track:hash(z.beats),windows,pictures};
}
const old=oldVisit(previous,mode),a=old.v;
// Title lead-in and absolute clocks can vary. The recording is identified
// by the pinned program, complete on-disk image checks and replayed inputs.
const seen=packets(a,base);
eq([seen.issued,seen.tail,a.beats.length],[134,13,336]);
rawGrips(a,base);tracking(a,base);
const reference=await pictures(old);
eq([reference.summary.matched,reference.summary.liveOnly],[28,[]]);
console.log('Control receipt',old.visit,reference.summary.records);
eq(network(a,b),{requests:123,distinct:122});eq(seen.photos,28);
eq(a.summary,b.summary);
if(op==='plan'){
  eq(dir,undefined);
  // Only exercise the comparison on the archived R615 control. This is
  // not a measurement of the new room or of any missing catch display.
  const {v}=old;
  eq(shared(v,v,[]).packets,147);
  const bad=structuredClone(v);bad.log[v.interruption.i].head.yaw+=.1;
  assert.throws(()=>shared(v,bad,[]),/changed packet/);
  const eye=structuredClone(v);eye.shots.find(s=>s.label==='end-6').display.gl[1].hash='bad';
  assert.throws(()=>shared(v,eye,[]),/end-6/);
  const audio=structuredClone(v);audio.beats.at(-1).sounds.push({missing:true});
  assert.throws(()=>shared(v,audio,[]),/beats/);
  const moved=structuredClone(v),r=moved.log.find(r=>r.catch?.steps===6);
  r.swing.over=4/hz;r.swing.v[0]=1;
  assert.throws(()=>shared(v,moved,[],true));
  assert.throws(()=>shared(v,eye,[],true),/end-6/);
  assert.throws(()=>shared(v,audio,[],true),/beats/);
  b.site.clean();
  console.log('Plan only. Rejected changed gaze, right eye and sound. No new recording.');process.exit(0);
}
eq(resolve(dirname(dir)),resolve(w));assert(resolve(dir)!==resolve(previous));
if(op==='record'){
  const who=rd(w+'slot.lock/who.txt','utf8');
  assert(!fs.existsSync(dir)&&/; [0-9]+xrPass[A-Za-z0-9]+ /.test(who));
  const disk=fs.statfsSync('.');
  assert(disk.bavail*disk.bsize>(2101248+24*1024)*1024,'reserve room before recording');
  await record(dir,p,b);
}
const bytes=get(dir,'visit.json.gz'),plain=get(dir,'observations.json.gz');
const v=JSON.parse(gunzipSync(bytes,{maxOutputLength:20e6})),visit=sha(bytes);
assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
eq([v.summary,v.script,v.downloaded,v.mode,v.query,v.program,v.commands,v.eye,v.errors,v.blocked,v.failed,v.stop],
  [b.summary,b.summary.js,stock,mode,p.query,sha(code),p.commands,640,[],[],[],null]);
eq(network(v,b),{requests:123,distinct:122});
eq(v.requests.filter(z=>z.key===room).map(z=>z.hash),[stock]);
const t=packets(v,p);rawGrips(v,p);tracking(v,p);
eq([t.issued,t.tail,t.omitted,t.photos,t.redraws,v.beats.length],[134,21,56,36,103,336]);
const diagnostic=op==='inspect',match=shared(a,v,add,diagnostic);
console.log('Shared',JSON.stringify(match),old.visit,visit,sha(plain));
b.site.clean();
if(op==='record')process.exit(0);
const {summary,views}=await pictures({v,p,dir,visit});
eq([summary.displays,summary.matched,summary.liveOnly],[36,36,[]]);
if(diagnostic){
  // Count exact changes to masked backgrounds separately. Even an
  // unchanged total is insufficient: prove the *same pixels* pass the
  // strong test, and validate every grid and projection against control.
  const marker=(x,y,i)=>Math.abs(x[i]-y[i]+x[i+1]-y[i+1]+x[i+2]-y[i+2])>9;
  for(const label of match.pictures){
    const title=label==='end-240',j=title?0:1;
    const control=a.shots.find(q=>q.label===label),current=v.shots.find(q=>q.label===label);
    const A=await unpack(control,f=>get(previous,f),640),B=await unpack(current,f=>get(dir,f),640);
    const drift=score(A[j],B[j],A[j],640,current.head??[[],[]]);
    if(title)eq(drift.map(q=>q.strong),[0,0]);
    else{
      eq(A[0],B[0]);eq(A[2],B[2]);
      eq(reference.views.find(q=>q.label===label).actor,views.find(q=>q.label===label).actor);
      let lost=0,gained=0;
      for(let i=0;i<A[0].length;i+=3){
        const m=marker(A[0],A[1],i),n=marker(B[0],B[1],i);
        lost+=+(m&&!n);gained+=+(!m&&n);
      }
      eq([lost,gained],[0,0],label+' strong mask');
    }
    console.log('Visual drift',label,title?'title':'omitted only',
      JSON.stringify(drift.map(({changed,strong,peakSum,box})=>({changed,strong,peakSum,box}))));
  }
  console.log('Diagnostic only. Strict identity:',match.pictures.length||match.windows.length?'FAIL':'not certified');
}
const positions=bearing(v).filter(q=>q.age<=12);
eq(positions.map(q=>q.age),[0,...after.slice(0,12)]);eq(new Set(positions.map(q=>q.yaw)).size,1);
const rows=[],hit=v.log[v.interruption.i];
// The aim belongs to the creature, not the eyes. Require the whole
// tracked pose to stay fixed, and do not count a cut as disappearance.
for(const q of positions){
  const label=q.age?'end-'+q.age:'interrupted',s=v.shots.find(z=>z.label===label);
  const r=v.log[s.index],one=views.find(z=>z.label===label);
  eq([r.catch.steps,r.phase,r.hide.on,r.caught.black,r.veil.cut,one.black,s.display.identical],
    [q.age,'caught',false,false,0,false,true]);
  eq([r.head,r.rig,r.controls.head],[hit.head,hit.rig,hit.controls.head]);
  const [live,removed,again]=await unpack(s,f=>get(dir,f),640);
  const measures=score(live,removed,again,640,s.head,r.rays),pair=k=>measures.map(z=>z[k]);
  eq(pair('projected'),q.projected);
  eq(pair('headStrong'),one.actor.map(e=>e.headSignal));eq(pair('strong'),one.actor.map(e=>e.pixels));
  const row={...q,changed:pair('changed'),strong:pair('strong'),inside:pair('inside'),head:pair('headStrong'),
    pass:one.actor.map(e=>e.pass),bounds:pair('box'),rgb:one.liveRGB};
  eq(sha(live),row.rgb);
  console.log('Block contrast',q.age,JSON.stringify(one.actor.map(({blocks,mean})=>[blocks,mean])));
  rows.push(row);console.log('Catch step',JSON.stringify(row));
}
const first={};
for(const k of ['changed','strong','projected','inside','head','pass']){
  first[k]=[0,1].map(i=>rows.find(q=>q[k][i])?.age??null);
}
// A ray hit on the stand-in's head is a projection, not a visible
// pixel. Even a change within it is not proof of recognition, or of
// which individual surface on the actor was in front.
for(const row of rows)for(const eye of [0,1]){
  assert(row.changed[eye]>=row.strong[eye]&&row.strong[eye]>=row.head[eye]);
  assert(row.projected[eye]>=row.inside[eye]&&row.inside[eye]>=row.head[eye]);
}
console.log('First measured steps',JSON.stringify(first));
console.log('All catch steps 0 through 12',hash(rows),JSON.stringify(summary));
