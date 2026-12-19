// Lead 951. A legal pose in the synthetic carry test need not be
// reachable holding that prop. Replay the losses from the guard's desk.
// Do not use body.put, suppress a wake, replace rules or shift the target.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {releaseLab} from './throw-contact.mjs';
import {packed,carried} from './comfort-release.mjs';
import {wide,possible,predict} from './throw-release-loss.mjs';
import {sha,digest} from './locker-night.mjs';
import {player,foot} from './noise-route.mjs';
import {near,wrap,distance} from './xr-shelter-stick.mjs';
import {offset,forward,scale,add} from './throw-line.mjs';

const eq=assert.deepEqual,xyz=(a,b)=>near(distance(a,b),0,1e-8);
const stand='by a wall',turn='turning',both='walking, turning and looking up at once';
const buttons={move:[0,0],turn:[0,0],pace:'walk',flashlight:true,tablet:false,cam:-1,use:false,keep:true};
const rounds=(x)=>+x.toFixed(2);
export function playTo(lab,r,on,seed=1){
  const {m}=lab,{hz,period,g,data:{rules}}=m;
  const {code,name,from,to}=r;
  const a=lab.routes.get(code),{f}=a,t=player(m,f,seed,true);
  const {b,o,s}=t;
  assert([turn,both,stand].includes(name));
  const loud=[];
  s.onStep(()=>{for(const v of t.n.sounds)if(v.loud&&!v.self)loud.push({time:t.n.t,v});});
  t.reach(a);
  const start=b.steps,points={};
  eq([b.offer,t.body.takeable(),b.holding],[f.i,f.i,-1]);
  const remember=()=>{points[b.steps]=[...foot(o),o.air,o.broken,o.moved,b.holding];};
  function step(extra={},walk=true){
    t.step({...buttons,...extra},walk);
    assert(t.body.ok(b.x,b.z));remember();
  }
  for(let i=0;i<period;i++)step(a.action[i]);
  eq([b.holding,o.air,o.broken,o.moved],[f.i,false,false,true]);
  const face=yaw=>{
    const d=wrap(yaw-b.yaw)/period,p=-b.pitch/period;
    for(let k=0;k<period;k++)step({turn:[d,p]});
    near(wrap(b.yaw-yaw),0);near(b.pitch,0);
  };
  face(0);
  const cell=g.cell(...from),corners=m.route(a.p.k,cell);
  eq(g.centre(cell),from);
  let metres=0;
  for(const c of corners){
    const [x,z]=g.centre(c),dx=x-b.x,dz=z-b.z,d=Math.hypot(dx,dz);
    const v=rules.player.sneak/hz,n=Math.ceil(d/v-1e-7);
    assert(d>0&&Math.min(Math.abs(dx),Math.abs(dz))<1e-8);
    const move=[dx/(n*v),-dz/(n*v)];
    for(let j=0;j<n;j++)step({move,pace:'sneak'});
    xyz([b.x,b.z],[x,z]);metres+=d;
  }
  xyz([b.x,b.z],from);
  face(Math.atan2(from[0]-to[0],from[1]-to[1]));
  const aim=b.steps;
  // Preserve precisely the final sequence used by the synthetic case.
  // A few more idle steps before it allow the real mouse to take over.
  for(let i=0;i<period;i++)step();
  const last=name===turn?{turn:[.07,0]}:name===both?{turn:[-.05,.02],move:[0,1]}:{};
  for(let k=0;k<(name===stand?3:15);k++)step(last,false);
  eq([b.holding,o.air,o.broken,t.events.length,loud.length],[f.i,false,false,0,0]);
  const held=b.steps,release=held+1,previous=foot(o);
  step({...last,throw:on},false);
  const pose=[b.x,b.z,b.yaw,b.pitch,b.eye],first=foot(o);
  const kept=offset(b,b.yaw,[-.25,b.eye-.45,-.4]);
  const dir=forward(b.yaw,0,Math.sin(b.pitch),-Math.cos(b.pitch));
  const original=add([b.x,b.eye-.15,b.z],scale([dir[0],0,dir[2]],.3));
  const old=lab.identity.game===packed.game;
  const origin=old?original:kept;
  if(name===stand)xyz(previous,kept);
  const arc=predict(origin,b.yaw,b.pitch),landing=held+arc.path.length;
  const hit=Math.ceil(landing/period)*period+1,end=hit+2*period;
  xyz(first,on?arc.path[0]:kept);
  function check(){
    const k=b.steps,landed=on&&k>=landing;
    const p=on?arc.path[Math.min(k-release,arc.path.length-1)]:kept;
    eq([b.holding,o.air,o.broken,o.moved],[on?-1:f.i,on&&!landed,landed&&f.kind==='shatter',true]);
    xyz(foot(o),p);
  }
  check();
  for(let k=release+1;k<=end;k++){
    // Only the pitch changes after the first nine samples. Look down
    // in both runs to keep the same patch of floor in frame.
    step(k>=release+9&&k<release+27?{turn:[0,(-1.23-pose[3])/18]}:{});
    check();
  }
  const thrown=s.inputs.flatMap((q,j)=>q.throws.map(v=>({j,...v})));
  eq(thrown.length,+on);
  const endPoint=foot(o);
  if(on){
    eq(thrown[0],{j:(hit-1)/period,i:f.i,x:endPoint[0],y:endPoint[2]});
    xyz(endPoint,arc.last);
  }
  const eligible=possible(arc.last),sounds=on&&eligible.visible!==null;
  const x=rounds(arc.last[0]),z=rounds(arc.last[2]),due=(hit-1)/hz;
  const cue={what:'landed',thing:f.code,kind:f.kind,name:f.what,x,z};
  eq(t.events,sounds?[{t:due,cue}]:[]);
  eq(loud.length,+sounds);
  if(sounds){
    const {v,time}=loud[0];
    eq([time,v.what,v.byPlayer,v.r],[due,'thrown',false,f.radius]);
    assert(Number.isInteger(v.node)&&v.node>=0&&v.node<m.data.nav.N);
  }
  const story=s.story.filter(e=>e.type==='thrown');
  eq(story.map(e=>[e.what,e.x,e.y]),sounds?[[code,x,z]]:[]);
  const marks={start,aim,held,release,landing,hit,end};
  const row={code,mark:release,event:{object:cue,loud:loud[0]?.v??null}};
  const snap={seed,code,name,metres:a.metres+metres,marks,pose,previous,kept,original,origin,
    first,stop:arc.stop,eligible,endPoint,thrown,heard:loud,events:t.events,broken:o.broken,
    commands:digest(t.commands),toRelease:digest(t.commands.slice(0,release)),trace:digest(t.trace),rules:digest(s.inputs)};
  return {snap,t,marks,f,points,row,eligible,sounds};
}

function twin(lab,expected,additional=false){
  const a=playTo(lab,expected,true),b=playTo(lab,expected,false);
  const u=a.snap,v=b.snap;
  eq([u.pose,u.marks,u.kept,u.previous,u.origin],[v.pose,v.marks,v.kept,v.previous,v.origin]);
  eq(a.t.commands,b.t.commands.map((p,j)=>j===u.marks.held?{...p,throw:true}:p));
  eq(a.t.s.inputs.map(q=>({...q,throws:[]})),b.t.s.inputs);
  if(additional){
    const [x,z]=expected.from;
    eq([u.code,u.name,u.broken,v.broken,v.events.length,v.thrown.length],['N3',stand,true,false,0,0]);
    xyz(u.kept,[x+.4,1.17,z-.25]);xyz(u.original,[x+.3,1.47,z]);
    near(wrap(u.pose[2]+Math.PI/2),0);near(u.pose[3],0);
    // Cover each half of the carry segment with its closed rectangle.
    // A single box includes a cabinet corner the diagonal never reaches.
    const {nav,sight}=lab.m.data;
    const px=t=>u.pose[0]+(u.kept[0]-u.pose[0])*t,pz=t=>u.pose[1]+(u.kept[2]-u.pose[1])*t;
    for(const t of [0,.5]){
      assert(px(t)<px(t+.5)&&pz(t)>pz(t+.5));
      for(let j=Math.floor(pz(t+.5)/nav.res);j<=Math.floor(pz(t)/nav.res);j++)
        for(let i=Math.floor(px(t)/nav.res);i<=Math.floor(px(t+.5)/nav.res);i++)
          eq(sight[j*nav.NX+i],0);
    }
  }else{
    xyz(u.kept,expected.kept);xyz(u.original,expected.oldLaunch);
    xyz(u.first,expected.afterOneStep);xyz(u.endPoint,expected.end);
    eq([u.broken,u.events.length,v.events.length,v.thrown.length],[expected.broken,expected.told.length,0,0]);
    for(const k of ['yaw','pitch'])near(wrap(a.snap.pose[k==='yaw'?2:3]-expected[k]),0);
  }
  return {on:u,off:v};
}

// Neither change the original 21 results nor label all 21 real walks.
// The flood starts at the desk. Pace is below one cell per tick, the body
// checks X then Z, and each legal footprint includes its centre cell.
function classify(lab,control,selected){
  const {m:{g,data:{free,nav,rules},hz}}=lab;
  assert(2*rules.hand.body<nav.res);
  for(const pace of ['walk','run','sneak'])assert(rules.player[pace]/hz<nav.res);
  const live=[],isolated=[];
  for(const i of selected){
    const {from}=control.cases[i],cell=g.cell(...from);
    eq(g.centre(cell),from);eq(free[cell],1);
    if(g.parent[cell]>=0){live.push(i);continue;}
    const island=g.summary.pockets.find(q=>q.includes(cell));
    eq(island,[2470,2471]);
    for(const k of island)for(const d of g.along)eq(free[k+d],Number(island.includes(k+d)));
    isolated.push({i,cell,from,island});
  }
  eq(isolated.map(v=>v.i),selected.filter(n=>[520,521,527].includes(n)));
  eq([...live,...isolated.map(r=>r.i)].sort((a,b)=>a-b),selected);
  return {grid:g.summary.grid,live,isolated};
}

// Same angle as 520 in the next connected run of free squares to its
// east. Include each square of the run, not just a convenient outcome.
function dock(lab,control){
  const {from,to,name,code}=control.cases[520],{g,data:{nav,free}}=lab.m;
  eq([code,name,to[0]-from[0],to[1]-from[1]],['N3',stand,3,0]);
  const first=g.cell(...from),limit=(1+Math.floor(first/nav.NX))*nav.NX;
  let k=first;
  while(k<limit&&g.parent[k]<0)k++;
  const cases=[];
  while(k<limit&&free[k]){
    assert(g.parent[k]>=0);
    const at=g.centre(k);
    cases.push({code,name,from:at,to:[at[0]+3,at[1]],cell:k++});
  }
  eq(cases.map(q=>q.cell),[2494,2495,2496,2497,2498]);
  return cases;
}

// Prediction only. Split the lowering, extra reach and lateral offset
// without ever changing a replay. The endpoints must agree with both
// real, unmodified sessions before comparing any mixed coordinates.
function components(a,b){
  const {original,kept,pose}=a;
  near(wrap(pose[2]+Math.PI/2),0);near(pose[3],0);
  xyz(kept,add(original,[.1,-.3,-.25]));
  const tests=Array.from({length:8},(_,mask)=>{
    const p=original.map((x,i)=>mask&(1<<i)?kept[i]:x);
    const arc=predict(p,pose[2],pose[3]),v=possible(arc.last);
    return {mask,from:p,stop:arc.stop,end:arc.last,sound:v.visible!==null};
  });
  for(const [index,q] of [[0,a],[7,b]]){
    xyz(tests[index].end,q.endPoint);
    eq(tests[index].sound,!!q.events.length);
  }
  return tests;
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [base,trial,oldRaw,newRaw,loss,out,mode,...ids]=process.argv.slice(2);
  assert(['--test','--make','--read','--strict'].includes(mode));
  const old=wide(oldRaw,true),fresh=wide(newRaw,false),delta=JSON.parse(read(loss));
  eq([old.hash,fresh.hash],[delta.base,delta.trial]);
  const sel=delta.affected.map(v=>v.i);eq(sel,delta.changes.missing.new);
  const selected=ids.length?ids.map(Number):sel;
  assert(selected.length&&selected.every(i=>sel.includes(i))&&new Set(selected).size===selected.length);
  if(mode!=='--test')eq(selected,sel);
  const report={loss:sha(read(loss)),rows:[],dock:[]};
  for(const [label,dir,control,pin] of [['base',base,old,packed],['trial',trial,fresh,carried]]){
    const lab=await releaseLab(dir);
    try{
      eq(lab.identity.game,pin.game);report[label]=lab.identity;
      const membership=classify(lab,control,selected);
      const more=mode==='--test'?[]:dock(lab,control);
      if(label==='base'){
        report.membership=membership;report.rows=membership.live.map(i=>({i}));
        report.dock=more.map(action=>({action}));
      }else{
        eq(membership,report.membership);eq(more,report.dock.map(v=>v.action));
      }
      console.log(label,'not walked',JSON.stringify(membership.isolated));
      for(const row of report.rows){
        const r=twin(lab,control.cases[row.i]);row[label]=r;
        const {on}=r;
        console.log(label,row.i,on.code,'walk',on.metres.toFixed(2),'release',on.marks.release,
          'landing',on.marks.landing,'body',on.thrown.length,'events',on.events.length,'rule',on.heard.length);
      }
      for(const row of report.dock){
        const r=twin(lab,row.action,true);row[label]=r;
        console.log(label,'extra',row.action.cell,r.on.endPoint,'events',r.on.events.length);
      }
    }finally{await lab.close();}
  }
  for(const row of [...report.rows,...report.dock]){
    const {i,base:a,trial:b}=row;
    for(const arm of ['on','off'])for(const key of ['commands','toRelease','pose','previous','marks','kept','metres']){
      if(key==='marks'){
        for(const m of ['start','aim','held','release'])eq(a[arm].marks[m],b[arm].marks[m]);
      }else if(key==='commands'){
        // Different landing times can move the end of the observation.
        if(a[arm].marks.end===b[arm].marks.end)eq(a[arm][key],b[arm][key]);
      }else eq(a[arm][key],b[arm][key]);
    }
    eq([a.on.thrown.length,b.on.thrown.length,a.on.events.length,b.on.events.length],[1,1,1,0],String(i??row.action.cell));
    if(row.action)row.components=components(a.on,b.on);
  }
  if(mode!=='--test')eq([report.rows.length,report.membership.isolated.length,report.dock.length],[18,3,5]);
  if(mode!=='--test'){
    // The original isolated fixture is a prediction control only.
    // Do not include it in the walked rows, and keep its two measured
    // endpoints separate from the other six, counterfactual starts.
    const source=old.cases[520],other=fresh.cases[520];
    const v=q=>({endPoint:q.end,events:q.told});
    const pose=[...source.from,source.yaw,source.pitch,source.eye];
    const split=components({...v(source),pose,original:source.oldLaunch,kept:source.kept},v(other));
    report.isolated520={pose,components:split};
    for(const [name,series] of [['isolated520',split],...report.dock.map(c=>[c.action.cell,c.components])]){
      console.log('Predicted',name,'mask / stop / visible',JSON.stringify(series.map(q=>[q.mask,q.stop,q.sound])));
    }
  }
  const data=Buffer.from(JSON.stringify(report)+'\n');
  if(mode==='--make')write(out,data,{flag:'wx'});
  if(mode!=='--test')assert(read(out).equals(data));
  console.log('Walked losses SHA-256',sha(data));
  if(mode==='--strict'){
    console.log('REFUSE walked losses',report.rows.length,'isolated',report.membership.isolated.length,'extra',report.dock.length);
    process.exitCode=2;
  }
}
