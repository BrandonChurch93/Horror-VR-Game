// R585. A fixed clock for the Statue's catch. Both paths enter the
// night with the trigger and leave the box with the left grip. The
// extra holds start AFTER a recorded loss; none changes live inputs.
// node tools/lib/statue-return-check.mjs PREFIX GAME TREE [rush|wait]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,rules} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {itinerary as original,play,modes,visits} from './return-xr-route.mjs';
import {near,packets,history,walk,alternatives} from './return-xr-trace.mjs';
import {drawing,looking,patrol} from './return-xr-sight.mjs';
import {door,screen} from './return-xr-check.mjs';
import {schedule} from './sentry-exit-check.mjs';
import {baseline,extraSteps,load,candidate} from './statue-return-live.mjs';
import {inventory,samples} from './statue-return-pixels.mjs';
import {XR} from '../../src/xr/numbers.js';
import {Vector3,Euler} from 'three';
const eq=assert.deepEqual;
const px=1e-7;
const span=rules.stage.catch;
const series=[0,3,6,12,15,18,24,32,36,42,50,72,84];

// Reproduce the dark-only timing from the five periods, independently
// of the game observer. The returned progress has three decimal places.
export function phase(step){
  const {turn,face,gutter,flickers,lit}=span;
  const length=face*gutter/flickers;
  const cycles=Math.max(0,(step/hz-turn/2)/length);
  const whole=Math.floor(cycles),part=cycles-whole;
  const k=Math.min(1,(whole+Math.max(0,(part-lit)/(1-lit)))/flickers);
  return {k:+k.toFixed(3),beam:whole>=flickers||part<lit,black:step/hz>turn+face};
}

// One earlier title row still had the fallback blocks, the other
// already had the gloves. Nothing else is allowed to vary at startup.
function title(r,starts){
  const ref=starts.find(a=>a.gloves===r.gloves);assert(ref);
  eq([r.phase,r.game.steps,r.draws.canvas],['title',0,r.gloves==='gloves'?60:62]);
  eq({...r,clock:ref.clock,count:ref.count},ref,'title');
}

// Compare every joint, hand, rule and ordinary framebuffer up to and
// including the instant of contact. In particular, the delayed escape
// must match all the way through both camera checks.
export function before(v,plan,old,starts){
  const {log,beats,shots}=v,hit=v.interruption,limit=hit?.i??log.length-1;
  for(const k of ['device','version','card','iwer','first','before','query','mode','commands','eye','final','stop'])
    eq(v[k],old[k],k);
  eq([v.version,/SwiftShader/.test(v.card)],['159.0.8154.6',true]);
  eq([v.mode,limit,beats.length],hit?['rush',948,2183]:['wait',1068,2426]);
  eq(plan.commands,hash(plan.rows));
  const delta=log[2].clock-old.log[2].clock,offset=log[0].count-old.log[0].count;
  eq(hit,old.interruption?{...old.interruption,clock:old.interruption.clock+delta}:null);
  if(hit)eq([hit.t,hit.step,hit.catch.steps,hit.result.caughtBy],[545.5,32731,0,'statue']);
  for(const [i,b] of beats.entries())eq(b,old.beats[i],'night callback '+i);
  eq(log.length,old.log.length+(hit?extraSteps.length:0));
  for(let i=0;i<=limit;i++){
    const r=log[i],a=old.log[i];
    eq([r.clock-a.clock,r.count-a.count],[delta,offset],'time '+i);
    eq(r.controls,plan.rows[i],'input '+i);
    if(!i)title(r,starts);
    else eq(r,{...a,clock:r.clock,count:r.count},'display '+i+' step '+a.game.steps);
  }
  const common=shots.filter(s=>s.index<=limit);
  eq(common.length,hit?16:29);
  for(const [i,s] of common.entries()){
    const a=old.shots[i],{clearance,...copy}=s;
    eq(copy,{...a,clock:a.clock+delta,frames:a.frames.map(f=>({...f,frame:f.frame+offset}))},s.label+' exact stereo');
  }
  const controls=hash(log.slice(0,limit+1).map(r=>r.controls));
  eq(controls,hash(old.log.slice(0,limit+1).map(r=>r.controls)));
  return {delta,offset,limit,count:common.length,controls,callbacks:hash(beats),
    sounds:hash(beats.map(b=>[b.sounds,b.events])),title:log[0].gloves};
}

function clearance(v){
  let closest=Infinity,at=null,lines=0;
  const ids=[];
  for(const s of v.shots){
    const r=v.log[s.index],q=s.clearance;
    const wanted=r.phase==='caught'?!r.caught.black:r.phase==='night'&&s.step>=32726;
    if(!wanted){eq(q,undefined);continue;}
    eq(q.length,2);ids.push(s.label);
    for(const [e,x] of q.entries()){
      // The omission walks the hierarchy. Clearance instead queries
      // the eight closed shapes carried by the single skinned mesh.
      eq([x.inside,x.cut,x.cutPart,x.lines,x.parts,s.parts],[[],0,null,144,8,11],s.label+' eye '+e);
      eq(x.joints,{meshes:1,triangles:436,corners:389,inside:'skin',shapes:8});
      assert(x.near>0&&x.nearest>x.near);
      if(x.nearest<closest){closest=x.nearest;at=[s.label,e,x.part];}
      lines+=x.lines;
    }
  }
  eq(ids.length,v.mode==='rush'?15:29);
  return {closest,at,lines,groups:ids.length};
}

// Undo only the headset alignment, leaving the Statue's own bend,
// changing size, shake and reach intact. At the instant of contact the
// drawn rig is one movement step behind the body used to aim the torch.
export function pose(r,first,prior=false){
  const {caught:c,catch:hit,fit:{body:b},torch:t}=r;
  const step=hit.steps,{k,beam,black}=phase(step),id='at +'+step;
  eq([c.k,c.beam,t.on,c.black,hit.shown,hit.who],[k,beam,beam,black,true,0],id+' phase');
  const a=hit.aim;
  if(black){eq([a,r.veil.dark],[null,1]);return null;}
  const u=Math.min(1,step/(hz*span.turn)),face=first.catch.aim.yaw;
  // The game and body diagnostics expose degrees, while the aim
  // that was actually applied to the root and lamp is in radians.
  const rad=r.game.pitch*Math.PI/180,look=b.look*Math.PI/180;
  assert(rad>0&&Math.abs(face-look)<Math.PI);
  near(a.pitch,rad*(prior?u:k*k),px,id+' tilt');
  near(a.yaw,face+(look-face)*u,px,id+' turn');
  eq(a.head,hit.head,id+' target');
  const origin=new Vector3(b.hx,b.eye,b.hz),pos=new Vector3(...hit.head);
  const lamp=new Vector3(...XR.catch.light).applyEuler(new Euler(a.pitch,a.yaw,0,'YXZ')).add(origin);
  near(lamp.distanceTo(new Vector3(...t.pos)),0,px,id+' torch origin');
  const direction=pos.clone().sub(lamp).normalize().multiplyScalar(10).add(lamp);
  near(direction.distanceTo(new Vector3(...t.aim)),0,px,id+' torch target');
  const relative=pos.sub(origin).applyEuler(new Euler(-a.pitch,-a.yaw,0,'ZXY'));
  if(k===1)near(-relative.z,span.reach,.013,id+' reach with shake');
  return {step,k,beam,tilt:a.pitch,yaw:a.yaw,relative:relative.toArray(),distance:relative.length()};
}

// The timeout applies to ONE gap, not the whole velocity window.
// Starting at the current packet, find the closest preceding sample
// at least swing.over seconds away without crossing a tracking gap.
function windows(v){
  for(let i=v.interruption.i;i<v.log.length;i++){
    const r=v.log[i];let j=i;
    while(j>0&&r.clock-v.log[j].clock<XR.swing.over*hz){
      if(v.log[j].clock-v.log[j-1].clock>XR.swing.late*hz)break;
      j--;
    }
    near(r.swing.over,(r.clock-v.log[j].clock)/hz,px,'held window '+i);
  }
}
function still(r){
  const {over,...speed}=r.swing;
  eq(speed,{v:[0,0,0],speed:0,far:0});
  assert(over>=0&&over<XR.swing.over+XR.swing.late+px);
}
function held(r){
  const {clock,count,controls:{n,...controls},swing:{over,...swing},...rest}=r;
  still(r);
  return {...rest,controls,swing};
}

export function tail(v,old,state){
  if(!v.interruption){eq(v.log.length,old.log.length);return null;}
  windows(v);windows(old);
  const hit=v.interruption,contact=v.log[hit.i],settled=old.log[hit.i+1];
  const samples=v.log.slice(hit.i),moves=[],equal=[],changed=[];
  eq(samples.map(r=>r.clock-hit.clock),[...series,85,120,180,240]);
  const oldAt=time=>old.log.find(r=>r.clock===old.interruption.clock+time);
  const events=v.beats.at(-1).sounds.filter(s=>s.what==='scream'||s.what==='catch hit');
  const cue=span.turn/2+span.face*span.gutter;
  eq(events,[{what:'scream',who:'statue'},{what:'catch hit',who:'statue',after:+cue.toFixed(3)}]);
  for(const [j,r] of samples.entries()){
    const step=r.clock-hit.clock,id='post-contact +'+step;
    const prev=oldAt(step),photo=v.shots.find(s=>s.index===hit.i+j);
    eq(photo.clock,r.clock);
    const p=r.phase==='caught'?pose(r,contact):null;
    if(p)moves.push(p);
    if(step>0&&p){
      for(const field of ['player','actors','head','rig','hand','raw','drawn','fit','game','wish','intent','held','reports'])
        eq(r[field],settled[field],id+' '+field);
      still(r);
    }
    if(!prev){assert(extraSteps.includes(step));continue;}
    const prior=old.shots.find(s=>s.label===photo.label),extra=extraSteps.filter(k=>k<step).length;
    const {clearance,...shot}=photo;
    eq([r.clock,r.count,photo.index],[prev.clock+state.delta,prev.count+state.offset+4*extra,prior.index+extra],id+' counters');
    if(p){
      const a=pose(prev,old.log[hit.i],true);
      near(Math.hypot(...p.relative.map((x,i)=>x-a.relative[i])),0,px,id+' underlying lunge');
      near(p.distance,a.distance,px,id+' eye distance');
    }
    if(!step||step>=50){
      if(step)eq(held(r),held(prev),id+' settled state');
      eq(shot,{...prior,index:prior.index+extra,clock:prior.clock+state.delta,
        frames:prior.frames.map(f=>({...f,frame:f.frame+state.offset+4*extra}))},id+' settled images');
      equal.push(step);
    }else{
      const {figures,draws,torch,rays,catch:target,...rest}=held(r);
      const {figures:other,draws:past,torch:lamp,rays:bins,catch:was,...kept}=held(prev);
      eq(rest,kept,id+' no other edits');eq(figures.slice(1),other.slice(1),id+' other creatures');
      eq([figures[0].name,figures[0].shown,torch.on,target.aim.yaw],['statue',true,lamp.on,was.aim.yaw]);
      assert(p.tilt<was.aim.pitch);
      assert(shot.frames[0].image.rgb!==prior.frames[0].image.rgb);
      changed.push(step);
    }
  }
  eq([changed,equal],[[6,18,36],[0,72,84,85,120,180,240]]);
  eq(moves.map(m=>m.step),series);
  const impact=moves.find(m=>m.k===1);eq(impact.step,Math.ceil(hz*cue));
  for(const a of moves.filter(a=>a.k===1)){
    eq([a.tilt,a.yaw,a.relative],[impact.tilt,impact.yaw,impact.relative]);
  }
  return {changed,equal,moves,events,cue:events[1].after,impact:impact.step};
}

function viewEvidence(mode,now,old){
  eq(now.warning,old.warning);eq(now.ungraded,old.ungraded);eq(now.night,old.night);
  const visible=m=>m.eyes.every(e=>e.signal);
  if(mode==='wait'){
    eq(now,old,'delayed route throughout');eq(now.after,[]);return null;
  }
  const end=now.after,was=old.after;
  eq(end.map(s=>s.k),series);eq(was.map(s=>s.k),[0,6,18,36,72,84]);
  eq(was.map(s=>s.eyes.map(e=>e.type)),['signal','outside','outside','low contrast','signal','signal'].map(t=>[t,t]));
  const improved=[];
  for(const a of was){
    const b=end.find(s=>s.k===a.k);
    if([6,18,36].includes(a.k)){
      for(const [i,e] of b.eyes.entries())assert(e.count>0&&e.strong>0,'missing head at +'+a.k+' eye '+i);
      if(visible(b))improved.push(a.k);
    }else eq(b,a,'unaffected signal +'+a.k);
  }
  assert(improved.includes(6),'did not restore the lit head');
  return {improved,paired:end.filter(visible).map(s=>s.k),weak:end.filter(s=>!visible(s)).map(s=>s.k),
    absent:end.filter(s=>s.eyes.some(e=>!e.count)).map(s=>s.k),
    clipped:end.filter(s=>s.eyes.some(e=>e.clipped)).map(s=>s.k)};
}

// Faults live only in private copies of observations. A programming
// error is not a successful rejection.
function negative(v,p,old,starts,state,now,was){
  const tests=[];
  function rejects(id,fn){assert.throws(fn,{name:'AssertionError'},id);tests.push(id);}
  function change(i,fn){
    const log=v.log.slice();log[i]=structuredClone(log[i]);fn(log[i]);return {...v,log};
  }
  const index=k=>p.timeline.find(t=>t.k===p.labels[k]).i;
  for(const [name,i,fn] of [
    ['title hand',0,r=>r.fit.inRig.left[0]+=.01],['extra title draw',0,r=>r.draws.canvas++],
    ['missing glove',1,r=>r.gloves='blocks'],['starting point',2,r=>r.drawn.end[1]+=.01],
    ['controller',index('hold-short'),r=>r.controls.left.buttons[1]=0],
    ['second exit',index('open-out'),r=>r.pulses++],['reduced slit',index('push-away'),r=>r.hide.wide*=.5],
    ['moved actor',index('outside-box'),r=>r.actors[0].x++],['camera',index('last-stride'),r=>r.head.pitch++]
  ])rejects(name,()=>before(change(i,fn),p,old,starts));
  const beats=v.beats.slice();beats[beats.length-1]=structuredClone(beats.at(-1));
  beats.at(-1).sounds.pop();rejects('lost audio event',()=>before({...v,beats},p,old,starts));
  const shots=v.shots.slice(),i=shots.findIndex(s=>s.clearance);
  shots[i]=structuredClone(shots[i]);shots[i].clearance[1].inside.push('head');
  rejects('right eye inside mesh',()=>clearance({...v,shots}));
  const damage=structuredClone(v.shots[0]);damage.frames[0].image.rgb='0'.repeat(64);
  rejects('image swap',()=>before({...v,shots:[damage,...v.shots.slice(1)]},p,old,starts));
  if(v.interruption){
    for(const [name,k,fn] of [
      ['premature tilt',6,r=>r.catch.aim.pitch=.1],['dropped flash',6,r=>r.torch.on=false],
      ['moved temple',12,r=>r.torch.pos[0]+=.01],['head shift',18,r=>r.head.y-=.02],
      ['wrong reach',36,r=>r.catch.head[2]-=.1],['early cut',50,r=>r.caught.black=true],
      ['swing',72,r=>r.swing.speed=.1],['short window',15,r=>r.swing.over=.1],['late blackout',85,r=>r.veil.dark=0],
      ['wrong title',180,r=>r.title=[]]
    ])rejects(name,()=>tail(change(v.interruption.i+1+p.after.indexOf(k),fn),old,state));
    const bad=structuredClone(now);bad.after.find(s=>s.k===6).eyes[0].count=0;
    rejects('missing left projection',()=>viewEvidence(v.mode,bad,was));
  }else{
    rejects('recorder not fixed',()=>before(change(index('work-j11-32'),r=>r.alerts.at(-1).fixedAt=-1),p,old,starts));
    rejects('stale camera',()=>before(change(index('check-next'),r=>r.climate.drawn--),p,old,starts));
  }
  return tests;
}

export async function check(prefix,mode,target,build,ref,starts){
  const dir=prefix+'-'+mode;
  const {v,plan:p,old:raw,part,visit,observations}=load(dir,mode,target);
  const {v:old}=schedule(raw.v,raw.plan),q=original(mode);
  eq(ref.plan,q);eq(q.rows,p.rows);
  const files=inventory(dir,v),net=network(v,build),draw=drawing(v,p),timing=packets(v,p);
  eq(timing.draws,draw.photos);
  const state=before(v,p,old,starts),space=clearance(v),lunge=tail(v,old,state);
  const route=history(v,q,ref),cover=door(v,q),panel=screen(v,q,ref),danger=patrol(v,q);
  const hands=grips(v,p),view=lenses(v),roots=looking(v,q,ref),{line,...travel}=walk(ref,q);
  eq(route.callbacks,state.callbacks);
  const now=await samples(v,part),was=await samples(old,raw.get);
  const comparison=viewEvidence(mode,now,was),tests=negative(v,p,old,starts,state,now,was);
  return {mode,visit,observations,prior:raw.visit,tape:p.commands,net,files,card:v.card,version:v.version,
    timing,draw,state,space,lunge,route,cover,panel,danger,hands,view,roots,travel,now,was,comparison,tests};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,game,tree,one,...args]=process.argv.slice(2);eq(args,[]);
  assert(prefix&&game&&tree&&(!one||visits.includes(one)));
  const target={game,tree},build=await candidate(target),results=[],models={};
  try{
    const {api}=await engine(),starts=visits.map(k=>baseline(k).v.log[0]);
    eq(starts.map(r=>r.gloves).sort(),['blocks','gloves']);
    for(const mode of modes)models[mode]=await play(api,original(mode));
    const choices=alternatives(models);
    for(const mode of one?[one]:visits)results.push(await check(prefix,mode,target,build,models[mode],starts));
    const report={build:build.summary,choices,results};
    console.log(JSON.stringify(report));console.log('Verified Statue return',one??'both',hash(report));
  }finally{build.site.clean();}
}
