// node tools/lib/shelter-walk.mjs BUILT_CHECKOUT [--report NEW.json]
// 23 distinct walks per seed. The night decides which ones are shut.
// Vary the input's phase within the rules interval; the use pulse is not
// sampled by the rules until the next callback. Never use a placement.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {museum,seeds,walker} from './shelter-route.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual,close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
const range=x=>[Math.min(...x),Math.max(...x)];
const sum=x=>x.reduce((a,b)=>a+b,0);
const unique=x=>[...new Set(x)].sort((a,b)=>a-b);

export function approach(m,seed,code){
  const w=walker(m,seed),{n,b,aim,step,wait}=w;
  const h=aim(code),f=m.faces[code],far=b.steps;
  assert(f.far.distance>m.data.rules.hand.use);
  aim(code,true);
  step({flashlight:false});wait(m.period);
  eq([b.phase,n.P.hidden,n.P.flash,n.P.tablet,b.focus?.i,b.focus?.kind],
    ['free',-1,false,false,h.i,'hide']);
  assert(f.near.distance<m.data.rules.hand.use);
  return {w,h,f,far};
}
export function trial(m,seed,code,phase){
  const {period:tick,hz,entry,exit}=m,{w,h,f,far}=approach(m,seed,code);
  const {n,b,step,wait,go,changes,sounds,s,away}=w,p=n.P;
  const open=!!n.hideOpen[h.i],prompt=b.prompt;
  const shut=w.body.hides.filter(q=>!n.hideOpen[q.i]).map(q=>q.code);
  const signal=()=>{
    wait((phase-b.steps%tick+tick)%tick);
    assert(b.steps%tick===phase);
    step({use:true});return b.steps;
  };
  const accepted=k=>Math.ceil(k/tick)*tick+1;
  const pressed=signal(),until=accepted(pressed);
  const action={code,seed,kind:h.kind,open,far,near:f.near.distance,pressed,prompt};
  if(open){
    assert(prompt.includes('hide in here'));
    wait(until-1-b.steps);eq([b.phase,p.hidden],['free',-1]);
    step();eq([b.phase,b.hidden,p.hidden,p.hideIdx],['entering',h.i,-1,h.i]);
    const pos=[...f.near.point],origin=[h.x,h.z],wayOut=[h.ex,h.ez];
    const interpolate=([a,c],[x,z],t)=>{
      close(b.x,a+(x-a)*t);close(b.z,c+(z-c)*t);
    };
    // The body can arrive early; the rules still say it is getting in.
    let arrived;
    for(let i=1;i<=entry;i++){
      if(i!==1)step();
      assert(p.hidden===-1&&p.entering>0&&b.phase==='entering');
      interpolate(pos,origin,Math.min(1,i/hz/m.data.rules.player.hideEnter));
      if(away(h.x,h.z)<1e-8&&!arrived)arrived=b.steps;
    }
    const lastExposed=n.t;step();
    const hidden=b.steps,cue=n.sounds.filter(v=>v.byPlayer&&v.hide===h.i);
    eq([b.phase,p.hidden,b.hidden,p.node,hidden-until,p.flash,p.tablet],
      ['hidden',h.i,h.i,h.node,entry,false,false]);
    eq(cue.length,1);eq([cue[0].r,cue[0].loud,cue[0].node],
      [f.noisy?m.data.rules.noise.hideEntry:m.data.rules.listener.hearSneak,false,h.node]);
    eq(sounds,[[hidden-1,n.t,{what:'in hiding',spot:code,noisy:f.noisy}]]);
    assert(b.prompt.includes('get out'));close(n.t-lastExposed,m.data.rules.dt);
    for(let i=0;i<hz;i++){
      step({move:[0,1],pace:'run'});close(away(h.x,h.z),0);
      eq([b.phase,b.pace,p.hidden],['hidden','still',h.i]);
    }
    close(b.eye,h.eye);
    const release=signal(),leaving=accepted(release);
    wait(leaving-b.steps-1);eq(b.phase,'hidden');
    for(let i=1;i<=exit;i++){
      step();
      eq([p.hidden,b.phase,b.hidden],[h.i,'exiting',h.i]);
      interpolate(origin,wayOut,i/exit);
    }
    close(away(...wayOut),0);step();
    const free=b.steps;
    eq([b.phase,b.hidden,p.hidden,free-leaving],['free',-1,-1,exit]);
    close(away(...wayOut),0);assert(w.body.ok(...wayOut));
    eq(sounds[1],[free-1,n.t,{what:'out of hiding'}]);
    eq(changes.map(c=>c.slice(0,3)),[[until,'entering',-1],[hidden,'hidden',h.i],
      [leaving,'exiting',h.i],[free,'free',-1]]);
    Object.assign(action,{until,arrived,hidden,release,leaving,free,radius:cue[0].r,
      hiddenTime:changes[1][3],lastExposed,eye:h.eye});
  }else{
    eq(prompt,h.name+': '+h.shut);eq(b.said,prompt+'.');
    wait(entry+tick);
    eq([changes,n.P.hidden,b.phase,b.saidAbout,sounds],[[],-1,'free','shut spot',[]]);
    close(away(...f.near.point),0);action.refusal=b.said;
  }
  // The last exit step may be on a boundary; walk away using the same
  // free-grid controller as on approach, without relocating the feet.
  const prev=[b.x,b.z];go(f.far.k,'walk');wait(tick);
  assert(away(...prev)>.1&&away(h.ex,h.ez)>m.data.rules.hand.use);
  assert(b.focus?.kind!=='hide'&&b.phase==='free'&&n.P.hidden===-1&&p.entering<=0&&p.exiting<=0);
  eq(s.inputs.filter(i=>i.hide>=0).map(i=>i.hide),open?[h.i]:[]);
  eq(s.inputs.filter(i=>i.leave).length,+open);eq(sounds.length,open?2:0);
  assert(!s.over&&!n.C.some(c=>c.awake)&&!n.jobs.length&&n.P.own);
  eq(s.story.filter(e=>e.type==='hide'||e.type==='unhide').map(e=>e.type),open?['hide','unhide']:[]);
  close(p.hx,b.x);close(p.hy,b.z);
  return {shut,action:{...action,walkedClear:away(...prev),endTime:n.t,changes,sounds,...w.stats()}};
}

export function validate(m,nights,rows){
  const {faces,period,entry,exit}=m,keys=Object.keys(faces);
  eq(nights.map(o=>o.seed),seeds);eq(rows.length,keys.length*seeds.length);
  const fixed=keys.filter(k=>faces[k].group==='keep');
  eq(fixed.length,8);
  const groups=['p1','p2','p3','p4','p5','p6','opt'];
  eq(groups.map(g=>keys.filter(k=>faces[k].group===g).length),[2,2,2,2,2,2,3]);
  for(const n of nights){
    const visits=rows.filter(r=>r.seed===n.seed);
    eq(visits.map(r=>r.code),keys);
    eq(visits.filter(r=>!r.open).map(r=>r.code),n.shut);
    eq(n.shut.map(k=>faces[k].group).sort(),groups.slice().sort());
  }
  const open=rows.filter(v=>v.open),shut=rows.filter(v=>!v.open);
  eq([open.length,shut.length],[64,28]);
  eq(keys.filter(k=>open.some(r=>r.code===k)),keys);
  eq(keys.filter(k=>!shut.some(r=>r.code===k)),fixed);
  for(const row of rows){
    const f=faces[row.code];
    assert(row.far<row.pressed&&row.walkedClear>.1&&row.maxGap<1e-8);
    // Two floor checks per free step. Inside a locker the eye and feet
    // follow the entry path, not walkable tiles. A short approach can
    // spend more time in cover than on the floor.
    const inCover=row.open?row.free-row.until:0;
    eq(row.checks,2*(row.steps-inCover),row.code+' free steps');
    assert(row.checks>0&&row.endTime<m.data.rules.wakes[0],row.code+' end '+row.endTime);
    eq(row.rules,Math.ceil(row.steps/period));
    eq(row.prompt.includes(f.name),true);
    if(row.open){
      eq([row.hidden-row.until,row.free-row.leaving,row.eye,row.arrived-row.until+1],
        [entry,exit,f.eye,Math.round(m.data.rules.player.hideEnter*m.hz)]);
      assert(row.arrived<row.hidden&&row.release-row.hidden>=m.hz);
      eq(row.changes.map(q=>q[1]),['entering','hidden','exiting','free']);
      eq(row.sounds.map(q=>q[2].what),['in hiding','out of hiding']);
      eq(row.sounds[0][2].spot,row.code);
    }else eq([row.changes,row.sounds,row.refusal],[[],[],f.name+': '+f.reason+'.']);
  }
  const lag=unique(open.map(v=>v.until-v.pressed));
  eq(lag,Array.from({length:period},(_,i)=>i+1));
  return {fixed,mayClose:keys.filter(k=>!fixed.includes(k)),trips:rows.length,entered:open.length,
    refused:shut.length,entry,exit,lag,pressToHidden:range(open.map(v=>v.hidden-v.pressed)),
    releaseToFree:range(open.map(v=>v.free-v.release)),moveToSafety:range(open.map(v=>v.hidden-v.arrived)),
    radii:unique(open.map(v=>v.radius)),noisy:open.filter(v=>faces[v.code].noisy).length,
    eye:range(open.map(r=>r.eye)),last:Math.max(...rows.map(r=>r.endTime)),
    walkedClear:range(rows.map(r=>r.walkedClear)),steps:sum(rows.map(r=>r.steps)),
    rules:sum(rows.map(r=>r.rules)),checks:sum(rows.map(r=>r.checks)),
    crossings:sum(rows.map(r=>r.doors.length)),maxGap:Math.max(...rows.map(r=>r.maxGap)),
    metres:+sum(rows.map(r=>r.metres)).toFixed(5),rows:digest(rows)};
}
export function run(m){
  const nights=[],rows=[];let index=0;
  for(const seed of seeds){
    let blocked;
    for(const code of Object.keys(m.faces)){
      const {shut,action}=trial(m,seed,code,index%m.period);
      if(action.open)index++;
      if(!blocked)blocked=shut;else eq(blocked,shut);
      rows.push(action);
    }
    nights.push({seed,shut:blocked});
  }
  return {pin:m.pin,faces:m.faces,nights,rows,summary:validate(m,nights,rows)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,opt,file,...tail]=process.argv.slice(2);
  assert(!tail.length&&(opt===undefined||(opt==='--report'&&file)));
  const m=await museum(dir),report=run(m);
  m.pkg.site.clean();
  console.log(JSON.stringify(report.nights));console.log(JSON.stringify(report.summary));
  if(file)writeFileSync(file,JSON.stringify(report)+'\n',{flag:'wx'});
}
