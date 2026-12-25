// R685. Two clocks and three different positions: body at the glass,
// tracked head, rule node at the keeper door. Never use one as another.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,dt,rules,sim,map,nav} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './keyway-build.mjs';
import {current} from './keyway-id.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {wolves} from './trolley-pass-play.mjs';
import {schedule} from './diorama-live.mjs';
import {order,isolate,late,early,contacts} from './diorama-route.mjs';
import {open} from './diorama-run.mjs';

const eq=assert.deepStrictEqual;
const near=(a,b,id,eps=2**-37)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=eps,id+': '+a+' vs '+b);
const H=15,h=map.hides[H],edge=[40.548,1.02,14.26];
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const point=b=>[b.step,b.witness.t,b.witness.mode,b.witness.at,b.witness.guard];
const gap=([x,z],[a,b])=>Math.hypot(x-a,z-b);

// The sight test on entry uses the Statue's PRE-move navigation node,
// not c.eP (distance between bodies) nor the view drawn for the player.
export function entry(beats,seen){
  const i=beats.findIndex(b=>b.witness.hidden===H);assert(i>0);
  const u=beats[i-1].witness,b=beats[i],w=b.witness;
  eq([u.hidden,u.knows,w.guardNode,w.lit,w.sees,w.pace,w.freeze],[ -1,-1,2742,false,false,'still',false]);
  eq([w.t,u.node,w.knows,w.mode],seen?[71.5,3252,H,'open']:[71.25,3245,-1,'search']);
  const node=u.node,target=w.guardNode,radius=w.lit?rules.statue.seeLit:rules.statue.seeDark;
  const distance=sim.eu(node,target),los=sim.los(node,target);
  const found=u.cast[0].awake&&distance<=radius&&los;
  eq([found,distance<=radius,los,nav.hides[H].node],[seen,true,seen,target]);
  eq(b.events.filter(e=>e.type==='found'),seen?[{type:'found',who:'statue',hide:'H16',how:'saw you get in'}]:[]);
  const hidden=beats.filter(z=>z.witness.hidden===H);
  for(const {witness:x,input} of hidden){
    eq([x.open,x.sees,x.knows,x.pace,input.flash,input.tablet],[1,false,seen?H:-1,'still',false,false]);
  }
  return {step:b.step,t:w.t,node,target,distance,radius,los,found,post:w.node,prior:u.direct,direct:w.direct,
    hidden: hidden.length,till:hidden.at(-1).witness.t};
}

function rulePath(beats){
  const positions=[];
  for(const b of beats){
    const w=b.witness;
    if(w.hidden!==H||w.exit>0)continue;
    const [x,z]=w.at;
    if(x<32.6||x>40.6||z<14.78)continue;
    const separation=gap(w.at,[h.x,h.y]);
    positions.push([...point(b),separation,z-14.78]);
  }
  const nearest=mode=>{
    const rows=positions.filter(v=>v[2]===mode);
    return rows.length?rows.reduce((a,b)=>a[5]<b[5]?a:b):null;
  };
  return {search:nearest('search'),patrol:nearest('patrol'),n:positions.length,trace:hash(positions)};
}

// All three actors must be accounted for, including the two still
// dormant ones. Also check the primary callback independent of cast[].
export function witness(v,ref){
  const rows=[];
  for(const [i,b] of v.beats.entries()){
    const a=ref.beats[i],w=b.witness,id=v.mode+' rule '+i;
    eq([a.step,a.t,w.t,w.lit,w.freeze,w.exit,w.pace,w.open,w.guardNode,w.cast.length],
      [i*per,i*dt,a.t,a.lit,a.freeze,a.exit,a.pace,a.open,a.guardNode,3],id);
    for(const [j,c] of w.cast.entries()){
      const {fromCover,at,path,direct,...rest}=a.actors[j];
      const {at:pos,path:d,direct:e,...seen}=c;
      eq(seen,rest,id+' actor '+j);
      for(const k of [0,1])near(pos[k],at[k],id+' map '+j);
      near(d,path,id+' path '+j);near(e,direct,id+' direct '+j);
      near(gap(pos,[h.x,h.y]),fromCover,id+' cover '+j);
    }
    const s=w.cast[0];
    eq([w.mode,w.at,w.node,w.sees,w.knows,w.heard,w.hide,w.dist,w.direct],
       [s.mode,s.at,s.node,s.sees,s.knows,s.heard,s.heardHide,s.path,s.direct],id+' Statue');
    rows.push([w.t,w.guardNode,w.pace,w.entering,w.hidden,w.exit,w.lit,w.freeze,w.cast]);
  }
  return hash(rows);
}
export function replay(v,p,ref){
  const stats=observe(v,p,current),s=ref.summary,lateStart=p.mode==='seen',short=p.mode==='early';
  const offset=lateStart?per:0,take=4189+offset,hide=4276+offset,leave=short?early:late,walk=leave+85;
  eq([hz,per,dt,v.cameras,p.seed,p.hand,p.cover,p.enemy],[60,15,.25,[],9,'left','H16',0]);
  eq([s.tape,s.offer,s.steps,s.calls,s.t,ref.frames.length],
    [p.commands,4110+offset,p.last,v.beats.length,v.final.t,p.rows.length-2]);
  eq(s.uses,[[take,'free'],...lateStart?[]:[[leave+1,'hidden']]]);
  eq(s.changes,[[4201+offset,(4200+offset)/hz,'entering'],[hide,(hide-1)/hz,'hidden'],
    ...lateStart?[]:[[leave+16,(leave+15)/hz,'exiting'],[leave+61,(leave+60)/hz,'free']]]);
  eq(s.calls,Math.ceil(s.steps/per));
  const points=[[take,41+1/6,14+1/30],[hide,h.x,h.y],...lateStart?[]:[[leave+61,h.ex,h.ey]]];
  const check=matchPlay(v,{...p,points},ref,t=>t>=rules.wakes[0]?['statue']:[]);
  // matchPlay also tracks the Lamplighter as a control. Its mode is
  // not the Statue's, even though both are present in the same cast.
  const {errors,orders,clipped,events,motions:lamp}=check;
  eq(lamp,[[0,'dormant']]);
  const statue=[];
  for(const {witness:w} of v.beats){
    if(statue.at(-1)?.[1]!==w.mode)statue.push([w.t,w.mode]);
  }
  eq(orders,[[4200+offset,(4200+offset)/hz,H]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),lateStart?[]:[leave+15]);
  const door=at(v,take);
  eq([door.game.focus,door.cur.code,door.cur.mode,door.cur.kind,door.cur.rest,door.cur.held,door.cur.spent,door.pulses],
    [{kind:'hide',i:H},'H16','in','take',edge,true,true,1]);
  eq([at(v,hide).game.hidden,at(v,hide).game.phase,at(v,hide).game.torch],[H,'hidden',false]);
  const actual=witness(v,ref),sight=entry(v.beats,lateStart),path=rulePath(v.beats);
  const route=events.filter(e=>['wake','hunt','hide','found','unhide','giveup','caught','break'].includes(e.type))
    .map(e=>[e.t,e.type,e.who??e.job??e.hide??null]);
  eq(route,[[26.5,'break','J6'],[30,'wake','statue'],[(3765+offset)/hz,'hunt','statue'],
    ...lateStart?[[71.5,'found','statue'],[71.5,'hide','H16'],[72,'caught','statue']]:
      [[71.25,'hide','H16'],...short?[[79,'unhide',null],[80,'caught','statue']]:[[82.25,'giveup','statue'],[89,'unhide',null]]]]);
  const poses=[];
  for(const f of ref.frames){
    const r=v.log[f.i],b=r.fit.body,id=p.mode+' step '+f.k;
    if(f.k>0&&r.phase==='night'){
      for(const [j,val] of [b.hx,b.eye,b.hz].entries())near(val,f.tracked[j],id+' tracked '+j);
      near(b.lean,f.lean,id+' lean');near(b.dark,f.dark,id+' dark');
      eq(r.wish.pace,f.wish,id+' stick');
    }
    poses.push([r.game.steps,r.wish.pace,b.hx,b.eye,b.hz,b.lean,b.dark,r.veil.dark,r.rig]);
    if(r.game.phase==='hidden'&&f.k<leave){
      eq([r.game.x,r.game.z,r.game.pace,r.game.tablet,r.game.torch],[h.x,h.y,'still',false,false]);
    }
  }
  let progress=null,exit=null;
  if(!lateStart){
    const z=at(v,leave+1),a=at(v,walk).game,end=v.log.at(-1).game;
    eq([z.pulses,z.cur.code,z.cur.mode,z.cur.held,z.cur.spent,z.game.phase,a.phase,end.phase,end.pace],
      [2,'H16','out',true,true,'hidden','free','free','walk']);
    progress=gap([a.x,a.z],[end.x,end.z]);
    near(progress,rules.player.walk*(p.last-walk)/hz,p.mode+' walk');
    exit={squeeze:leave+1,free:leave+61,walking:walk+1,point:[end.x,end.z]};
  }
  const hit=v.interruption;
  if(hit){
    const last=v.log.at(-1),kind=lateStart?'hidden':'travel';
    eq([hit.step,hit.t,hit.result.caughtBy,s.result.catchWhile,last.catch.steps,last.caught.black],
      [contacts[p.mode],lateStart?72:80,'statue',kind,85,true]);
    for(const [key,x] of Object.entries(hit.result))eq(x,s.result[key],key);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const r of v.log.slice(hit.i))eq([r.game.steps,r.t,r.rule,r.result,r.reports],
      [hit.step,hit.t,last.rule,hit.result,last.reports]);
  }else eq(s.result,null);
  return {...stats,mode:p.mode,uses:s.uses,changes:s.changes,commands:p.commands,program:p.program,
    callbacks:s.calls,through:s.t,body:s.body,sim:s.rules,beats:hash(v.beats),actual,poses:hash(poses),
    route,orders,statue,lamp,sight,path,exit,progress,caught:s.result?.catchWhile??null,clipped,errors};
}

export function paired(result,night){
  const still=result.still.v,base=schedule('still'),different={};
  for(const mode of order.slice(1)){
    const v=result[mode].v;
    const edits=isolate(base,schedule(mode),mode);
    if(mode==='seen'||mode==='early'){
      const step=mode==='seen'?3750:early-18;
      const before=a=>a.beats.filter(b=>b.step<step);
      eq(before(v),before(still));
      different[mode]={edits,commonBeats:before(v).length};
      continue;
    }
    eq(v.beats,still.beats,mode+' rules inputs, paths and events');
    const fields=r=>[r.game,r.actors,r.phase,r.player,r.result,r.pulses];
    eq(v.log.map(fields),still.log.map(fields),mode+' body');
    eq([night[mode].sim,night[mode].body],[night.still.sim,night.still.body]);
    const same=[],changed=[],eyes=[];
    for(const s of v.shots){
      const a=still.shots.find(q=>q.step===s.step);
      if(!a)continue;
      eq(a.drawnPose,s.drawnPose);
      const get=(x,k)=>x.frames.find(f=>f.mode===k);
      const layer=k=>get(a,k).rgb===get(s,k).rgb;
      const incoming=get(s,'live').gl.map((o,j)=>o.hash===get(a,'live').gl[j].hash);
      eyes.push([s.step,incoming]);
      if(layer('live'))same.push(s.step);else changed.push(s.step);
      if(mode==='stick'||s.step>=5250){
        for(const key of ['live','held','pursuer','again'])assert(layer(key),mode+' '+s.step+' '+key);
      }
      const r=v.log[s.index],b=r.fit.body;
      if(s.step<5100){
        eq([r.wish.pace,r.game.pace,r.game.phase,r.hide.i,r.hide.on,r.veil.dark],
          [mode==='stick'?'walk':'still','still','hidden',15,true,0]);
        near(b.lean,mode==='lean'?Math.fround(.18):0,'inside lean');
      }
    }
    if(mode==='lean'){
      for(const [step,amount,dark] of [[5130,.275,.5],[5154,.36,1],[5172,.36,1],[5190,.275,.5],[5250,0,0]]){
        const q=at(v,step);
        near(q.fit.body.lean,Math.fround(amount),'offset '+step);
        for(const x of [q.fit.body.dark,q.veil.dark])near(x,dark,'veil '+step,1e-6);
      }
    }
    different[mode]={edits,same,changed,eyes};
  }
  return different;
}
export async function check(archive,log=false){
  const {result,store}=archive,b=await candidate(),{api}=await engine(),night={};
  try{
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode),ref=wolves(api,p);
      const received=network(v,b);
      const q=night[mode]={...replay(v,p,ref),received};
      if(log)console.log('Night',JSON.stringify(q));
    }
    const comparison=paired(result,night);
    return {store,night,comparison};
  }finally{b.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await check(await open(process.argv[2]),true);
  console.log('Paired',JSON.stringify(result.comparison));
  console.log('Verified',hash(result));
}
