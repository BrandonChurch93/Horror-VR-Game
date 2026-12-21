// R495. A second real route, not extra poses spliced into the reach.
// node tools/lib/van-side-pair.mjs GAME RIGHT_NEW SIDE_35 SIDE_12
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {loadSide,readTurn,receipt} from './van-side-read.mjs';
import {normalize,key,footprint} from './van-entry-pair.mjs';
import {packets} from './van-xr-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {row} from './van-right-read.mjs';
import {hash,rules,map,dt,hz,per} from './listener-walk.mjs';
import {PLAY} from '../../src/audio/table.js';
import {N} from '../../src/audio/numbers.js';
import {makePlaces} from '../../src/audio/place.js';

const eq=assert.deepEqual,n=320;
const match=(x,y,label)=>eq(hash(x),hash(y),label);
const ident=s=>s.frames.map(f=>f.image.rgb);
const reopen=(z,s)=>unpack(s,k=>read(join(z.dir,k)),z.v.eye);
const eyeNames=['left','right'];
const empty=()=>({pixels:0,missing:0,gained:0,reduced:0,raised:0,other:0});
function add(stat,a,b){
  stat.pixels++;
  if(!b)stat.missing++;
  else if(!a)stat.gained++;
  else if(b<a)stat.reduced++;
  else if(b>a)stat.raised++;
  else stat.other++;
}
// Do not equate a change in the text itself with a loss of the Listener.
// For each eye compare (normal - no Listener) at an identical step across
// the two games. Preserve the sign of all channels and check the whole
// raster, including the part outside the projected head. The total of
// absolute RGB differences breaks ties only after a difference is found.
export function contribution([A,B,C],[X,Y,Z],eye,runs){
  assert(eye===0||eye===1);
  for(const b of [A,B,C,X,Y,Z])eq(b.length,n*n*6);
  assert(A.equals(C)&&X.equals(Z),'unrestored Listener');
  const head=new Uint8Array(n*n);
  let last=-1,projected=0;
  for(const [start,count] of runs){
    assert(Number.isInteger(start)&&Number.isInteger(count)&&start>last&&count>0&&start+count<=n*n);
    head.fill(1,start,start+count);last=start+count-1;projected+=count;
  }
  const all=empty(),onHead=empty();
  let before=0,after=0,oldHead=0,newHead=0;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const p=3*((2*j+eye)*n+i),h=head[j*n+i];
    const r=A[p]-B[p],g=A[p+1]-B[p+1],b=A[p+2]-B[p+2];
    const u=X[p]-Y[p],v=X[p+1]-Y[p+1],w=X[p+2]-Y[p+2];
    if(r||g||b){before++;oldHead+=h;}
    if(u||v||w){after++;newHead+=h;}
    if(r===u&&g===v&&b===w)continue;
    const old=Math.abs(r)+Math.abs(g)+Math.abs(b),now=Math.abs(u)+Math.abs(v)+Math.abs(w);
    add(all,old,now);if(h)add(onHead,old,now);
  }
  eq(after,before+all.gained-all.missing);eq(newHead,oldHead+onHead.gained-onHead.missing);
  return {eye:eyeNames[eye],before,after,oldHead,newHead,projected,all,onHead};
}

export function compare(a,b){
  eq([a.degrees,b.degrees,a.mode,b.mode],[35,12,'side-35','side-12']);
  eq(a.route,b.route);eq(a.start,b.start);
  const x=a.v,y=b.v;
  for(const k of ['version','card','control','iwer','query','eye','before','first','final','device','commands','tape','stop'])
    eq(x[k],y[k],k);
  for(const u of [a,b])eq(packets(u.v,u.route),u.timing);
  const relative=({offset,atEnd,...rest})=>({...rest,elapsed:atEnd-offset});
  eq(relative(a.timing),relative(b.timing));
  match(x.beats,y.beats,'rule, threat, input, sound or catch difference');
  eq([x.eye,x.log.length,x.shots.length],[n,y.log.length,y.shots.length]);
  const positions=[],dispatch=[],pictures=[];
  for(const [i,r] of x.log.entries()){
    const s=y.log[i],k=r.game.steps,u=normalize(r,x),v=normalize(s,y);
    eq(u,v,'different observations at packet '+i);
    dispatch.push(hash(u));
    if(hash([r.board,r.inside])!==hash([s.board,s.inside])){
      eq([r.phase,r.game.phase,r.hide.on,r.game.focus,r.edge?.code],['night','free',false,{kind:'hide',i:1},'H2']);
      assert(k>=3405&&r.board&&s.board);positions.push(i);
    }
  }
  for(const [i,s] of x.shots.entries()){
    const t=y.shots[i],common=key(x,s);
    eq(common,key(y,t),'different projection, step or subject: '+s.label);
    const changed=hash(ident(s))!==hash(ident(t));
    if(!positions.includes(s.index))eq(ident(s),ident(t),'unrelated picture '+s.label);
    pictures.push({label:s.label,step:s.step,index:s.index,changed,common:hash(common)});
  }
  return {starting:[x,y].map(v=>[v.log[2].clock,v.log[0].count]),rows:x.log.length,
    dispatch:hash(dispatch),positions:positions.map(i=>x.log[i].game.steps),
    pictures:hash(pictures),changed:pictures.filter(z=>z.changed).map(z=>z.step),
    rules:x.beats.length,events:hash(x.beats),timeline:relative(a.timing)};
}

export async function occlusion(a,b){
  const rows=[],limits=[];
  let triplets=0,inspected=0,changedPixels=0;
  for(const [i,s] of a.v.shots.entries()){
    const t=b.v.shots[i],p=a.photos[i],q=b.photos[i],step=s.step;
    eq([p.label,q.label,s.head],[s.label,s.label,t.head]);
    const u=a.v.log[s.index],v=b.v.log[t.index];
    eq(u.rays,v.rays,'head rays '+s.label);
    if(s.frames.length===1){
      eq([p.eyes,q.eyes],[null,null]);eq(ident(s),ident(t));continue;
    }
    eq([s.frames.length,t.frames.length],[3,3]);
    const A=await reopen(a,s),B=await reopen(b,t);
    const changed=hash(ident(s))!==hash(ident(t));
    const eyes=[0,1].map(e=>{
      const g=contribution(A,B,e,s.head[e]),m=p.eyes[e],k=q.eyes[e];
      eq([g.before,g.after,g.oldHead,g.newHead,g.projected,g.projected],
        [m.changed,k.changed,m.inside,k.inside,m.projected,k.projected]);
      inspected+=n*n;changedPixels+=g.all.pixels;
      if(changed)for(const frame of [0,1]){
        const area=footprint(A[frame],B[frame],u,v,e);
        limits.push({step,eye:e,removed:!!frame,...area});
      }
      return g;
    });
    rows.push({label:s.label,step,t:p.t,phase:p.phase,actor:p.actor,prompt:u.prompt,
      shifted:changed,eyes,clears:[p,q].map(x=>row(x).clears)});
    triplets+=2;
  }
  const live=rows.filter(r=>r.phase==='night');
  const ids=fn=>live.filter(fn).map(r=>r.step);
  const head=ids(r=>r.eyes.every(e=>e.oldHead>0));
  const both=ids(r=>r.eyes.every(e=>e.before>0));
  const shared=ids(r=>r.shifted&&r.eyes.some(e=>e.before||e.after));
  const contrast=[0,1].map(i=>ids(r=>r.clears[i].every(Boolean)));
  const losses=rows.filter(r=>r.eyes.some(e=>e.all.missing||e.all.reduced));
  return {triplets,inspected,changedPixels,rows,limits,live:live.length,head,both,shared,contrast,
    losses:losses.map(r=>r.label),beyond:limits.reduce((n,r)=>n+r.outside,0)};
}
// As in the separate R446 test, give the real dispatcher a logging sink.
// Only use the offset and level. No Web Audio context, sampled take, sound
// output, paid request, or assumption that the player could hear a cue.
export function footfalls(beats){
  const strikes=[],batches=[];
  const c={dt,places:makePlaces(map,N),mem:{feet:{acc:1,n:-9,foot:1}},
    e:{shot(name,{when,level}){
      assert(name.startsWith('step.')&&Number.isFinite(when)&&when>=c.when&&when<c.when+dt);
      if(!name.startsWith('step.wet.'))strikes.push({t:c.when,pace:c.pace,when,level});
    }}};
  for(const [i,{input,step,rule,witness,sounds,caught}] of beats.entries()){
    // The terminal tick returns finish() before the simulation increments
    // its step. Audio advances once per batch, not once per distinct step.
    const final=i===beats.length-1;
    eq([step,rule,witness.t,caught!==null],[i*per,final?i:i+1,i*dt,final]);
    const cues=sounds.filter(s=>s.what==='steps');
    assert(cues.length<=1);
    if(!cues.length)continue;
    const [cue]=cues,from=strikes.length;
    eq(cue.pace,input.pace);assert(['run','walk','sneak'].includes(cue.pace));
    c.ear={x:input.x,z:input.y,yaw:Math.atan2(-input.fx,-input.fy)};
    c.n=i+1;c.pace=cue.pace;c.when=step/hz;
    PLAY.steps(c,cue);
    const hits=strikes.slice(from);
    assert(hits.every(h=>h.level===N.steps[c.pace].level));
    batches.push({t:c.when,pace:c.pace,hits:hits.map(h=>h.when)});
  }
  assert(strikes.length&&strikes.every((a,i)=>!i||a.when>strikes[i-1].when));
  const last=strikes.at(-1),age=beats.at(-1).witness.t-last.when;
  return {batches:batches.length,strikes:strikes.length,signature:hash({batches,strikes}),
    end:batches.slice(-5),last,age,within:age>=0&&age<=rules.listener.memory};
}
// Noise events on the rules clock are not rendered footstep waveforms.
// Use the last time the Listener actually heard the guard, NOT when the
// guard threw the jar, or the instant of the last controller motion.
export function lastSound(v){
  const {beats,log,interruption}=v,final=beats.at(-1),w=final.witness;
  const {memory,touch,hearWalk}=rules.listener;
  eq([interruption.phase,interruption.t,interruption.result.caughtBy],['caught',w.t,'listener']);
  eq([w.mode,w.player,w.hidden,w.entering,w.hide],['hunt',true,-1,0,-1]);
  const i=beats.findLastIndex(b=>b.witness.heard===b.witness.t);
  assert(i>=0&&i<beats.length-1);
  const event=beats[i],s=event.witness,age=w.t-s.t,quiet=beats.slice(i+1);
  eq(w.heard,s.t);eq(quiet.length*rules.dt,age);
  eq(s.sound.map(o=>[o.what,o.byPlayer,o.self,o.r]),[['walk',true,true,hearWalk]]);
  assert(quiet.every(b=>!b.witness.sound.length&&b.witness.heard===s.t));
  const direct=Math.hypot(...w.at.map((n,k)=>n-w.guard[k]));
  assert(age>=0&&age<=memory&&direct<=touch&&w.dist<=touch+1.2);
  const cues=final.sounds.filter(o=>o.what==='scream'||o.what==='catch hit');
  eq(cues.map(o=>[o.what,o.who]),[['scream','listener'],['catch hit','listener']]);
  const first=log.find(r=>r.phase==='caught'),black=log.find(r=>r.caught?.black);
  const title=log.find(r=>r.phase==='title'&&r.reports.length);
  eq([first.t,first.game.steps,first.caught.black],[w.t,interruption.step,false]);
  // The title is a report, not the full internal round result. Verify both
  // records separately and match every field they have in common.
  eq(title.result,interruption.result);eq(v.final.result,title.result);
  eq(title.reports.length,1);
  const {night,seed,order,clock}=v.final;
  const {win,reason,caughtBy,endT,jobs,jobsFixed}=title.result;
  const {shut,line}=title.reports[0];
  eq(title.reports[0],{night,seed,order,clock,win,reason,caughtBy,endT,jobs,jobsFixed,shut,line});
  eq([win,reason,caughtBy,endT,jobsFixed],[false,'caught','listener',w.t,0]);
  eq(line,'Night 1: The Listener caught you at 12:29 AM, with 0 of 3 faults fixed.');
  eq(shut,['H1','H4','H12','H14','H18','H19','H21']);
  eq(log.at(-1).reports,title.reports);
  const feet=footfalls(beats);
  eq([feet.end.at(-1).t,feet.end.at(-1).pace],[s.t,s.sound[0].what]);
  return {noise:s.sound[0].what,step:event.step,heard:s.t,quiet:quiet.length,t:w.t,age,memory,feet,
    direct,graph:w.dist,touch,cues,firstShown:first.catch.steps,black:black.catch.steps,
    title:title.clock-first.clock+first.catch.steps,report:title.reports[0].line};
}
export async function pair(game,original,base,trial){
  const a=await loadSide(game,original,base,35),b=await loadSide(game,original,trial,12);
  const matched=compare(a,b),turns=[await readTurn(a),await readTurn(b)];
  const [x,y]=turns;
  eq(x.words.slice(0,4),y.words.slice(0,4));eq(x.words.length,5);eq(y.words.length,5);
  eq([x.metres,x.walkMetres,x.boards],[y.metres,y.walkMetres,y.boards]);
  const poses=t=>t.rows.map(r=>[r.step,r.angle,r.eyes.map(e=>[e.hand,e.grip])]);
  eq(poses(x),poses(y));
  const actor=await occlusion(a,b);
  const sound=lastSound(a.v);eq(sound,lastSound(b.v));
  const result={visits:[a,b].map(receipt),matched,turns,actor,sound};
  return {a,b,result};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,4);
  console.log(JSON.stringify((await pair(...args)).result));
}
