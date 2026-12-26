// R720. The two recordings start at the real title. Rebuild the night
// from the controls; never inject a hand, a discovery or a body pose.
// AMBER=out/work/amber561 node tools/lib/catchplate-check.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,dt,map,rules,sim,world} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
import {shift} from './tree-xr-device.mjs';
import {feeds} from './tablet-motion-pixels.mjs';
import {door,depths} from './bolt-route.mjs';
import {sightLine} from './bolt-check.mjs';
import {approach,review,packets,panelDown} from './earpiece-cover.mjs';
import {playCover} from './earpiece-replay.mjs';
import {order,schedule,ages,isolate,plans,contact,entry,hidden} from './catchplate-live.mjs';
import {open} from './catchplate-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const wake=rules.wakes[0]+rules.wakeWait,second=rules.wakes[1],third=rules.wakes[2];
const awake=t=>t>=third?['statue','lamp','listener']:t>=second?['statue','lamp']:t>=wake?['lamp']:[];
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const near=(a,b,id,eps=2**-37)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=eps,id+': '+a+' vs '+b);
const vec=(a,b,id,eps)=>{eq(a.length,b.length,id);a.forEach((x,i)=>near(x,b[i],id,eps));};
const at=(v,k)=>v.log.find(q=>q.game.steps===k);
eq([hz,per,dt,wake,second,third,door.code,XR.way.pull,rules.catchR],[60,15,.25,50,270,510,'H6',.2,1]);

// Hash the fields shared with R719 'wait'. The earlier observer watched
// the Statue instead of the Lamplighter, with different diagnostic draws.
// Include *all three* actors and all Lobby exposures, not draw serials.
export function prefix(v){
  const head=v.log.slice(0,packets),beats=v.beats.filter(q=>q.step<panelDown);
  const packetsHash=hash(head.map(r=>[r.controls,r.game,r.player,r.phase,r.t,r.actors,r.alerts,
    r.cupboard,r.phone,r.tabletWords,r.prompt,r.cur,r.last,r.pulses,r.result]));
  const rulesHash=hash(beats.map(({witness:w,step,rule,phase,input,sounds,events,jobs,progress,awake})=>
    [step,rule,phase,input,sounds,events,jobs,progress,awake,w.t,w.guard,w.guardNode,
      w.open,w.other,w.cast,w.flash,w.tablet,w.sound,w.hidden,w.entering]));
  const lobby=hash(v.cameras.filter(c=>c.step<=panelDown).map(c=>[c.step,c.hash,c.lit]));
  eq([head.length,head.at(-1).game.steps,beats.length],[553,21707,1448]);
  eq(packetsHash,'3d4cc71b68a18b883d73b8d10192af6e6f9e0a14d4084185a2936bcbad3060c9',v.mode+' phone visit');
  eq(rulesHash,'7c58a5ac9f508bc7da4d0ead024cd62202ccb063fecb2509a1bae4665fe6bada',v.mode+' before departure');
  eq(lobby,'cf7bb351c70b659df6d25076f2c320607f1aa1c1b6a8973f3bdf35ec3665e8b0',v.mode+' earlier exposures');
  return {packetsHash,rulesHash,lobby};
}
function cast(v,ref){
  eq(v.beats.length,ref.beats.length);
  for(const [i,{witness:w}] of v.beats.entries()){
    const r=ref.beats[i],id=v.mode+' tick '+i;
    eq([w.open,w.other,w.staff,w.flash,w.tablet,w.own,w.grace,w.dockLight,w.cast.length],
      [1,0,1,r.flash,r.tablet,r.own,r.grace,r.dockLight,3],id);
    vec(w.ray,r.ray,id+' coordinates');
    for(const [j,c] of w.cast.entries()){
      const {at,direct,path,fromCover,...flags}=r.actors[j],{at:pos,direct:d,path:p,...state}=c;
      eq(state,flags,id);
      vec(pos,at,id+' position');near(d,direct,id+' direct');near(p,path,id+' walk');
    }
    const c=w.cast[1];
    eq([w.at,w.mode,w.node,w.sees,w.knows,w.hide,w.heard,w.dist,w.direct],
       [c.at,c.mode,c.node,c.sees,c.knows,c.heardHide,c.heard,c.path,c.direct],id);
  }
  return hash(v.beats.map(({witness:w})=>[w.t,w.ray,w.cast,w.guardNode,w.hidden,w.entering]));
}

// The axis of the left grip is a chord, not the distance travelled by
// the glove along the arc. Stop the moving door at 200 mm even when the
// controller has gone beyond it. The latch, pulse and rule are distinct.
export function pull(v,p){
  const l=p.labels,edge=l.drawH6_6,w=XR.way,take=!p.caught;
  const first=at(v,l.readyH6),offset=shift('left'),samples=[];
  eq([first.pulses,first.game.phase,first.game.pace,edge,l.takeH6,l.unclaspH6],[2,'free','still',21904,21898,21905]);
  const arc=d=>[door.ex+w.aside-Math.sqrt((2*w.aside)**2-d*d),1.05,1+d];
  const aims=[0,0,...depths.map(d=>Math.min(d,p.opts.end)),p.opts.end];
  for(const [j,aim] of aims.entries()){
    const k=l.readyH6+j,r=at(v,k),g=r.game,c=r.cur,id=p.mode+' handle '+k;
    const left=r.controls.left,grip=k>=l.takeH6&&k<l.unclaspH6,spent=take&&k===edge;
    eq([g.focus,g.phase,g.pace,g.torch,g.tablet,c.code,c.mode,c.kind,c.open,c.way,c.need],
      [{kind:'hide',i:5},'free','still',false,false,'H6','in','shut',true,[0,0,1],w.pull],id);
    eq([left.rot,r.raw,left.buttons[0],left.buttons[1],c.held,c.spent],
      [[0,0,0,1],left.pos.map((x,i)=>Math.fround(x+offset[i])),0,+grip,grip,spent],id);
    vec([g.x,g.z],p.opts.stand,id+' still feet',1e-6);
    near(Math.sin(g.yaw*Math.PI/180),0,id+' bearing',1e-6);
    const hand=[g.x+r.raw[0],r.raw[1],g.z+r.raw[2]],travel=hand[2]-c.rest[2];
    vec(r.intent.hand,hand,id+' controller',2e-7);vec(r.grasp.grip,hand,id+' tracked grip',2e-7);
    vec(c.rest,arc(0),id+' rest',2e-7);vec(hand,arc(aim),id+' target',1e-6);
    eq(grip&&travel>=w.pull-1e-9,spent,id+' threshold');
    // way.draw springs the plate back once per presentation, including
    // the very frame the player lets go. The hand has not retracted yet.
    let depth=grip?Math.max(0,Math.min(w.pull,travel)):0;
    if(k===l.unclaspH6){
      const prev=at(v,edge);
      eq([r.controls.n,left.pos,r.controls.head],[1,prev.controls.left.pos,prev.controls.head],id+' let go');
      depth=Math.max(0,prev.cur.d-w.pull/(hz*w.back));
      assert(depth>0&&depth<prev.cur.d,id+' DID snap back');
    }
    near(c.d,depth,id+' travel',1e-7);
    vec(c.handle,arc(c.d),id+' swing',2e-7);vec(r.bar,c.handle,id+' bar',2e-7);
    samples.push([k,r.t,round(travel*1000),round(c.d*1000),c.held,c.spent,r.pulses,round(r.panel.turn),r.prompt]);
  }
  const last=first.last,request={code:'H6',mode:'in',kind:'shut',open:true,step:edge-1};
  const spring=[];
  for(const r of v.log.slice(packets).filter(r=>r.phase==='night')){
    const k=r.game.steps,triggered=take&&k>=edge;
    eq([r.pulses,!!r.intent.use,r.last],[2+Number(triggered),take&&k===edge,triggered?request:last],'edge '+k);
    if(k>edge&&k<=l.lowH6&&r.game.phase==='free'){
      const expected=Math.max(0,at(v,edge).cur.d-(k-edge)*w.pull/(hz*w.back));
      near(r.cur.d,expected,p.mode+' spring '+k,1e-7);
      eq([r.cur.held,r.cur.spent,r.cur.code],[false,false,'H6']);
      spring.push([k,round(r.cur.d*1000)]);
    }
  }
  eq(spring.at(-1)[0],take?entry-3:l.lowH6);
  if(!take)eq(spring.at(-1)[1],0);
  eq(1+Math.ceil(edge/per)*per,entry);
  const r=at(v,entry),rule=v.beats[(entry-1)/per];
  eq([r.controls.left.buttons[1],r.game.phase,r.player.hidden,rule.input.hide,rule.witness.hidden],
    [0,take?'entering':'free',null,take?5:-1,-1]);
  eq(rule.witness.entering>0,take);
  return {samples,spring,entry:r.t,remaining:rule.witness.entering,turn:at(v,l.lookNorth).game.yaw,
    taken:take,stand:p.opts.stand,run:[p.opts.east,p.opts.north]};
}

// Discovery in a locker uses old node visibility and the player's rule
// point. An unhidden guard uses the swept grid ray. Both decisions are
// BEFORE movement. The ordinary catch checks BOTH distances afterwards.
export function observeHunt(v,p){
  const table=[],sight=[],contact=[],lit=[],windows=[],moving=[],first=entry-1;
  for(const [i,b] of v.beats.entries()){
    if(b.step<first)continue;
    const w=b.witness,prev=v.beats[i-1].witness,t=w.t,id=p.mode+' at '+t;
    const covered=!p.caught&&b.step>=hidden-1,entering=!p.caught&&!covered;
    eq([w.hidden,w.entering>0,w.flash,w.knows,w.own],[covered?5:-1,entering,false,-1,true],id);
    const before=prev.at,target=w.ray.slice(2),d=distance(before,target);
    near(distance(w.at,target),w.direct,id+' after move',1e-7);
    let clear=false;
    if(covered){
      eq([w.guardNode,w.sees,w.mode],[door.node,false,'patrol'],id);
      vec(target,[world.X[w.guardNode],world.Y[w.guardNode]],id+' hiding location',1e-7);
      clear=sim.los(prev.node,w.guardNode);
      const eligible=clear&&d<=rules.lamp.seeTablet;
      if(eligible){
        if(windows.at(-1)?.[1]!==t-dt)windows.push([t,t]);
        windows.at(-1)[1]=t;
      }
      if(b.input.tablet){
        eq(eligible,false,id+' tablet would disclose locker');
        lit.push([t,round(d),clear,prev.node,w.guardNode]);
      }
    }else{
      const ray=sightLine(before,target);clear=!ray.blocked;
      eq([b.input.flash,b.input.tablet,w.sees],[false,false,ray.ordinary],id+' direct sight');
      if(w.sees){
        sight.push([t,round(d),round(w.direct),round(w.dist),w.mode]);
        if(entering?w.dist<=rules.catchR+.5:w.direct<=rules.catchR&&w.dist<=rules.catchR+1.2)contact.push(t);
      }
    }
    moving.push([t,w.direct,w.dist,w.node,w.mode,w.sees]);
    table.push([b.step,t,prev.node,d,clear,w.knows,w.at,w.direct,w.dist,w.mode,w.hidden,w.tablet]);
  }
  eq(sight.map(x=>x[0]),p.caught?[400.25,400.5,400.75,401,401.25]:[]);
  eq(contact,p.caught?[401.25]:[]);
  eq(lit.length,p.caught?0:4);
  const closest=(lo,hi)=>moving.filter(a=>a[0]>=lo&&a[0]<=hi).reduce((a,b)=>a[1]<=b[1]?a:b);
  const nearest=p.caught?[closest(365.25,401.25)]:[closest(366.5,440),closest(440,510),closest(510,537.5)];
  return {ticks:table.length,trace:hash(table),windows,lit,nearest,sight,contact,last:moving.at(-1)};
}

function status(v,p){
  const active=v.log.filter(r=>r.phase!=='caught'),passes=[];
  const times=feeds({...v,log:active,cams:v.cameras},passes);
  eq(times,p.windows.flatMap(([first,last])=>[first,last-1]));
  const news=[],j=map.jobs.find(x=>x.code==='J7'),l=p.labels,alarm=528.25;
  for(const b of v.beats.filter(q=>q.step>=panelDown)){
    const broken=b.witness.t>=alarm,extra=broken?[[j.code,-1]]:[],paid=broken?[[j.code,0]]:[];
    eq([b.input.fix,b.jobs,b.progress],[-1,[['J2',359.5],['J9',314.5],...extra],[['J2',4],['J9',2],...paid]],
      p.mode+' ledger '+b.step);
    for(const e of b.events)news.push([b.step,b.witness.t,e.type,e.job??e.who??e.hide]);
  }
  const screens=[],words='Open case ('+j.place+')';
  for(const r of v.log.slice(packets)){
    const k=r.game.steps,show=k>=l.liftH6&&k<l.dropH6;
    eq([r.game.torch,r.game.tablet],[false,show],p.mode+' devices '+k);
    if(!show){eq(r.tabletWords,null);continue;}
    const q=r.tabletWords,clock=clockText(r.t,rules.night);
    const rows=[clock+'    Camera 1 of 9: Lobby','Broken: '+words];
    eq([r.player.hidden,r.onGlove,r.game.cam,q.noPicture,q.clock,q.camera,q.cameras,q.name,q.lines,q.jobs],
      ['H6',true,0,null,clock,1,9,'Lobby',rows,[{code:'J7',row:2,words}]]);
    eq(q.sheet,'Broken: '+j.what+' ('+j.place+')');
    screens.push([k,r.t,rows]);
  }
  eq(screens.length,p.caught?0:4);
  eq(v.shots.filter(s=>s.draw.drawn).map(s=>[s.step,s.draw.camera,s.draw.strip]),
    p.caught?[]:[[l.listH6,times.length-1,screens.at(-1)[2]]]);
  return {news,times,passes,screens,images:hash(v.cameras.map(c=>[c.step,c.hash,c.lit]))};
}

export async function visit(api,v,p){
  const stats=observe(v,p,current),before=prefix(v);
  const control=await playCover(api,approach(p.mode)),original=review(control);
  const ref=await playCover(api,p),s=ref.summary;
  for(const k of ['steps','beats','offers','events'])eq(hash(ref[k]),hash(control[k]),p.mode+' '+k);
  eq({...s,tape:control.summary.tape},control.summary);
  eq([s.tape,s.steps,s.t,s.calls,ref.frames.length],[p.commands,p.last,v.final.t,Math.ceil(p.last/per),p.rows.length-2]);
  const match=matchPlay(v,p,ref,awake),actors=cast(v,ref),ledger=status(v,p);
  eq(ledger.news,original.history);
  eq(match.orders,[[3465,57.75,1],...p.caught?[]:[[entry-1,365.25,5]]]);
  eq(v.beats.filter(q=>q.input.leave).map(b=>b.step),[17730]);
  const last=v.log.at(-1);
  if(p.caught){
    const {step,t,result:r}=v.interruption;
    eq([step,t,r.reason,r.caughtBy,r.hides,r.endT,r.jobsFixed,r.faultsAtEnd,r.win],
      [contact,401.25,'caught','lamp',1,401.25,2,[],false]);
    for(const [key,val] of Object.entries(r))eq(val,s.result[key],key);
    eq(v.log.slice(v.interruption.i).map(q=>q.catch.steps),[0,...ages]);
    eq([last.caught.black,last.game.phase,last.player.room],[true,'free','staff']);
  }else{
    eq([v.interruption,last.t,last.game.phase,last.player.hidden,last.tablet],[null,537.5,'hidden','H6',false]);
    for(const r of v.log.filter(q=>q.game.steps>=hidden))
      eq([r.game.phase,r.player.hidden,r.hide.i,r.hide.on],['hidden','H6',5,true],r.game.steps+' hidden');
  }
  return {...stats,mode:p.mode,before,actors,original,callbacks:s.calls,ledger,clipped:match.clipped,
    errors:match.errors,orders:match.orders,handle:pull(v,p),hunt:observeHunt(v,p)};
}

export function pair({pull:a,short:b}){
  const changes=isolate(...order.map(schedule)),layers=[];
  eq(a.v.beats.filter(q=>q.step<entry-1),b.v.beats.filter(q=>q.step<entry-1));
  for(const {s,r,b:rgb} of b.observations){
    if(s.step>entry)continue;
    const other=a.observations.find(q=>q.s.step===s.step);
    eq([r.t,r.controls.head,r.controls.right],[other.r.t,other.r.controls.head,other.r.controls.right]);
    const same=rgb.live.equals(other.b.live);
    if(s.step<changes[0]){eq(s.draw.eyes,other.s.draw.eyes);assert(same);}
    layers.push([s.step,hash(s.draw.eyes)===hash(other.s.draw.eyes),same]);
  }
  eq(layers.map(q=>q[0]),[21898,21903,21904,entry]);
  return {changes,layers};
}
export async function check({result,store},verbose=false){
  eq(hash(plans()),'ec421ece19958cf5df8ac5212806a088629f5a84b355e228a65c9b7be4edf0bd');
  const build=await candidate(),nights={};
  try{
    const {api}=await engine();
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode);
      const q=nights[mode]={...await visit(api,v,p),received:network(v,build)};
      if(verbose)console.log('Night',JSON.stringify(q));
    }
    eq(nights.pull.before,nights.short.before);
    return {store,nights,comparison:pair(result)};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await check(await open(process.argv[2]),true);
  console.log('Paired',JSON.stringify(r.comparison));console.log('Verified Catchplate',hash(r));
}
