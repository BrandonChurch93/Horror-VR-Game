// R498. Read the controller, the physical grip and the list, independently
// of the screen captions. Nothing here creates a session or sends input.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {clockText} from '../../src/game/session.js';
import {map,hz,per,rules,hash} from './listener-walk.mjs';
import {active} from './doorway-observe.mjs';
import {expanded} from './doorway-route.mjs';
import {opening,reach,press,push,begin,free,modes,line} from './egress-route.mjs';
import {origin,inspect,pick,pushOut,aligned} from './egress-read.mjs';
import {atDoor,onKey,lock} from './egress-case.mjs';

const eq=assert.deepEqual,job=map.jobs.find(j=>j.code==='J7');
const norm=(v,t)=>Math.hypot(...v.map((x,i)=>x-t[i]));
const feet=r=>[r.game.x,r.game.z],round=x=>+x.toFixed(6);
const close=(a,b)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-5,a+' vs '+b);
const after=v=>v.beats.filter(b=>b.step>=opening);
const byEvent=(v,n)=>v.beats.flatMap(b=>b.events.filter(e=>e.type===n).map(e=>[b.witness.t,e.who??e.job??e.hide??null]));
const camera='Camera 1 of '+map.cams.length+': Lobby';
const words='Open case ('+job.place+')',none='Nothing broken right now.';
eq([job.room,job.place,job.secs],['antiq','Antiquities',3]);

export function tablet(v,p){
  const toggles=[],pages=[],visible=[],lowering=[];
  let last=false;
  for(const r of active(v)){
    if(r.game.steps<=opening||r.phase!=='night')continue;
    const k=r.game.steps;
    if(r.controls.left.buttons[4]){
      toggles.push(k);
      last=!last;
    }
    eq(r.game.tablet,last,'X at '+k);
    if(!last){
      // The physical display takes several steps to lower after X.
      // Text is off immediately; don't count these frames as reading.
      eq(r.words,null);
      if(r.tablet){eq(r.eyes.length,2);lowering.push(k);}
      else eq(r.eyes,null);
      continue;
    }
    eq(r.tablet,true);
    visible.push(k);
    eq(r.attached,true);eq(r.eyes.length,2);
    const a=r.words,open=r.faults[0].fixedAt<0;
    eq([a.camera,a.cameras,a.name,a.noPicture,a.clock],[1,map.cams.length,'Lobby',null,clockText(r.t,rules.night)]);
    eq(a.sheet,open?'Broken: '+job.what+' ('+job.place+')':none);
    eq(a.jobs,open?[{code:job.code,words,row:2}]:[]);
    eq(a.lines,[a.clock+'    '+camera,open?'Broken: '+words:none]);
    const shot=v.shots.find(q=>q.index===r.i);
    if(!shot)continue;
    eq([shot.step,r.player.tablet],[k,true]);
    eq([r.player.hidden,r.player.room],open?['H8','corridor']:[null,job.room]);
    pages.push({k,t:r.t,clock:a.clock,line:a.lines[1],open,
      front:r.eyes.map(e=>e.front),bounds:r.eyes.map(e=>e.worst),
      fits:r.eyes.every(e=>e.front&&e.worst<1),rgb:shot.frames[0].image.rgb});
  }
  const fixed=p.mode==='sneak';
  eq(pages.map(a=>a.open),fixed?[true,false]:[true]);
  eq(pages[0].k,48*hz);
  eq(toggles,p.timeline.filter(t=>['read','fold','open-list','close-list'].includes(t.label)&&
    t.k<=(v.interruption?.step??p.end)).map(t=>t.k));
  eq(last,false);
  return {toggles,visible,lowering,pages};
}

// Reconstruct displacement from the intended stick line, NOT from the
// target selected by the body. Check the independent coordinates both
// before each rule update and at every supplied controller sample.
export function travel(v,p){
  const rows=active(v).filter(a=>a.game.steps>=free);
  const moves=[],rooms=[];
  if(p.mode==='stay'){
    for(const r of rows){
      eq([r.game.pace,r.game.phase,r.player.room],['still','hidden','corridor']);
      eq(feet(r),[10.45,10.5]);
    }
    return {metres:0,until:rows.at(-1).t};
  }
  const path=line(p.mode);
  eq(path.length,p.track.length);
  for(const [i,leg] of path.entries()){
    const {foot,end,before,...given}=p.track[i];
    eq(given,leg);eq(end-foot,leg.n);eq(before,i?p.track[i-1].end:free);
  }
  const up=p.timeline.find(t=>t.label==='step-up').k;
  function position(k){
    const at=path[0].start.slice();
    for(const l of p.track){
      const n=Math.max(0,Math.min(k-l.foot,l.n));
      for(const i of [0,1])at[i]+=(l.target[i]-l.start[i])*n/l.n;
    }
    at[0]+=Math.max(0,Math.min(3,k-up+3))*rules.player.sneak/hz;
    return at;
  }
  let metres=0,previous=null,worst=0;
  const verify=(k,x)=>{
    const error=norm(x,position(k));
    assert(error<1e-5,'missed line at '+k+' by '+error);worst=Math.max(worst,error);
  };
  for(const r of rows){
    const k=r.game.steps;
    verify(k,feet(r));
    if(rooms.at(-1)?.room!==r.player.room)rooms.push({room:r.player.room,k,t:r.t});
    if(previous){
      const n=k-previous.game.steps,walk=norm(feet(r),feet(previous));
      const leg=p.track.find(q=>k>q.foot&&k<=q.end),extra=k===up;
      eq(n>0,true);
      const pace=leg?p.mode:extra?'sneak':'still';
      eq([r.game.crouch,r.game.phase,r.game.pace],[false,'free',pace]);
      close(walk,n*(rules.player[pace]??0)/hz);
      if(leg||extra){
        const tilt=Math.hypot(...r.controls.left.axes.slice(2));
        close(tilt,pace==='sneak'?.5:1);
        moves.push([k,n,pace,tilt,walk]);metres+=walk;
      }
    }
    previous=r;
  }
  const counts=v.beats.filter(b=>b.step>=free);
  for(const b of counts)verify(b.step,b.witness.guard);
  eq(rows.filter(r=>r.controls.left.buttons[3]).map(r=>r.game.steps),p.mode==='run'?[free+1]:[]);
  eq(rows.filter(r=>r.controls.right.buttons[0]).map(r=>r.game.steps),p.mode==='run'?[]:
    p.timeline.filter(b=>['torch','extinguish'].includes(b.label)).map(b=>b.k));
  const corners=p.track.flatMap(l=>{
    if(l.end>previous.game.steps)return [];
    const r=pick(v,l.end);
    return [{section:l.label,k:l.end,t:r.t,to:feet(r).map(round)}];
  });
  if(p.mode==='sneak'){
    eq(corners.length,path.length);
    eq(rooms.map(a=>a.room),['corridor',job.room]);
    close(metres,path.reduce((s,l)=>s+l.metres,0)+3*rules.player.sneak/hz);
    assert(norm(feet(previous),[58.5,23.2])<1e-5);
  }else{
    eq(rooms.map(a=>a.room),['corridor']);eq(corners,[]);
    close(metres,rules.player.run*(previous.game.steps-free)/hz);
    eq(previous.game.steps,v.interruption.step);
  }
  return {metres:round(metres),worst,samples:rows.length,rules:counts.length,rooms,corners,
    path:hash(moves),from:feet(rows[0]),to:feet(previous).map(round),until:previous.t};
}

// 'aware' and music are not evidence the AI has heard the player.
// Use the actual remembered time and player episode, with requests
// for sound kept separate from the rules' own noise events.
export function hearing(v,p){
  const bs=after(v);
  const signals=what=>bs.flatMap(b=>b.sounds.filter(s=>s.what===what&&s.who==='listener')
    .map(()=>b.witness.t));
  const noises=bs.flatMap(b=>b.witness.sound.map(s=>({t:b.witness.t,s})));
  const foot=noises.filter(q=>q.s.self);
  const heard=bs.filter(b=>b.witness.heard===b.witness.t).map(b=>b.witness.t);
  const hunt=bs.flatMap(b=>b.events.filter(e=>e.type==='hunt'&&e.who==='listener').map(()=>b.witness.t));
  const aware=bs.flatMap(b=>b.events.filter(e=>e.type==='aware'&&e.who==='listener').map(()=>b.witness.t));
  const run=p.mode==='run',last=bs.at(-1).witness;
  eq(byEvent(v,'caught'),run?[[last.t,'listener']]:[]);
  eq(hunt,run?[53.5]:[]);
  for(const {s} of foot){
    eq([s.what,s.byPlayer,s.loud,s.hide,s.r],
       [p.mode,true,run,-1,run?rules.listener.hearRun:rules.listener.hearSneak]);
  }
  const post=bs.filter(b=>b.witness.t>=46.75);
  eq(post[0].witness.mode,'patrol');
  if(run){
    eq(heard,foot.map(f=>f.t));eq([heard[0],heard.at(-1)],[53.5,61.25]);
    assert(post.filter(q=>q.witness.t>=heard[0]).every(b=>b.witness.player&&b.witness.hide===-1));
    eq([v.interruption.result.caughtBy,v.interruption.t],['listener',last.t]);
    eq(signals('sting'),hunt);eq(signals('hunt starts'),hunt);
    assert(last.dist<=rules.listener.touch+1.2);
  }else{
    eq([heard,signals('sting'),signals('hunt starts')],[[],[],[]]);
    eq(foot.length===0,p.mode==='stay');
    eq(v.interruption,null);
    assert(post.every(b=>b.witness.mode==='patrol'&&!b.witness.player));
  }
  return {foot:foot.length,first:foot[0]?.t??null,through:foot.at(-1)?.t??null,aware,hunt,
    other:noises.filter(q=>!q.s.self),heard:heard.length,from:heard[0]??null,to:heard.at(-1)??null,
    sting:signals('sting'),until:last.t,finalMode:last.mode,finalDistance:last.dist,
    lastHeard:last.heard,finalPosition:last.guard.map(round)};
}

export function work(v,p){
  const worked=after(v).filter(b=>b.input.fix!==-1);
  const done=byEvent(v,'fixed');
  const cleared=after(v).flatMap(b=>b.sounds.filter(q=>q.what==='fault fixed')
    .map(q=>[b.witness.t,q.job]));
  eq(byEvent(v,'break'),[[35.75,'J7']]);eq(done,cleared);
  const trace=[],path=[],wrist=[];
  let last=0;
  for(const r of active(v)){
    if(r.game.steps<=opening)continue;
    const k=r.game.steps;
    eq(r.faults.length,1);
    const [f]=r.faults;
    eq([f.code,f.room,f.brokeAt,f.secs,f.loud],[job.code,job.room,35.75,job.secs,false]);
    const inForce=worked.filter(b=>b.step<k).length*rules.dt;
    eq([f.worked,f.fixedAt],[inForce,inForce===f.secs?done[0][0]:-1]);
    if(f.worked!==last){trace.push([k,r.t,f.worked]);last=f.worked;}
    if(p.mode!=='sneak'||k<p.caseAt.ready)continue;
    const {ready,turn,stop}=p.caseAt,a=r.job,[door,key]=a.parts;
    eq([a.real,a.adopted,a.told,a.drawn,door.body,key.body],[true,true,true,false,'case_door@J7','case_key@J7']);
    eq([door.kind,key.kind,door.to,key.to],['handle','knob',.5,1]);
    eq([a.broken,a.turn],[f.fixedAt<0,f.fixedAt>=0?-1:f.worked<1.5?0:1]);
    eq([r.player.room,r.game.pace,r.game.hidden],[job.room,'still',-1]);
    close(a.target,f.worked/f.secs);
    close(door.value,-50+50*door.local);close(key.value,90*key.local);
    assert(norm(door.handle,atDoor(door.local))<1e-5);
    assert(norm(key.at,lock)<1e-5);
    const taking=k>ready&&k<=turn-per,turning=k>turn&&k<=stop;
    eq(r.controls.left.buttons[1],+(taking||turning));
    if(taking||turning){
      assert(r.torch.on&&r.game.torch&&!r.game.tablet);
      eq([door.held,key.held],[taking,turning]);
      // The first one-step grip acquires the part at rest. The next
      // command supplies the first motion, six steps into the interval.
      const hand=taking?atDoor(k===ready+1?0:(k-ready)/(turn-ready-per)):onKey;
      if(turning)close(key.turned,k===turn+1?0:-(k-turn)*90/(stop-turn));
      const error=norm(r.grip,hand);
      assert(error<1e-5,'grip at '+k+' by '+error);
      if(taking)path.push([k,door.value,door.goal,error]);
      else wrist.push([k,key.value,key.turned,error]);
    }
  }
  const end=active(v).at(-1),[f]=end.faults;
  if(p.mode!=='sneak'){
    eq([worked,done,last,f.fixedAt],[[],[],0,-1]);
    return {trace,fixed:null,until:end.t};
  }
  const {ready,turn,stop}=p.caseAt,half=job.secs/rules.dt/2;
  const ticks=[ready,turn].flatMap(k=>Array.from({length:half},(_,i)=>k+per*(i+1)));
  eq(worked.map(q=>q.step),ticks);
  eq(done,[[stop/hz,job.code]]);
  for(const b of worked)eq([b.input.fix,b.input.pace,b.input.flash,b.input.tablet],[0,'still',true,false]);
  assert(path.length>=half&&wrist.length>=half);
  const [a,b]=end.job.parts;
  eq([a.value,b.value,a.takes,b.takes,a.lets,b.lets],[0,90,1,1,1,1]);
  eq([f.worked,f.fixedAt,end.game.tablet,end.torch.on],[job.secs,stop/hz,false,false]);
  close(Math.abs(wrist.at(-1)[2]),90);
  const points=v.shots.flatMap(s=>{
    const r=v.log[s.index];if(s.step<ready-per*3)return [];
    return [[s.step,r.t,r.faults[0].worked,...r.job.parts.map(q=>round(q.value)),r.prompt]];
  });
  return {trace,times:ticks.map(k=>k/hz),fixed:done[0][0],until:end.t,path:hash(path),wrist:hash(wrist),
    held:[path.length,wrist.length],angle:wrist.at(-1)[2],
    worst:Math.max(...[...path,...wrist].map(x=>x[3])),points};
}

export function join(stay,run,sneak){
  const [a,b,c]=[stay,run,sneak].map(q=>q.v);
  eq([a.mode,b.mode,c.mode],modes);
  const held=v=>expanded(v.log.filter(r=>r.i!==null).map(r=>r.controls));
  const open=structuredClone(held(a).slice(0,free)),shut=held(b).slice(0,free);
  eq(shut,held(c).slice(0,free));
  for(let i=press-1;i<push;i++){
    eq(open[i].left.buttons[1],0);open[i].left.buttons[1]=1;
  }
  eq(open,shut);
  const ticks=(v,k)=>v.beats.filter(b=>b.step<k);
  eq(ticks(a,begin-1),ticks(b,begin-1));
  eq(ticks(b,free),ticks(c,free));
  // The rig carrying the hand starts moving when (and only when) the
  // door opens. Compare the whole in-cover reach, then both exit rigs.
  // Including the open-glove control after movement would require its
  // hand to move through the door while the guard is still inside.
  const reaching=v=>Array.from({length:begin-reach-1},(_,j)=>pick(v,reach+1+j).hand);
  const motion=reaching(a);
  eq(run.proof.hand.hand,sneak.proof.hand.hand);
  assert(norm(pick(a,begin+1).hand,pick(b,begin+1).hand)>.01);
  for(const q of [stay,run,sneak]){
    eq(reaching(q.v),motion);
    eq(q.proof.fixed,stay.proof.fixed);
    eq(q.v.summary,a.summary);
    eq(q.v.shots.find(s=>s.step===48*hz).frames[0].image.rgb,
       a.shots.find(s=>s.step===48*hz).frames[0].image.rgb);
  }
  for(let k=press;k<=free;k++){
    const l=pick(b,k),r=pick(c,k);
    for(const name of ['game','hand','rig','player','cur','veil','actors','pulses'])
      eq(l[name],r[name],'egress '+name+' '+k);
    eq(b.displays[l.i].eyes,c.displays[r.i].eyes);
  }
  return {first:stay.proof.fixed,hand:hash(motion),reachSamples:motion.length,
    exitHand:run.proof.hand.hand,press,push,begin,free,
    sameUntilLeave:ticks(a,begin-1).length,sameUntilFree:ticks(b,free).length,
    throughExit:hash(shut),atExit:hash(ticks(b,free))};
}
export function finding(q){
  const {v,p,view}=q;
  const shots=view.rows.filter(r=>r.phase==='free'&&r.cut===0);
  const before=shots.filter(r=>r.clears);
  const reaction=before.length&&v.interruption?v.interruption.step-before[0].step:null;
  const snapshots=shots.map(r=>[r.label,r.signal,r.head,r.clears]);
  return {mode:p.mode,travel:travel(v,p),sound:hearing(v,p),job:work(v,p),tablet:tablet(v,p),
    sight:{snapshots,stepsBeforeCatch:reaction}};
}

// Prove that evidence is required for each claim. A private copy of
// the finished recording is used; even on a failed assertion no edits
// can reach the original, the compiled package, or another check.
export function reject({v:source,p}){
  const v=structuredClone(source),baseline=hash(v),denied=[];
  const change=(check,name,obj,field,value)=>{
    assert(Object.hasOwn(obj,field)&&value!==obj[field],name);
    const original=obj[field];
    try{
      obj[field]=value;
      assert.throws(()=>check(v,p),{code:'ERR_ASSERTION'},name);
      denied.push(name);
    }finally{obj[field]=original;}
  };
  const reading=pick(v,48*hz),grasp=pick(v,press),end=active(v).at(-1);
  change(aligned,'stale display',v.displays[reading.i],'aligned',false);
  change(aligned,'wrong eye',v.displays[reading.i].eyes[1],'eye','left');
  change(tablet,'wrong clock',reading.words,'clock','12:00 AM');
  change(tablet,'wrong job',reading.words.jobs[0],'code','J2');
  change(tablet,'no X',v.log.find(a=>a.game.steps===2836).controls.left.buttons,4,0);
  change(pushOut,'grip switch',grasp.controls.left.buttons,1,1-grasp.controls.left.buttons[1]);
  change(pushOut,'short push',pick(v,push).hand,0,grasp.hand[0]);
  change(work,'invented work',reading.faults[0],'worked',.25);
  change(hearing,'invented sound',v.beats[opening/per].witness,'heard',opening/hz);
  change(travel,'moved body',end.game,'x',end.game.x+1);
  if(p.mode!=='stay'){
    change(pushOut,'exposed movement',v.displays[pick(v,begin).i].eyes[0],'mean',1);
    change(travel,'absent first tilt',pick(v,free+1).controls.left.axes,3,0);
    change(travel,'rule position',v.beats.find(b=>b.step>free).witness.guard,1,55);
  }
  if(p.mode==='run'){
    const first=v.beats.find(b=>b.witness.t===53.5);
    change(hearing,'silent run',first.witness,'heard',34.25);
    change(hearing,'lost sting',first.sounds.find(e=>e.what==='sting'),'who','lamp');
  }
  if(p.mode==='sneak'){
    const r=pick(v,p.caseAt.turn+1),s=pick(v,p.caseAt.stop);
    change(work,'no key grip',r.job.parts[1],'held',false);
    change(work,'wrong key',r.job.parts[1],'body','other');
    change(work,'wrong door',r.job.parts[0],'value',-50);
    change(work,'half turn',s.job.parts[1],'turned',-45);
    change(work,'early repair',s.faults[0],'fixedAt',s.t);
    change(work,'missing completion',end.faults[0],'fixedAt',-1);
    change(tablet,'old alert',v.log.find(q=>q.t>100&&q.words).words,'sheet',reading.words.sheet);
  }
  eq(hash(v),baseline);
  return {mode:p.mode,denied};
}
export async function matched(prior,...dirs){
  eq(dirs.length,modes.length);
  const base=origin(prior),visits=[];
  for(const [i,m] of modes.entries()){
    const q=await inspect(m,dirs[i],base);
    console.log('Visit',JSON.stringify(q.proof));
    console.log('Finding',JSON.stringify(finding(q)));
    console.log('Rejected',JSON.stringify(reject(q)));
    visits.push(q);
  }
  const shared=join(...visits);
  console.log('Joined',JSON.stringify(shared));
  return {shared,visits};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  await matched(...process.argv.slice(2));
}
