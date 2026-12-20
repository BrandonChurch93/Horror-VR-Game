// R484. A full, unplaced VR attempt. The second job is fixed, but
// the Statue interrupts the approach to the middle stall.
// node tools/lib/second-xr-check.mjs GAME CONTROL VISIT REPORT write|read
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {clockText} from '../../src/game/session.js';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {hz,per,dt,map,nav,rules,sim,world} from './listener-walk.mjs';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {near,point,gap} from './plant-xr-replay.mjs';
import {load,menu} from './lever-prompt-check.mjs';
import {sample as at,span,opening,runPads,photos,loadSecond,originals} from './second-xr-replay.mjs';

const eq=assert.deepEqual,W=XR.way,F=XR.fix,H=rules.hand,pl=rules.player;
const stamp=r=>({step:r.game.steps,t:r.t,rule:r.rule});
const mm=v=>Math.round(v*1000),feet=r=>[r.game.x,r.game.z],shown=r=>[r.game.shownX,r.game.shownZ];
const room=JSON.parse(read('data/rooms/rest.json'));
const prop=JSON.parse(read('data/props.json')).tap_handle;
const item=k=>room.own_things.find(j=>j.code===k);
const spot=k=>map.hides.find(h=>h.code===k),number=k=>nav.hides.findIndex(h=>h.code===k);
const tap=map.jobs.find(j=>j.code==='J12');
const floor=makeBody({nav,map,free:read('data/free.u8'),sight:world.sight,rules});
const job=r=>r.faults[1];
const events=(v,type)=>v.beats.flatMap(b=>b.events.filter(e=>e.type===type).map(e=>[b.t,e.job??e.hide??null]));
const heard=(v,what)=>v.beats.flatMap(b=>b.sounds.filter(s=>s.what===what).map(s=>[b.t,s.job??s.spot??null]));
const round=x=>+x.toFixed(6);

// The emulator has no arm-length limit. Report the distance to the
// actual tracked grip, not the distance to the map pin, the controller
// ray or the end of the animation. These samples all have still feet.
export function reach(rows,expected=H.eye){
  assert(rows.length);
  const samples=rows.map(r=>{
    const q=r.rig,eye=[q.x,q.y+r.head[1],q.z],p=r.grip;
    point(r.head.slice(0,3),[0,H.eye,0]);
    near(eye[1],expected);near(r.game.speed,0);
    point([q.x,q.z],feet(r));point(r.intent.hand,p);
    point([r.body.hx,r.body.eye,r.body.hz],eye);
    const side=Math.hypot(p[0]-q.x,p[2]-q.z),down=eye[1]-p[1];
    near(side,Math.hypot(r.raw[0],r.raw[2]));near(down,r.head[1]-r.raw[1]);
    const distance=gap(eye,p);
    near(distance,Math.hypot(side,down));near(distance,gap(r.head.slice(0,3),r.raw));
    return {...stamp(r),horizontal:round(side),below:round(down),metres:round(distance)};
  });
  const byDistance=samples.slice().sort((a,b)=>a.metres-b.metres);
  return {count:samples.length,initial:samples[0],last:samples.at(-1),
    nearest:byDistance[0],farthest:byDistance.at(-1)};
}

// A geometric comparison only. Do not move the guard, skip a step,
// set a pose or claim that the nearer position has been played.
// Advance in full forward sneak increments on the same collision
// grid until the first blocked step. Keep the tested hand path fixed.
export function approach(grip){
  const {x,z,yaw}=grip.game,[gx,gy,gz]=grip.grip;
  point([x,z],[tap.x,tap.y]);near(Math.cos(yaw*Math.PI/180),1);
  const delta=pl.sneak/hz,stop=Math.ceil((z-gz)/delta);
  assert(stop>0&&floor.ok(x,z));
  let n=0;
  while(n<stop&&floor.ok(x,z-delta*(n+1)))n++;
  const last=z-delta*n,blocked=last-delta;
  assert(n>0&&n<stop&&floor.ok(x,last)&&!floor.ok(x,blocked));
  assert(last>gz&&floor.clearLine(x,z,x,last));
  const horizontal=Math.hypot(x-gx,last-gz),drop=H.eye-gy;
  return {freeSteps:n,forward:round(delta*n),last:[round(x),round(last)],firstBlocked:[round(x),round(blocked)],
    horizontal:round(horizontal),standing:round(Math.hypot(horizontal,drop)),
    crouched:round(Math.hypot(horizontal,H.crouch-gy))};
}

function words(r,expected){
  eq([r.prompt,r.game.prompt,r.lines],[expected,expected,[expected]],r.label);
  if(r.label)eq(r.words,r.lines);
  eq(r.inside.length,2);
  for(const {ahead,whole,across,down} of r.inside){
    assert(ahead&&whole,r.label);
    for(const [a,b] of [across,down])assert(0<=a&&a<b&&b<=1,r.label);
  }
}
function tablet(v,tag,broken){
  const rows=span(v,tag+'-raise',tag+'-down'),r=at(v,tag);
  eq(rows.map(q=>[q.n,q.left.buttons[4],q.game.tablet]),
    [[1,1,true],[2*per,0,true],[1,1,false],[2*per,0,false]]);
  eq([r.player.tablet,r.tablet,r.attached,r.tabletEyes.length],[true,true,true,2]);
  for(const q of r.tabletEyes)assert(q.front&&q.worst<1,'tablet outside '+tag);
  const a=r.tabletWords,w='Tap ('+tap.place+')',none='Nothing broken right now.';
  eq([a.camera,a.cameras,a.name,a.noPicture,a.clock],[1,map.cams.length,'Lobby',null,clockText(r.t,rules.night)]);
  eq(a.sheet,broken?'Broken: '+tap.what+' ('+tap.place+')':none);
  eq(a.jobs,broken?[{code:'J12',words:w,row:2}]:[]);
  eq(a.lines,[a.clock+'    Camera 1 of 9: Lobby',broken?'Broken: '+w:none]);
  eq(rows.at(-1).player.tablet,false);
  return {...stamp(r),line:a.lines[1],clock:a.clock,eyeBounds:r.tabletEyes.map(e=>e.worst)};
}

export function alarm(v){
  const b=v.beats.find(f=>f.jobs[1]),wait=span(v,'inside','second-alert-raise').slice(1,-1);
  assert(wait.length>0);
  eq([b.t,b.prev,b.hidden,b.input.flash,b.input.tablet,b.jobs[1].code,b.jobs[1].brokeAt,b.jobs[1].prog],
    [288.25,'hidden',number('H7'),false,false,'J12',b.t,0]);
  eq(events(v,'break'),[[27,'J1'],[b.t,'J12']]);
  eq(heard(v,'fault starts'),events(v,'break'));
  for(const [i,r] of wait.entries()){
    eq([r.n,r.game.phase,r.game.torch,r.torch.on,r.game.tablet,r.player.hidden,r.player.flashlight,
      r.shell,r.pulses,r.edge.held,r.faults.length],[hz,'hidden',false,false,false,'H7',false,true,1,false,
      i===wait.length-1?2:1]);
    point(feet(r),[spot('H7').x,spot('H7').y]);
  }
  assert(b.step<wait.at(-1).game.steps&&b.step>=wait.at(-1).game.steps-hz);
  const page=tablet(v,'second-alert',true);
  eq([at(v,'second-alert').player.hidden,at(v,'second-alert').player.flashlight],['H7',false]);
  return {start:b.t,step:b.step+1,walk:b.jobs[1].walk,waits:wait.length,observed:stamp(wait.at(-1)),page};
}

// The stall leaf swings on the way in, but its inside edge is pushed
// straight out. Both the boilers and the tent use a straight slide.
// Test against the map, not the handle's own reported position.
const edges={
  exit:['H7','out','soft','exit-offer',1],
  pull:['H23','in','shut','stall',2],
  push:['H23','out','shut','push-offer',3],
  flap:['H12','in','soft','tent',4],
};
export function edge(v,tag,torch=tag==='pull'){
  assert(Object.hasOwn(edges,tag));
  const [code,mode,kind,label,pulses]=edges[tag],h=spot(code),id=number(code);
  const out=mode==='out',swing=tag==='pull',need=out?W.inside.push:W.pull,k=mm(need);
  eq([h.kind,h.posture,h.entry,k],[kind,'stand','quiet',out?150:200]);
  assert(v.first.hides.open.includes(code));
  const z=Math.sign(h.ey-h.y);
  const hand=out?[h.x+z*W.inside.aside,H.eye-W.inside.under,h.y+z*W.inside.far]:
    swing?item(code).grip:JSON.parse(read('data/rooms/armour.json')).own_things.find(o=>o.code===code).grip;
  const way=tag==='exit'?[1,0,0]:[0,0,-1],width=W.aside*2;
  const path=d=>!swing?hand.map((x,j)=>x+d*way[j]):
    [hand[0]-width+Math.sqrt(width**2-d**2),hand[1],hand[2]-d];
  const action=kind==='soft'?'drawn aside':out?'pushed open':'pulled open';
  const line='Left grip on the edge, '+action+': '+(out?'get out':'hide in here ('+h.name+')');
  const offer=at(v,label),touch=at(v,tag+'-contact'),grip=at(v,tag+'-grip'),
    short=at(v,tag+'-short'),sent=at(v,tag+'-request'),yes=at(v,tag+'-accepted');
  eq([touch.n,grip.n,touch.edge.held,grip.edge.held],[3,1,false,true]);
  point(touch.grip,hand);point(grip.grip,hand);
  const before=out?'hidden':'free',after=out?'exiting':'entering';
  const taps=span(v,offer.label,sent.label);
  for(const r of taps){
    words(r,line);
    eq(r.drawn,r.edge);
    eq([r.edge.code,r.edge.mode,r.edge.open,r.edge.given,r.edge.kind,r.edge.need],
      [code,mode,true,!out,kind,need]);
    point(r.edge.rest,hand);point(r.edge.way,way);
    eq([r.player.hidden,r.game.phase,r.game.focus,r.shell,r.game.torch,r.intent.use,r.pulses],
      [out?code:null,before,out?null:{kind:'hide',i:id},out,torch,r===sent,pulses+ +(r===sent)]);
    point(feet(r),out?[h.x,h.y]:[h.ex,h.ey]);
  }
  const held=span(v,grip.label,sent.label),steps=[0,40,80,120,...(out?[]:[160]),k-1,k+2];
  eq(held.length,steps.length);
  const moves=held.map((r,i)=>{
    const d=steps[i]/1000,edge=r.edge,accepted=i===steps.length-1;
    const bound=Math.min(need,d),prev=i?steps[i-1]/1000:0;
    const target=path(prev).map((x,j)=>x+(d-prev)*way[j]);
    point(r.grip,target);point(edge.handle,path(bound));near(edge.d,bound);
    if(swing)near(gap(edge.handle,[hand[0]-width,hand[1],hand[2]]),width);
    eq([r.n,r.left.buttons[1],r.wish.grab,edge.held,edge.spent],[!i||accepted?1:4,1,true,true,accepted]);
    return {...stamp(r),along:steps[i],edge:mm(edge.d),chord:mm(gap(r.grip,hand)),handle:edge.handle,pulses:r.pulses};
  });
  const last={code,kind,open:true,mode,step:short.game.steps};
  eq(sent.game.steps,last.step+1);
  const inputs=v.beats.filter(b=>out?b.input.leave&&(tag==='exit'||b.hideIdx===id):b.input.hide===id);
  eq(inputs.length,1);
  const b=inputs[0],accept=b.step+1;
  eq([b.prev,b.input.fix,b.input.tablet,b.input.pace,b.input.flash,b.hidden,b.hideIdx],
    [before,-1,false,'still',torch,out?id:-1,id]);
  eq(accept,Math.ceil(sent.game.steps/per)*per+1);
  eq([yes.game.steps,yes.n,yes.t,yes.game.phase,yes.player.gettingIn,yes.player.gettingOut],
    [accept,1,b.t,after,!out,out]);
  for(const r of span(v,sent.label,yes.label)){
    eq([r.last,r.pulses,r.intent.use,r.left.buttons[1],r.game.phase],
      [last,pulses+1,r===sent,+(r===sent),r===yes?after:before]);
  }
  const sum=held.slice(1).reduce((d,r,i)=>d+gap(r.grip,held[i].grip),0);
  return {code,mode,kind,need:k,offer:stamp(offer),line,hand,way,moves,reach:reach(held),request:stamp(sent),accepted:stamp(yes),
    pending:accept-sent.game.steps-1,gripChord:mm(gap(sent.grip,hand)),gripSegments:mm(sum),
    handleSideways:swing?mm(hand[0]-path(need)[0]):0,handleTravel:swing?mm(width*Math.asin(need/width)):k};
}

export function exit(v,tag='exit'){
  const stall=tag==='push';assert(stall||tag==='exit');
  const a=edge(v,tag),h=spot(a.code),sign=Math.sign(h.ey-h.y);
  const n=(Math.ceil(pl.hideExit/dt)-1)*per;
  const track=span(v,tag+'-accepted',stall?'free':'first-free'),free=track.at(-1);
  // The first leg also has an 'outside' sample. A later exit must
  // have exactly one matching view after this door clears.
  const after={rows:v.rows.slice(v.rows.indexOf(free)+1)};
  const clear=at(after,stall?'outside':'outside-clear'),step=at(after,stall?'step-out':'first-step');
  eq(track.length,n+1);
  const out=[[h.x,h.y],[h.ex,h.ey]],dist=gap(...out);
  for(const [i,r] of track.entries()){
    const leaving=i<n,k=Math.min(1,(i+1)/n),old=Math.min(1,i/n);
    eq([r.n,r.game.steps,r.game.phase,r.player.hidden,r.player.gettingOut,r.game.torch,r.pulses],
      [1,a.accepted.step+i,leaving?'exiting':'free',leaving?h.code:null,leaving,false,stall?4:2]);
    point(feet(r),[h.x,h.y+sign*dist*k]);point(shown(r),[h.x,h.y+sign*dist*old]);
    point([r.rig.x,r.rig.z],shown(r));
    near(r.game.speed,leaving?dist*hz/n:0);
    if(leaving)eq(r.veil.cut,1);
    eq(r.intent.use,false);
  }
  const last=at(v,stall?'last-out':'last-exit');
  eq(last.game.steps+1,free.game.steps);point(feet(last),feet(free));
  eq(events(v,'unhide'),stall?[[at(v,'first-free').t,null],[free.t,null]]:[[free.t,null]]);
  eq(heard(v,'out of hiding'),events(v,'unhide'));
  eq([clear.n,clear.game.phase,clear.shell,clear.game.torch,clear.player.flashlight,clear.torch.on,
    clear.veil.dark,clear.veil.cut],[2*per,'free',false,false,false,false,0,0]);
  point(feet(clear),feet(free));point(shown(clear),feet(clear));
  eq([step.n,step.game.steps,step.game.pace,step.wish.turn,step.game.torch,step.player.gettingOut],
    [1,clear.game.steps+1,'sneak',0,false,false]);
  point(step.left.axes.slice(2),[0,-.5]);point(feet(step),[h.ex,h.ey+sign*pl.sneak/hz]);
  near(step.game.speed,pl.sneak);point(shown(step),feet(clear));
  return {...a,steps:n,metres:dist,perStep:dist/n,last:stamp(last),free:stamp(free),
    discontinuity:gap(feet(last),feet(free)),cutAtFree:free.veil.cut,clear:stamp(clear),firstMove:stamp(step)};
}

// Sensor pose from the controller. Use the rig as DISPLAYED, not
// the next body position. A hiding spot can push the light origin
// outside furniture, so only compare its origin on the free floor.
function lamp(r){
  const {pos,rot:[i,j,k,w]}=r.right;
  const a=r.rig.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  const way=([x,y,z])=>[c*x+s*z,y,-s*x+c*z];
  const d=way([-2*(i*k+j*w),2*(i*w-j*k),2*(i*i+j*j)-1]);
  eq(r.torch.on,r.game.torch,r.label);
  point(r.torch.aim,r.torch.pos.map((x,t)=>x+10*d[t]));
  if(r.game.phase==='free')point(r.torch.pos,way(pos).map((x,t)=>x+[r.rig.x,r.rig.y,r.rig.z][t]));
}
export function route(v,night){
  const leg=span(v,'outside-clear','near-stall');
  const stops=[['outside-clear',53.6,3.5],['plant-aisle',53.6,5.8],['door-line',55,5.8],
    ['service',55,11.8],['hall-door',30,11.8],['plinth',30,15.6],['return-hall',26,15.6],
    ['aisle',26,24.6],['south-aisle',29.4,24.6],['return-lobby',29.4,30.6],
    ['skirt',32,30.6],['lobby-cross',32,37.5],['rest-door',34,37.5],['basin',37.9,37.5],['sink',tap.x,tap.y],
    ['back',37.9,37.5],['middle',36.5,37.5],['near-stall',spot('H23').ex,37.5+4*pl.sneak/hz]];
  const seen=leg.filter(r=>stops.some(([k])=>k===r.label));
  eq(seen.map(r=>r.label),stops.map(([k])=>k));
  let path=0,toSink=0;
  for(const [i,r] of seen.entries()){
    point(feet(r),stops[i].slice(1));
    if(i)path+=gap(feet(r),feet(seen[i-1]));
    if(r.label==='sink')toSink=path;
  }
  const turns=[];
  let stride=0;
  for(const [i,r] of leg.entries()){
    const l=r.left.axes.slice(2),t=r.right.axes.slice(2),d=i?gap(feet(r),feet(leg[i-1])):0;
    eq([r.game.phase,r.shell,r.left.buttons[3],r.wish.crouch,r.game.crouch,r.right.buttons[3]],
      ['free',false,0,false,false,0]);
    if(d>1e-8){
      eq([Math.hypot(...l),Math.hypot(...t),r.game.pace,r.wish.pace],[.5,0,'sneak','sneak']);
      const steps=r.game.steps-leg[i-1].game.steps;
      if(r.phase==='night')eq(steps,r.n);else eq(steps,4);
      near(d,steps*pl.sneak/hz);stride+=steps;
    }else if(t[0]){
      eq([r.n,Math.abs(t[0]),t[1],r.game.pace,Math.hypot(...l)],[hz,1,0,'still',0]);
      near(r.body.look-leg[i-1].body.look,-t[0]*XR.turn.smooth);
      turns.push([r.label,t[0]]);
    }else eq([...l,...t],[0,0,0,0]);
  }
  eq(turns,[['west',1],['south',-1],['east',-1],['north-again',-1],['toward-stalls',1],['toward-door',1]]);
  eq(night.sneaked,stride);near(night.sneakMetres,path);
  eq(night.rooms,['office','lobby','hall','corridor','plant','corridor','hall','lobby','rest']);
  const relight=at(v,'relight');
  eq([relight.n,relight.right.buttons[0],relight.game.torch,relight.torch.on],[1,1,true,true]);
  const presses=[],scores=new Map(),captures=new Set(),close=[];
  for(const [i,r] of v.rows.entries()){
    if(r.right.buttons[0])presses.push(r.label);
    if(i<v.opening.samples)continue;
    if(r.phase==='caught'){eq(i,v.rows.length-1);continue;}
    lamp(r);
    eq([r.catch,r.piece.use,r.wish.use,r.left.buttons[0],r.right.buttons[1],r.light],
      [null,false,false,0,0,'right']);
    eq(r.game.torch,r.game.steps>=relight.game.steps);
    for(const [j,c] of r.actors.entries()){
      if(!c.awake||r.game.phase!=='free')continue;
      const distance=gap([c.x,c.z],feet(r)),hit=r.rays[j];
      if(hit)assert(hit.length===2&&hit.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=64*64));
      const sample={...stamp(r),label:r.label,mode:c.mode,room:c.room,player:r.player.room,
        distance:round(distance),projected:hit};
      if(!scores.has(c.id)||distance<scores.get(c.id).distance)scores.set(c.id,sample);
      if(hit?.some(Boolean)&&distance<12&&!captures.has(c.id)){
        captures.add(c.id);const shot=v.shots.find(s=>s.index===i);
        assert(shot,'missing view at '+r.game.steps);
        close.push({id:c.id,...sample});
      }
    }
  }
  eq(presses,['start','relight']);
  return {stride,metres:round(path),toTap:round(toSink),towardStall:round(path-toSink),start:stamp(leg[0]),turns,
    relight:stamp(relight),nearestSample:Object.fromEntries(scores),closeProjections:close,stops};
}

export function water(v){
  const broken=v.beats.find(b=>b.jobs[1]),fixed=v.beats.find(b=>b.jobs[1]?.fixedAt>=0);
  const names=['rest','lobby'],ids=names.map(k=>sim.R[k]);
  const steps={wet:{},dryAfter:{}};
  for(const b of v.beats){
    const on=b.rule>=broken.rule&&b.rule<fixed.rule;
    eq(b.water,on?ids:null,'water at '+b.t);
    eq(b.sounds.filter(s=>s.what==='fault'&&s.job==='J12').length,+on);
    for(const s of b.sounds.filter(e=>e.what==='steps')){
      const wet=on&&names.includes(b.room);
      eq(s.wet,wet);eq(s.pace,b.input.pace);
      if(wet||b.t>fixed.t){
        const take=wet?steps.wet:steps.dryAfter;
        (take[b.room]??=[]).push(b.t);
        eq(s.pace,'sneak');
      }
    }
  }
  for(const r of v.rows.slice(v.opening.samples))
    eq(r.water,r.t>=broken.t&&r.t<fixed.t?names:[]);
  eq(Object.keys(steps.wet),['lobby','rest']);eq(Object.keys(steps.dryAfter),['rest']);
  const brief=x=>Object.fromEntries(Object.entries(x).map(([k,s])=>[k,{n:s.length,first:s[0],last:s.at(-1)}]));
  return {from:broken.t,until:fixed.t,wet:brief(steps.wet),dryAfter:brief(steps.dryAfter)};
}

export function repair(v,nearer=0){
  const hub=prop.place.find(p=>p.code===tap.code),[m]=item(tap.code).move;
  eq([hub.rot,m.kind,m.axis,m.body,m.from,m.to,tap.secs],[0,'turn','y','tap_handle',0,-90,2]);
  eq(v.requests.find(r=>r.key===prop.file).hash,prop.sha256);
  const sweep=m.from-m.to,[arm,up,z]=m.grip;eq(z,0);assert(arm<F.wrist);
  const handle=share=>[hub.x+arm*Math.cos(share*sweep*Math.PI/180),hub.y+up,hub.z+arm*Math.sin(share*sweep*Math.PI/180)];
  const dark=at(v,'tap-dark'),lit=at(v,'tap-light'),touch=at(v,'tap-contact'),grip=at(v,'tap-grip'),
    half=at(v,'wrist'),release=at(v,'tap-release'),done=at(v,'tap-done');
  eq([dark.game.torch,lit.game.torch,touch.game.torch,grip.game.torch,done.game.torch],[false,true,true,true,true]);
  eq([touch.tap.part.held,touch.tap.use,grip.tap.part.held,grip.tap.use,release.tap.part.held,release.tap.use],
    [false,false,true,true,false,false]);
  point(touch.grip,handle(0));point(grip.grip,handle(0));eq(touch.tap.part.takes,0);
  const wordsSeen=new Set(),turns=[];
  const rows=span(v,'tap-dark','tap-done');
  for(const [i,r] of rows.entries()){
    const j=job(r),q=r.tap,a=q.part,start=j.fixedAt<0;
    eq([r.player.room,r.game.phase,r.game.tablet,j.code,j.secs,q.real,q.drawn,q.broken,a.kind,a.body,a.back],
      ['rest','free',false,'J12',tap.secs,true,false,start,'knob',m.body+'@J12',false]);
    point(feet(r),[tap.x,tap.y-nearer]);point(a.axis,[0,1,0]);near(a.radius,arm);near(a.sweep,sweep);
    near(q.target,j.worked/tap.secs);assert(a.local>=0&&a.local<=1);
    point(a.at,handle(a.local));near(a.value,-a.local*sweep);near(a.angle,-a.value);
    if(i)assert(a.local>=rows[i-1].tap.part.local);
    eq(r.intent.use,q.use);
    if(start){
      const prompt=tap.fix+' ('+(tap.secs-j.worked).toFixed(1)+' s)';
      words(r,prompt);wordsSeen.add(prompt);
      eq([r.game.focus,a.role],[{kind:'job',i:11},'now']);
    }
    if(r.game.steps>=grip.game.steps&&r.game.steps<release.game.steps){
      const prev=rows[i-1].tap.part;
      const d=Math.min(1,(r.game.steps-grip.game.steps)/(tap.secs*hz))*sweep;
      const h=-d*Math.PI/360;
      point(r.left.rot,[0,Math.sin(h),0,Math.cos(h)]);
      point(r.grip,prev.at);near(a.turned,d,.0001);near(a.wanted,prev.angle);
      eq([r.wish.grab,r.left.buttons[1],a.takes,a.held,q.use],[true,1,1,true,d>=prev.angle-F.behind]);
      turns.push({...stamp(r),hand:round(a.turned),handle:round(a.angle),worked:j.worked,use:q.use});
    }
  }
  near(half.tap.part.turned,sweep/2,.0001);near(dark.tap.part.angle,0);
  near(done.tap.part.angle,sweep);point(done.tap.part.at,handle(1));
  eq([done.tap.part.takes,done.tap.part.lets,done.tap.part.held,done.prompt,job(done).worked],
    [1,1,false,null,tap.secs]);
  const work=v.beats.filter(b=>b.input.fix===1),fixed=work.at(-1);
  eq(work.length,tap.secs/dt);
  for(const [i,b] of work.entries()){
    eq([b.input.flash,b.input.tablet,b.input.pace,b.room,b.jobs[1].prog,b.fixing],
      [true,false,'still','rest',(i+1)*dt,i===work.length-1?-1:1]);
    if(i)near(b.t-work[i-1].t,dt);
  }
  eq(events(v,'fixed'),[[46,'J1'],[fixed.t,'J12']]);eq(heard(v,'fault fixed'),events(v,'fixed'));
  eq(job(done).fixedAt,fixed.t);
  const cleared=tablet(v,'list-empty',false);
  assert(cleared.t>fixed.t);
  return {body:done.tap.part.body,axis:m.axis,from:m.from,to:m.to,handAtStart:handle(0),handAtEnd:handle(1),
    dark:stamp(dark),lit:stamp(lit),grip:stamp(grip),half:stamp(half),release:stamp(release),
    done:stamp(done),credited:job(done).worked,work:work.map(b=>b.t),fixed:fixed.t,cleared,
    turns,reach:reach(span(v,'tap-grip','tap-release').slice(0,-1),nearer?H.crouch:H.eye),
    floorOnly:nearer?null:approach(grip),prompts:[...wordsSeen]};
}

// There is an offer, not an entry. Separate the encounter on the
// floor, the actual game result and the later catch animation.
export function stall(v){
  const offered=at(v,'toward-door'),still=at(v,'toward-door-settled'),end=at(v,'near-stall');
  const code='H23',h=spot(code),attempt=end.game.steps-still.game.steps;
  eq(v.rows.at(-1),end);
  assert(v.final.hides.open.includes(code)&&v.first.hides.open.includes(code));
  for(const r of [offered,still]){
    eq([r.phase,r.game.phase,r.prompt,r.game.focus,r.edge.code,r.edge.open,r.edge.held,r.edge.d,r.pulses],
      ['night','free','Left grip on the edge, pulled open: hide in here ('+h.name+')',{kind:'hide',i:number(code)},code,true,false,0,2]);
    point(feet(r),[h.ex,37.5]);
  }
  const rows=span(v,'list-empty','near-stall');
  for(const r of rows)eq([r.left.buttons[1],r.wish.grab,r.pulses,r.player.gettingIn,r.player.hidden],[0,false,2,false,null]);
  eq(v.beats.filter(b=>b.input.hide>=0).map(b=>b.input.hide),[number('H7')]);
  eq(events(v,'hide'),[[52.25,'H7']]);eq(heard(v,'in hiding'),events(v,'hide'));
  const result=v.final.result;
  eq([attempt,end.n,end.phase,end.catch.who,end.t,end.player.pace,end.player.flashlight,end.game.steps],
    [4,27,'caught',0,382.25,'sneak',true,22936]);
  eq([v.final.over,v.final.phase,v.final.player,v.final.faultsToCome],[true,'caught',end.player,1]);
  eq(v.stop,{reason:'night ended during near-stall',phase:'caught',step:end.game.steps,t:end.t,result,player:end.player});
  eq(result,{win:false,reason:'caught',caughtBy:'statue',endT:end.t,jobs:['J1','J12'],faultsAtEnd:[],
    jobsFixed:2,hides:1,lightsOn:0,bumps:0,chases:[1,0,0],closeCalls:0});
  const hunter=v.beats.filter(b=>b.events.some(e=>e.type==='hunt'&&e.who==='statue'));
  eq(hunter.length,1);
  assert(v.beats.at(-1).events.some(e=>e.type==='caught'&&e.who==='statue'));
  const views=rows.filter(r=>r.phase==='night').map(r=>{
    const [x,,z]=r.figures[0].at,dx=x-r.rig.x,dz=z-r.rig.z,yaw=r.rig.yaw*Math.PI/180;
    const forward=-Math.sin(yaw)*dx-Math.cos(yaw)*dz;
    return {...stamp(r),label:r.label,mode:r.actors[0].mode,lit:r.actors[0].lit,
      head:r.rays[0],root:[x,z],front:round(forward),metres:round(Math.hypot(dx,dz)),
      grid:floor.clearLine(r.rig.x,r.rig.z,x,z)};
  });
  const gapLeft=gap(feet(end),[h.ex,h.ey]);
  near(gapLeft,(end.n-attempt)*pl.sneak/hz);
  const turn=views.find(r=>r.label==='toward-stalls'),door=views.find(r=>r.label==='toward-door');
  eq([turn.t,turn.mode,turn.lit,turn.grid,door.t,door.mode,door.lit],[381,'chase',true,true,382,'chase',false]);
  assert(turn.front>0&&door.front<0);
  assert(turn.head.every(n=>n>0));eq(door.head,[0,0]);
  const {who,black,beam,since}=v.final.caught;
  eq([who,black,beam,end.torch.on,end.catch.shown,end.veil.cut],['statue',false,false,false,true,0]);
  near(since,end.catch.steps/hz,.00051);
  point(end.catch.head,end.catch.aim.head);
  assert(end.rays[0].every(n=>n>0));
  const lunge={since,black,beam,head:end.catch.head,projections:end.rays[0],drawn:end.catch.shown};
  return {code,offer:stamp(offered),settled:stamp(still),caught:stamp(end),result,
    hunt:hunter[0].t,attempt,requested:end.n,gapLeft:round(gapLeft),player:end.player,
    catchSteps:end.catch.steps,lunge,views};
}

export async function inspect(game,control,dir){
  const base=load(game,control,'right'),live=loadSecond(game,dir),{v}=live;
  const setting=menu(v,'right'),first=opening(v,base),night=runPads(v);
  near(night.runMetres,first.m);
  const second=alarm(v),leave=exit(v),path=route(v,night),fix=repair(v),sound=water(v),cover=stall(v);
  const pairs=await photos(v,dir);
  const names=['second-alert','exit-short','first-free','outside-clear','west','return-hall','rest-door',
    'tap-dark','tap-light','wrist','tap-done','list-empty','toward-stalls','toward-door','near-stall'];
  eq(pairs.map(q=>q.label),v.rows.filter(r=>names.includes(r.label)||path.closeProjections.some(s=>s.step===r.game.steps)).map(r=>r.label));
  eq(v.shots.filter(q=>names.includes(q.label)).length,names.length);
  const full=v.mode==='trace'?await originals(dir,v,pairs):{photos:pairs,record:live.record,original:null};
  return {game:v.summary,script:v.script,renderer:v.card,browser:v.version,device:v.device,iwer:v.iwer,setting,query:v.query,
    network:live.served,...full,samples:v.rows.length,first,night,second,leave,path,fix,sound,cover,
    trace:{size:v.eye,record:live.record,backup:live.backup,pairs},
    totalMetres:round(night.runMetres+night.sneakMetres),eyeHash:digest(full.photos.flatMap(p=>p.eyes))};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
  const [game,control,dir,report,mode,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await inspect(game,control,dir);
  receipt(mode,report,a,'Second VR repair');
  console.log('R484',a.night.steps,'steps',a.night.ticks,'ticks',a.samples,'batches',a.totalMetres,'m',
    a.second.page,a.leave.free,a.path.relight,a.fix.fixed,a.fix.cleared,a.sound,a.cover.caught,a.photos.length,'pairs');
}
