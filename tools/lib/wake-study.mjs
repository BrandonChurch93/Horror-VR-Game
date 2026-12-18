// QA 4. No scripted brain, relocations, changed wake times or stage calls.
// node tools/lib/wake-study.mjs GAME NIGHTS --write|--verify FILE
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {setup,draw} from './night-draw.mjs';
import {walker} from './shelter-route.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6),close=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const names=['statue','lamp','listener'];
const points=[[13.95,33.95],[9.05,3.25],[25.85,4.95]];
export const pairs=names.flatMap(w=>[w+'-front',w+'-back']);

export async function site(dir,prior){
  const m=await setup(dir),{nav,rules:r}=m.data;
  const raw=read(prior),ledger=sha(raw);
  eq(ledger,'2623d39594d07f8d665250e4397df7393f78ffeb0d890c2caf5e4d677bb53ca5');
  const book=JSON.parse(raw);
  eq([book.pin,book.seeds],[m.pin,m.seeds]);
  eq([m.hz,m.period,r.dt,r.music,r.stage.wakeStep,r.wakeWait,r.wakeClear,r.wakeTell],[60,15,.25,16,1,20,20,5]);
  eq(nav.creatures.map(c=>c.id),names);
  const seeds=names.map(w=>m.seeds.find(s=>draw(m,s).plan.wakes[0].who===w));
  eq(seeds,[1913,1915,1912]);
  // Read the old observations, not another thirty nights. The ledger's
  // distances are the last synced ones, i.e. those used by opening().
  const delayed=[];
  for(const {seed,route,wakes,end} of book.rows){
    const held=wakes.filter(w=>w.delay);
    eq(held.length,Number(route!=='plant'));
    for(const w of held){
      const {who,due,at,delay,waitTicks,walk,straight,graceUntil}=w;
      eq([who,due,delay,waitTicks,at,graceUntil],
        ['statue',draw(m,seed).plan.wakes.find(x=>x.who===who).due,r.wakeWait,r.wakeWait/r.dt,due+delay,at+r.wakeTell]);
      assert(straight<=walk&&walk<=r.wakeClear);
      const caught=end.reason==='caught'?end.endT:null;
      if(route==='court')eq([end.caughtBy,caught-at],['statue',6.25]);
      else eq([route,caught,end.reason],['office',null,'jobs left broken']);
      delayed.push({route,seed,...w,caught});
    }
  }
  eq([book.rows.length,delayed.length,new Set(delayed.map(q=>q.route+q.seed)).size],[30,20,20]);
  return {...m,ledger,delayed,first:seeds};
}

// Same observer on Node and in the compiled page. onStep is AFTER the
// rules and BEFORE the body reads its next movement command. An 'aware'
// report does not use the first-person camera, and is not a music cue.
export function sample(sounds,told,s){
  const b=s.body.state,n=s.night,c=n.C[n.order[0]],i=c.i;
  const f=v=>+v.toFixed(6);
  return {t:n.t,k:b.steps,player:[f(b.x),f(b.z),f(b.yaw),f(b.pitch),b.phase,n.P.node,n.P.flash],
    rule:[c.awake,c.mode,c.node,...n.posOf(c).map(f),f(c.dP),f(c.eP),c.graceUntil,!!c.lit],
    aware:n.aware[i],done:n.done,events:told.filter(e=>['aware','wake','caught'].includes(e.type)),
    near:sounds.find(a=>a.what==='music').near,
    voices:sounds.filter(a=>['wake','sting','scream','catch hit'].includes(a.what)).map(a=>[a.what,a.who])};
}

// Measure the distance to the unmoved start even on the wake tick. c.dP
// after the callback may already include a stride BY THE CREATURE. Reuse
// the game's graph lengths and the player's projection on a graph edge.
function fromStart(m,n,i){
  const {sim,nav,map}=m.data,{node,hop,px,py}=n.P,k=nav.creatures[i].node;
  // makeWorld stores coordinates as Float32, not the JSON decimals.
  const straight=Math.hypot(px-Math.fround(nav.x[k]),py-Math.fround(nav.y[k])),home=map.creatures[i].wake;
  const via=j=>sim.dist(k,j);
  const path=hop?Math.min(via(node)+hop[2],via(hop[0])+hop[1]-hop[2]):via(node);
  return {node,x:round(px),z:round(py),walk:Math.max(straight,path),straight,
    mapDistance:Math.hypot(px-home.x,py-home.y)};
}
const rounded=({node,x,z,walk,straight,mapDistance})=>({node,x,z,walk:round(walk),
  straight:round(straight),mapDistance:round(mapDistance)});

function observe(m,i,id){
  const w=walker(m,m.first[i]),{s,n,b}=w,{rules:r}=m.data,who=names[i];
  const order=draw(m,s.seed).plan.wakes;
  eq(n.order.map(j=>n.C[j].id),order.map(x=>x.who));
  eq(s.brain,null);
  const trace=[],actual=[],last=new Map(),waits=[0,0,0];
  s.onStep((cues,told,session)=>{
    const a=sample(cues,told,session);
    eq([session===s,a.t,a.k,b.phase,n.P.hidden,n.P.own],[true,trace.length*r.dt,trace.length*m.period,'free',-1,true]);
    close(b.x,n.P.px);close(b.z,n.P.py);
    const due=[],music=[];
    for(const [j,c] of n.C.entries()){
      if(!last.get(j)?.awake){
        const now=fromStart(m,n,j),old=last.get(j),at=a.t;
        const near=old&&old.walk<=r.wakeClear;
        const ready=at>=c.wakeAt;
        const blocked=ready&&near&&at<c.wakeAt+r.wakeWait;
        if(blocked)waits[j]++;
        eq(c.awake,ready&&!blocked);
        if(c.awake){
          eq(c.graceUntil,near?at+r.wakeTell:-1);
          actual.push({who:c.id,due:c.wakeAt,at,delay:at-c.wakeAt,held:waits[j],
            previous:rounded(old),onStep:rounded(now),afterMove:[round(c.dP),round(c.eP)],
            until:c.graceUntil});
          due.push(c.id);
        }else {close(c.dP,now.walk);close(c.eP,now.straight);}
        last.set(j,{...now,awake:c.awake});
      }
      if(c.awake&&a.t<c.graceUntil){
        const k=m.data.nav.creatures[j].node;
        eq([c.node,c.mode],[k,'patrol']);close(c.px,Math.fround(m.data.nav.x[k]));close(c.py,Math.fround(m.data.nav.y[k]));
      }
      if(c.awake&&c.dP<=n.musicR(c))music.push({who:c.id,far:+c.dP.toFixed(2),within:n.musicR(c)});
    }
    eq(told.filter(e=>e.type==='wake').map(e=>e.who),due);
    eq(a.voices.filter(v=>v[0]==='wake').map(v=>v[1]),due);eq(a.near,music);
    trace.push(a);
  });
  function finish(extra){
    const {steps,metres,doors,commands,path,maxGap,checks,inputs}=w.stats();
    eq([maxGap,checks],[0,2*steps]);
    const first=actual[0];eq(first.who,who);
    const got=trace.flatMap(t=>t.events.filter(e=>e.type==='caught').map(e=>({t:t.t,who:e.who})));
    eq(got.length,Number(s.over));
    const caught=got[0]?.t??null;
    if(got.length)eq([got[0].who,n.result.caughtBy,n.result.tCatch],[who,who,caught]);
    const start=predicate=>trace.find(predicate)?.t??null;
    const active=q=>q.near.some(x=>x.who===who);
    const music=start(active),aware=start(q=>q.aware);
    const sting=start(q=>q.voices.some(([k,v])=>k==='sting'&&v===who));
    const sight=trace.flatMap(q=>q.events.filter(v=>v.type==='aware'&&v.who===who).map(v=>[q.t,v.seen]));
    const prior=trace.filter(q=>q.t<caught&&active(q));
    const result={id,who,seed:s.seed,order,steps,metres,doors,path,commands,inputs,
      trace:digest(trace),ticks:trace.length,actual,aware,sight,sting,music,
      caught,ownGap:s.over?caught-first.at:null,anyGap:s.over?caught-actual.at(-1).at:null,
      warning:s.over&&prior.length?caught-prior[0].t:null,lastWarning:prior.at(-1)?.t??null,
      rulesWarning:s.over?n.result.warn:null,end:trace.at(-1).t,...extra};
    return {commands:w.commands,trace,result};
  }
  return {...w,trace,actual,finish};
}

// Match the timed walk in both directions. Only the yaw and corresponding
// body-local sidestep differ. Keep light, pitch and world-space sound equal.
export function meet(m,id){
  const [who,side]=id.split('-'),i=names.indexOf(who),{hz,g,period}=m;
  const {rules:r,nav}=m.data,hold=side==='keep'||side==='release';
  assert(pairs.includes(id)||i===0&&hold);
  const w=observe(m,i,id),{b,s,step,wait,go}=w,k=nav.creatures[i].node;
  const first=r.wakes[0]+r.wakeWait,action=(first+r.wakeTell)*hz;
  const half=18,run=i===2?2*half*r.player.run/hz:0;
  go(g.cell(...points[i]));
  const yaw=Math.atan2(b.x+run-nav.x[k],b.z-(i===2?4.5:nav.y[k]))+(side==='back'?Math.PI:0);
  const pitch=[.085,-.075,-.38][i];
  wait(hz,{turn:[angle(yaw-b.yaw)/hz,(pitch-b.pitch)/hz]});
  assert(b.steps<r.wakes[0]*hz);
  const release=!hold?null:side==='keep'?null:r.wakes[1]+Number(id.split('-')[2].replace('m','-'))*r.dt;
  const last=hold?(r.wakes[1]+4)*hz:(action+5*hz);
  while(b.steps<=last&&!s.over){
    const flashlight=i!==0||b.steps<(hold?(release??Infinity)*hz:action-hz);
    const dash=i===2&&b.steps>=action-half&&b.steps<action+half;
    step(dash?{flashlight,move:[Math.cos(b.yaw),-Math.sin(b.yaw)],pace:'run'}:{flashlight});
  }
  close(b.x,points[i][0]+run);close(b.z,points[i][1]);
  const a=w.finish({side,release,yaw:b.yaw}),v=a.result;
  eq([v.actual[0].at,v.actual[0].until,v.actual[0].held],[first,action/hz,r.wakeWait/r.dt]);
  eq([v.music,v.aware],[first,first]);
  eq(v.caught===null,side==='keep');
  if(v.caught!==null){
    eq(v.lastWarning,v.caught-r.dt);eq(v.steps,v.caught*hz+1);
    eq(v.warning,v.ownGap);assert(v.ownGap>2);
  }
  if(hold){
    eq([v.actual[1].who,v.actual[1].at],['listener',r.wakes[1]]);
    assert(v.actual[1].previous.walk>r.wakeClear);
    if(release!==null)assert(a.trace[release*hz/period].player[6]&&!a.trace[release*hz/period+1].player[6]);
  }
  return a;
}

// Use an unawakened trip to find the command indices of the crossings.
// Then replay exactly the same route from midnight with a different
// stationary wait. No direct body, actor or clock edits.
export function approach(m,i,inbound){
  const w=walker(m,m.first[i]),{g,hz,period,data:{rules:r}}=m;
  const near=g.cell(...points[i]),far=i?g.start:m.faces.H21.near.k;
  const start=inbound?far:near,finish=inbound?near:far;
  const rows=[],c=w.n.C[i];
  w.s.onStep(()=>rows.push({k:w.b.steps,d:c.dP,e:c.eP}));
  if(start!==g.start)w.go(start);
  w.hold();const base=w.b.steps;
  w.go(finish);w.hold();
  assert(!c.awake&&w.b.steps<r.wakes[0]*hz);
  const crossing=rows.find(u=>u.k>=base&&(u.d<=r.wakeClear)===inbound);
  assert(crossing&&crossing.k-base>=period);
  return {commands:w.commands,base,cross:crossing.k};
}
export function travel(m,i,route,style){
  const {period,hz,data:{rules:r}}=m,{base,commands,cross}=route;
  const id=names[i]+'-'+style,w=observe(m,i,id);
  const {wait,step,b,actual,s}=w;
  const due=r.wakes[0]*hz;
  for(const q of commands.slice(0,base))step(q);
  // hold() ends one body command after the callback. Preserve that
  // phase, or the comparison would be off by one 60 Hz body input.
  const start=style==='depart'?due+2*hz+base%period:style==='enter'||style==='exit'?due-(cross-base):base;
  eq((start-base)%period,0);
  wait(start-base);
  const end=style==='clear'?base:style==='bend'?cross-period+Number(i===0):style==='inside'?cross:commands.length;
  for(let k=base;k<end&&!s.over&&!actual.length;k++)step(commands[k]);
  const latest=due+r.wakeWait*hz;
  while(!actual.length&&b.steps<=latest)step();
  // Keep at least the entire two-second test interval, including its
  // boundary. A survival here is not a claim about the rest of the night.
  while(!s.over&&b.steps<(actual[0].at+2+r.dt)*hz+1)step();
  const a=w.finish({style,moveAt:start/hz}),u=actual[0],lim=r.wakeClear;
  const cold=u.previous.walk>lim,now=u.onStep.walk>lim;
  if(style==='clear')assert(cold&&now&&u.onStep.straight>lim&&u.delay===0);
  if(style==='bend')assert(cold&&now&&u.onStep.straight<lim&&u.delay===0);
  if(style==='enter')assert(cold&&!now&&u.delay===0&&u.until===-1);
  if(style==='inside')assert(!cold&&!now&&u.delay===r.wakeWait&&u.until===u.at+r.wakeTell);
  if(style==='exit'||style==='depart'){
    assert(cold&&now&&u.delay>0&&u.delay<r.wakeWait);
    eq(u.at,(start+cross-base+period)/hz);
  }
  return a.result;
}

export function study(m){
  const rows=[];
  for(const [i,who] of names.entries()){
    const incoming=approach(m,i,true),outgoing=approach(m,i,false);
    for(const key of ['clear','bend','enter','inside','exit','depart']){
      const v=travel(m,i,['exit','depart'].includes(key)?outgoing:incoming,key);
      rows.push(v);
    }
    const [front,back]=['front','back'].map(x=>meet(m,who+'-'+x));
    const track=a=>a.trace.map(({t,player,rule,near,events,voices})=>
      [t,player.slice(0,2),player.slice(3),rule,near,events,voices]);
    const x=track(front),y=track(back);
    eq(x.length,y.length);
    for(const [j,v] of x.entries())eq(v,y[j]);
    // Compare the raw radians, not quantized rows from the shared trace.
    close(Math.abs(angle(front.result.yaw-back.result.yaw)),Math.PI);
    rows.push(front.result,back.result);
  }
  for(const key of ['keep','release-m6','release-m5','release-0','release-2','release-3']){
    rows.push(meet(m,'statue-'+key).result);
  }
  const counts={routes:rows.length,inputs:rows.reduce((a,v)=>a+v.steps,0),ticks:rows.reduce((a,v)=>a+v.ticks,0),
    wakes:rows.reduce((a,v)=>a+v.actual.length,0),catches:rows.filter(v=>v.caught!==null).length,
    nearByPrior:rows.flatMap(v=>v.actual).filter(q=>q.previous.walk<=m.data.rules.wakeClear).length,
    nearAtWake:rows.flatMap(v=>v.actual).filter(q=>q.onStep.walk<=m.data.rules.wakeClear).length,
    ownUnder:rows.filter(v=>v.ownGap!==null&&v.ownGap<2).map(v=>v.id),
    anyUnder:rows.filter(v=>v.anyGap!==null&&v.anyGap<2).map(v=>v.id),
    onBoundary:rows.filter(v=>v.anyGap===2).map(v=>v.id)};
  eq(new Set(rows.map(v=>v.id)).size,counts.routes);
  return {pin:m.pin,ledger:m.ledger,delayed:m.delayed,counts,rows};
}

if(import.meta.url===pathToFileURL(resolve(process.argv[1]??'.')).href){
  const [dir,prior,op,out]=process.argv.slice(2);
  eq(dirname(resolve(out)),resolve('out/work'));assert(['--write','--verify'].includes(op));
  const m=await site(dir,prior),data=study(m),raw=Buffer.from(JSON.stringify(data)+'\n');
  m.pkg.site.clean();
  if(op==='--write'){
    const {bavail,bsize}=statfsSync('.');
    assert(bavail*bsize>2101248*1024+raw.length+4096);write(out,raw,{flag:'wx'});
  }
  assert(read(out).equals(raw),'different study');
  console.log('baseline',data.ledger,data.delayed.length,'delays');
  for(const r of data.rows){
    const u=r.actual[0];
    console.log(r.id,u.at,u.previous.walk,u.onStep.walk,u.onStep.straight,u.until,r.music,r.caught,r.ownGap,r.anyGap);
  }
  console.log(JSON.stringify(data.counts),raw.length,sha(raw));
}
