// QA 4. Count failures independently of the replay assertions. Use --strict
// to return 2 for an authentic but failing run; bad evidence throws instead.
// node tools/lib/wake-verdict.mjs STUDY BANK VISITS --write|--verify|--strict REPORT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {game,tree,js,sha,digest,size} from './locker-night.mjs';
import {names,pairs} from './wake-study.mjs';
import {layers} from './wake-bank.mjs';

const eq=assert.deepEqual;
const [study,bank,root,op,out]=process.argv.slice(2);
for(const path of [study,bank,root,out])eq(dirname(resolve(path)),resolve('out/work'));
assert(['--write','--verify','--strict'].includes(op));
const get=p=>JSON.parse(read(p)),book=get(study),audio=get(bank),cfg=get('config/rules.json');
const files={study:sha(read(study)),bank:sha(read(bank)),prior:book.ledger};
const {pin,rows}=book,{dt,wakeClear:limit,wakeWait:wait,wakeTell:tell,wakes}=cfg;
eq([pin.game,pin.tree,pin.js,audio.game,audio.js],[game,tree,js,game,js]);
eq([limit,wait,tell,dt,cfg.music,wakes],[20,20,5,.25,16,[30,270,510]]);
const gap=2; // kit/09-QA-GAUNTLET.md §4, measured from actual wake
const byId=id=>{const group=rows.filter(r=>r.id===id);eq(group.length,1);return group[0];};
const sum=(items,fn)=>items.reduce((x,v)=>x+fn(v),0);
const events=rows.flatMap(r=>r.actual.map(q=>({id:r.id,...q})));
const forced=events.filter(e=>e.previous.walk<=limit);
const moved=events.filter(e=>e.previous.walk>limit&&e.onStep.walk<=limit);
const close=events.filter(e=>e.onStep.walk<=limit);
const direct=events.filter(e=>e.onStep.straight<=limit);
const name=e=>e.id+':'+e.who;
eq(rows.length,30);eq(new Set(rows.map(r=>r.id)).size,rows.length);
eq(book.delayed.length,20);
for(const e of forced)eq([e.delay,e.held,e.until],[wait,wait/dt,e.at+tell]);
for(const e of moved)eq([e.at,e.delay,e.held,e.until],[wakes[0],0,0,-1]);
const controls=names.map(who=>{
  const get=key=>byId(who+'-'+key).actual[0];
  const a=get('enter'),b=get('inside'),c=get('bend');
  eq(a.onStep,b.onStep);
  eq([a.who,b.who,c.who],[who,who,who]);
  assert(c.onStep.walk>limit&&c.onStep.straight<limit);
  return {who,seed:byId(who+'-enter').seed,bend:[c.onStep.walk,c.onStep.straight,c.at],
    previous:a.previous.walk,now:a.onStep.walk,moving:[a.at,a.until],stationary:[b.at,b.until],
    exit:get('exit').at,depart:get('depart').at};
});
const catches=rows.filter(r=>r.caught!==null).map(r=>{
  const own=r.actual.filter(q=>q.who===r.who);eq(own.length,1);
  const latest=r.actual.at(-1);
  assert(r.actual.every(q=>q.at<=r.caught));
  eq(r.actual.map(q=>q.at).sort((a,b)=>a-b),r.actual.map(q=>q.at));
  const any=r.caught-latest.at,same=r.caught-own[0].at;
  eq([any,same],[r.anyGap,r.ownGap]);
  return {id:r.id,by:r.who,woke:latest.who,release:r.release,last:latest.at,caught:r.caught,any,same};
});
const timing={under:catches.filter(r=>r.any<gap).map(r=>r.id),
  equal:catches.filter(r=>r.any===gap).map(r=>r.id),
  ownUnder:catches.filter(r=>r.same<gap).map(r=>r.id),
  shortest:Math.min(...catches.map(r=>r.same))};
eq(book.counts,{routes:rows.length,inputs:sum(rows,r=>r.steps),ticks:sum(rows,r=>r.ticks),
  wakes:events.length,catches:catches.length,nearByPrior:forced.length,nearAtWake:close.length,
  ownUnder:timing.ownUnder,anyUnder:timing.under,onBoundary:timing.equal});

const order=[...pairs,'statue-release-m6','statue-keep'],logs={},records={},visits=[];
const nativeKeys=new Map(Object.entries(audio.pcm).map(([k,b])=>[digest(b),k]));
eq(nativeKeys.size,names.length*6);
for(const id of order){
  const bytes=read(join(root,id+'.json.gz')),z=JSON.parse(gunzipSync(bytes)),r=byId(id);
  const {trace,header:h,facts:f}=z;
  eq([h.study,h.prior,h.bank,h.pin,h.id,h.size,h.trace,h.commands],
    [files.study,files.prior,files.bank,pin,id,size,r.trace,r.commands]);
  eq([z.info,z.version,z.errors,z.script],[{mode:'live',tier:'quest',seed:r.seed,commit:game.slice(0,7)},audio.version,[],js]);
  eq([trace.reads,trace.rows.length,digest(trace.rows),trace.music.length],[r.steps,r.ticks,r.trace,r.ticks]);
  eq([f.context,f.on,f.made,f.steps,f.earSteps,f.missing,f.unknown],['running',true,true,r.ticks,r.ticks,[],[]]);
  const photos=z.frames.filter(v=>v.photo);
  for(const p of photos){
    eq(p.path,id+'-'+p.label+'.jpg');eq(sha(read(join(root,p.path))),p.hash);
    eq(p.a.viewport,[size.width,size.height]);
  }
  const started=z.audio.starts.map(q=>({...q,key:nativeKeys.get(digest(z.audio.buffers[q.buffer]))}));
  const only=key=>{const all=started.filter(v=>v.key===key);eq(all.length,1,key);return all[0];};
  const when=v=>dt*(v.step-1);
  const wake=only('creature.'+r.who+'.wake'),sting=only('sting.'+r.who);
  const music=layers(r.who).map(only),first=music[0];
  const scream=r.caught===null?null:only('creature.'+r.who+'.scream');
  for(const q of music){
    eq([q.loop,q.state,q.rate,q.step,q.args[0],q.target[1]],[true,'running',1,first.step,first.args[0],first.args[0]]);
    eq(z.audio.stops.filter(v=>v.id===q.id).map(when),scream?[r.caught]:[]);
  }
  eq([when(wake),when(first),when(sting),scream?when(scream):null],
    [r.actual[0].at,r.music,r.sting,r.caught]);
  if(r.actual.length===2){
    const other=only('creature.listener.wake');
    eq(when(other),r.actual[1].at);
    if(scream)eq(when(other),when(scream));
  }
  const free=z.frames.filter(p=>p.k>=trace.rows[wake.step-1].k+1&&p.k<r.steps);
  const rear=free.filter(p=>p.a.view.hi[2]<0&&p.a.view.behind===p.a.view.vertices);
  const projected=free.filter(p=>p.a.view.drawn>0&&p.a.view.inFrame>0);
  const last=z.frames.find(p=>p.label==='last');
  const facing=pairs.includes(id)?r.side:'control';
  if(facing!=='control'){
    eq(last.k,r.steps-1);eq(free.at(-1),last);
    // Cover every rules instant, not just endpoints or the pictures saved.
    eq(free.map(p=>p.k),[...trace.rows.slice(wake.step-1,-1).map(p=>p.k+1),last.k]);
    if(facing==='back')eq(rear.length,free.length);
    else {eq(rear.length,0);assert(projected.includes(last));}
  }
  const cue=trace.rows[wake.step-1].events.find(e=>e.type==='aware'&&e.who===r.who);
  assert(cue);
  const warning=scream?when(scream)-when(first):null;
  if(scream)eq(warning,r.warning);
  // Game time, the audio clock's scheduled start, the call itself and
  // late completion of a whole step are different observations. The page
  // advances in batches and the output is muted, not a real-time listen.
  // Make sure a scheduled start wasn't still in the future on the last
  // free body step. This is a browser-clock check, not an audibility test.
  const reached=Number.isFinite(last.a.contextAt)&&music.every(q=>
    q.args[0]<last.a.contextAt&&q.now<last.a.contextAt);
  const before=scream?reached&&music.every(q=>when(q)<when(scream)&&q.args[0]<scream.args[0]&&
    q.now<scream.now&&q.target[0]>0):null;
  // The shot budget is separate from the continuous warning loops.
  // Report where it was exhausted under batched playback, including
  // the count already reached at the start of the warning. Never
  // interpret a dropped shot as a missing (or audible) music layer.
  const lateTicks=[],overload=[];
  const loopKeys=layers(r.who).map(k=>k.replaceAll('.',' '));
  let prior=0,dropped=0;
  for(const [i,row] of trace.music.entries()){
    eq([row.n,row.ear],[i+1,i+1]);
    eq(row.keys,row.n>=first.step&&(!scream||row.n<scream.step)?loopKeys:[]);
    assert(Number.isSafeInteger(row.dropped)&&row.dropped>=dropped);
    if(row.dropped>dropped)overload.push({at:trace.rows[i].t,missed:row.dropped-dropped});
    dropped=row.dropped;
    if(row.late!==prior){eq(row.late,prior+1);lateTicks.push(trace.rows[i].t);}
    prior=row.late;
  }
  eq([lateTicks.length,dropped,sum(overload,q=>q.missed)],[f.lateSteps,f.dropped,f.dropped]);
  const shots={atMusic:trace.music[first.step-1].dropped,affectedTicks:overload.length,
    first:overload[0]?.at??null,last:overload.at(-1)?.at??null};
  const leadMs=music.map(q=>+((q.args[0]-q.now)*1000).toFixed(3));
  visits.push({id,who:r.who,facing,seed:r.seed,room:last.a.room,observed:free.length,
    rear:rear.length,projected:projected.length,seen:cue.seen,depth:last.a.view.hi[2],
    wake:when(wake),music:when(first),layers:music.length,gain:first.target[0],sting:when(sting),
    caught:r.caught,warning,before,reached,drops:f.dropped,shots,late:f.lateSteps,lateTicks,leadMs,
    commands:r.steps,callbacks:r.ticks,requests:z.requests.length,photos:photos.length,
    native:started.length,matched:started.filter(v=>v.key).length});
  records[id]=sha(bytes);logs[id]=z;
}
for(const who of names){
  const f=logs[who+'-front'],b=logs[who+'-back'];
  const noYaw=z=>z.trace.rows.map(r=>({...r,player:r.player.filter((x,i)=>i!==2)}));
  eq(noYaw(f),noYaw(b));
  const at=z=>z.frames.filter(p=>p.k>=z.frames.find(q=>q.label==='wake').k&&p.k<z.header.steps);
  const front=at(f),back=at(b);
  eq(front.length,back.length);eq(front.length,visits.find(r=>r.id===f.header.id).observed);
  for(const [j,p] of front.entries()){
    const a=p.a,v=a.view,h=back[j].a,u=h.view;
    eq([p.k,p.label,a.t,a.torch,v.at,v.models,v.vertices,v.projection],
      [back[j].k,back[j].label,h.t,h.torch,u.at,u.models,u.vertices,u.projection]);
    for(const i of [0,1,2,4])assert(Math.abs(a.lens[i]-h.lens[i])<1e-7);
    assert(Math.abs(Math.cos(a.lens[3]-h.lens[3])+1)<1e-10);
    // Check the actual camera transforms in addition to commanded yaw.
    // Half turn about the vertical: X and Z flip, pitch is unchanged.
    for(const k of [8,9,10,12,13,14]){
      const sign=k===8||k===10?-1:1;
      assert(Math.abs(v.camera[k]-sign*u.camera[k])<1e-7);
    }
    eq(u.inFrame,0);
  }
}
const rear=visits.filter(v=>v.facing==='back');
eq(rear.map(r=>r.who),names);
const warnings=rear.filter(v=>v.before).length;
const totals=Object.fromEntries(['commands','callbacks','requests','photos','native','matched','drops','late']
  .map(k=>[k,sum(visits,v=>v[k])]));
const result={pin,...files,records,counts:book.counts,controls,
  distance:{forced:forced.map(name),moving:moved.map(name),inside:close.map(name),direct:direct.map(name)},
  catches,timing,visits,totals,rear:{cases:rear.length,warnings,samples:sum(rear,v=>v.rear)},
  noNear:!close.length,noEarly:!timing.under.length,warnedInSample:warnings===rear.length,
  audibility:'UNKNOWN'};
result.strict=result.noNear&&result.noEarly&&result.warnedInSample?'PASS':'FAIL';
const raw=Buffer.from(JSON.stringify(result,null,2)+'\n');
if(op==='--write'){
  const {bavail,bsize}=statfsSync('.');
  assert(bavail*bsize>2101248*1024+raw.length+4096);write(out,raw,{flag:'wx'});
}
assert(read(out).equals(raw),'evidence changed');
console.log('verified',sha(raw),JSON.stringify(totals));
console.log('prior inside / newly inside / current inside / straight',forced.length,moved.length,close.length,direct.length);
console.log('under / exactly two / own under / shortest own',JSON.stringify(timing));
for(const v of visits)console.log(v.id,v.room,v.observed,v.rear,v.projected,v.seen,v.music,v.sting,v.caught,v.warning,v.gain,v.drops,v.late);
for(const v of visits.filter(v=>v.drops))console.log('refused one-shots',v.id,v.drops,JSON.stringify(v.shots));
console.log('rear samples',result.rear,'audibility',result.audibility,'literal QA 4',result.strict);
if(op==='--strict'&&result.strict==='FAIL')process.exitCode=2;
