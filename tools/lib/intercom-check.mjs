// R718. From title to H2, the PA alert and two exits fifteen seconds
// apart. Match all rules callbacks to a fresh controller replay. The
// Statue sees BEFORE moving; the contact test uses the NEW distances.
// AMBER=out/work/amber561 node tools/lib/intercom-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,dt,map,rules,sim,world} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {loadingBay} from './trolley-pass-play.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {contact,delay,alert} from './intercom-route.mjs';
import {order,schedule,ages,isolate,plans,shared} from './intercom-live.mjs';
import {ledger,tablet,hand} from './intercom-job.mjs';
import {open} from './intercom-run.mjs';
const eq=assert.deepStrictEqual,h=map.hides[1],round=x=>+x.toFixed(6);
const wake=rules.wakes[0]+rules.wakeWait,second=rules.wakes[1];
const awake=t=>t>=second?['statue','lamp']:t>=wake?['lamp']:[];
const near=(x,y,id,limit=2**-37)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=limit,id+': '+x+' vs '+y);
const place=node=>world.nav.rooms[world.ROOM[node]].id;
eq([hz,per,dt,wake,second,h.code,rules.statue.seeDark,rules.statue.seeLit,rules.catchR],
   [60,15,.25,50,270,'H2',8,30,1]);

function witnesses(v,ref){
  eq(v.beats.length,ref.beats.length);
  const frames=[];
  for(const [i,{witness:w}] of v.beats.entries()){
    const t=i*dt,r=ref.beats[i],id=v.mode+' after move at '+t;
    eq([w.t,w.open,w.other,w.cast.length,w.tablet,w.flash],[t,1,0,3,r.tablet,r.flash],id);
    for(const [j,c] of w.cast.entries()){
      const {fromCover,at,direct,path,...state}=r.actors[j],{at:pos,direct:e,path:d,...flags}=c;
      eq(flags,state,id);
      for(const k of [0,1])near(pos[k],at[k],id+' position');
      near(Math.hypot(pos[0]-h.x,pos[1]-h.y),fromCover,id+' from H2');
      near(e,direct,id+' direct');near(d,path,id+' walk');
    }
    const c=w.cast[0];
    eq([w.at,w.mode,w.node,w.sees,w.knows,w.hide,w.heard,w.dist,w.direct],
       [c.at,c.mode,c.node,c.sees,c.knows,c.heardHide,c.heard,c.path,c.direct],id);
    frames.push([t,w.cast,w.guardNode,w.hidden,w.entering,w.exit,w.lit,w.freeze]);
  }
  return hash(frames);
}

// Do not use the player's view of the figure as the monster's sight
// rule. Before the run the guard is hidden; after it the torch points
// at the west wall. Test both the clear and blocked rays on the run.
export function pursuit(v,p){
  const rows=[],samples=[],rooms=[],spans=[],contacts=[],changes=[];
  for(const [i,b] of v.beats.entries()){
    const {witness:w,step:k}=b,t=w.t;
    if(t<second)continue;
    if(changes.at(-1)?.[1]!==w.mode)changes.push([t,w.mode]);
    const prev=v.beats[i-1].witness,room=place(w.guardNode),id=p.mode+' sight '+t;
    const {flash,tablet,x,y}=b.input;
    const moon=world.MOON[w.guardNode]===1,lit=moon||flash||tablet;
    eq([w.lit,w.knows,w.flash,w.tablet],[lit,-1,flash,tablet],id);
    if(k<p.labels.rise){
      eq(w.sees,false,id);
      if(k>=alert&&k<p.labels.push)eq([w.hidden,b.phase],[1,'hidden'],id+' cover');
      continue;
    }
    eq([w.hidden,b.phase],[-1,'free'],id);
    near(Math.hypot(x-w.guard[0],y-w.guard[1]),0,id+' position');
    const dx=prev.at[0]-x,dz=prev.at[1]-y,air=Math.hypot(dx,dz);
    const radius=lit?rules.statue.seeLit:rules.statue.seeDark;
    const los=sim.los(prev.node,w.guardNode),sees=air<=radius&&los;
    // No room switch or strobe on this route. At the cupboard the
    // Statue must be outside the hand cone or its effective range.
    if(flash&&air<=rules.flash.range){
      const {fx,fy,fup}=b.input,along=(dx*fx+dz*fy)/Math.hypot(fx,fy);
      // Maximize over possible vertical offsets. This is an upper
      // bound, independent of wall occlusion or the actor's height.
      const bound=Math.hypot(Math.max(0,along/air),fup)/Math.hypot(1,fup);
      assert(bound<Math.cos(rules.flash.half*Math.PI/180),id+' beam test');
    }
    eq([w.sees,w.freeze],[sees,false],id);
    near(w.direct,Math.hypot(w.at[0]-x,w.at[1]-y),id+' post-move');
    const caught=sees&&w.direct<=rules.catchR&&w.dist<=rules.catchR+1.2;
    eq(b.events.some(e=>e.type==='caught'),caught,id+' contact');
    if(caught)contacts.push(t);
    if(rooms.at(-1)?.[1]!==room)rooms.push([t,room]);
    if(sees){
      if(spans.at(-1)?.[1]===t-dt)spans.at(-1)[1]=t;
      else spans.push([t,t]);
    }
    const row=[k,t,room,round(air),radius,los,sees,w.mode,round(w.direct),round(w.dist),caught];
    rows.push(row);
    if(k>=contact-1-(p.caught?0:-delay)-3*per&&k<=contact-1+(p.caught?0:delay))samples.push(row);
  }
  eq([spans,contacts],p.caught?[[[288.25,288.75]],[288.75]]:[[],[]]);
  eq(samples.length,4);
  return {count:rows.length,spans,rooms,changes,samples,contacts,trace:hash(rows)};
}

// Measure the distance traveled along stick movement, not the straight
// line from the edge to the cupboard. Hiding transitions are separate.
function floor({steps,plan:p}){
  const doors=['D1','D10','D15'].map(code=>map.doors.find(d=>d.code===code));
  const boundaries=[];
  let distance=0,peak=0,running=0;
  for(let i=p.labels.rise;i<steps.length;i++){
    const [x,z,,,pace,phase]=steps[i],[u,v]=steps[i-1],d=Math.hypot(x-u,z-v);
    eq(phase,'free');assert(d<=rules.player.run/hz+1e-9);
    if(d>1e-8){eq(pace,'run');running++;}
    distance+=d;peak=Math.max(peak,d);
    for(const door of doors)if(v<door.y&&z>=door.y){
      const centre=u+(x-u)*(door.y-v)/(z-v);
      assert(Math.abs(centre-door.x)<door.w/2&&door.wall==='h');
      boundaries.push([door.code,i+1,round(centre),door.y]);
    }
  }
  eq(boundaries.map(row=>row[0]),p.caught?['D1','D10']:['D1','D10','D15']);
  return {boundaries,running,distance:round(distance),peak:round(peak)};
}

function checkVisit(v,p,ref){
  const stats=observe(v,p,current),s=ref.summary,l=p.labels,d=p.caught?0:delay;
  eq([p.hand,p.cover,p.seed,p.enemy,s.steps,s.tape,s.offer,s.calls,s.t,ref.frames.length],
     ['left','H2',7,0,p.last,p.commands,3372,Math.ceil(p.last/per),v.final.t,p.rows.length-2]);
  const match=matchPlay(v,p,ref,awake),cast=witnesses(v,ref);
  const events=match.events.filter(e=>['wake','hunt','found','caught','hide','unhide','giveup'].includes(e.type))
    .map(e=>[e.t,e.type,e.who??e.hide??null]);
  eq(events,[[50,'wake','lamp'],[55,'hunt','lamp'],[59,'hide','H2'],[66.25,'giveup','lamp'],
    [270,'wake','statue'],[281.25+d/hz,'unhide',null],
    ...p.caught?[[288.25,'hunt','statue'],[288.75,'caught','statue']]:[]]);
  eq(s.uses.slice(0,2),[[3452,'free'],[l.push,'hidden']]);
  eq(s.changes,[[3466,57.75,'entering'],[3541,59,'hidden'],
    [16831+d,280.5+d/hz,'exiting'],[16876+d,281.25+d/hz,'free']]);
  eq(match.orders,[[3465,57.75,1]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[16830+d]);
  const at=k=>v.log.find(r=>r.game.steps===k),entry=at(l.take),push=at(l.push);
  for(const [r,mode,n] of [[entry,'in',1],[push,'out',2]]){
    const k=r.game.steps,edge=at(k-1),next=at(k+1);
    eq([edge.pulses,r.pulses,next.pulses,r.cur.code,r.cur.mode,r.cur.kind,r.cur.held,r.cur.spent,r.cur.open],
       [n-1,n,n,h.code,mode,'take',true,true,true]);
    eq([edge.controls,r.controls,next.controls].map(c=>c.left.buttons[1]),[0,1,0]);
    eq(r.last,{code:h.code,mode,kind:'take',open:true,step:k-1});
  }
  eq([entry.bar,push.inner,push.player.hidden,push.game.phase,push.prompt],
     [[3.8,.5,6],push.cur.handle,'H2','hidden','Left grip on the edge: get out']);
  eq([at(l.clear).game.phase,at(l.rise).game.pace,at(l.armourDoor).game.pace],['free','still','run']);
  const last=v.log.at(-1),finish=[last.t,last.player.room,round(last.game.x),round(last.game.z)];
  if(p.caught){
    const {step,t,result:r}=v.interruption;
    eq([step,t,r.reason,r.caughtBy,r.win,r.hides,r.endT],[contact,288.75,'caught','statue',false,1,288.75]);
    eq(v.shots.filter(o=>o.age).map(o=>o.age),ages);
    eq([last.caught.black,last.game.phase,last.player.room],[true,'free','armour']);
  }else{
    const pa=map.jobs.find(j=>j.code==='J9');
    eq([last.t,last.player.room,last.result,pa.room,at(l.hold).prompt],
       [316.5,'sculpture',null,'sculpture','Open the amp cupboard and pull the plug (2.0 s)']);
    assert(Math.hypot(last.game.x-pa.x,last.game.z-pa.y)<.1);
  }
  return {...stats,mode:p.mode,callbacks:s.calls,cast,body:s.body,rules:s.rules,events,changes:s.changes,
    grip:[l.push,push.t,push.inner,push.prompt],clipped:match.clipped,errors:match.errors,motions:match.motions,
    finish,floor:floor(ref),sight:pursuit(v,p),fault:ledger(v),screen:tablet(v,p),hand:hand(v,p)};
}

export function pair({early,later,still}){
  const a=early.v,b=later.v,c=still.v;
  const delta=isolate(...order.map(schedule)),offset=delta.i-delta.through;
  const pos=r=>['x','z','yaw','pitch','phase','pace','torch','tablet'].map(k=>r.game[k]);
  eq(a.interruption.i+1+offset,delta.last);
  for(const x of a.log.slice(0,a.interruption.i+1)){
    const shifted=x.i>=delta.through,y=b.log[x.i+(shifted?offset:0)];
    eq([y.controls,pos(y),y.game.steps-x.game.steps],[x.controls,pos(x),shifted?delay:0],x.i+' exit');
  }
  eq(a.beats.filter(q=>q.step<alert),b.beats.filter(q=>q.step<alert));
  eq(b.log.map(pos),c.log.map(pos));
  eq(b.beats.filter(q=>q.step<18825),c.beats.filter(q=>q.step<18825));
  const pairs=[];
  for(const {s,b:rgb} of early.observations){
    if(s.age)continue;
    const peer=later.observations.find(u=>u.s.step===s.step+delay);
    eq(s.draw.eyes,peer.s.draw.eyes,'lenses '+s.step);
    pairs.push([s.step,peer.s.step,rgb.live.equals(peer.b.live)]);
  }
  eq(pairs.map(([k])=>k),shared);
  const grip=[];
  for(const {s,b:rgb} of still.observations){
    const peer=later.observations.find(u=>u.s.step===s.step);
    eq(s.draw.eyes,peer.s.draw.eyes);
    grip.push([s.step,rgb.live.equals(peer.b.live)]);
  }
  eq(grip,[[18814,true],[18874,false],[18965,false],[18995,false]]);
  return {delta,pairs,grip,movement:hash(b.log.map(pos))};
}

export async function check({result,store},verbose=false){
  eq(hash(plans()),'bcd4eb0b4d4e26f179d94026fff5432b14223a03c9643bdaafea166b18823103');
  const build=await candidate(),nights={};
  try{
    const {api}=await engine();
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode),ref=loadingBay(api,p);
      const q=nights[mode]={...checkVisit(v,p,ref),received:network(v,build)};
      if(verbose)console.log('Night',JSON.stringify(q));
    }
    return {store,nights,comparison:pair(result)};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const result=await check(await open(process.argv[2]),true);
  console.log('Paired',JSON.stringify(result.comparison));
  console.log('Verified Intercom',hash(result));
}
