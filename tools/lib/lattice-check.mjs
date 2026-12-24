// R669. Replay the unmodified night once per controller trace. A visible
// head in an eye buffer is not a sight test, and vice versa. The game
// checks sight BEFORE moving the hunter and checks contact AFTER moving.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,sim,rules,world} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {gallery} from './trolley-pass-play.mjs';
import {isolate,checkAt} from './lattice-route.mjs';
import {managed,expectedFeeds} from './lattice-live.mjs';
import {feeds} from './tablet-motion-pixels.mjs';
import {clockText} from '../../src/game/session.js';
const eq=assert.deepStrictEqual,copy=a=>JSON.parse(JSON.stringify(a));
const deg=180/Math.PI;
const delta=(a,b,max,id)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=max,id+': '+a+' vs '+b);

function discovery(beats){
  const windows=[],lit=[],read=[],samples=[];
  for(const [i,b] of beats.entries()){
    const w=b.witness;
    if(w.hidden!==19)continue;
    const prev=beats[i-1].witness;
    // At a valid request night.js moves the rule point to the approach
    // node. The eye is farther inside. Never use the eye for discovery.
    const air=Math.hypot(prev.at[0]-world.X[w.guardNode],prev.at[1]-world.Y[w.guardNode]);
    delta(air,prev.direct,2**-37,'rule distance on entry '+w.t);
    const clear=sim.los(prev.node,w.guardNode),light=b.input.flash||b.input.tablet;
    const eligible=air<=rules.lamp.seeTablet&&clear;
    eq([w.guardNode,w.sees,!!b.input.flash],[6474,false,false]);
    const knows=prev.knows===19||eligible&&light;
    eq(w.knows,knows?19:-1,'which side knows at '+w.t);
    if(eligible){
      if(windows.at(-1)?.[1]!==w.t-dt)windows.push([w.t,w.t]);
      windows.at(-1)[1]=w.t;
    }
    if(light)lit.push(w.t);
    if(w.knows===19)read.push([w.t,prev.node,w.node,w.dist]);
    samples.push([w.t,prev.node,air,clear,light,w.knows,w.node,w.direct,w.dist]);
  }
  return {windows,lit:lit.length?[lit[0],lit.at(-1)]:null,read,n:samples.length,trace:hash(samples)};
}
function positions(beats,caught){
  const at=t=>beats[t/dt]?.witness;
  const gap=w=>Math.hypot(w.guard[0]-w.at[0],w.guard[1]-w.at[1]);
  const arc=(l,r,min)=>beats.filter(b=>b.witness.t>=l&&b.witness.t<=r)
    .map(b=>b.witness).reduce((a,b)=>(gap(a)-gap(b))*min<=0?a:b);
  const point=w=>[w.t,w.node,gap(w),w.direct,w.dist,w.mode,w.knows];
  const first=arc(75.25,78,1),far=arc(first.t,81,-1);
  eq([first.t,first.node,first.mode,first.dist,far.t,far.node],[76.25,6474,'search',0,79.25,6464]);
  eq([at(75).sees,at(75.25).knows,at(75.25).hidden],[false,-1,19]);
  const second=arc(far.t,86,1),end=beats.at(-1).witness;
  if(caught){
    eq([at(81).knows,at(81.25).knows,at(81.25).mode,end.t,end.knows],[ -1,19,'open',81.5,19]);
    assert(at(81.25).dist>1.2&&end.dist<=1.2);
  }else{
    eq([second.t,second.node,at(86).mode,at(86.25).mode,end.t,end.knows],
      [82.25,6472,'search','patrol',87,-1]);
  }
  const moves=[];
  for(let t=first.t+dt;t<=second.t;t+=dt){
    const prev=at(t-dt).at,now=at(t).at;
    moves.push([t,Math.hypot(now[0]-prev[0],now[1]-prev[1])]);
  }
  return {first:point(first),far:point(far),second:point(second),end:point(end),
    motion:{intervals:moves.length,min:Math.min(...moves.map(x=>x[1])),
      stationary:moves.filter(x=>x[1]===0),trace:hash(moves)}};
}

// Body state freezes at contact. Do not run imaginary tablet exposures
// through the lunge. game.js draws no camera feed in the caught phase,
// even though the last captured texture is still on the lowering tablet.
function camera(v,p){
  const active=v.log.filter(r=>r.phase!=='caught');
  const times=feeds({...v,log:active,cams:v.cameras});
  eq(times,expectedFeeds(p));
  let up=0,rows=null;
  const shots=new Map(v.shots.map(s=>[s.index,s]));
  for(const r of v.log.slice(2)){
    const k=r.game.steps,age=r.catch?.steps??0,s=shots.get(r.i),id=[p.mode,k,age].join(':');
    const on=k>=(checkAt[p.mode]||Infinity);
    eq(r.game.tablet,on,id);
    const lifting=on&&age===0;
    for(let j=0;j<r.controls.n;j++){
      up+=((lifting?1:0)-up)*.25;
      if(!lifting&&up<.01)up=0;
    }
    eq(r.tablet,up>0,id);
    if(lifting){
      const clock=clockText(r.t,rules.night);
      rows=[clock+'    Camera 1 of 9: Lobby','Broken: Breaker (Plant room)'];
      eq([r.onGlove,r.game.cam,r.tabletWords.lines,r.tabletWords.noPicture],[true,0,rows,null],id);
    }else eq(r.tabletWords,null,id);
    if(!s)continue;
    const exposure=times.filter(t=>t<=k).length-1;
    eq([s.draw.camera,s.draw.drawn,s.draw.strip],[exposure,up>0,up>0?rows:[]],id);
    eq(s.frames[1].copy,'live',id+' held image changed');
  }
  return {times,readbacks:hash(v.cameras.map(c=>[c.step,c.hash,c.lit]))};
}

// R670 uses the same live witnesses on the return trip. The caller
// chooses its independent physical replay, not the recorded answers.
export function matchPlay(v,p,ref,awakeAt=t=>t>=rules.wakes[0]?['lamp']:[]){
  const {beats,log}=v,at=k=>log.find(r=>r.game.steps===k);
  const errors={position:0,angle:0,axis:0,leg:0},bound={position:2**-37,angle:2**-42,axis:2**-49,leg:1e-5};
  const diff=(a,b,type,id)=>{
    if(Object.is(a,b))return;
    delta(a,b,bound[type],id);errors[type]=Math.max(errors[type],Math.abs(a-b));
  };
  for(const [k,x,z] of p.points){
    // Ideal cardinal axes vs the Float32 controller transform. The
    // separate body replay below uses the actual input and tighter bound.
    const g=at(k).game;diff(g.x,x,'leg','east '+k);diff(g.z,z,'leg','south '+k);
  }
  const events=[],orders=[],motions=[],clipped=[];
  for(const [i,b] of beats.entries()){
    const raw=b.witness,other=ref.beats[i],lamp=other.actors[1],id=p.mode+' rule '+i;
    // In a two-hunter night the primary observer can follow the Listener.
    // Still use the actual Lamplighter readings, never the replay's values.
    const c=raw.cast?.[1],w=c?{...raw,...c,dist:c.path,hide:c.heardHide}:raw;
    eq([w.t,b.step,b.awake,w.open,b.holding],[i*dt,i*per,awakeAt(i*dt),1,-1],id);
    const input=copy(b.input);
    for(const key of ['fx','fy','fup','x','y']){
      diff(input[key],other.input[key],key.length===1?'position':'axis',id+' '+key);
      if(key in other.input)input[key]=other.input[key];
    }
    for(const j of [0,1]){
      diff(w.guard[j],other.guard[j],'position',id+' guard');
      diff(w.at[j],lamp.at[j],'position',id+' lamp');
    }
    diff(w.direct,lamp.direct,'position',id+' direct');diff(w.dist,lamp.path,'position',id+' path');
    eq([b.step,b.rule,b.phase,input,w.hidden,w.entering,w.guardNode,w.mode,w.node,w.sees,w.knows,
        w.heard,w.hide,w.sound,b.events,b.sounds],
       [other.step,other.rule,other.phase,other.input,other.hidden,other.entering,other.guardNode,
        lamp.mode,lamp.node,lamp.sees,lamp.knows,lamp.heard,lamp.heardHide,other.noise,other.events,other.sounds],id);
    for(const event of b.events)events.push({step:b.step,t:w.t,...event});
    if(b.input.hide>=0)orders.push([b.step,w.t,b.input.hide]);
    if(motions.at(-1)?.[1]!==w.mode)motions.push([w.t,w.mode]);
  }
  eq(events,ref.events);
  for(const f of ref.frames){
    const r=log[f.i],g=r.game,id=p.mode+' packet '+f.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[f.k,f.t,f.phase,f.pace,f.torch,f.tablet],id);
    for(const k of ['x','z'])diff(g[k],f[k],'position',id+' '+k);
    for(const k of ['yaw','pitch'])diff(g[k],f[k]*deg,'angle',id+' '+k);
    for(const key of ['cur','pulses','last','near','bar','inner'])eq(r[key],f[key],id+' '+key);
    // The hinge angle is derived by trigonometry in two JS engines.
    // Use the same degree error bound as yaw, not a distance tolerance.
    if(r.panel&&f.panel){
      diff(r.panel.turn,f.panel.turn,'angle',id+' hinge');
      eq({...r.panel,turn:f.panel.turn},f.panel,id+' panel');
    }else eq(r.panel,f.panel,id+' panel');
    if(r.phase==='night'){
      eq(g.prompt??'',f.prompt??'',id);eq(r.lines.join(' | ')||null,r.prompt);
      if(r.prompt&&!r.inside.every(x=>x.whole))clipped.push(g.steps);
    }
  }
  return {clipped,errors,events,orders,motions};
}

export async function replay(v,p,e,expected){
  const stats=observe(v,p,expected);
  const {beats,log,interruption:hit}=v,ref=gallery(e.api,p,12),s=ref.summary;
  const probe=p.mode==='probe',last=log.at(-1),at=k=>log.find(r=>r.game.steps===k);
  eq([p.seed,p.cover,p.query.seed,p.hand,p.last,hz,per,dt,rules.lamp.seeTablet],
    [12,'H20',12,'left',probe?4384:p.caught?4891:5221,60,15,.25,14]);
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length,s.offer],
    [last.t,p.last,p.commands,beats.length,p.rows.length-2,4379]);
  eq([s.uses,s.changes],probe?[[],[]]:[[[4429,'free']],[[4441,74,'entering'],[4516,75.25,'hidden']]]);
  eq(beats.length,Math.ceil(s.steps/per));
  eq([at(4384).game.focus,at(4384).cur.code,at(4384).cur.open,at(4384).game.torch],
    [{kind:'hide',i:19},'H20',true,true]);
  const {clipped,errors,events,orders,motions}=matchPlay(v,p,ref);
  eq(orders,probe?[]:[[4440,74,19]]);
  const main=events.filter(x=>['wake','break','hunt','hide','found','giveup','caught'].includes(x.type))
    .map(x=>[x.t,x.type,x.who??x.job??x.hide]);
  eq(main,[[30,'wake','lamp'],[53,'break','J1'],[60.5,'hunt','lamp'],
    ...probe?[]:[[75.25,'hide','H20'],...hit?[[81.25,'found','lamp'],[81.5,'caught','lamp']]:[[86.25,'giveup','lamp']]]]);
  if(!probe){
    eq([at(4418).cur.held,at(4428).pulses,at(4429).pulses,at(4428).game.torch,at(4429).game.torch],
      [true,0,1,true,false]);
    eq([at(4516).game.phase,at(4516).hide.i],['hidden',19]);
    eq([at(4428).cur.need,at(4429).cur.d,at(4429).cur.spent],[.2,.2,true]);
    delta(at(4428).cur.d,.199,1e-6,'short of opening');
    eq(beats.filter(b=>b.witness.t>=73.5&&b.witness.sees).map(b=>b.witness.t),[73.75]);
  }
  const sight=discovery(beats);
  if(hit){
    eq([hit.step,hit.t,hit.result.caughtBy,last.catch.steps,last.caught.black],[4891,81.5,'lamp',85,true]);
    eq(log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const [key,x] of Object.entries(hit.result))eq(x,s.result[key],key);
    for(const r of log.slice(hit.i)){
      eq([r.game.steps,r.t,r.rule,r.result,r.reports],[hit.step,hit.t,last.rule,hit.result,last.reports]);
    }
  }else eq([s.result,sight.read],[null,[]]);
  return {...stats,callbacks:beats.length,through:s.t,body:s.body,sim:s.rules,actual:hash(beats),
    main,orders,motions,sight,positions:probe?null:positions(beats,!!hit),clipped,errors,shutter:camera(v,p)};
}

// The replay counters differ where a test took extra diagnostic pictures.
// Compare the actual pads, callbacks and corresponding live eye pixels,
// never a diagnostic view from one visit against a player view in another.
export function pairs(visits){
  const {dark}=visits,out={};
  const select=v=>new Map(v.shots.filter(s=>!s.age).map(s=>[s.step,s.frames[0].rgb]));
  const still=select(dark),reference=managed('dark');
  for(const mode of ['probe','read','wait']){
    const v=visits[mode],p=managed(mode),press=checkAt[mode]||Infinity;
    isolate(reference,p);
    const same=[];
    for(const [k,h] of select(v))if(k<press&&still.has(k)){
      eq(h,still.get(k),mode+' live '+k);same.push(k);
    }
    assert(same.length);
    const before=v.beats.filter(b=>b.step<press);
    eq(before,dark.beats.slice(0,before.length),mode+' before press');
    const key=b=>[b.witness.node,b.witness.at,b.witness.mode,b.witness.knows,b.witness.sees];
    const common=v.beats.filter(b=>mode!=='read'||b.witness.t<81.25);
    eq(common.map(key),dark.beats.slice(0,common.length).map(key));
    out[mode]={same,callbacks:before.length,motionThrough:common.at(-1).witness.t};
  }
  return out;
}
