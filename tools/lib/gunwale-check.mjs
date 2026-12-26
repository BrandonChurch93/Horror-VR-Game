// R717. Begin at the title, not at the van. Compare all rule decisions
// with a fresh controller replay, then independently partition the ray
// at the time the Lamplighter made its decision, BEFORE the hunter moved.
// node tools/lib/gunwale-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,dt,map,rules} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {loadingBay} from './trolley-pass-play.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {replay as sight} from './chiller-sight.mjs';
import {order,schedule,ages,isolate,plans} from './gunwale-live.mjs';
import {open} from './gunwale-run.mjs';

const eq=assert.deepStrictEqual,h=map.hides[1],round=x=>+x.toFixed(6);
const wake=rules.wakes[0]+rules.wakeWait,grace=wake+rules.wakeTell;
const near=(x,y,id,limit=2**-37)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=limit,id+': '+x+' vs '+y);
eq([hz,per,dt,wake,grace,h.code,rules.lamp.lampR],[60,15,.25,50,55,'H2',4.5]);

function witnesses(v,ref){
  eq(v.beats.length,ref.beats.length);
  const frames=[];
  for(const [i,{witness:w}] of v.beats.entries()){
    const t=i*dt,r=ref.beats[i],id=v.mode+' after move at '+t;
    eq([w.t,w.own,w.open,w.other,w.grace,w.cast.length,w.tablet,w.dockLight],
       [t,true,1,0,t<wake?-1:grace,3,false,false],id);
    for(const key of ['own','flash','tablet','grace','dockLight'])eq(w[key],r[key],id+' '+key);
    eq(w.ray.length,4);w.ray.forEach((x,k)=>near(x,r.ray[k],id+' endpoint '+k));
    for(const [j,c] of w.cast.entries()){
      const {fromCover,at,direct,path,...state}=r.actors[j],{at:pos,direct:e,path:d,...flags}=c;
      eq(flags,state,id);
      for(const k of [0,1])near(pos[k],at[k],id+' position');
      near(Math.hypot(pos[0]-h.x,pos[1]-h.y),fromCover,id+' from H2');
      near(e,direct,id+' direct');near(d,path,id+' walk');
    }
    const c=w.cast[1];
    eq([w.at,w.mode,w.node,w.sees,w.knows,w.hide,w.heard,w.dist,w.direct],
       [c.at,c.mode,c.node,c.sees,c.knows,c.heardHide,c.heard,c.path,c.direct],id);
    frames.push([t,w.cast,w.ray,w.guardNode,w.hidden,w.entering]);
  }
  return hash(frames);
}

export function decisions(ref){
  const {plan:p,steps}=ref,rows=sight(ref);
  const spans=[],samples=[];
  for(const [i,q] of rows.entries()){
    const {t,k,range,path,after,exact,moving,sees,hidden}=q;
    eq([t,k,q.flash,q.tablet,q.litRoom,q.knows,after.knows],
       [grace+i*dt,t*hz+1,false,false,false,-1,-1]);
    const open=hidden<0&&!moving.solid&&range<=rules.lamp.lampR;
    eq([sees,exact,ref.beats[(k-1)/per].actors[1].sees],[open,open?['lamp']:[],open]);
    // No discovery while hidden, no catch during entry. In free play
    // contact additionally needs BOTH post-move distance checks.
    const hit=open&&q.entering<=0&&after.range<=rules.catchR&&after.path<=rules.catchR+1.2;
    eq(hit,after.caught,'contact '+t);
    if(open){
      if(spans.at(-1)?.[1]!==t-dt)spans.push([t,t]);
      else spans.at(-1)[1]=t;
    }
    if(t>=64&&t<=68.5)samples.push([t,hidden,round(range),moving.solid,open,after.mode,
      round(path),round(after.range),round(after.path),hit]);
  }
  const rush=p.caught;
  eq(spans,rush?[[55,55],[65.25,66.75],[67.5,68]]:[[55,55]]);
  eq([rows.at(-1).t,rows.at(-1).after.caught],[rush?68:79.5,rush]);
  const boundaries=[];
  let distance=0,peak=0;
  const doors=['D1','D10','D15'].map(code=>map.doors.find(d=>d.code===code));
  for(let i=p.labels.rise;i<steps.length;i++){
    const [x,z,,,pace,phase]=steps[i],[u,v]=steps[i-1],d=Math.hypot(x-u,z-v);
    eq(phase,'free');assert(d<=rules.player.run/hz+1e-9);
    if(d>1e-8)eq(pace,'run');
    distance+=d;peak=Math.max(peak,d);
    for(const door of doors)if(v<door.y&&z>=door.y){
      const centre=u+(x-u)*(door.y-v)/(z-v);
      assert(Math.abs(centre-door.x)<door.w/2&&door.wall==='h');
      boundaries.push([door.code,i+1,round(centre),door.y]);
    }
  }
  eq(boundaries.map(row=>row[0]),rush?['D1']:['D1','D10','D15']);
  return {spans,samples,boundaries,distance:round(distance),peak:round(peak),count:rows.length,trace:hash(rows)};
}

function checkVisit(v,p,ref){
  const stats=observe(v,p,current),s=ref.summary,l=p.labels,d=p.delay,a=d/hz;
  eq([v.cameras,p.hand,p.cover,p.seed,p.enemy,s.steps,s.tape,s.offer,s.calls,s.t,ref.frames.length],
     [[],'left','H2',7,1,p.last,p.commands,3372,Math.ceil(p.last/per),v.final.t,p.rows.length-2]);
  const match=matchPlay(v,p,ref,t=>t>=wake?['lamp']:[]),cast=witnesses(v,ref);
  const events=match.events.filter(e=>['wake','hunt','found','caught','hide','unhide','giveup'].includes(e.type))
    .map(e=>[e.t,e.type,e.who??e.hide??null]);
  eq(events,[[50,'wake','lamp'],[55,'hunt','lamp'],[59,'hide','H2'],[64.25+a,'unhide',null],
    p.caught?[68,'caught','lamp']:[66.25,'giveup','lamp']]);
  eq(s.uses,[[3452,'free'],[l.push,'hidden']]);
  eq(s.changes,[[3466,57.75,'entering'],[3541,59,'hidden'],[3811+d,63.5+a,'exiting'],[3856+d,64.25+a,'free']]);
  eq(match.orders,[[3465,57.75,1]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[3810+d]);
  const at=k=>v.log.find(r=>r.game.steps===k),entry=at(l.take),push=at(l.push),back=at(l.backLook);
  for(const [r,mode,n] of [[entry,'in',1],[push,'out',2]]){
    const k=r.game.steps,edge=at(k-1),next=at(k+1);
    eq([edge.pulses,r.pulses,next.pulses,r.cur.code,r.cur.mode,r.cur.kind,r.cur.held,r.cur.spent,r.cur.open],
       [n-1,n,n,h.code,mode,'take',true,true,true]);
    eq([edge.controls,r.controls,next.controls].map(c=>c.left.buttons[1]),[0,1,0]);
    eq(r.last,{code:h.code,mode,kind:'take',open:true,step:k-1});
  }
  eq([entry.bar,push.inner,push.player.hidden,push.game.phase,push.prompt],
     [[3.8,.5,6],push.cur.handle,'H2','hidden','Left grip on the edge: get out']);
  for(const r of v.log.filter(r=>r.game.steps>=3300)){
    eq([r.game.torch,r.game.tablet],[false,false]);
  }
  eq([at(l.clear).game.phase,at(l.rise).game.pace,back.game.pace,at(l.armourDoor).game.pace],
     ['free','still','run','run']);
  near(back.game.yaw-at(l.eastRun).game.yaw,68,'head turn',1e-5);
  const last=v.log.at(-1),finish=[last.t,last.player.room,round(last.game.x),round(last.game.z)];
  if(p.caught){
    const {step,t,result:r}=v.interruption;
    eq([step,t,r.reason,r.caughtBy,r.win,r.hides,r.endT],[4081,68,'caught','lamp',false,1,68]);
    eq(v.shots.filter(o=>o.age).map(o=>o.age),ages);
    eq([last.caught.black,last.game.phase,last.player.room],[true,'free','corridor']);
  }else{
    const pa=map.jobs.find(j=>j.code==='J9');
    eq([last.t,last.player.room,last.result,pa.room],[79.5,'sculpture',null,'sculpture']);
    assert(Math.hypot(last.game.x-pa.x,last.game.z-pa.y)<.1);
  }
  return {...stats,mode:p.mode,callbacks:s.calls,cast,body:s.body,rules:s.rules,events,changes:s.changes,
    grip:[l.push,push.t,push.inner,push.prompt],clipped:match.clipped,errors:match.errors,motions:match.motions,
    finish,sight:decisions(ref)};
}

export function pair({rush,slip}){
  const a=rush.v,b=slip.v,changed=isolate(schedule('rush'),schedule('slip'));
  const through=a.interruption.i+1;
  for(let i=0;i<through;i++){
    const x=a.log[i],y=b.log[i];
    const ctl={...y.controls};
    if(i===changed){eq([ctl.n,x.controls.n],[2*per,per]);ctl.n-=per;}
    eq(ctl,x.controls,'pad '+i);
    eq(y.game.steps-x.game.steps,i>=changed?per:0);
    for(const key of ['x','z','yaw','pitch','phase','pace','torch','tablet'])eq(x.game[key],y.game[key],key+' '+i);
  }
  const matched=[],identical=[];
  for(const {s,b:rgb} of rush.observations){
    if(s.age)continue;
    const peer=slip.observations.find(u=>u.s.index===s.index);
    eq(s.draw.eyes,peer.s.draw.eyes);
    matched.push([s.step,peer.s.step]);
    if(rgb.live.equals(peer.b.live))identical.push(s.step);
  }
  eq(matched,[[3452,3452],[3571,3571],[3797,3812],[3916,3931],[3946,3961],[3976,3991],[4081,4096]]);
  for(const k of [3452,3571])assert(identical.includes(k));
  return {changed,through,matched,identical};
}

export async function check({result,store},verbose=false){
  eq(hash(plans()),'0b59781601495fbf986640b44df57f519cd234ef3a6eed353ab855f62b46c1b4');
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
  console.log('Verified Gunwale',hash(result));
}
