// R586. The two recordings must have identical controls, simulation,
// observer calls, camera, hand motions and catches. Only the Statue's
// posture can change. Never grade a flash after the loss as a warning.
// node tools/lib/statue-stride-check.mjs PREFIX GAME TREE [rush|wait]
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
import {baseline as start} from './statue-return-live.mjs';
import {load,candidate} from './statue-stride-live.mjs';
import {measurements,inventory,samples as oldSamples} from './statue-return-pixels.mjs';
import {pose} from './statue-return-check.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepEqual;
const px=1e-7;
const span=rules.stage.catch;
const series=[0,3,6,12,15,18,24,32,36,42,50,72,84];

// One earlier title row still had the fallback blocks, the other
// already had the gloves. Nothing else is allowed to vary at startup.
function title(r,starts){
  const ref=starts.find(a=>a.gloves===r.gloves);assert(ref);
  eq([r.phase,r.game.steps,r.draws.canvas],['title',0,r.gloves==='gloves'?60:62]);
  eq({...r,clock:ref.clock,count:ref.count},ref,'title');
}


// The observer measures coarse head projections at every packet. Only
// these projections can differ in a live packet; even the creature's
// actual position remains fixed. A frame without the Statue must match
// the old frame without it, down to every RGB byte (not the XOR deltas).
const windowStep=k=>k===32726||k===32730;
function sameLens(s,a,d,offset,allow){
  eq([s.index,s.step,s.clock,s.parts,s.label,s.frames.length],
    [a.index,a.step,a.clock+d,a.parts,a.label,a.frames.length],s.label);
  const frames=a.frames.map(f=>({...f,frame:f.frame+offset}));
  if(!allow){
    eq(s,{...a,clock:a.clock+d,frames},s.label+' stereo');
    return false;
  }
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  for(const [i,f] of s.frames.entries()){
    const {gl,image,...row}=f,{gl:before,image:raw,...expected}=frames[i];
    eq(row,expected,s.label+' pose '+i);
    if(f.mask)eq([gl,image.rgb,image.raw],[before,raw.rgb,raw.raw],s.label+' behind');
    else if(i===2)eq([image.rgb,gl],[s.frames[0].image.rgb,s.frames[0].gl],s.label+' restore');
  }
  const changed=frames[0].image.rgb!==s.frames[0].image.rgb;
  if(!changed)eq(s,{...a,clock:a.clock+d,frames},s.label+' unchanged');
  else assert(s.frames.every((f,i)=>i===1||f.image.raw!==frames[i].image.raw));
  return changed;
}
export function before(v,plan,old,starts){
  const {log,beats,shots}=v,hit=v.interruption,limit=hit?.i??log.length-1;
  for(const k of ['device','version','card','iwer','first','before','query','mode','commands','eye','final','stop','program'])
    eq(v[k],old[k],k);
  eq([v.version,/SwiftShader/.test(v.card)],['159.0.8154.6',true]);
  eq([v.mode,limit,beats.length,log.length,shots.length],hit?['rush',948,2183,965,32]:['wait',1068,2426,1069,29]);
  eq([log.length,shots.length,beats.length],[old.log.length,old.shots.length,old.beats.length]);
  eq(plan.commands,hash(plan.rows));
  const delta=log[2].clock-old.log[2].clock,offset=log[0].count-old.log[0].count;
  eq(hit,old.interruption?{...old.interruption,clock:old.interruption.clock+delta}:null);
  if(hit)eq([hit.t,hit.step,hit.catch.steps,hit.result.caughtBy],[545.5,32731,0,'statue']);
  for(const [i,b] of beats.entries())eq(b,old.beats[i],'night callback '+i);
  const changes=[],rays=[];
  for(let i=0;i<=limit;i++){
    const r=log[i],a=old.log[i],k=r.game.steps;
    eq([r.clock-a.clock,r.count-a.count],[delta,offset],'time '+i);
    eq(r.controls,plan.rows[i],'input '+i);
    if(!i){title(r,starts);continue;}
    const expected={...a,clock:r.clock,count:r.count};
    if(hit&&windowStep(k)){
      eq([r.phase,r.actors[0].mode,r.game.pace,r.torch.on],['night','chase','run',false]);
      eq(r.rays.length,2);
      assert(r.rays.every(n=>Number.isInteger(n)&&n>0));
      rays.push([k,a.rays,r.rays]);expected.rays=r.rays;
    }
    eq(r,expected,'display '+i+' step '+k);
  }
  const common=shots.filter(s=>s.index<=limit);
  eq(common.length,hit?16:29);
  for(const [i,s] of common.entries()){
    if(sameLens(s,old.shots[i],delta,offset,hit&&windowStep(s.step)))changes.push(s.step);
  }
  eq(rays.map(r=>r[0]),hit?[32726,32730]:[]);
  if(hit)assert(changes.includes(32730),'missing last-step change');
  else eq(changes,[]);
  const controls=hash(log.slice(0,limit+1).map(r=>r.controls));
  eq(controls,hash(old.log.slice(0,limit+1).map(r=>r.controls)));
  return {delta,offset,limit,count:common.length,controls,callbacks:hash(beats),
    sounds:hash(beats.map(b=>[b.sounds,b.events])),title:log[0].gloves,changes,rays};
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

// The player can raise their gaze without aiming the right hand.
// Measure the flashlight's own world-space axis, even when it is off.
// At the loss the engine replaces it with a separate catch light.
function lightAtContact(v){
  const i=v.interruption.i,rows=v.log.slice(i-2,i+1);
  const angle=(rise,run)=>+(Math.atan2(rise,run)*180/Math.PI).toFixed(4);
  const result=rows.map(({controls,game,head,phase,torch})=>{
    eq(controls.right.rot,rows[0].controls.right.rot);
    const [x,y,z]=torch.aim.map((v,k)=>v-torch.pos[k]);
    assert(Math.hypot(x,y,z)>0);
    return {step:game.steps,phase,look:+head.pitch.toFixed(4),trigger:controls.right.buttons[0],
      on:torch.on,up:angle(y,Math.hypot(x,z))};
  });
  eq(result.map(r=>[r.step,r.phase,r.look,r.trigger,r.on]),[
    [32726,'night',27,0,false],[32730,'night',32,0,false],[32731,'caught',33,0,true]]);
  eq(result.slice(0,2).map(r=>r.up),[-7,-7]);
  assert(result[2].up>0);
  return result;
}

// Input replay only. The guard's horizontal position and the wrist's
// height and direction enter beamOn, not the rendered flashlight origin.
// The sensor runs BEFORE the Statue can move. Use the preceding position
// here, not the closer position recorded after a missed beam and a step.
function triggerOnly({beats,seen}){
  const rows=[],deg=180/Math.PI,round=n=>+n.toFixed(4);
  for(const [i,s] of seen.entries()){
    if(s.t<544.25)continue;
    const prior=seen[i-1],b=beats.find(q=>q.t===s.t),h=b.input;
    eq([prior.t,b.phase,b.hidden,h.flash,h.tablet,h.pace],[s.t-.25,'free',-1,true,false,'run']);
    eq([h.x,h.y],b.guard);
    const dx=prior.at[0]-h.x,dz=prior.at[1]-h.y,r=Math.hypot(dx,dz);
    const norm=Math.hypot(h.fx,h.fy),along=(dx*h.fx+dz*h.fy)/norm;
    const up=Math.max(-h.fh,Math.min(h.ftall[0]-h.fh,along*h.fup));
    const cosine=(along+up*h.fup)/(Math.hypot(r,up)*Math.hypot(1,h.fup));
    const angle=Math.acos(Math.max(-1,Math.min(1,cosine)))*deg;
    assert(r>=.01&&r<=rules.flash.range);
    if(s.lit)eq(s.at,prior.at,'lit Statue changed position at '+s.t);
    rows.push({t:s.t,lit:s.lit,from:b.guard,to:prior.at,range:round(r),angle:round(angle),
      up:round(Math.atan(h.fup)*deg),across:round(Math.atan2(h.fx,h.fy)*deg),inCone:angle<=rules.flash.half});
  }
  eq(rows.map(x=>x.t),[544.25,544.5,544.75,545,545.25,545.5,545.75,546]);
  eq(rows.map(x=>x.lit),[true,true,true,true,true,true,true,false]);
  for(const r of rows)eq([r.up,r.across],[-7,6]);
  return {half:rules.flash.half,rows};
}

export function tail(v,old,state){
  if(!v.interruption){eq(v.log.length,old.log.length);return null;}
  windows(v);windows(old);
  const hit=v.interruption,contact=v.log[hit.i],samples=v.log.slice(hit.i),moves=[],equal=[];
  eq(samples.map(r=>r.clock-hit.clock),[...series,85,120,180,240]);
  const events=v.beats.at(-1).sounds.filter(s=>s.what==='scream'||s.what==='catch hit');
  const cue=span.turn/2+span.face*span.gutter;
  eq(events,[{what:'scream',who:'statue'},{what:'catch hit',who:'statue',after:+cue.toFixed(3)}]);
  for(const [j,r] of samples.entries()){
    const step=r.clock-hit.clock,id='post-contact +'+step,a=old.log[hit.i+j];
    eq(r,{...a,clock:a.clock+state.delta,count:a.count+state.offset},id+' all state');
    const photo=v.shots.find(s=>s.index===hit.i+j),prior=old.shots.find(s=>s.index===hit.i+j);
    eq(photo.clock,r.clock);
    eq(sameLens(photo,prior,state.delta,state.offset,false),false);
    equal.push(step);
    if(step>0)still(r);
    if(r.phase==='caught'){
      const p=pose(r,contact);if(p)moves.push(p);
    }
  }
  eq(moves.map(m=>m.step),series);
  const impact=moves.find(m=>m.k===1);eq(impact.step,Math.ceil(hz*cue));
  for(const a of moves.filter(a=>a.k===1))eq([a.tilt,a.yaw,a.relative],[impact.tilt,impact.yaw,impact.relative]);
  const light=lightAtContact(v);eq(light,lightAtContact(old));
  return {equal,moves,events,cue:events[1].after,impact:impact.step,light};
}
async function readSamples(v,get){
  const list=[];
  for(const s of v.shots)list.push(measurements(s,v.log[s.index],await unpack(s,get,v.eye)));
  const view=list.filter(s=>s.phase==='night'),after=list.filter(s=>s.phase==='caught'&&!s.black);
  const warning=view.filter(s=>s.eyes?.every(e=>e.signal)).map(s=>s.step);
  return {warning,ungraded:list.filter(s=>!s.eyes).map(s=>s.label),after,night:view.length,hash:hash(list),list};
}
export function viewEvidence(mode,now,old){
  eq(now.ungraded,old.ungraded);eq(now.night,old.night);
  if(mode==='wait'){eq(now,old,'delayed route throughout');eq(now.after,[]);return null;}
  eq(now.after,old.after,'lunge including initial turn');
  eq(now.after.map(s=>s.k),series);
  eq(old.warning,[32701,32713,32716,32726]);eq(now.warning,[...old.warning,32730]);
  const paired=[],weak=[],clipped=[];
  const samples=now.list.filter(s=>s.phase==='night');
  for(const [i,r] of samples.entries()){
    const was=old.list[i];
    eq([r.step,r.label,r.beam],[was.step,was.label,was.beam]);
    if(!windowStep(r.step))eq(r,was,'prior view '+r.label);
    else{
      eq(r.beam,false);
      for(const [e,x] of r.eyes.entries()){
        const prev=was.eyes[e];
        assert(x.signal&&x.strong>0&&x.cells>=12&&x.mean>=16,'warning '+e);
        assert(x.count>0&&x.count>=prev.count*.95,'projection '+e);
        if(r.step===32730)assert(x.strong>prev.strong&&x.box[3]>prev.box[3],'gain '+e);
        else assert(!x.clipped,'loss of earlier outline '+e);
      }
    }
  }
  for(const s of now.after){
    (s.eyes.every(e=>e.signal)?paired:weak).push(s.k);
    if(s.eyes.some(e=>e.clipped))clipped.push(s.k);
  }
  return {paired,weak,clipped,last:samples.at(-1).eyes.map(x=>[x.box,x.strong,x.cells,x.mean,x.clipped])};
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
    for(const [name,step,e,key,val] of [
      ['old warning lost',32726,0,'signal',false],['missing left projection',32730,0,'count',0],
      ['missing right projection',32730,1,'strong',0],['bright torso only',32730,0,'strong',0],
      ['not enough cells',32730,1,'cells',11],['mean below threshold',32730,0,'mean',15.9]
    ]){
      const bad=structuredClone(now);bad.list.find(s=>s.step===step).eyes[e][key]=val;
      rejects(name,()=>viewEvidence(v.mode,bad,was));
    }
    for(const [name,fn] of [
      ['wrong room behind',s=>s.frames[1].image.rgb='x'],['moved eye',s=>s.frames[0].head.pitch++],
      ['late lamp',s=>s.frames[0].torch.on=true],['changed grip',s=>s.frames[2].hide='changed']
    ]){
      const shots=v.shots.slice(),pos=shots.findIndex(s=>s.step===32730);
      shots[pos]=structuredClone(shots[pos]);fn(shots[pos]);
      rejects(name,()=>before({...v,shots},p,old,starts));
    }
  }else{
    rejects('recorder not fixed',()=>before(change(index('work-j11-32'),r=>r.alerts.at(-1).fixedAt=-1),p,old,starts));
    rejects('stale camera',()=>before(change(index('check-next'),r=>r.climate.drawn--),p,old,starts));
  }
  return tests;
}

export async function check(prefix,mode,target,build,ref,starts){
  const dir=prefix+'-'+mode;
  const {v,plan:p,old:raw,part,visit,observations}=load(dir,mode,target);
  const old=raw.v,q=original(mode);eq(raw.plan,p);
  eq(ref.plan,q);eq(q.rows,p.rows);
  const files=inventory(dir,v),net=network(v,build),draw=drawing(v,p),timing=packets(v,p);
  eq(timing.draws,draw.photos);
  const state=before(v,p,old,starts),space=clearance(v),lunge=tail(v,old,state);
  const route=history(v,q,ref),cover=door(v,q),panel=screen(v,q,ref),danger=patrol(v,q);
  const hands=grips(v,p),view=lenses(v),roots=looking(v,q,ref),{line,...travel}=walk(ref,q);
  eq(route.callbacks,state.callbacks);
  const now=await readSamples(v,part),was=await oldSamples(old,raw.get);
  const comparison=viewEvidence(mode,now,was),tests=negative(v,p,old,starts,state,now,was);
  return {mode,visit,observations,prior:raw.visit,tape:p.commands,net,files,card:v.card,version:v.version,
    timing,draw,state,space,lunge,route,cover,panel,danger,hands,view,roots,travel,now,was,comparison,tests};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,game,tree,one,...args]=process.argv.slice(2);eq(args,[]);
  assert(prefix&&game&&tree&&(!one||visits.includes(one)));
  const target={game,tree},build=await candidate(target),results=[],models={};
  try{
    const {api}=await engine(),starts=visits.map(k=>start(k).v.log[0]);
    eq(starts.map(r=>r.gloves).sort(),['blocks','gloves']);
    for(const mode of modes)models[mode]=await play(api,original(mode));
    const choices=alternatives(models);
    for(const mode of one?[one]:visits)results.push(await check(prefix,mode,target,build,models[mode],starts));
    const report={build:build.summary,choices,results,trigger:triggerOnly(models.beam)};
    console.log(JSON.stringify(report));console.log('Verified Statue stride',one??'both',hash(report));
  }finally{build.site.clean();}
}
