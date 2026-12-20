// R484. Replay the recorded pads, not the guard's coordinates. The
// room's grip decisions are checked separately against the live parts.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {gl} from './xr-edge-pair.mjs';
import {local} from './inset-saved.mjs';
import {inspectBuild,breakerGame} from './comfort-release.mjs';
import {makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeBody} from '../../src/game/body.js';
import {openSession,clockText} from '../../src/game/session.js';
import {WORDS} from '../../src/game/input.js';
import {map,rules,sim,nav,world,hz,per,dt,blank} from './listener-walk.mjs';
import {digest,sha} from './locker-night.mjs';
import {query,walk,eye} from './plant-xr-steps.mjs';
import {near,point,network,replay} from './plant-xr-replay.mjs';
import {checks} from './plant-xr-check.mjs';
import {cover} from './lever-prompt-check.mjs';

const eq=assert.deepEqual,degrees=x=>x*180/Math.PI;
const clean=o=>JSON.parse(JSON.stringify(o));
export function loadSecond(game,dir){
  local(dir);
  const {site,summary,files}=inspectBuild(game);
  try{
    const bytes=read(join(dir,'visit.json.gz')),backup=read(join(dir,'observations.json.gz'));
    const v=JSON.parse(gunzipSync(bytes));
    eq(JSON.parse(gunzipSync(backup)),{...v,shots:v.shots.map(({image,...q})=>q)});
    eq(v.summary,summary);eq(summary.game,breakerGame.game);
    eq([v.script,v.query,v.plan,v.iwer],[breakerGame.js,query,digest(walk()),sha(read('node_modules/iwer/build/iwer.min.js'))]);
    eq([v.device,v.before,v.light],['Meta Quest 3',{phase:'title',night:0},'right']);
    assert(['trace','pictures'].includes(v.mode));
    eq(v.eye,v.mode==='trace'?eye/5:eye);
    assert(v.card&&v.version);
    return {v,dir,served:network(v,files),record:sha(bytes),backup:sha(backup)};
  }finally{site.clean();}
}
export function sample(v,k){
  const rows=v.rows.filter(r=>r.label===k);eq(rows.length,1,k);return rows[0];
}
export function span(v,from,to){
  const a=v.rows.indexOf(sample(v,from)),b=v.rows.indexOf(sample(v,to));
  assert(a<=b,from+' to '+to);return v.rows.slice(a,b+1);
}
export function opening(v,control){
  const old=control.v,leg=walk(),end=sample(old,'inside');
  eq(end,old.rows.at(-1));
  const path=checks.trace(old,leg),night=replay(old),hide=cover(old,'right');
  checks.tablet(old,leg);
  eq([path.steps,night.ticks,hide.hidden,hide.settled,hide.torch],[3166,212,52.25,52.75,false]);
  for(const k of ['summary','script','version','card','iwer','query','plan',
    'device','before','first','light','menu','offset'])eq(v[k],old[k],'opening '+k);
  const keys=old.rows.map(({n,label,head,left,right})=>({n,label,head,left,right}));
  eq(v.opening,{record:control.record,samples:keys.length,controls:digest(keys)});
  // Absolute page clock at the title and idle/photograph draws need
  // not agree. Every shared field and elapsed step does have to agree.
  const strip=(o,z)=>o.rows.slice(0,keys.length).map(r=>{
    const {count,clock,...s}=r;
    if(z)for(const k of ['water','faults','torch','actors','figures','rays','catch','tap'])delete s[k];
    return {...s,clock:clock-o.rows[0].clock};
  });
  const rows=strip(v,true),before=strip(old,false);
  eq(rows.length,before.length);
  for(const [i,r] of rows.entries())eq(r,before[i],'opening batch '+i);
  const beats=v.beats.slice(0,old.beats.length).map(({water,...b})=>{eq(water,null);return b;});
  eq(beats,old.beats,'opening rules and sounds');
  assert(!v.shots.some(q=>q.index<keys.length),'repeat opening photograph');
  return {...v.opening,steps:path.steps,m:path.totalMetres,ticks:night.ticks,
    elapsed:digest(rows),rules:digest(beats),hidden:hide.hidden,settled:hide.settled};
}

// Rigid controller actions: rotate the IWER grip offset first in
// controller space, then into the museum using the player's own yaw.
const orient=([i,j,k,w],[x,y,z])=>{
  near(Math.hypot(i,j,k,w),1);
  const u=2*(j*z-k*y),v=2*(k*x-i*z),b=2*(i*y-j*x);
  return [x+w*u+j*b-k*v,y+w*v+k*u-i*b,z+w*b+i*v-j*u];
};
function pose(r,offset,state){
  const c=Math.cos(state.yaw),s=Math.sin(state.yaw);
  const way=([x,y,z])=>[c*x+s*z,y,-s*x+c*z];
  const add=(p,q)=>p.map((n,i)=>n+q[i]);
  const place=p=>add([state.rx,state.ry,state.rz],way(p));
  const hand=add(r.left.pos,orient(r.left.rot,offset));
  point(hand,r.raw);
  return {hand:place(hand),beam:{from:place(r.right.pos),dir:way(orient(r.right.rot,[0,0,-1]))}};
}
// R487: the open finger, not the controller origin, earns a key.
// The hand acts BEFORE the next draw. Test the faces and active key
// of the preceding draw for all body steps in this controller batch.
// Never consume a reported pressed/use flag as an input.
function contact(r,hand,yaw,previous,focus){
  const [x,y,z]=orient(r.left.rot,XR.fix.tipGlove),c=Math.cos(yaw),s=Math.sin(yaw);
  const tip=[hand[0]+c*x+s*z,hand[1]+y,hand[2]-s*x+c*z];
  let pressed=-1,nearest=Infinity;
  const felt=[];
  if(focus?.kind==='job'&&focus.o.code==='J6'){
    const {parts}=previous.pad;
    for(const [i,key] of parts.entries()){
      const d=tip.map((v,j)=>v-key.face[j]),axis=key.looks;
      const depth=-d.reduce((w,v,j)=>w+v*axis[j],0);
      const side=Math.hypot(...d.map((v,j)=>v+axis[j]*depth));
      felt.push({depth,side});
      if(depth>=XR.fix.in&&depth<=XR.fix.through&&side<=XR.fix.press&&side<nearest){
        nearest=side;pressed=i;
      }
    }
  }
  return {tip,felt,pressed,use:pressed>=0&&pressed===previous.pad.turn};
}
function gamepad(handedness,{axes,buttons,pos,rot}){
  eq(axes.slice(0,2),[null,null]);
  assert(axes.length===4&&axes.slice(2).every(x=>Number.isFinite(x)&&Math.abs(x)<=1));
  assert(buttons.length===7&&buttons.every(x=>x===0||x===1));
  // A missing pose would be a tracking dropout, keeping a closed
  // grip latched. Supply the tracked target ray to the button reader.
  const [x,y,z,w]=rot;
  return {handedness,targetRaySpace:{transform:{
    position:{x:pos[0],y:pos[1],z:pos[2]},orientation:{x,y,z,w}}},
    gamepad:{axes,buttons:buttons.map(value=>({value,pressed:value===1}))}};
}
function ruleInput(actual,recorded,t){
  const rest=h=>{
    const {x,y,fx,fy,fup,fh,...flags}=h;
    return {flags,values:[x,y,fx,fy,...(fup===undefined?[]:[fup,fh])]};
  };
  const a=rest(actual),b=rest(recorded);
  eq(a.flags,b.flags,'rule input at '+t);
  point(a.values,b.values);
}
// R485 also revisits the tap, but with a measured right-stick crouch,
// a walking exit, or a catch split on the exact last body step. These
// are opt-ins. Keep the R484 replay and its receipts strict by default.
export function runPads(v,{walk=false,crouch=false,split=false,cameras=false,caughtInCover=false,
  reset=false,tent=false,from=v.opening.samples,sightStep,entryStep,floorStep,knowledgeStep}={}){
  assert(Number.isSafeInteger(from)&&from>0&&from<v.rows.length);
  // R488 shares R487 through withdrawal, not just through the stall.
  // Still reconstruct J6 contact from the first sensor sample at 799.
  if(tent)eq([v.mode,from,v.opening.samples,reset,cameras,walk,crouch,split,caughtInCover,typeof knowledgeStep],
    ['tent',799,1013,true,true,true,false,false,false,'function']);
  else if(reset)eq([v.mode,from,cameras,walk,split,caughtInCover],['reset',v.opening.samples,true,true,false,false]);
  if(caughtInCover)eq([v.mode,split,v.stop?.phase],['near',false,'caught']);
  let walked=0;
  const free=read('data/free.u8'),sight=world.sight;
  const body=makeBody({map,nav,free,sight,rules}),b=body.state,h=rules.hand;
  const rig=makeRig({grid:nav,free,sight,speeds:rules.player,share:h.crouch/h.eye});
  body.words(WORDS.headset,()=>true,()=>true);
  const input=makeInput();
  let row,wish,was='free',last,readings=0,ran=0,sneaked=0,previous=0,prior,touch;
  const source={read(){
    if(b.phase==='hidden'&&was==='entering'&&rules.stage.hide.lightOff!==false)wish.flashlight=false;
    was=b.phase;
    const motion=rig.ask(wish,b);
    // Ground truth from the sensors on the pieces, not a fix, hide
    // or leave command copied from the rules. The edge only pulses
    // on its crossing frame (a single body step).
    const pulse=row.pulses>previous;
    const tracked=pose(row,v.offset,rig.state);
    touch=prior?contact(row,tracked.hand,rig.state.yaw,prior,b.focus):null;
    const held=pulse||row.piece.use||row.tap?.use||false;
    if(held)assert(wish.grab,'use without grip');
    if(touch?.use)assert(!held&&!wish.grab&&!wish.use,'gripping or pulling on a reset key');
    const use=held||!!touch?.use;
    if(pulse)eq([row.n,row.pulses-previous],[1,1]);
    // R486: consume a camera edge exactly once, even in a long hold.
    // Use the independently replayed button reader and previous camera,
    // not the feed number reported by the recorded tablet.
    const cam=wish.fresh.cam&&wish.tablet?(b.cam+1)%map.cams.length:-1;
    if(cam!==-1)assert(cameras,'unexpected camera advance');
    wish.fresh.cam=false;
    last={...blank,...motion,...tracked,use,cam,tablet:wish.tablet,flashlight:wish.flashlight};
    return last;
  }};
  const session=openSession({sim,nav,map,rules,seed:query.seed,body,source});
  const n=session.night,events=[],rooms=[],wet=[],dry=[],nearest={},modes={},actions=[],sightings={},lines={};
  eq(v.first.hides.open,session.state().hides.open);eq(v.first.order,session.state().order);
  session.onStep((sounds,told,s)=>{
    const f=v.beats[readings++],p=n.P;
    assert(f,'unrecorded rules tick');
    eq([f.step,f.prev,f.rule,f.t,f.room],[b.steps,b.phase,n.step,n.t,s.state().player.room]);
    point([f.x,f.z],[b.x,b.z]);ruleInput(s.inputs.at(-1),f.input,n.t);
    eq([f.fixing,f.enter,f.hideIdx,f.hidden,f.exit],[p.fixing,p.entering,p.hideIdx,p.hidden,p.exiting]);
    eq([f.dark,f.water,f.jobs,f.events,f.sounds],clean([n.F.dark,n.F.water,n.jobs,told,sounds]),'rules at '+n.t);
    if(tent&&b.steps>=v.rows[v.opening.samples-1].game.steps)
      knowledgeStep({t:n.t,step:b.steps+1,
        actors:n.C.map(c=>[c.id,c.knowsHide,c.heardHide,c.heardAt,c.sees,c.node])});
    if(rooms.at(-1)!==f.room)rooms.push(f.room);
    for(const e of told)events.push({t:n.t,step:b.steps+1,...e});
    for(const e of sounds)if(e.what==='steps')(e.wet?wet:dry).push({t:n.t,pace:e.pace,room:f.room});
    if(f.input.hide>=0||f.input.leave||f.input.fix>=0)
      actions.push([n.t,f.input.hide,f.input.leave,f.input.fix]);
    const alive=n.C.filter(c=>c.awake);
    eq(alive.length,f.awake.length);
    for(const [i,c] of alive.entries()){
      const a=f.awake[i];
      eq([c.id,c.mode],[a.id,a.mode]);point(n.posOf(c),a.pos);point([c.eP,c.dP],[a.direct,a.path]);
      (modes[c.id]??=new Set()).add(c.mode);
      if(n.t>v.rows[from-1].t&&c.eP<(nearest[c.id]?.m??Infinity))
        nearest[c.id]={m:c.eP,t:n.t,room:f.room,mode:c.mode,phase:b.phase};
    }
  });
  const start=sample(v,'start');
  for(const [i,r] of v.rows.entries()){
    const g=r.game;row=r;
    prior=reset&&i>=from?v.rows[i-1]:null;
    eq([r.present,r.eyes,r.wish.hands,r.seen,r.source,r.light,r.mirrored],
      [true,2,2,'visible','VR sticks and hands','right',[1,1]]);
    if(i)assert(r.count>v.rows[i-1].count);
    assert(Number.isInteger(r.n)&&r.n>=0&&r.n<=hz);
    point(r.head.slice(0,3),[0,h.eye,0]);point(r.head.slice(4,6),[0,0]);
    const pad={inputSources:['left','right'].map(k=>gamepad(k,r[k]))};
    wish=input.read(pad,{getPose:p=>p},{},r.n/hz);
    if(i<2)continue;
    const pitch=2*Math.atan2(r.head[3],r.head[6]);
    rig.setHead(0,r.head[1],0,0,pitch);
    if(r===start){
      eq([i,r.n,g.steps,r.right.buttons[0]],[2,0,0,1]);
      input.stale();wish.flashlight=true;wish.tablet=false;
      // This placement is the isolated replay rig at the game's own
      // starting door. The browser receives no position or game state.
      rig.place(b.x,b.z,b.yaw);continue;
    }
    assert(r.n>0);
    const before=b.phase;
    const initial=b.steps;
    // A final batch can straddle the end of the night. The page still
    // advances the catch animation but no longer steps the guard.
    for(let j=0;j<r.n&&!session.over;j++){
      const {x,z}=b;
      // finishEnter checks the Statue node BEFORE its movement this
      // tick. Capture only scalar observations in the isolated replay.
      // The interpolated root in a later draw is not a substitute.
      if(entryStep&&b.steps%per===0&&n.P.entering>0&&n.P.entering<=rules.dt){
        const c=n.C[0],h=nav.hides[n.P.hideIdx];
        entryStep({step:b.steps+1,code:h.code,at:n.step*rules.dt,awake:c.awake,
          actor:c.node,stall:h.node,lit:n.playerLit(),mode:c.mode,
          ...(tent?{lampSaw:n.C[1].awake&&n.C[1].sees}:{})});
      }
      session.step();
      const spot=b.phase==='free'?null:body.hides[b.hidden];
      rig.after(b,crouch&&wish.crouch,spot&&{phase:b.phase,eye:spot.eye,roof:spot.roof});
      if(b.phase==='free'){
        assert(body.ok(b.x,b.z),'off the floor at '+b.steps);
        if(i>=from&&floorStep)floorStep({step:b.steps,t:n.t,x:b.x,z:b.z,pace:b.pace});
        // A batch of stick input can span a second. Check the sight
        // grid between the recorded endpoints as well. This replays a
        // line to the figure's root, NOT rendered eyes or pixel tests.
        if(i>=from&&!session.over){
          const here=rig.rig(0);
          for(const [id,actor] of n.C.entries()){
            if(!actor.awake)continue;
            const c=session.creature(id,0);
            const l=lines[c.id]??={steps:0,clear:0,first:null,closest:null};
            const m=Math.hypot(c.x-here.x,c.z-here.z),clear=body.clearLine(here.x,here.z,c.x,c.z);
            const stamp={step:b.steps,t:n.t,mode:c.mode,metres:m,clear};
            if(id===0&&sightStep)sightStep({...stamp,x:here.x,z:here.z,yaw:degrees(here.yaw),root:[c.x,c.z]});
            l.steps++;
            if(clear){l.clear++;l.first??=stamp;}
            if(!l.closest||m<l.closest.metres)l.closest=stamp;
          }
        }
        const moved=wish.pace!=='still';
        near(Math.hypot(b.x-x,b.z-z),moved?rules.player[wish.pace]/hz:0);
        if(moved){
          eq(b.pace,wish.pace);
          if(b.pace==='run')ran++;
          else if(walk&&b.pace==='walk')walked++;
          else{eq(b.pace,'sneak');sneaked++;}
        }
      }
    }
    if(before==='free'&&b.phase!=='free'){
      const spot=body.hides[b.hidden];
      rig.face(Math.atan2(-(spot.lx-spot.x),-(spot.lz-spot.z)));
    }
    const a=rig.rig(0),state=session.state(),tag=r.label+' step '+b.steps;
    eq([r.player,r.actors,r.faults,r.water,r.dark],clean([state.player,state.creatures,state.faults,
      state.effects.water,state.effects.dark]),tag);
    if(prior){
      point(r.tip,touch.tip);
      eq([r.pad.pressed,r.pad.use,r.strobe,r.clockText,r.result],
        [touch.pressed,touch.use,state.effects.strobe,state.clock,clean(state.result)],tag);
      for(const [j,d] of touch.felt.entries()){
        const part=r.pad.parts[j];
        point([part.depth,part.side],[d.depth,d.side]);
      }
    }
    if(session.over){
      if(reset){
        // A closing shot has its own camera. Only the guard and night
        // freeze here; check the post-night pictures separately.
        const caught=n.result.reason==='caught';
        eq([r.phase,r.asked,g.steps,r.rule,r.t,r.clock-start.clock],
          [caught?'caught':'dawn',b.steps,b.steps,n.step,n.t,initial+r.n],tag);
        eq(caught?r.catch.steps:0,initial+r.n-b.steps);
        point([g.x,g.z,g.shownX,g.shownZ],[b.x,b.z,b.px,b.pz]);
        break;
      }
      if(caughtInCover){
        // The last neutral second straddles a witnessed entry loss.
        // Body and rules stop together. The XR rig continues at the
        // height of the stall while the catch plays, not in free mode.
        const spot=body.hides[b.hidden],rest=initial+r.n-b.steps;
        eq([i,r.phase,r.label,g.steps,r.asked,g.phase,b.phase,g.hidden,b.hidden],
          [v.rows.length-1,'caught','interruption',b.steps,b.steps,'hidden','hidden',22,22]);
        eq([r.clock-start.clock,r.n,r.catch.steps,r.t,r.rule,r.game.crouch,rest],
          [initial+r.n,hz,rest,n.t,n.step,false,hz/2]);
        eq([wish.grab,wish.tablet,wish.flashlight,r.intent.use],[false,false,false,false]);
        point([g.x,g.z,g.shownX,g.shownZ],[b.x,b.z,b.px,b.pz]);
        for(let k=0;k<rest;k++)rig.idle(wish,false,{phase:'hidden',eye:spot.eye,roof:spot.roof});
        const finalRig=rig.rig(0);
        point([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],[finalRig.x,finalRig.y,finalRig.z,degrees(finalRig.yaw)]);
        break;
      }
      if(split){
        eq([r.phase,r.asked,g.steps,r.rule,r.t,r.clock-start.clock,g.steps-initial,r.catch.steps],
          ['caught',b.steps,b.steps,n.step,n.t,b.steps,1,0],tag);
        point([g.x,g.z,g.shownX,g.shownZ],[b.x,b.z,b.px,b.pz]);
        point([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],[a.x,a.y,a.z,degrees(a.yaw)]);
        break; // the separately checked animation has no rules or body steps
      }
      eq([i,r.phase,sample(v,'near-stall').game.steps,r.asked,g.steps,r.rule,r.t],
        [v.rows.length-1,'caught',b.steps,b.steps,b.steps,n.step,n.t],tag);
      eq([r.clock-start.clock,g.steps-initial,r.catch.steps],[initial+r.n,4,r.n-4]);
      point([g.x,g.z,g.shownX,g.shownZ],[b.x,b.z,b.px,b.pz]);
      // The game body is frozen at the catch. The headset still
      // processes each remaining frame via idle(), as in xr/index.
      for(let j=0;j<r.catch.steps;j++)rig.idle(wish,false,null);
      const finalRig=rig.rig(0);
      point([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],[finalRig.x,finalRig.y,finalRig.z,degrees(finalRig.yaw)]);
      break;
    }
    point([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],[a.x,a.y,a.z,degrees(a.yaw)]);
    point([g.x,g.z,g.shownX,g.shownZ,g.yaw,g.pitch,g.eye,g.speed,r.body.look],
      [b.x,b.z,b.px,b.pz,degrees(b.yaw),degrees(b.pitch),b.eye,Math.hypot(b.px-b.x,b.pz-b.z)*hz,degrees(rig.state.look)]);
    eq([r.phase,r.clock-start.clock,r.asked,g.steps,g.phase,g.hidden,g.holding,g.pace,g.crouch,g.cam,
      g.tablet,g.torch,r.rule,r.t,g.focus,g.prompt],
      ['night',b.steps,b.steps,b.steps,b.phase,b.hidden,-1,b.pace,crouch&&b.crouch,b.cam,b.tablet,b.torch,
        Math.ceil(b.steps/per),(n.step-1)*dt,b.focus?{kind:b.focus.kind,i:b.focus.i}:null,b.prompt],tag);
    // Compare the *drawn* positions too. They follow the rules with
    // interpolation, so a distance to a rules node isn't a sighting.
    // The two-dimensional grid is a separate check, not a pixel mask.
    eq([r.figures.length,r.rays.length],[n.C.length,n.C.length],tag);
    for(const [j,f] of r.figures.entries()){
      const c=session.creature(j,0),hit=r.rays[j];
      eq([f.shown,f.at[0],f.at[2]],[c.awake||j===0,+c.x.toFixed(2),+c.z.toFixed(2)],tag);
      if(!c.awake){eq(hit,null);continue;}
      if(i<from||b.phase!=='free')continue;
      const counter=sightings[c.id]??={frames:0,measured:0,projected:0,clear:0,both:0,first:null};
      counter.frames++;
      if(hit!==null){
        eq(hit.length,2,tag);assert(hit.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=64*64));
        counter.measured++;
      }
      const projected=!!hit?.some(Boolean),clear=body.clearLine(a.x,a.z,c.x,c.z);
      counter.projected+=+projected;counter.clear+=+clear;
      if(projected&&clear){
        counter.both++;
        counter.first??={step:b.steps,t:n.t,label:r.label,eyes:hit,shown:f.at,head:[a.x,a.z]};
      }
    }
    eq([r.wish.pace,r.wish.turn,r.wish.flashlight,r.wish.grab,r.wish.tablet,r.wish.use,r.wish.crouch,r.body.following],
      [wish.pace,wish.turn,wish.flashlight,wish.grab,wish.tablet,false,crouch&&wish.crouch,false],tag);
    eq([r.intent.use,r.intent.tablet,r.intent.flashlight,r.intent.grab,r.intent.throw,r.intent.pace,
      r.intent.cam,r.intent.crouch,r.intent.held],
      [last.use,last.tablet,last.flashlight,false,false,last.pace,last.cam,crouch&&last.crouch,null],tag);
    point(r.intent.move,last.move);point(r.intent.turn,last.turn);
    point(r.intent.beam.dir,last.beam.dir);point(r.intent.beam.from,last.beam.from);
    point(r.intent.hand,last.hand);point(r.grip,last.hand);
    previous=r.pulses;
  }
  eq([readings,n.step,n.t,session.over],[v.beats.length,v.final.step,v.final.t,v.final.over]);
  const end=session.state();
  for(const k of Object.keys(end))
    eq(v.final[k],clean(end[k]),'final '+k);
  return {steps:b.steps,ticks:readings,t:n.t,rooms,events,actions,ran,sneaked,runMetres:ran*rules.player.run/hz,
    sneakMetres:sneaked*rules.player.sneak/hz,wet,dryCount:dry.length,nearest,lines,sightings,
    modes:Object.fromEntries(Object.entries(modes).map(([id,v])=>[id,[...v]])),
    input:digest(v.beats.map(b=>b.input)),poses:digest(v.rows.map(r=>r.game)),
    ...(walk?{walked,walkMetres:walked*rules.player.walk/hz}:{})};
}

// A decoded colour buffer and two independent per-eye digests. When
// checking the new recording retain the original readPixels comparison.
export async function stereo(bytes,size,shot,black=false){
  const {data,info}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[size*2,size,3]);
  const probes=[0,1].map(i=>gl(data,size,i)),rgb=sha(data),webp=sha(bytes);
  if(shot)eq([webp,rgb,probes],[shot.image.webp,shot.image.rgb,shot.gl],shot.label);
  const eyes=probes.map((p,i)=>{
    if(black)eq([p.mean,p.lit],[0,0]);else assert(p.mean>0&&p.lit>0);
    const b=Buffer.alloc(3*size*size);
    for(let y=0;y<size;y++){
      const x=(2*y+i)*3*size;
      data.copy(b,3*size*y,x,x+3*size);
    }
    return sha(b);
  });
  if(black)eq(...eyes);else assert.notEqual(...eyes);
  return {gl:probes,eyes,rgb,webp};
}
export async function photos(v,dir){
  const records=[];
  eq(readdirSync(dir).sort(),['observations.json.gz','visit.json.gz',...v.shots.map(s=>s.label+'.webp')].sort());
  for(const s of v.shots){
    assert(/^[a-z]+(?:-[a-z0-9]+)*$/.test(s.label)&&s.index>(records.at(-1)?.index??-1));
    const r=v.rows[s.index];
    eq(r,sample(v,s.label));
    eq([s.step,s.rig,s.veil,s.tap,s.edge,s.torch],[r.game.steps,r.rig,r.veil,r.tap.part,r.drawn,r.torch]);
    if(r.hide)eq(s.hide,r.hide);
    eq(s.frame,r.count+1);
    if(v.rows[s.index+1])eq(v.rows[s.index+1].count,s.frame+1);
    const pitch=degrees(2*Math.atan2(r.head[3],r.head[6]));
    point([s.head.x,s.head.y,s.head.z,s.head.pitch,s.head.roll,s.head.eyesApart],
      [r.rig.x,r.rig.y+r.head[1],r.rig.z,pitch,0,.063]);
    near(Math.cos((s.head.yaw-r.rig.yaw)*Math.PI/180),1);
    if(r.phase==='caught'){
      // In the catch the XR rig has already settled to the last body
      // position, while shownZ still stores the prior walking step.
      eq([s.index,r.catch.steps],[v.rows.length-1,23]);
      point([s.head.x,s.head.z],[r.game.x,r.game.z]);
      point([r.game.x-r.game.shownX,r.game.z-r.game.shownZ],[0,rules.player.sneak/hz]);
    }else point([s.head.x,s.head.z],[r.game.shownX,r.game.shownZ]);
    const measured=await stereo(read(join(dir,s.label+'.webp')),v.eye,s);
    // Only the raised tablet shows a clock. Keep the in-memory record
    // identical to the JSON, which omits keys with undefined values.
    const clock=r.tabletWords?.clock;
    eq(clock,r.game.tablet?clockText(r.t,rules.night):undefined,s.label+' tablet clock');
    records.push({label:s.label,index:s.index,step:s.step,t:r.t,...(r.game.tablet?{clock}:{}),room:r.player.room,
      light:r.game.torch,prompt:r.prompt,...measured});
  }
  eq(records,clean(records),'stereo observations must survive a JSON round trip');
  eq(new Set(records.flatMap(s=>s.eyes)).size,records.length*2);
  return records;
}

// The original 640-pixel run finished the game and wrote all lossless
// frames, then failed at metadata assembly. Its console log survives,
// NOT its full telemetry. Treat those as separate from the 128px run.
export function matchLog(v,text){
  const lines=text.split('\n').filter(s=>s.startsWith('Second XR '));
  eq(lines.pop(),'Second XR result {');
  const stop=lines.pop();
  assert(stop.startsWith('Second XR stop '));eq(JSON.parse(stop.slice('Second XR stop '.length)),v.stop);
  const rows=v.rows.filter(r=>r.label&&r.player&&!r.label.startsWith('pass-'));
  eq(lines.length,rows.length);
  for(const [i,r] of rows.entries()){
    const q=[r.faults[1]?.worked,r.tap?.part.held,r.edge?.d,r.pulses,r.player.hidden,r.player.flashlight];
    const s=['Second XR',r.label,r.game.steps,r.t,r.game.phase,r.player.room,String(r.prompt),JSON.stringify(q)].join(' ');
    eq(lines[i],s,'unmatched label '+r.label);
  }
  return {labels:lines.length,hash:digest(lines)};
}
export async function originals(dir,v,pairs){
  // This recovery applies only to the pinned failed visit, never to a
  // new attempt. Normal reproduction consumes the new full-size visit.
  eq(resolve(dir),resolve('out/work/trace376'));
  const root='out/work/second376',manifest=read('out/work/saved376.sha');
  const record=sha(manifest);
  eq(record,'1beeeadec1fe1e3258b6da891254de9abd2d3bfe4eb7278f6c65af7f8c354186');
  const pins=new Map(manifest.toString().trimEnd().split('\n').map(l=>l.split('  ').reverse()));
  const check=(path,f=path)=>{const b=read(path);eq(sha(b),pins.get(f),path);return b;};
  const script=sha(check('out/work/original376.mjs','tools/lib/second-xr-live.mjs'));
  const log=check('out/work/checks376-live.out'),text=log.toString();
  assert(text.includes('} 1530 ticks 14 pairs')&&text.includes("Cannot access 'record' before initialization"));
  assert(text.trimEnd().endsWith('exit 1'));
  const report=matchLog(v,text);
  const matched=pairs.filter(q=>!['toward-stalls','toward-door'].includes(q.label));
  eq(matched.length,14);
  eq(readdirSync(root).sort(),matched.map(q=>q.label+'.webp').sort());
  const photos=[];
  for(const p of matched){
    const {label}=p,b=check(join(root,label+'.webp'));
    // The projected-head snapshot gained its label *after* console
    // output. Do not transplant a time from the new visit.
    const r=label.startsWith('pass-')?null:sample(v,label);
    photos.push({label,step:r?.game.steps??null,t:r?.t??null,...await stereo(b,eye)});
  }
  eq(new Set(photos.flatMap(p=>p.eyes)).size,photos.length*2);
  return {photos,record,original:{...report,script,log:sha(log),size:eye}};
}
