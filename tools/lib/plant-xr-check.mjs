// R482. Inspect one uninterrupted controller recording. The free hand,
// the room part, the guard and the rules have different clocks.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {receipt,local} from './inset-saved.mjs';
import {loadVisit,point,near,gap,replay,pairs,common} from './plant-xr-replay.mjs';
import {rules,hz,per,dt,nav,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual,xyz=g=>[g.x,g.z,g.yaw];
const label=(v,key)=>{
  const items=v.rows.filter(r=>r.label===key);
  eq(items.length,1,key);return items[0];
};
const span=(v,from,to)=>{
  const i=v.rows.indexOf(label(v,from)),j=v.rows.indexOf(label(v,to));
  assert(i<=j);return v.rows.slice(i,j+1);
};
const stamp=r=>({step:r.game.steps,t:r.t,rule:r.rule});
const delivered=(v,what)=>v.beats.flatMap(b=>b.sounds.filter(s=>s.what===what).map(s=>[b.t,s.job??s.spot]));
const code=(v,type)=>v.beats.flatMap(b=>b.events.filter(e=>e.type===type).map(e=>[b.t,e.job??e.hide]));
const mm=v=>Math.round(1000*v);
function words(r,expected){
  eq([r.prompt,r.game.prompt,r.words],[expected,expected,[expected]]);
  eq(r.inside.length,2);
  for(const {ahead,whole,across,down} of r.inside){
    assert(ahead&&whole);
    for(const [a,b] of [across,down])assert(0<=a&&a<b&&b<=1);
  }
}
// The rig in the displayed image is not necessarily the last position
// of the body: alpha zero draws the previous fixed step while running.
function trace(v,p){
  eq([v.before,v.device,v.first.phase,v.first.night],[{phase:'title',night:0},'Meta Quest 3','night',1]);
  const start=label(v,'start'),title=label(v,'title');
  eq(v.rows.slice(0,3).map(r=>[r.label,r.n,r.phase,r.right.buttons[0]]),
    [['',0,'title',0],['title',hz,'title',0],['start',0,'night',1]]);
  eq(start.game.steps,0);point(xyz(start.game),p.start);
  const route=new Map(),lengths=[];
  for(const [leg,from,to] of [[p.out,'office','at-wall'],[p.back,'away','boilers']]){
    const a=span(v,from,to);eq(a.length,leg.length);
    let distance=0,running=0;
    for(const [i,k] of leg.entries()){
      const r=a[i],g=r.game,b=v.rows[v.rows.indexOf(r)-1].game;
      route.set(r,k);
      eq([r.label,r.n,g.phase,g.pace],[k.label,k.n,'free',k.pace]);
      point(xyz(g),k.stop);point([r.body.hx,r.body.hz],[g.x,g.z]);
      const d=Math.hypot(g.x-b.x,g.z-b.z);
      near(d,(k.pace==='run'?p.run:0)*r.n/hz);
      near(Math.abs(g.yaw-b.yaw),Math.abs(k.turn)*r.n*XR.turn.smooth/hz);
      near(g.speed,k.pace==='run'?p.run:0);
      if(k.pace==='run')running+=r.n;
      distance+=d;
    }
    eq(running,p.runSteps[lengths.length]);
    near(distance,running*p.run/hz);
    lengths.push({running,m:+distance.toFixed(6)});
  }
  const pressed=['open-tablet','close-tablet','check-list','fold'];
  const holds=new Set([...span(v,'take','still'),...span(v,'retake','release').slice(0,-1),
    ...span(v,'squeeze','request')]);
  let steps=0,tablet=false;
  for(const [i,r] of v.rows.entries()){
    const g=r.game,k=route.get(r),x=pressed.includes(r.label);
    eq([r.present,r.eyes,r.wish.hands,r.seen,r.source,r.light],
      [true,2,2,'visible','VR sticks and hands','right']);
    if(i)assert(r.count>v.rows[i-1].count);
    point(r.head.slice(0,3),[0,p.height,0]);
    // XR standard mapping reserves the two unused touchpad positions.
    // IWER serialises those as null; buttons 3/4 are stick click and X.
    for(const pad of [r.left,r.right])eq(pad.axes.slice(0,2),[null,null]);
    point(r.left.axes.slice(2),k?.axes??[0,0]);point(r.right.axes.slice(2),[k?.turn??0,0]);
    point(r.left.buttons,[0,+holds.has(r),0,+(k?.click??false),+x,0,0]);
    point(r.right.buttons,[+(r===start),0,0,0,0,0,0]);
    if(i<2)continue;
    if(k)eq(k.button,x);
    if(x)tablet=!tablet;
    steps+=r.n;
    eq(r.clock-start.clock,steps);
    const rule=Math.ceil(steps/per);
    eq([r.phase,g.steps,r.asked,r.rule,r.t,g.tablet,g.holding,g.crouch,r.wish.grab,r.wish.use],
      ['night',steps,steps,rule,Math.max(0,rule-1)*dt,tablet,-1,false,holds.has(r),false],r.label+' at '+steps);
    if(!steps)continue;
    const firstHidden=v.beats.find(b=>b.hidden>=0),lit=!firstHidden||steps<=firstHidden.step+1;
    eq([r.wish.tablet,r.wish.pace,r.wish.flashlight,r.wish.crouch,g.torch,g.cam],
      [tablet,k?.pace??'still',lit,false,lit,0]);
    near(r.wish.turn,k?.turn??0);
    const b=v.beats[rule-1],j=b.jobs[0];
    eq([r.dark,r.fault?.code,r.fault?.worked,r.fault?.fixedAt,r.fault?.brokeAt],
      [b.dark,j?.code,j?.prog,j?.fixedAt,j?.brokeAt]);
    eq([r.player.room,r.player.hidden,r.player.gettingIn,r.player.gettingOut,r.player.holding],
      [b.room,b.hidden<0?null:nav.hides[b.hidden].code,b.enter>0,b.exit>0,null]);
    eq(r.player.fixing,b.fixing<0?null:j.code);
    eq([r.intent.grab,r.intent.throw,r.intent.tablet,r.intent.flashlight],[false,false,tablet,g.torch]);
    assert(!r.body.following);
    if(!k){
      eq(g.pace,'still');point(r.intent.move,[0,0]);
      if(g.phase==='free')point(xyz(g),xyz(v.rows[i-1].game));
    }
  }
  near(lengths[0].m+lengths[1].m,p.totalMetres);
  eq(label(v,'at-wall').game.steps,p.arrival);
  return {steps,batches:v.rows.length,titleSteps:title.n,lengths,run:p.run,totalMetres:p.totalMetres};
}

function tablet(v,p){
  const watch=label(v,'watch'),alarm=label(v,'alarm'),alert=label(v,'alert'),done=label(v,'cleared');
  const j=map.jobs.find(q=>q.code==='J1');
  eq([watch.fault,watch.tabletWords.sheet,watch.tabletWords.jobs],[undefined,'Nothing broken yet.',[]]);
  eq([watch.game.steps,alarm.game.steps,alarm.t,alarm.player.room],[p.alarm-per,p.alarm,p.predicted,'corridor']);
  for(const r of [watch,alarm,alert,done]){
    const a=r.tabletWords;
    eq([a.camera,a.cameras,a.name,a.noPicture,r.game.tablet,r.attached],[1,map.cams.length,'Lobby',null,true,true]);
    eq([a.clock,a.lines[0]],[clockText(r.t,rules.night),a.clock+'    Camera 1 of 9: Lobby']);
    eq(r.tabletEyes.length,2);
    for(const q of r.tabletEyes)assert(q.front&&q.worst<1);
  }
  for(const r of [alarm,alert]){
    eq([r.fault.code,r.fault.worked,r.fault.fixedAt,r.fault.brokeAt,r.fault.secs,r.dark],
      ['J1',0,-1,p.predicted,p.repair,true]);
    eq(r.tabletWords.sheet,'Broken: '+j.what+' ('+j.place+')');
    eq(r.tabletWords.lines[1],'Broken: Breaker (Plant room)');
    eq(r.tabletWords.jobs,[{code:j.code,words:'Breaker ('+j.place+')',row:2}]);
  }
  eq([done.dark,done.tabletWords.jobs,done.tabletWords.lines[1],done.tabletWords.sheet],
    [false,[],'Nothing broken right now.','Nothing broken right now.']);
  eq(code(v,'break'),[[p.predicted,'J1']]);eq(delivered(v,'fault starts'),code(v,'break'));
  const row=v.beats[alarm.rule-1];
  eq(row.input.tablet,true);near(row.jobs[0].walk,p.alert.walk);
  return {first:{...stamp(alarm),line:alarm.tabletWords.lines[1],walk:row.jobs[0].walk},
    cleared:{...stamp(done),line:done.tabletWords.lines[1]},inView:[alert,done].map(r=>r.tabletEyes)};
}

// No stick input or drift while testing the working hand. Recompute
// the world-space hand from the pad, the measured grip offset and the
// rig. Check the raw pad travel too: body motion can otherwise supply it.
function atGrip(v,r){
  const a=r.rig.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  point(r.raw,r.left.pos.map((x,i)=>x+v.offset[i]));
  const [x,y,z]=r.raw;
  point(r.grip,[r.rig.x+c*x+s*z,r.rig.y+y,r.rig.z-s*x+c*z]);
  point(r.grip,r.intent.hand);point(r.left.rot,[0,0,0,1]);
  point([r.rig.x,r.rig.z,r.rig.yaw],xyz(r.game));
  near(r.game.speed,0);
  // The flashlight is carried by the other hand. Rotate its local -Z
  // first by the controller and then by the stationary player's yaw.
  const [u,j,w]=r.right.pos,[i,h,k,l]=r.right.rot;
  const dx=-2*(i*k+h*l),dy=2*(i*l-h*k),dz=2*(i*i+h*h)-1;
  near(Math.hypot(i,h,k,l),1);
  point(r.intent.beam.from,[r.rig.x+c*u+s*w,r.rig.y+j,r.rig.z-s*u+c*w]);
  point(r.intent.beam.dir,[c*dx+s*dz,dy,-s*dx+c*dz]);
}

// Work out where the hand should be from the room's own radius, hub,
// axis and angle. The room stores the grip with the switch DOWN, so
// rotate by the change of angle from that state, not by the absolute
// rotation of the mesh. No THREE transform from the page is reused.
const room=JSON.parse(read('data/rooms/plant.json'));
const move=room.own_things.find(j=>j.code==='J1').move[0];
const prop=JSON.parse(read('data/props.json'))[move.body];
const [hub]=prop.place;
function handle(k){
  const a=(move.to-move.from)*k*Math.PI/180,c=Math.cos(a),s=Math.sin(a),[x,y,z]=move.grip;
  return [hub.x-(s*y+c*z),hub.y+c*y-s*z,hub.z+x];
}
function lever(v,p){
  const F=XR.fix,rows=v.rows;
  const wall=label(v,'at-wall'),rest=label(v,'rest'),still=label(v,'still');
  const open=label(v,'let-go'),reach=label(v,'reach'),again=label(v,'retake');
  const release=label(v,'release'),end=label(v,'green');
  const hold=span(v,'take','still'),rise=span(v,'retake','release').slice(1,-1);
  eq([hub.code,hub.room,hub.rot,move.body,move.kind,move.axis],['J1','plant',-90,'breaker_lever','turn','x']);
  eq(v.requests.find(r=>r.key===prop.file).hash,prop.sha256);
  eq([F.slack,p.slack,rest.fault.secs,hold.length*hold[0].n,hz*p.repair],[.03,.03,3,180,180]);
  eq(v.offset,wall.raw.map((x,i)=>x-wall.left.pos[i]));
  assert(Math.hypot(...v.offset)<.2);
  for(const r of rows){
    const s=r.piece,a=s.part,j=r.fault,broken=!!j&&j.fixedAt<0;
    eq([s.real,s.drawn,s.broken,a.kind,a.body,a.back,a.role],
      [true,false,broken,'lever','breaker_lever@J1',false,broken?'now':'rest']);
    near(s.target,broken?j.worked/j.secs:1);
    assert(0<=a.local&&a.local<=1);
    near(a.value,move.from+(move.to-move.from)*a.local);
    point(a.handle,handle(a.local));point(a.top,handle(1));
  }
  for(const r of span(v,'at-wall','green')){
    atGrip(v,r);point(xyz(r.game),xyz(wall.game));
    eq([r.player.room,r.player.hidden,r.game.phase,r.game.tablet],['plant',null,'free',false]);
  }
  for(const r of [wall,label(v,'warning'),rest]){
    eq([r.game.focus,r.fault.worked,r.dark,r.piece.part.held,r.piece.use],
      [{kind:'job',i:0},0,true,false,false]);
    point(r.piece.part.handle,handle(0));
    assert(r.prompt.includes('lever')&&r.prompt.includes('3.0 s'));
  }
  point(rest.grip,handle(0));
  const stillSteps=still.game.steps-rest.game.steps;
  eq(stillSteps,hz*p.repair);
  for(const r of hold){
    eq([r.n,r.piece.part.held,r.piece.part.takes,r.piece.part.lets,r.dark,r.fault.fixedAt],
      [5,true,1,0,true,-1]);
    point(r.grip,rest.grip);point(r.left.pos,rest.left.pos);
  }
  const stalled=hold.find(r=>!r.piece.use);
  assert(stalled&&stalled.piece.part.under>F.slack);
  assert(still.fault.worked>0&&still.fault.worked<p.repair);
  eq([open.piece.part.held,open.piece.part.lets,open.piece.use,reach.piece.part.held],
    [false,1,false,false]);
  eq([open.fault.worked,reach.fault.worked,again.fault.worked],Array(3).fill(still.fault.worked));
  point(reach.grip,open.piece.part.handle);
  point(again.grip,reach.grip);
  eq([again.piece.part.takes,again.piece.part.held,again.piece.use],[2,true,true]);
  let previous=again;
  for(const r of rise){
    const [x,y,z]=previous.piece.part.handle;
    point(r.grip,[x,y+.02,z]);
    eq(r.n,hold[0].n);
    if(r.piece.broken)eq([r.piece.part.takes,r.piece.part.held,r.piece.use],[2,true,true]);
    assert(r.piece.part.local>=previous.piece.part.local&&r.grip[1]>=previous.grip[1]-1e-6);
    previous=r;
  }
  // The glove is compared with the handle from BEFORE this batch.
  // The picture at its end can already show a different angle.
  for(const r of [...hold,again,...rise]){
    const a=r.piece.part,last=rows[rows.indexOf(r)-1].piece.part;
    if(a.held){
      near(a.under,last.handle[1]-r.grip[1]);near(a.far,gap(last.handle,r.grip));
      assert(a.off<=F.hold);eq(r.piece.use,a.under<=F.slack);
      eq(r.intent.use,r.piece.use);
    }
  }
  eq([previous.fault.worked,previous.dark,previous.piece.broken],[p.repair,false,false]);
  const fixed=previous.fault.fixedAt;
  eq(code(v,'fixed'),[[fixed,'J1']]);eq(delivered(v,'fault fixed'),code(v,'fixed'));
  eq([release.piece.part.held,end.piece.part.takes,end.piece.part.lets,end.game.focus,
    end.dark,end.piece.use,end.piece.part.local,end.fault.fixedAt],[false,2,2,null,false,false,1,fixed]);
  point(end.piece.part.handle,handle(1));point(end.piece.part.handle,wall.piece.part.top);
  const work=v.beats.filter(b=>b.input.fix>=0),part=work.filter(b=>b.step<still.game.steps);
  eq([work.length*dt,part.length*dt],[p.repair,still.fault.worked]);
  for(const [i,b] of work.entries()){
    eq([b.input.fix,b.jobs[0].prog,b.jobs[0].code,b.input.pace,b.input.tablet],
      [0,(i+1)*dt,'J1','still',false]);
    point([b.x,b.z],[wall.game.x,wall.game.z]);
  }
  eq(work.at(-1).t,fixed);
  for(const b of v.beats){
    // Input is latched by the previous body step (not the first step
    // after the rule). Check using controller level and grip height.
    const i=rows.findIndex(r=>r.game.steps>=b.step),r=rows[i];
    const engaged=r===again||hold.includes(r)||rise.includes(r);
    const canLift=engaged&&rows[i-1].piece.part.handle[1]-r.grip[1]<=F.slack;
    eq(b.input.fix,canLift?0:-1,'J1 action delivered at '+b.t);
  }
  const mid=label(v,'lift');
  assert(mid.fault.worked>=p.repair/2&&mid.piece.broken&&mid.piece.part.held);
  // Only a lever is present. Preserve the actual instruction, including
  // its reference to a panel. The user never had to operate a panel.
  eq(room.own_things.find(j=>j.code==='J1').move.length,1);
  const instruction=map.jobs.find(j=>j.code==='J1').fix;
  for(const r of [wall,label(v,'warning'),rest,still,open,again,mid]){
    words(r,instruction+' ('+(r.fault.secs-r.fault.worked).toFixed(1)+' s)');
  }
  eq([release.prompt,end.prompt,end.words],[null,null,[]]);
  return {wall:stamp(wall),start:stamp(rest),stationary:{...stamp(still),steps:stillSteps,
      credited:still.fault.worked,firstMiss:stamp(stalled),slack:F.slack,
      under:still.piece.part.under,travel:gap(rest.left.pos,still.left.pos)},
    dropped:stamp(open),retake:stamp(again),moving:{...stamp(mid),readings:rise.length,
      raise:previous.grip[1]-again.grip[1],credited:p.repair-still.fault.worked},
    fixed,work:work.map(b=>b.t),clear:stamp(end),down:handle(0),up:handle(1),
    prompts:[wall,still,mid].map(r=>r.prompt)};
}

function cover(v,p){
  const W=XR.way,h=map.hides.find(j=>j.code==='H7'),i=nav.hides.findIndex(j=>j.code===h.code);
  const outside=label(v,'boilers'),offer=label(v,'offer'),contact=label(v,'contact');
  const squeeze=label(v,'squeeze'),short=label(v,'short'),request=label(v,'request');
  const lastFree=label(v,'outside'),reply=label(v,'reply'),end=label(v,'inside');
  eq([i,h.kind,h.posture,h.entry,h.view,W.on,rules.stage.hide.lightOff],[6,'soft','stand','quiet','between the pipes',true,true]);
  assert(v.first.hides.open.includes(h.code));
  assert(!room.own_things.find(k=>k.code===h.code)?.grip);
  near(h.x,h.ex);assert(h.ey>h.y+W.in);
  // No custom room grip here. With the right flashlight the temporary
  // cloth's free edge starts east of centre and slides west.
  const rest=[h.ex+W.aside,W.high,h.ey-W.in],way=[-1,0,0];
  const from=xyz(outside.game),to=[h.x,h.y];
  point(from,[h.ex,h.ey+.1,0]);near(W.pull,p.slide);
  for(const r of span(v,'boilers','outside')){
    atGrip(v,r);point(xyz(r.game),from);
    eq([r.player.room,r.player.hidden,r.player.gettingIn,r.game.phase,r.game.focus,r.shell],
      [h.room,null,false,'free',{kind:'hide',i},false]);
    words(r,'Left grip on the edge, drawn aside: hide in here ('+h.name+')');
    const e=r.edge;
    eq([e.code,e.kind,e.given,e.mode,e.open,e.need],[h.code,h.kind,false,'in',true,W.pull]);
    eq(r.drawn,e);point(e.rest,rest);point(e.way,way);
    eq(r.intent.use,r===request);
  }
  point(contact.grip,rest);point(squeeze.grip,rest);
  eq([offer.edge.held,contact.edge.held,squeeze.edge.held,squeeze.edge.d],[false,false,true,0]);
  const slide=span(v,'squeeze','request'),samples=[0,40,80,120,160,199,202];
  eq(slide.length,samples.length);
  const moves=slide.map((r,j)=>{
    const travel=samples[j]/1000,last=r===request,d=Math.min(travel,W.pull),e=r.edge;
    eq([e.held,e.spent,r.n],[true,last,!j||last?1:4]);
    near(gap(r.left.pos,squeeze.left.pos),travel);
    point(r.grip,rest.map((v,k)=>v+way[k]*travel));
    point(e.handle,rest.map((v,k)=>v+way[k]*d));near(e.d,d);
    return {...stamp(r),pad:mm(gap(r.left.pos,squeeze.left.pos)),grip:mm(gap(r.grip,rest)),
      edge:mm(gap(e.handle,rest)),feet:mm(gap(xyz(r.game).slice(0,2),from.slice(0,2))),pulses:r.pulses};
  });
  assert(short.edge.d<W.pull&&gap(request.grip,rest)>W.pull);
  eq(request.game.steps,short.game.steps+1);
  // way.step() stamps the pulse with steps BEFORE the movement. Only
  // one use edge, then let go before the game can accept the request.
  const pulse={code:h.code,mode:'in',kind:h.kind,open:true,step:short.game.steps};
  for(const r of v.rows){
    const sent=r.game.steps>=request.game.steps;
    eq([r.last,r.pulses],[sent?pulse:null,+sent]);
    if(r.game.steps>request.game.steps)eq([r.intent.use,r.left.buttons[1]],[false,0]);
  }
  const replies=v.beats.filter(b=>b.input.hide>=0);
  eq(replies.length,1);
  const [yes]=replies,before=v.beats[yes.rule-2];
  eq([yes.input.hide,yes.input.fix,yes.input.tablet,yes.input.pace,yes.prev,yes.enter,yes.hideIdx,yes.hidden],
    [i,-1,false,'still','free',p.enter,i,-1]);
  eq([before.input.hide,before.enter,before.hidden],[-1,0,-1]);
  eq([lastFree.game.steps,reply.game.steps,reply.rule,reply.game.phase,reply.player.gettingIn],
    [yes.step,yes.step+1,yes.rule,'entering',true]);
  assert(before.step<request.game.steps&&request.game.steps<yes.step);
  point([yes.x,yes.z],from.slice(0,2));
  const ticks=Math.ceil(p.enter/dt),getting=span(v,'reply','in-'+ticks),inside=getting.at(-1);
  eq(getting.length,ticks+1);
  for(const [j,r] of getting.entries()){
    const b=v.beats[yes.rule-1+j],done=j===ticks,steps=1+j*per;
    eq([r.game.steps,r.rule,r.player.gettingIn,r.player.hidden,r.shell,r.game.phase,b.hideIdx,b.hidden,b.exit],
      [yes.step+steps,yes.rule+j,!done,done?h.code:null,done,done?'hidden':'entering',i,done?i:-1,0]);
    near(b.enter,p.enter-j*dt);
    point([r.game.x,r.game.z],to.map((x,k)=>from[k]+(x-from[k])*Math.min(1,steps/(hz*p.enter))));
  }
  eq(code(v,'hide'),[[inside.t,h.code]]);eq(delivered(v,'in hiding'),code(v,'hide'));
  eq(code(v,'unhide'),[]);eq(code(v,'found'),[]);
  eq([inside.game.torch,end.game.torch,end.player.flashlight,end.player.hidden,end.game.hidden,
    end.hide.on,end.hide.i,end.edge.code,end.edge.mode,end.edge.held,end.shell],
    [true,false,false,h.code,i,true,i,h.code,'out',false,true]);
  eq(end.veil,{dark:0,edge:0,cut:0});
  eq([end.n,end.game.steps,v.rows.at(-1).label],[2*per,inside.game.steps+2*per,'inside']);
  words(end,'Left grip on the edge, drawn aside: get out');point([end.game.x,end.game.z],to);
  point([end.hide.place[0],end.hide.place[2]],to);point([end.rig.x,end.rig.z],to);
  // The automatic about-face is behind the entry fade, not a stick
  // command. The first hidden sample is still dim, hence the later shot.
  near(lastFree.rig.yaw,0);near(reply.rig.yaw,-180);near(end.rig.yaw,-180);
  eq(reply.veil.cut,1);assert(inside.veil.cut>0&&inside.veil.cut<1);
  for(const r of getting)near(r.right.axes[2],0);
  eq(v.final.player.hidden,h.code);eq(v.final.over,false);
  const settled=v.shots.find(s=>s.label==='inside');
  assert(settled);point([settled.head.x,settled.head.z],to);near(settled.head.yaw,end.hide.look);
  eq([end.hide.byBand,end.hide.dim],[true,rules.stage.hide.dim]);
  point(end.hide.at,[h.x,settled.head.y,h.y+XR.hide.far]);
  const light=v.beats.slice(inside.rule-1).map(b=>[b.prev,b.input.flash,b.hidden]);
  eq(light,[['entering',true,i],['hidden',false,i],['hidden',false,i]]);
  return {offer:stamp(offer),prompt:offer.prompt,rest,way,roomGrip:offer.edge.given,need:mm(W.pull),
    squeeze:stamp(squeeze),moves,pulse,outside:stamp(lastFree),reply:stamp(reply),atRequest:request.player.hidden,
    entered:stamp(inside),ticks,seconds:inside.t-reply.t,travel:gap(from.slice(0,2),to),
    entryFade:getting.map(r=>[r.game.steps,r.rig.yaw,r.veil.cut]),
    after:{...stamp(end),position:to,torch:end.game.torch,veil:end.veil,prompt:end.prompt,eyes:settled.gl}};
}

export const checks={trace,tablet,lever,cover};
export function controls(v,p){
  eq(v.stop,null,'stopped visit is not a completed check');
  return Object.fromEntries(Object.entries(checks).map(([name,check])=>[name,check(v,p)]));
}

export async function inspect(game,visit,approach){
  local(visit);if(approach)local(approach);
  const loaded=loadVisit(game,visit),{v,plan}=loaded;
  const shots=x=>x.v.shots.map(y=>y.label);
  const outward=['hall','alert','cabinet'],inward=['warning','still','lift','green','cleared','offer','short','inside'];
  eq([v.approach,shots(loaded)],[!approach,approach?inward:outward.concat(inward)]);
  const a=approach?loadVisit(game,approach):null;
  if(a){
    // Only the documented interrupted visit may supply separate images.
    // A normal reproduction saves all eleven from one uninterrupted visit.
    eq(a.visit,'e280c49648864dfb36e654584145d7bba72d54c1873018e9ba48374e7f468ee9');
    eq(shots(a),outward);
  }
  const verify=async x=>({record:x.visit,network:x.served,night:replay(x.v),photos:await pairs(x.v,x.dir)});
  const first=a?{...await verify(a),prefix:common(v,a.v),stop:a.v.stop}:null;
  const full=await verify(loaded),test=controls(v,plan);
  const photos=[...(first?.photos??[]),...full.photos];
  eq(new Set(photos.flatMap(k=>k.eyes)).size,2*photos.length);
  for(const [j,s] of photos.entries())if(j)assert(s.step>photos[j-1].step);
  return {game:v.summary,script:v.script,device:v.device,browser:v.version,renderer:v.card,iwer:v.iwer,
    query:v.query,plan:digest(plan),eye:v.eye,first,full,...test};
}
// node tools/lib/plant-xr-check.mjs GAME write|read REPORT VISIT [APPROACH]
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [game,action,out,visit,approach,...extra]=process.argv.slice(2);eq(extra,[]);
  const report=await inspect(game,visit,approach);
  receipt(action,out,report,'Plant XR');
  const {full:{night},trace,tablet,lever,cover}=report;
  console.log({night,trace,tablet,lever,cover});
}
