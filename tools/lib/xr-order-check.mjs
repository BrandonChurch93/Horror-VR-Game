// Audit the R432 browser histories without importing any game or harness code.
// Give the directories produced by xr-order-live.mjs, never its console output.
// Every trial must pass. A control is a measurement, not necessarily a pass:
// e.g. 8dc784b9 clears a pending drop on a session change, not within a session.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const hash=b=>createHash('sha256').update(b).digest('hex');
const root=new URL('../../',import.meta.url),json=p=>JSON.parse(read(new URL(p,root)));
const map=json('data/nav.json'),ix=map.noise.findIndex(q=>q.code==='N3'&&q.throw);
const gravity=json('config/rules.json').hand.gravity;
const near=(a,b,t=1e-5)=>assert(Math.abs(a-b)<t,[a,b].join(' vs '));
function vector(a,b){assert.equal(a?.length,b.length);b.forEach((v,i)=>near(a[i],v));}
const pick=(row,label)=>{const p=row.history.filter(v=>v.label===label);assert.equal(p.length,1,label);return p[0];};
const still=p=>!p.command?.grab&&!p.command?.throw;
const carrying=p=>p.held===ix&&p.drawn?.carries==='N3'&&p.top&&p.shown;
const drop=p=>{assert(p.command.throw&&!p.command.grab&&p.held===-1&&!p.drawn);assert.equal(p.command.throw.speed,0);};
function session(r){
 const flat=pick(r,'flat'),back=pick(r,'return');
 assert(!flat.presenting&&flat.source==='keyboard and mouse');
 assert(back.presenting&&back.n===0&&flat.reads===back.reads&&flat.held===back.held);
 assert.equal(back.swing.speed,0);
 if(r.name==='flat'){
  const plus=pick(r,'flat advanced');assert(plus.step>flat.step&&plus.rule===flat.rule+1);
  assert.equal(plus.step,back.step);assert.equal(plus.reads,back.reads);assert.equal(plus.held,ix);
 }else assert.equal(flat.step,back.step);
 return back;
}
function interrupted(r,t){
 const owed=r.name==='owed',start=pick(r,owed?'open on pickup':'open between'),back=session(r);
 assert(carrying(start)&&!start.grip&&!start.pad.grip&&start.swing.speed>.1);
 assert(start.step===27&&back.step===27&&back.held===ix&&!back.pad.grip);
 if(owed){
  const quick=pick(r,'quick close');assert(!quick.n&&quick.pad.grip&&quick.held===-1);
  assert(start.n===1&&start.command.grab&&start.command.want===ix);
 }else assert(start.n===0&&pick(r,'pickup').command.want===ix);
 const frames=r.history.filter(q=>q.label.startsWith('watch ')),seen=pick(r,'visible'),floor=pick(r,'floor');
 assert.equal(frames.length,12);assert.equal(seen.step-back.step,18);assert.equal(floor.step-back.step,36);
 assert(seen.cut<.001&&floor.cut<.001);
 const foot=[back.glove[0],back.glove[1]-back.jar.height,back.glove[2]];
 assert(Math.hypot(...start.jar.at.map((x,j)=>x-foot[j]))>.01);
 for(const [j,q] of [...frames,seen,floor].entries()){
  const k=q.step-back.step;
  if(j<12){assert(k===j+1&&q.n===1);near(q.cut,1-k/18);}
  assert(q.reads===q.step&&!q.pad.grip&&!q.grip&&!q.command.grab&&!q.pulses);
  assert.equal(q.buzz.asked,start.buzz.asked);vector(q.glove,back.glove);
  if(!t){
   assert(carrying(q)&&still(q)&&!q.jar.air&&!q.jar.broken);
   vector(q.jar.at,foot);continue;
  }
  if(!j){
   drop(q);vector(q.command.throw.dir,[0,-1,0]);vector(q.command.held,foot);
  }else assert(still(q));
  assert(!q.top&&!q.drawn&&q.held===-1);
  assert(q.thrown.thing===ix&&q.thrown.speed===0&&q.thrown.far===0&&q.thrown.over===0);
  vector(q.thrown.from,back.glove);vector(q.thrown.foot,foot);
  if(k===36){assert(q.jar.broken&&!q.jar.air);near(q.jar.at[1],0);}
  else {
   assert(q.jar.air&&!q.jar.broken);
   vector(q.jar.at,[foot[0],foot[1]-gravity*k*(k+1)/(2*60**2),foot[2]]);
  }
 }
 return {swing:start.swing.speed,first:frames[0].command.throw?.speed??null,
  startY:foot[1],heights:[...frames,seen,floor].map(q=>+q.jar.at[1].toFixed(6)),broken:floor.jar.broken};
}
function quick(r,t){
 const first=pick(r,'enter'),up=pick(r,'open'),close=pick(r,'close'),take=pick(r,'pickup');
 assert(first.pad.grip&&first.step===0&&!up.pad.grip&&close.pad.grip&&!up.step&&!close.step);
 assert(up.picture+1===close.picture&&take.step===1&&take.command.grab&&take.command.want===ix&&carrying(take));
 if(r.name==='over')assert(session(r).pad.grip);
 const second=pick(r,'second'),end=pick(r,'hold'),release=pick(r,'open deliberately');
 assert(second.step===2&&end.step===23&&release.step===24&&!release.pad.grip);
 assert(second.pad.grip&&end.pad.grip&&second.grip&&end.grip);
 if(t||r.name==='over'){assert([second,end].every(q=>still(q)&&carrying(q)));drop(release);}
 else {drop(second);assert(end.held===-1&&release.held===-1&&still(end)&&still(release));}
 return {at2:second.held,at23:end.held,dropAt:second.held<0?2:24};
}
function entry(r,t){
 const door=['door','before'].includes(r.name),through=r.name==='through';
 const end=pick(r,'result'),use=pick(r,door?'first':'press');
 let position=null;
 if(door){
  const away=pick(r,'away'),back=session(r),press=pick(r,'press');
  assert.equal(away.pad.grip,r.name==='door');
  assert(!away.near&&!away.pulses&&away.step===22&&away.edge.code==='H16');
  assert(!back.pad.grip&&press.pad.grip&&press.step===22&&press.n===0);
  assert(use.step===23&&use.pad.grip&&use.near);
  assert(pick(r,'hold').step===43&&end.step===143);
  if(!t&&r.name==='door')assert(!use.command.use&&end.phase==='free'&&!end.pulses);
  else assert(pick(r,'hold').phase==='entering'&&pick(r,'hold').gettingIn);
 }else{
  assert(carrying(pick(r,'pickup'))&&pick(r,'face').edge.code==='H16');
  assert.equal(end.held,ix);
  if(through){
   const a=pick(r,'one up'),off=pick(r,'off handle'),on=pick(r,'approach');
   assert(off.pad.trig&&!off.near&&!off.command.use&&on.pad.trig&&on.near&&!on.pulses);
   assert(!a.pad.trig&&!a.command.use&&a.step===52&&a.picture===use.picture-1&&use.step===53);
   assert(end.step===153&&a.near&&use.near);
   for(const q of [on,a,use])vector(q.glove,q.edge.handle);
   if(!t)assert(!use.command.use&&end.phase==='free'&&!end.hidden&&!end.pulses);
  }else {
   const tap=pick(r,'tap'),lost=pick(r,'missing'),restore=pick(r,'restore'),hold=pick(r,'wait');
   assert(tap.n===0&&tap.pad.trig&&lost.step===tap.step+1&&!lost.glove&&lost.hands===1);
   assert.equal(lost.pad.connected,r.name==='pose');
   if(r.name==='pose')assert(lost.masked>=2&&lost.mask);
   assert(restore.hands===2&&restore.pad.connected&&!restore.pad.trig);
   // The drawn centre updates at a zero-step picture, whereas jar.at
   // is still the previous body's base. Mixing them exaggerates this jump.
   const gap=pick(r,'still missing'),centre=q=>{
    assert(q.held===ix&&q.drawn?.carries==='N3'&&!q.jar.air&&!q.jar.broken);
    const p=q.drawn.at;assert(p.length===3&&p.every(Number.isFinite));return p;
   };
   const distance=(a,b)=>Math.hypot(...centre(a).map((x,j)=>x-centre(b)[j]));
   // A zero-step tap moves the rendered hand but not the last body read's
   // proximity flag. Check the grip against the actual open handle instead.
   assert(tap.glove&&!lost.glove&&!gap.glove&&tap.edge.code==='H16'&&tap.edge.open);
   vector(tap.glove,tap.edge.handle);
   assert(lost.step===27&&gap.step===32&&restore.step===33&&hold.step===53&&use.step===54);
   assert(gap.pad.connected===lost.pad.connected&&gap.mask===lost.mask);
   assert(hold.pad.connected&&!hold.pad.trig&&use.pad.trig);
   const premature=!t&&r.name==='pose';
   // A handle action (pulses) is different from the hand's haptic cue
   // (buzz.asked). Losing tracking need not mean losing the physical pad.
   assert(tap.shown&&restore.shown&&tap.top&&restore.top);
   for(const q of [lost,gap]){
    assert(!q.shown&&!q.top);
    assert.equal(q.buzz.can,r.name==='pose'?1:0);
    assert.equal(q.buzz.asked,tap.buzz.asked);
   }
   for(const q of [restore,hold,use])assert.equal(q.buzz.asked,tap.buzz.asked+(premature?0:1));
   for(const q of [tap,lost,gap,restore]){
    // The original pose control starts entering during the tracking gap.
    // Do not require the rig to be stationary once that motion has begun.
    if(!premature||q.step<=lost.step)assert.deepEqual(q.rig,tap.rig);
    if(q.glove)vector(centre(q),q.glove.map((x,j)=>j===1?x-q.jar.height/2:x));
    else vector(centre(q),q.jar.at.map((x,j)=>j===1?x+q.jar.height/2:x));
   }
   vector(restore.glove,tap.glove);
   // Report the discontinuity. Input passing must not mark the picture fixed.
   position={toMissing:distance(lost,tap),whileMissing:distance(gap,lost),onReturn:distance(restore,gap),
    retraced:distance(restore,tap),buzzAt:[tap,lost,gap,restore,hold,use].map(q=>q.buzz.asked)};
   assert(!lost.pad.trig&&!gap.pad.trig&&!lost.pulses&&lost.phase==='free');
   if(premature){
    assert(lost.command.use&&!lost.near);
    for(const q of [gap,restore,hold]){
     assert(q.phase==='entering'&&q.gettingIn&&!q.pulses&&q.held===ix);
     assert(q.rig.x<tap.rig.x);
    }
    assert(hold.rig.x<gap.rig.x&&use.phase==='entering'&&use.gettingIn&&!use.pulses);
    assert(end.phase==='hidden'&&end.hidden==='H16'&&!end.pulses);
   }else{
    for(const q of [lost,gap,restore,hold]){
     assert(!q.command.use&&!q.gettingIn&&!q.pulses&&q.phase==='free'&&q.held===ix);
     assert.deepEqual(q.rig,tap.rig);
    }
    assert(restore.near&&hold.near);
   }
   assert(end.step===154);
  }
  assert(use.pad.trig);
 }
 if(t||['before','gone'].includes(r.name)){
  assert(use.near&&use.command.use&&use.pulses===1&&use.last.code==='H16');
  assert(end.pulses===1&&end.phase==='hidden'&&end.hidden==='H16');
 }
 return {useAt:use.step,request:use.command.use,early:door||through?null:pick(r,'missing').command.use,position,
  atWait:pick(r,door?'hold':through?'approach':'wait').phase,end:end.phase,pulses:end.pulses};
}
function control(r){
 const release=pick(r,r.name==='again'?'closed again':'release');
 if(r.name==='swing'){
  // An upward command alone does not establish motion. Use the actual base,
  // not the position on the last hand step. The grip moved again in between.
  const open=pick(r,'open between'),last=pick(r,'rise 5'),v=open.swing.v,dt=1/60;
  assert(carrying(open)&&carrying(last)&&last.pad.grip&&!open.pad.grip&&last.step===open.step);
  assert(open.n===0&&open.step===27&&release.n===1&&release.step===28&&!release.pad.grip);
  assert(release.held===-1&&!release.drawn&&!release.command.grab&&release.thrown.thing===ix);
  assert(release.command.throw.speed>.1&&release.command.throw.dir[1]>.99);
  assert(release.jar.air&&!release.jar.broken&&v[1]>0&&open.glove[1]>last.glove[1]);
  const foot=[open.glove[0],open.glove[1]-open.jar.height,open.glove[2]];
  vector(release.glove,open.glove);vector(release.thrown.from,open.glove);
  vector(release.command.held,foot);vector(release.thrown.foot,foot);
  vector(release.command.throw.dir,v);vector(release.thrown.dir,v);
  near(release.command.throw.speed,Math.hypot(...v));near(release.thrown.speed,Math.hypot(...v));
  vector(release.jar.at,foot.map((x,j)=>x+v[j]*dt-(j===1?gravity*dt*dt:0)));
  const rise=release.jar.at[1]-foot[1];assert(rise>0);
  return {speed:release.command.throw.speed,base:foot[1],next:release.jar.at[1],rise};
 }
 drop(release);
 const a=r.history.filter(q=>q.label.startsWith('watch '));
 assert(a.length===12&&a.every(q=>q.n===1&&still(q)));
 if(r.name==='again'){
  const open=pick(r,'open');assert(open.n===0&&!open.pad.grip&&carrying(open));
  assert(release.n===1&&release.step===open.step+1&&release.pad.grip);
  assert(a.every((q,j)=>q.step===release.step+j+1&&q.pad.grip&&q.held<0&&!q.drawn));
 }else{
  const back=session(r);assert.equal(back.pad.grip,r.name==='closed');
  const at=pick(r,r.name==='carry'?'pickup':'open on pickup');
  assert(carrying(at)&&at.command.grab&&at.command.want===ix);
  assert.equal(at.pad.grip,r.name==='carry');assert.equal(at.step,pick(r,'flat').step);
  assert(back.held===ix&&a.every((q,j)=>q.step===back.step+1+j&&q.pad.grip===back.pad.grip&&carrying(q)));
  const last=r.name==='closed'?a.at(-1):pick(r,'close');
  assert(last.pad.grip&&carrying(last)&&still(last));
  assert(release.step===last.step+1&&!release.pad.grip);
 }
 return {watch:a.length,release:release.step,desktopSteps:r.name==='flat'?pick(r,'flat advanced').step-pick(r,'flat').step:0};
}
// The follow-up holds both right-hand histories through the same 36 body
// steps. Measured with the N3 jar, not xranchor's N16 test object. Use the
// movement at the opening in one; in the other, the new hand, with no speed.
function flight(r,throwing){
 const opened=pick(r,'open between'),hand=throwing?opened:pick(r,'return');
 const foot=hand.glove.map((v,j)=>j===1?v-hand.jar.height:v);
 const v=throwing?opened.swing.v:[0,0,0];
 const frames=r.history.filter(q=>q.step>hand.step);assert.equal(frames.length,36);
 let peak=0,high=foot[1],hit=null;
 for(const [j,q] of frames.entries()){
  const n=j+1;
  assert.equal(q.step,hand.step+n);assert.equal(q.reads,q.step);assert.equal(q.n,1);
  assert(q.held<0&&!q.top&&!q.drawn&&!q.command.grab&&!q.grip&&!q.pad.grip&&!q.pulses);
  assert.equal(q.buzz.asked,opened.buzz.asked);
  assert.equal(!!q.command.throw,n===1);
  vector(q.glove,hand.glove);
  const at=foot.map((x,k)=>x+v[k]*n/60-(k===1?gravity*n*(n+1)/(2*60**2):0));
  if(at[1]<=0){hit??=n;at[1]=0;}
  assert.equal(q.jar.air,hit===null);assert.equal(q.jar.broken,hit!==null);
  vector(q.jar.at,at);
  if(q.jar.at[1]>high){peak=n;high=q.jar.at[1];}
 }
 assert(hit!==null&&hit>18&&hit<=36);
 if(throwing){
  assert(peak>1&&peak<18&&frames[peak-2].jar.at[1]<high&&frames[peak].jar.at[1]<high);
  assert.equal(pick(r,'highest').step,hand.step+peak);
 }else assert.equal(peak,0);
 assert.equal(pick(r,'visible').step,hand.step+18);assert.equal(pick(r,'floor').step,hand.step+36);
 return {first:frames[0].jar.at[1],peak,high,base:foot[1],speed:frames[0].command.throw.speed,
    at18:frames[17].jar.at[1],hit,at36:frames.at(-1).jar.at[1]};
}
const reports=new Map(),dirs=process.argv.slice(2),pairs=new Map(),stats={};
const full=dirs[0]==='--paired',follow=dirs[0]==='--merged';if(full||follow)dirs.shift();
assert(dirs.length>0&&ix>=0);
for(const dir of dirs){
 const bytes=read(join(dir,'report.json')),a=JSON.parse(bytes),t=a.trial;
 assert(a.complete&&!a.error&&['left','right'].includes(a.hand)&&a.i===ix&&a.gravity===gravity);
 assert.equal(a.dt,1/60);assert.equal(a.clear,18);assert.equal(a.iwer,'2.9.2');
 if(follow&&t){
  assert.equal(a.rev,'a38a839179b1a832e5bb8997779c40adc91dfcba');
  assert.equal(a.tree,'dbbdd885bba701e7b0c6719a4b98d314e744309e');
  assert.equal(a.raw,'8af01245acb710f356ca55a401fabf6ce4d59f69b7f4f5b50e0463200a5154c4');
 }else{
  if(follow)assert.equal(a.rev,'db24cf9b24659143e9c8aa28b15cde62cce8d916');
  assert.equal(a.tree,t?'7e83268fda7b54a78fa0d09aea3055650482d5b8':'08ed9f4bbe7ad48ae04c1e560b7b84ae6cb184e1');
  assert.equal(a.raw,t?'70eddea173a80cb19fd930b16ad5e4f8b0aa89aa329a6f900a3bfcffa3a34366':'a70b28d8324ad478fc6f9b109b98f8c885ba90a327c61749657bad781da3a74c');
 }
 assert.equal(a.light,a.hand==='left'?'right':'left');
 assert.deepEqual(a.cases,a.rows.map(q=>q.name));
 assert.deepEqual(a.failed,a.rows.flatMap(r=>r.checks.filter(c=>!c.ok).map(c=>r.name+': '+c.msg)));
 if(t)assert.equal(a.failed.length,0);
 const side=t?(follow?'merged':'trial'):'current',s=stats[side]??={histories:0,observations:0,photos:0,checks:0,failed:0};
 s.failed+=a.failed.length;
 for(const r of a.rows){
  const id=[a.hand,r.name].join('/'),key=side+'/'+id;
  assert(!reports.has(key));reports.set(key,r);
  assert(r.complete&&r.files>0&&!r.network.length&&!r.errors.length&&r.served===a.raw);
  s.histories++;s.observations+=r.history.length;s.checks+=r.checks.length;
  let step=0,reads=0;
  for(const q of r.history){
   if(!q.presenting){
    assert.equal(q.source,'keyboard and mouse');assert(['flat','flat advanced'].includes(q.label));
    if(q.label==='flat advanced')step=q.step;
   }else{
    assert(q.eyes===2&&q.separation>0&&q.source==='VR sticks and hands'&&q.pad.side===a.hand&&q.light===a.light);
    assert(q.seed===r.seed&&q.jar.code==='N3'&&q.jar.i===ix);
    step+=q.n;reads+=q.n;assert.equal(q.hands,q.pad.connected&&!q.mask?2:1);
   }
   assert.equal(step,q.step);assert.equal(reads,q.reads);
  }
  const spec={seed:r.seed,stand:r.stand,face:r.face,mode:a.mode,view:a.view,
    head:a.head,jar:a.jar,air:a.air,pull:a.pull,reach:a.reach,
    inputs:r.history.map(q=>[q.label,q.n,q.step,q.reads,q.pad?.grip,q.pad?.trig,q.pad?.connected,q.mask])};
  if(pairs.has(id))assert.deepEqual(spec,pairs.get(id));else pairs.set(id,spec);
  if(follow){
   assert(a.mode==='photos'&&r.checks.length>0);
   const names={pose:['tap','missing','restore','wait','result'],waits:['pending','visible','floor'],
     swing:['pending','highest','visible','floor']}[r.name];
   assert.deepEqual(Object.keys(r.photos),names);
  }
  for(const [label,v] of Object.entries(r.photos)){
   const early=follow&&key==='current/left/pose'&&(label==='restore'||label==='wait');
   if(follow){
    assert.equal(v.file,r.name+'-'+label+'.png');
    const q=pick(r,label==='pending'?'open between':label);
    assert.equal(q.step,v.step);assert.equal(q.pulses,v.pulses);assert.equal(q.phase,v.phase);
    assert.equal(q.held,v.held);assert.equal(q.reads,v.reads);
    if(early){
     assert.equal(q.step,label==='restore'?33:53);
     assert(q.gettingIn&&q.phase==='entering'&&q.cut===1&&!q.pulses&&!q.pad.trig);
     assert.equal(v.cut,1);assert.equal(v.dark,1);
    }else assert(q.cut<.001);
    if(label!=='result')assert.equal(v.picture,q.picture);
   }
   s.photos++;const b=read(join(dir,v.file));assert.equal(hash(b),v.hash);
   assert.equal(b.readUInt32BE(16),1280);assert.equal(b.readUInt32BE(20),640);
   if(early){
    // The control is supposed to fail visibly. Verify the pixels instead of
    // relying on the transition variable, and keep both frames unaltered.
    const rgb=execFileSync('magick',['png:-','-alpha','off','-depth','8','rgb:-'],
     {input:b,maxBuffer:1280*640*4,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
    assert.equal(rgb.length,1280*640*3);
    const nonblack=[0,0];
    for(let i=0;i<rgb.length;i+=3)if(rgb[i]||rgb[i+1]||rgb[i+2])nonblack[(i/3%1280)>=640?1:0]++;
    console.log('Early entry',label,v.step,'nonblack left/right',nonblack.join('/'));
    assert.deepEqual(nonblack,[0,0]);
   }else assert(r.history.some(q=>q.step===v.step&&q.reads===v.reads&&q.held===v.held&&q.phase===v.phase&&q.cut<.001));
  }
  const result=['owed','waits'].includes(r.name)?interrupted(r,t):['fast','over'].includes(r.name)?quick(r,t):
   ['door','before','through','pose','gone'].includes(r.name)?entry(r,t):control(r);
  console.log(key,JSON.stringify(result),hash(bytes).slice(0,16));
 }
}
if(follow){
 const pair=['current/left/pose','merged/left/pose','merged/right/swing','merged/right/waits'];
 assert.deepEqual([...reports.keys()].sort(),pair);
 const [controlPose,pose,swing,waits]=pair.map(key=>reports.get(key));
 const questions=['missing hand cannot enter','no delayed entry on return',
  'fresh press works on return','one entry with N3'];
 for(const r of [controlPose,pose]){
  assert.deepEqual(r.checks,questions.map(msg=>({ok:r===pose,msg})));
  const tap=pick(r,'tap'),lost=pick(r,'missing');
  assert.equal(lost.picture,tap.picture+1);assert.equal(lost.step,tap.step+1);
 }
 assert.equal(controlPose.photos.tap.hash,pose.photos.tap.hash);
 assert.equal(controlPose.photos.missing.hash,pose.photos.missing.hash);
 for(const key of ['restore','wait'])assert.notEqual(controlPose.photos[key].hash,pose.photos[key].hash);
 assert.equal(swing.photos.pending.hash,waits.photos.pending.hash);
 const prefix=r=>r.history.slice(0,r.history.indexOf(pick(r,'open between'))+1).map(q=>
  [q.label,q.step,q.pad,q.glove,q.held,q.jar,q.swing,q.command]);
 assert.deepEqual(prefix(swing),prefix(waits));
 const thrown=flight(swing,true),dropped=flight(waits,false);
 assert(dropped.at18<thrown.at18&&dropped.hit<thrown.hit);
 console.log('same opening; uninterrupted',JSON.stringify(thrown),'interrupted',JSON.stringify(dropped));
 for(const [kind,which,damage] of [
  ['altered intermediate rise',swing,r=>pick(r,'flight 6').jar.at[1]-=.002],
  ['second throw after the fade',waits,r=>pick(r,'flight 20').command.throw={speed:0}],
  ['return with grip pressed',waits,r=>pick(r,'flight 16').pad.grip=true],
  ['early break',swing,r=>pick(r,'flight 34').jar.broken=true],
  ['lost airborne step',waits,r=>r.history.splice(r.history.indexOf(pick(r,'flight 21')),1)],
  ['vibration on landing',swing,r=>pick(r,'floor').buzz.asked++]
 ]){
  const fake=structuredClone(which);damage(fake);
  assert.throws(()=>flight(fake,which===swing),assert.AssertionError);console.log('Rejected',kind);
 }
 console.log('MERGED paths and negative control checked',JSON.stringify(stats));
}else{
for(const k of ['left/waits','right/waits','left/owed','right/owed'])assert(reports.has('trial/'+k),k);
assert(reports.has('current/left/waits'));
const matched=[...pairs.keys()].filter(k=>reports.has('current/'+k)&&reports.has('trial/'+k));
console.log('identical command schedules',matched.length,matched.join(' '));
console.log(JSON.stringify(stats));
if(full){
 const expected=['left/waits','right/waits','left/owed','right/owed','left/door','left/before',
   'left/through','left/pose','left/gone','right/fast','right/over','right/swing','right/again',
   'left/closed','left/carry','left/flat'];
 assert.deepEqual([...matched].sort(),expected.sort());assert.equal(reports.size,expected.length*2);
 const failed=[];
 for(const k of matched){
  const a=reports.get('current/'+k),b=reports.get('trial/'+k);
  assert(a.checks.length&&b.checks.length);
  assert.deepEqual(a.checks.map(c=>c.msg),b.checks.map(c=>c.msg));
  assert(b.checks.every(c=>c.ok===true));
  if(a.checks.some(c=>!c.ok))failed.push(k);
 }
 console.log('Current histories with at least one behavior failure:',failed.length,failed.join(' '));
 console.log('Trial histories passing:',matched.length);
}
for(const name of ['pose','gone']){
 const original=reports.get('trial/left/'+name);if(!original)continue;
 for(const defect of ['unlocated use','false contact','moving before the fresh press','missing centre','extra vibration']){
  const r=structuredClone(original);
  if(defect==='unlocated use')pick(r,'missing').command.use=true;
  if(defect==='false contact')pick(r,'tap').edge.handle[2]+=.1;
  if(defect==='moving before the fresh press')pick(r,'wait').rig.x+=.01;
  if(defect==='missing centre')pick(r,'still missing').drawn=null;
  if(defect==='extra vibration')pick(r,'wait').buzz.asked++;
  assert.throws(()=>entry(r,true),assert.AssertionError);console.log('Rejected',name,defect);
 }
}
for(const [id,src] of reports){
 if(!id.startsWith('trial/')||src.name!=='swing')continue;
 const r=structuredClone(src),q=pick(r,'release');
 q.jar.at[1]=q.thrown.foot[1]; // command and reported velocity still say "up"
 assert.throws(()=>control(r),assert.AssertionError);console.log('Rejected stationary jar with upward command',id);
}
// Negative controls: scores, revs and check arrays left intact.
for(const [label,fn] of [
 ['old swing',r=>pick(r,'watch 1').command.throw.speed=1],
 ['wrong foot',r=>pick(r,'watch 1').thrown.foot[0]-=.065],
 ['later duplicate',r=>pick(r,'watch 7').command.throw={speed:0}],
 ['quiet vibration',r=>pick(r,'watch 11').buzz.asked++],
 ['one missing step',r=>r.history.splice(r.history.findIndex(q=>q.label==='watch 8'),1)],
 ['floor never reached',r=>pick(r,'floor').jar.broken=false]
]){
 const r=structuredClone(reports.get('trial/left/waits'));fn(r);
 assert.throws(()=>interrupted(r,true),assert.AssertionError);console.log('Rejected',label);
}
}
