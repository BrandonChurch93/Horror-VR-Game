// R654. A hiding decision is not an image. Check which parts of the
// chase survive in each actual eye. Never replace the moving picture
// with a diagnostic one, nor equate a nonzero difference to recognition.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,per,hz,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {frames,same,take,original} from './rail-stride-fit.mjs';
import {measure,unchanged} from './coat-pixels.mjs';
import {cloth} from './impact-check.mjs';
import {managed} from './slip-live.mjs';
import {cloud,identity} from './slip-run.mjs';
import {replay} from './slip-check.mjs';
const eq=assert.deepStrictEqual,round=n=>+n.toFixed(6);
const eyes=q=>q.eyes.map(e=>e.seen.strong);
const head=q=>q.eyes.map(e=>e.seen.headStrong);
const shown=(v,k)=>v.shots.find(s=>s.step===k);
const offset=(q,at)=>round(Math.hypot(q.game.x-at[0],q.game.z-at[1]));

async function inspect(p,s,q,b){
  const v=await measure(p,s,q,b,cloth);
  const key=p.mode+' '+s.step;
  assert(v.both,key+' player image not reproducible');
  eq([s.step,s.clock],[q.game.steps,q.clock],key);
  if(p.mode==='probe')return v;
  eq([q.figures[2].name,q.actors[2].id],['listener','listener'],key);
  v.head=[q.head.yaw,q.head.pitch,q.head.y].map(round);
  v.cut=round(q.veil.cut);v.inside=q.inner;
  v.drawDistance=round(Math.hypot(v.player[0]-v.at[0],v.player[2]-v.at[2]));
  // These are display transforms, not the fixed-step AI positions.
  eq([q.figures[2].at,q.figures[2].shown],[v.at,v.shown],key);
  if(v.cover==='hidden')eq([q.hide.on,q.hide.i],[true,20],key);
  if(v.cover==='entering'&&v.phase==='night'){
    eq(v.veil.dark,1,key);
    eq(v.range.map(r=>r.lit),[0,0],key);
  }
  if(v.phase==='caught')eq([v.lunge,v.cut,q.caught.black,q.result.caughtBy],[0,0,false,'listener'],key);
  return v;
}

// Revisit the original sprint at its original speed and recover only
// coincident channels, not R653's extra diagnostic pictures of the fade.
function archived(w,visits){
  const guard=unchanged(original(w,'impact500','probe'),visits.probe,'probe');
  const a=original(w,'impact500','flight'),b=visits.flight;
  for(const k of ['summary','card','query','device','eye','iwer','commands','first','beats','version'])
    same(a[k],b[k],'flight original '+k);
  let count=0;
  for(const s of b.shots){
    const old=a.shots.filter(r=>r.step===s.step&&!r.age),why='flight '+s.step;
    eq(old.length,1);
    const r=old[0];
    same([s.draw.eyes,s.head,s.rig],[r.draw.eyes,r.head,r.rig],why);
    const prior=frames(r);
    for(const [mode,value] of Object.entries(frames(s))){eq(prior[mode],value,why+' '+mode);count++;}
  }
  return [guard,['flight',b.shots.length,count]];
}

// Check the actual controls the browser saw, not just our planned ones.
// One shorter wait. Same walk, look back and pose at each relative step.
function matched({escape:a,hurry:b,sweep:c}){
  const changes=[],common=[],matches=[];
  for(const [i,row] of b.log.entries()){
    const ref=a.log[i];
    if(ref.controls.n!==row.controls.n)changes.push([ref.game.steps,row.game.steps,ref.controls.n,row.controls.n]);
    eq({...ref.controls,n:row.controls.n},row.controls,'exit input '+i);
    eq(ref.game.steps-row.game.steps,changes.length*per,'exit time '+i);
    const pose=r=>[r.game.x,r.game.z,r.game.phase,r.game.pace,r.game.torch,r.hand,r.inner,r.head,r.rig,r.intent?.use];
    eq(pose(ref),pose(row),'paired walk '+i);
  }
  eq(changes,[[3690,3675,30,15]]);
  for(const s of c.shots){
    const r=shown(a,s.step);
    if(!r)continue;
    eq(frames(r),frames(s),'independent sweep '+s.step);
    common.push(s.step);
  }
  eq(common,[2640,2679,2791,2805,3045,3105]);
  for(const s of b.shots){
    const k=s.step+(s.step>=3675?per:0),r=shown(a,k);
    if(!r)continue;
    same(r.draw.eyes,s.draw.eyes,'paired eyes '+k);
    const identical=frames(s).live===frames(r).live;
    if(k<3675)eq(frames(s),frames(r),'same opening '+k);
    matches.push([s.step,k,identical]);
  }
  const outside=take(a,3781),stop=take(a,3949),back=take(a,4609);
  const distance=offset(stop,[outside.game.x,outside.game.z]);
  const seconds=(back.game.steps-stop.game.steps)/hz;
  eq([distance,seconds,back.phase,back.game.pace,back.actors[2].mode],[5,11,'night','still','patrol']);
  // Read the rules event at the first walking sound, not the music's
  // distance estimate or a straight line to the displayed model.
  const footstep=v=>{
    const left=v.beats.find(x=>x.events.some(e=>e.type==='unhide'));
    const beat=v.beats.find(x=>x.step>left.step&&x.witness.sound.some(s=>s.self));
    const {t,mode,heard,guard,sound,player}=beat.witness;
    eq([sound.length,sound[0].what,sound[0].r,sound[0].byPlayer,beat.input.pace],
       [1,'walk',rules.listener.hearWalk,true,'walk']);
    const event=beat.events.some(x=>x.type==='hunt'&&x.who==='listener');
    const sting=beat.sounds.some(x=>x.what==='sting'&&x.who==='listener');
    return {out:left.step,step:beat.step,t,mode,heard,guard,sound,player,event,sting};
  };
  const late=footstep(a),early=footstep(b);
  eq([late.sound,late.guard,late.out-early.out,late.step-early.step],[early.sound,early.guard,per,per]);
  eq([early.step,early.mode,early.heard,early.player,early.event,early.sting],[3795,'hunt',early.t,true,true,true]);
  eq([late.step,late.mode,late.heard,late.player,late.event,late.sting],[3810,'patrol',44.25,false,false,false]);
  assert(!a.beats.some(r=>r.step>=late.step&&r.witness.heard!==late.heard));
  return {changes,common,matches,distance,seconds,early,late};
}

export async function analyse(w){
  const {visits,views,stats,totals,receipt}=await cloud(w,inspect);
  const kept=archived(w,visits),pair=matched(visits);
  const flags={promptEyes:0,overlap:[],lost:[],clipped:[],gripLoss:[],gripGone:[]};
  const rows=[];
  for(const v of views){
    if(v.m==='probe')continue;
    const {m,k}=v;
    for(const [i,e] of v.eyes.entries()){
      const id=[m,k,i];
      if(e.words)flags.promptEyes++;
      if(e.words?.both)flags.overlap.push([...id,e.words.both]);
      if(e.words?.lost)flags.lost.push([...id,e.words.lost]);
      if(e.crop?.out)flags.clipped.push([...id,e.crop.out,e.crop.all]);
      if(e.grip?.prompt?.lost)flags.gripLoss.push([...id,e.grip.prompt.lost]);
      if(e.grip&&!e.grip.seen.changed)flags.gripGone.push(id);
    }
    const row=[m,k,v.mode,v.cover,v.cut,v.drawDistance,v.eyes.map(e=>e.state),eyes(v),head(v),
      v.eyes.map(e=>e.seen.projected),v.eyes.map(e=>e.seen.peakSum)];
    console.log('Eyes',JSON.stringify(row));rows.push(row);
  }
  eq(rows.length,totals.shots-1);
  console.log('Preserved',JSON.stringify(kept));
  console.log('Matched',JSON.stringify(pair));
  console.log('Findings',JSON.stringify(flags));
  return {receipt,stats,totals,views,report:{kept,pair,flags,rows}};
}

// Fail closed on edits to a copy. Hash all originals before and after.
export async function negatives(w){
  const e=await engine(),test=identity(w),rejected=[];
  async function check(m,cases){
    const v=original(w,'slip501',m),p=managed(m),before=hash(v);
    const clean=await replay(v,p,e,test);eq(clean.packets,p.rows.length);
    for(const [label,change] of Object.entries(cases)){
      const c=structuredClone(v);
      change(c,k=>take(c,k),k=>c.beats.find(b=>b.step===k));
      assert.notEqual(hash(c),before,label);
      await assert.rejects(replay(c,p,e,test),err=>err.code==='ERR_ASSERTION',label);
      rejected.push([m,label]);
    }
    eq(hash(v),before);eq(hash(original(w,'slip501',m)),before);
  }
  await check('escape',{
    wait:(_,q)=>q(3690).controls.n-=per,
    shortcut:(_,q)=>q(3949).game.x++,
    cloth:(_,q)=>q(2679).coats.drawn[0][2]=35.52,
    partial:(_,q)=>q(3734).intent.use=true,
    missing:(_,q)=>q(3735).cur.held=false,
    fake:(_,q)=>q(3735).hand[2]-=.002,
    inside:(_,q)=>q(3734).inner[2]-=.012,
    cut:(_,q)=>q(2760).veil.dark=0,
    heading:(_,q)=>q(2761).rig.yaw+=10,
    blackout:(_,q)=>q(2761).veil.cut=0,
    torch:(_,q)=>q(2791).game.torch=true,
    masked:(_,q)=>q(2791).hide.on=false,
    earlyExit:(_,q)=>q(3781).veil.cut=0,
    shifted:(_,q,b)=>b(2820).witness.at[0]+=.1,
    patrol:(_,q,b)=>b(3390).witness.mode='search',
    pipe:(_,q,b)=>b(3105).jobs=[],
    onlyOneEye:v=>shown(v,3045).draw.eyes.pop(),
    noRightRead:v=>shown(v,3045).frames[0].gl.pop(),
    frozen:v=>shown(v,2791).draw.mode='still'
  });
  await check('hurry',{
    hiddenHunt:(_,q,b)=>b(3795).events=[],
    unheard:(_,q,b)=>b(3795).witness.heard=44.25,
    lostReport:v=>v.interruption=null,
    turned:(_,q)=>q(3994).controls.head[4]=0,
    early:(_,q)=>q(4021).catch.steps=1
  });
  await check('palm',{ghost:(_,q)=>q(3735).pulses++});
  await check('search',{other:(_,q)=>q(3181).result.caughtBy='statue'});
  await check('avoid',{fakeHunt:(_,q,b)=>b(2490).witness.mode='hunt'});
  await check('flight',{lostContact:(_,q)=>q(2716).veil.cut=1});
  console.log('Regression PASS',rejected.length,hash(rejected));
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...args]=process.argv.slice(2);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  if(args.length){eq(args,['--guard']);await negatives(w);}
  else{
    const f=join(w,'pixels501.json'),doc=await analyse(w),b=Buffer.from(JSON.stringify(doc)+'\n');
    if(!existsSync(f))writeFileSync(f,b,{flag:'wx',flush:true});
    assert(read(f).equals(b));console.log('Evidence',sha(b),b.length);
  }
}
