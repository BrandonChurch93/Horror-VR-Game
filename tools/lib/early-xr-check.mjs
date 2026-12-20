// R489. Controller, timing, sound, sight and native stereo evidence.
// node tools/lib/early-xr-check.mjs GAME R486_NEAR R488_TENT VISIT REPORT write|read
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {annotated,marks} from './early-xr-route.mjs';
import {visit} from './night-xr-tape.mjs';
import {compare} from './early-xr-replay.mjs';
import {hash,hz,per,dt,rules,nav} from './listener-walk.mjs';
import {near,point} from './plant-xr-replay.mjs';
import {sample as at,span} from './second-xr-replay.mjs';
import {edge,reach} from './second-xr-check.mjs';
import {loadVisit,measure} from './stall-xr-pixels.mjs';
import {contrast,bar} from './watch-xr-check.mjs';
import {ending} from './tent-xr-check.mjs';
import {local,receipt} from './inset-saved.mjs';

const eq=assert.deepEqual,stamp=r=>({step:r.game.steps,t:r.t});
const xy=r=>[r.game.x,r.game.z],round=x=>+x.toFixed(6);
const key=({n,label,head,left,right})=>({n,label,head,left,right});
const idx=nav.hides.findIndex(h=>h.code==='H23');
const held=v=>span(v,'tap-grip','tap-release').slice(0,-1);
const tap=v=>reach(held(v),v.mode==='tent'?rules.hand.eye:rules.hand.crouch);

export function load(game,slow,win,dir){
  local(slow,win,dir);
  const a=visit(slow),b=visit(win);
  const {v,proof}=loadVisit(game,{v:a,record:a.record},dir,'early');
  return {v,a,b,proof};
}

export function verifyInput(v,a,b){
  const inputs=annotated(a,b);
  eq(v.opening,{record:a.record,standing:b.record,samples:inputs.length,controls:hash(inputs)});
  eq([v.mode,v.rows.length,v.before,v.first.seed,v.first.brain,v.stop,v.device,v.light],
    ['early',inputs.length,{phase:'title',night:0},32,null,null,'Meta Quest 3','right']);
  eq(hash(v.rows.map(key)),v.opening.controls,'head, pads, durations or report changed');
  const start=at(v,'start'),last=at(v,'end-night'),title=v.rows.indexOf(start);
  eq([start.game.steps,start.right.buttons[0],start.phase,last.phase],[0,1,'night','dawn']);
  for(const [i,r] of v.rows.entries()){
    eq([r.source,r.present,r.eyes,r.wish.hands],['VR sticks and hands',true,2,2],'headset '+i);
    if(i>title&&r!==last&&r.phase==='night')
      eq([r.clock-start.clock,r.asked,r.rule,r.t],
        [r.game.steps,r.game.steps,Math.ceil(r.game.steps/per),(r.rule-1)*dt],r.label);
  }
  eq([v.beats.length,v.knowledge.length],[rules.night/dt,rules.night/dt]);
  for(const [i,b] of v.beats.entries()){
    const k=v.knowledge[i];
    eq([k.time,k.step,b.t,b.step],[i*dt,i*per+1,i*dt,i*per]);
    const awake=k.actors.filter(c=>c[1]);
    eq(awake.map(c=>[c[0],c[2]]),b.awake.map(c=>[c.id,c.mode]),'actors at '+b.t);
  }
  return {batches:inputs.length,controls:v.opening.controls,
    beats:hash(v.beats),knowledge:hash(v.knowledge),poses:hash(v.rows.map(r=>r.game))};
}

// The two close trials have identical observations through the stand
// click. Taking a photograph adds held draws, not movement or work.
export function sameRepair(v,a,b){
  const through=v.rows.indexOf(at(v,'rise')),count=at(v,'rise').rule;
  eq(through,a.rows.indexOf(at(a,'rise')));
  const normalize=({count,clock,caught,reports,...r},origin)=>{
    assert(!caught&&!reports?.length);return {...r,clock:clock-origin};
  };
  for(const [i,r] of v.rows.slice(0,through+1).entries())
    eq(normalize(r,v.rows[0].clock),normalize(a.rows[i],a.rows[0].clock),'shared sample '+i);
  eq(hash(v.beats.slice(0,count)),hash(a.beats.slice(0,count)));
  const small=tap(v),standing=tap(b);
  eq(small,tap(a));
  eq([small.nearest.metres,small.farthest.metres,standing.farthest.metres],[.781935,.842702,1.330108]);
  for(const r of held(v))eq([r.tap.real,r.tap.part.held,r.left.buttons[1],r.game.crouch],[true,true,1,true]);
  const fixed=at(v,'tap-release'),off=at(v,'lights-out'),rise=at(v,'rise');
  eq([fixed.faults[1].code,fixed.faults[1].worked,fixed.faults[1].fixedAt,
    fixed.tap.part.held,fixed.game.torch,off.game.torch,off.game.crouch,rise.game.crouch],
    ['J12',2,376,false,true,false,true,false]);
  const work=u=>u.beats.filter(b=>b.input.fix===1).map(b=>b.t);
  eq(work(v),work(b));eq(work(v),work(a));
  eq(v.rows.filter(r=>r.right.buttons[3]).map(stamp),a.rows.filter(r=>r.right.buttons[3]).map(stamp));
  return {fixed:stamp(fixed),off:stamp(off),rise:stamp(rise),small,standing,work:work(v),through,count};
}

export function retreat(v,a,b){
  const off=at(v,'lights-out'),back=at(v,'back'),pull=edge(v,'pull',false);
  const pace=u=>span(u,'rise','back').map(r=>[r.n,r.left.axes[3],r.right.buttons[3],r.game.pace]);
  eq(pace(v),[[1,.5,1,'sneak'],[7,1,0,'walk'],[36,1,0,'walk']]);
  eq(pace(a),[[1,.5,1,'sneak'],[14,.5,0,'sneak'],[36,1,0,'walk']]);
  near(back.game.z-off.game.z,1.45);near(back.game.x,off.game.x);
  point(xy(off),[37.9,36.05]);point(xy(back),[37.9,37.5]);
  const saved=at(a,'back').game.steps-back.game.steps;
  eq([saved,back.game.steps-off.game.steps],[7,44]);
  // The same movement commands, turn, grip arc and release at the
  // same floor positions; not an earlier use command for the same hand.
  const lane=span(v,'back','pull-request'),prior=span(a,'back','pull-request');
  eq(lane.map(key),prior.map(key));
  for(const [i,r] of lane.entries()){
    const p=prior[i];
    eq([p.game.steps-r.game.steps,r.game.pace,r.pulses,r.game.torch,r.torch.on,r.game.tablet,
      r.game.crouch,r.player.room,r.game.phase],[saved,p.game.pace,p.pulses,false,false,false,false,'rest','free']);
    point(xy(r),xy(p));point(r.grip,p.grip);
    point([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],[p.rig.x,p.rig.y,p.rig.z,p.rig.yaw]);
  }
  const turn=lane.filter(r=>r.label.startsWith('turn-'));
  eq(turn.map(r=>r.n),Array(8).fill(per));
  for(const [i,r] of turn.entries()){
    point(xy(r),[36.5,37.5]);
    // The drawn camera is interpolated at alpha 0, one step behind.
    near(r.body.look,-(i+1)*per*XR.turn.smooth/hz);
    near(r.rig.yaw,r.body.look+XR.turn.smooth/hz);
  }
  const later=edge(a,'pull',false),earlier=edge(b,'pull',false);
  eq(pull.moves.map(m=>[m.along,m.edge,m.pulses]),later.moves.map(m=>[m.along,m.edge,m.pulses]));
  eq([pull.request.step,pull.pending,pull.accepted.step],[22827,3,22831]);
  eq([later.request.step,later.pending,later.accepted.step],[22834,11,22846]);
  eq([earlier.request.step,earlier.pending,earlier.accepted.step],[22819,11,pull.accepted.step]);
  eq(later.accepted.step-pull.accepted.step,saved+later.pending-pull.pending);
  return {back:stamp(back),metres:round(back.game.z-off.game.z),saved,turn:turn.map(r=>({...stamp(r),yaw:round(r.rig.yaw)})),
    slow:later,standing:earlier,pull};
}

export function entry(v,a,fast,slow){
  const r=at(v,'enter-stall-5'),clear=at(v,'sheltered'),caught=at(a,'interruption');
  const open=at(v,'pull-accepted');
  eq([r.game.steps,r.t,r.game.steps-open.game.steps,r.t-open.t,clear.t-r.t],
    [fast.witness.step,fast.witness.at,Math.ceil(rules.player.hideEnter/dt)*per,1.25,.5]);
  eq([at(a,'enter-stall-5').t,caught.t,caught.phase,caught.player.hidden,caught.caught.who],
    [slow.witness.at,384,'caught','H23','statue']);
  for(const p of span(v,'pull-accepted','enter-stall-4'))
    eq([p.game.phase,p.player.gettingIn,p.player.hidden,p.veil.cut],['entering',true,null,1]);
  const moves=span(v,'pull-accepted','enter-stall-5');
  for(const [i,p] of moves.entries()){
    near(p.game.x,36.5);
    if(i)assert(p.game.z>moves[i-1].game.z&&p.game.z-moves[i-1].game.z<.25);
  }
  const event=v.beats[r.t/dt];
  eq(event.events,[{type:'hide',hide:'H23',forced:true}]);
  eq(event.sounds.filter(s=>s.what==='in hiding').map(s=>s.spot),['H23']);
  const s=v.knowledge[r.t/dt-1],after=v.knowledge[r.t/dt];
  eq([s.actors[0][3],after.actors[0][3],after.actors[0][4]],[fast.witness.actor,fast.witness.after,-1]);
  const last=at(v,'watch-23376');
  for(const p of span(v,'enter-stall-5',last.label)){
    eq([p.phase,p.shell,p.game.hidden,p.player.hidden,p.player.room,p.pulses,p.game.tablet,p.game.torch,p.left.buttons[1]],
      ['night',true,idx,'H23','rest',3,false,false,0]);
    point(xy(p),[36.5,39.1]);
    if(p.game.steps>=clear.game.steps)eq([p.veil.dark,p.veil.cut],[0,0]);
  }
  const watch=v.beats.slice(r.t/dt,last.t/dt+1);
  for(const beat of watch){
    const c=v.knowledge[beat.t/dt].actors[0];
    eq([c[0],c[2],c[4],c[7],beat.hidden,beat.input.leave],['statue','patrol',-1,false,idx,false]);
    assert(!beat.events.some(q=>['found','hunt','caught'].includes(q.type)));
  }
  const past=watch.find(b=>b.t===caught.t);
  eq([past.step+1,past.hidden,at(v,'past-catch').t],[caught.game.steps,idx,384.25]);
  const foot=u=>u.beats.filter(b=>b.t>376&&b.t<r.t).flatMap(b=>
    b.sounds.filter(s=>s.what==='steps').map(s=>[b.t,s.pace,s.x,s.z,s.wet]));
  eq(foot(v),fast.feet);eq(foot(a),slow.feet);
  return {early:fast.witness,late:slow.witness,footsteps:fast.feet,slowerSteps:slow.feet,
    range:{walk:rules.listener.hearWalk,sneak:rules.listener.hearSneak},
    inside:stamp(r),clear:stamp(clear),oldCatch:stamp(caught),last:stamp(last),ticks:watch.length,
    path:moves.map(p=>({...stamp(p),z:round(p.game.z),cut:p.veil.cut}))};
}

// Once in cover, compare subsequent rule and pose observations with
// the previous standing win, not just its final result.
export function finish(v,b){
  const start=at(v,'enter-stall-5'),tail=u=>u.rows.slice(u.rows.indexOf(at(u,start.label)));
  const last=tail(v),old=tail(b);
  eq(last.length,old.length);
  // The smoothed eye converges from below on the crouched route.
  // The inactive tap keeps the contact distance from release, not
  // the current hand distance. Pin both to their own pre-entry values;
  // neither may drift at all between hiding and the report.
  const heldOver=u=>{
    const eye=at(u,'pull-request').game.eye,far=at(u,'tap-release').tap.part.far;
    near(eye,rules.hand.eye,3*Number.EPSILON);
    assert(far>=0);near(far,0,1e-7);
    return {eye,far};
  };
  const residual=[heldOver(v),heldOver(b)];
  function common(r,expected){
    const {eye,...game}=r.game,{part,...tap}=r.tap,{far,...knob}=part;
    eq({eye,far},expected,r.label+' post-repair readings');
    return {game,tap:{...tap,part:knob}};
  }
  for(const [i,r] of last.entries()){
    const p=old[i];
    eq(r.clock-start.clock,p.clock-old[0].clock);
    eq(common(r,residual[0]),common(p,residual[1]),r.label);
    for(const k of ['n','phase','rig','pulses','player','actors','faults','edge','shell','veil','rays',
      'pad','title','summaryLine','result','links','head','left','right'])eq(r[k],p[k],r.label+' '+k);
  }
  const beats=v.beats.slice(start.t/dt);
  eq(hash(beats),hash(b.beats.slice(start.t/dt)));
  eq(v.final,b.final);
  const end=ending(v);
  eq([end.guard.hidden,end.report.win,end.report.jobsFixed],['H12',true,3]);
  return {from:stamp(start),residual,samples:last.length,ticks:beats.length,rules:hash(beats),result:end.report,
    report:at(v,'report').summaryLine,chain:hash(end.links),clock:end.clock};
}

export async function pictures(v,dir){
  eq(v.shots.map(s=>s.label),marks);
  const cells=new Map();
  const pixels=await measure(v,dir,(s,a,b,n)=>cells.set(s.label,[0,1].map(i=>contrast(a,b,n,i))));
  eq([pixels.masked,pixels.images,pixels.n,cells.size],[marks.length,3*marks.length,320,marks.length]);
  for(const p of pixels.photos){
    eq([p.phase,p.torch,p.compare],['night',false,true]);
    p.grid=cells.get(p.label);
    eq(p.grid.length,2);
  }
  const both=f=>pixels.photos.filter(p=>p.eyes.every(f)).map(p=>p.label);
  return {...pixels,bar,both:both(e=>e.changed),head:both(e=>e.headStrong),
    over:pixels.photos.filter(p=>p.grid.every(e=>e.over)).map(p=>p.label)};
}

export async function inspect(game,slow,win,dir){
  const {v,a,b,proof}=load(game,slow,win,dir);
  const input=verifyInput(v,a,b),repair=sameRepair(v,a,b),walk=retreat(v,a,b);
  const {old,fast,slow:late}=await compare([a,b,v]);
  eq(input.knowledge,fast.summary.knowledge);
  const stall=entry(v,a,fast,late),rest=finish(v,b),pixels=await pictures(v,dir);
  const original=await measure(a,slow);
  const report={game:v.summary,browser:v.version,renderer:v.card,script:v.script,iwer:v.iwer,device:v.device,
    query:v.query,plan:v.plan,standing:{record:b.record,route:old.summary},
    near:{record:a.record,route:late.summary,pixels:original},
    early:{...proof,route:fast.summary,input,repair,walk,stall,rest,pixels}};
  eq(report,JSON.parse(JSON.stringify(report)));
  return report;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [game,slow,win,dir,path,action,...extra]=process.argv.slice(2);eq(extra,[]);
  const r=await inspect(game,slow,win,dir),{route,repair,walk,stall,rest,pixels}=r.early;
  console.log('Shorter reach',repair.small.nearest.metres,repair.small.farthest.metres,repair.standing.farthest.metres);
  console.log('Movement steps saved',walk.saved,'step cues',stall.footsteps.length,'vs',stall.slowerSteps.length);
  console.log('Entry',JSON.stringify([stall.early,stall.late]));
  console.log('Night',JSON.stringify(route),rest.report);
  console.log('Pairs',pixels.masked,'changed in both eyes',pixels.both,'strong in head',pixels.head,'over grid',pixels.over);
  receipt(action,path,r,'Early VR audit');
}
