// R706. From the title, not from a save. Cross-check the rules and
// full body replay with the two installed Quest-tier browser sessions.
// GAME_ROOT=out/work/trial548 DIORAMA=out/work/diorama532 node tools/lib/breakaway-check.mjs [rush|beat]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,rules,nav} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {landmarks,point,close} from './crossing-play.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {witness} from './diorama-check.mjs';
import {awakeAt} from './recess-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {chain} from './tent-xr-check.mjs';
import {pair} from './unveil-run.mjs';
import {current,candidate} from './unveil-build.mjs';
import {primer,pull,entry} from './homeward-check.mjs';
import {previous} from './latched-run.mjs';
import {trigger,choices,count as original} from './homeward-route.mjs';
import {onLink} from './scaffold-xr-check.mjs';
import {guardAt,separation} from './listener-geometry.mjs';
import {order,times,plan,split,prefix,count,push} from './breakaway-route.mjs';
import {program,visit} from './breakaway-run.mjs';
import {onlyWait,physical} from './breakaway-steps.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),id='listener',l=rules.listener;
const jobs=[['J6',111.75],['J2',296.75],['J8',528]];
const later=choices.locker.off,offset=shift('left'),hand=XR.way.inside;
const at=(v,k)=>{const r=v.log.find(r=>r.game.steps===k);assert(r,'missing '+k);return r;};
const actor=w=>{const c=w.cast[2];eq([c.id,c.awake],[id,true]);return c;};

export function report(v,p,build=current){
  const timing=displays(v,p,build,{seed:9,count,tape:prefix});
  const end=ending(v,p,{seed:9,hide:null});
  const last=at(v,p.last-1);
  eq([last.game.phase,last.player.room,last.player.hidden,last.nightClock,end.next],
    ['free','lobby',null,'5:59 AM',[2,10,per]]);
  // The live recorder copies all 160 chain matrix values before dawn,
  // during the ending and on restart, not on an ordinary run. Check
  // arrival in the player's own space, never against the cutaway rig.
  const arrival=at(v,p.arrival),before=at(v,p.arrival-1),stop=at(v,p.arrival+1);
  // With alpha zero, the displayed rig interpolates from the previous
  // body tick. This is the final southward stride, not a jump to dawn.
  const stride=rules.player.run/hz;
  eq([before.game.pace,arrival.game.pace,stop.game.pace],['run','run','still']);
  close(point([before.game.x,before.game.z],[30,38.5-stride]),0,'last stride',2e-6);
  for(const r of [arrival,stop,last]){
    eq([r.phase,r.player.room,r.game.phase,r.game.torch,r.game.tablet],['night','lobby','free',false,false]);
    close(point([r.game.x,r.game.z],[30,38.5]),0,'feet at chain',2e-6);
    const feet=r===arrival?before.game:r.game;
    close(point([r.rig.x,r.rig.z],[feet.x,feet.z]),0,'live player rig',2e-6);
    close(point([r.head.x,r.head.z],[r.rig.x,r.rig.z]),0,'centred head',2e-6);
    if(r===stop)continue;
    const shot=v.shots.find(s=>s.index===r.i);
    assert(shot&&shot.draw.eyes.length===2);
    const [l,h]=shot.draw.eyes.map(e=>e.view);
    close(point([12,13,14].map(j=>(l[j]+h[j])/2),[r.head.x,r.head.y,r.head.z]),0,'eye midpoint',2e-6);
  }
  eq([arrival.links,last.links===null],[null,p.caught]);
  const lock=chain(v.log.at(-1),0).hash;
  if(!p.caught)eq(chain(last,0).hash,lock);
  return {...timing,...end,lock,arrival:[p.arrival,arrival.t,arrival.game.x,arrival.game.z],
    settled:[stop.game.steps,round(arrival.rig.z),round(stop.rig.z)]};
}

// The diary of actual XR inputs has a separate trigger for each beam
// change, and a NEW grip for leaving. No right-stick turn, jump, carried
// object or new input at the trigger threshold of the following night.
export function controller(v,p,stay){
  const base=u=>hash(u.log.slice(0,count).map(r=>[r.controls,r.game,r.player,r.head,
    r.actors,r.alerts,r.pulses,r.cur,r.intent,r.rig,r.t,r.veil]));
  const rulesToLocker=u=>hash(u.beats.filter(b=>b.step<split));
  const trace=base(v),calls=rulesToLocker(v);
  eq([trace,calls],[base(stay),rulesToLocker(stay)]);
  const tail=v.log.slice(original,p.rows.length);
  const buttons=(hand,i)=>tail.filter(r=>r.controls[hand].buttons[i]).map(r=>r.game.steps);
  eq([buttons('right',0),buttons('left',3)],[[trigger,later],[trigger+1,p.free+1]]);
  const fire=p.exit-2;
  const grip=tail.filter(r=>r.game.steps>split&&r.controls.left.buttons[1]);
  eq(grip.map(r=>r.game.steps),push.map(mm=>p.labels['escape_push'+mm]));
  eq(at(v,fire-26).cur.held,false);
  for(const [j,r] of grip.entries()){
    const {left}=r.controls,k=r.game.steps,mm=push[j],q=r.cur,pay=k===fire;
    eq([q.code,q.mode,q.held,q.spent,q.need,r.intent.use,r.pulses,r.player.hidden,r.game.phase],
      ['H22','out',true,pay,hand.push,pay,pay?10:9,'H22','hidden']);
    const raw=left.pos.map((x,i)=>Math.fround(x+offset[i]));
    eq(r.raw,raw,'raw left grip '+k);
    close(point(raw,[-hand.aside,rules.hand.eye-hand.under,-hand.far-mm/1000]),0,'physical push '+k,1e-7);
    close(q.d,Math.min(hand.push,mm/1000),'push travel '+k,1e-7);
    if(pay)eq(q.d,hand.push);else assert(q.d<hand.push);
  }
  eq([at(v,fire+1).cur.held,at(v,p.exit).game.phase,at(v,p.free-1).game.phase,
    at(v,p.free).game.phase],[false,'exiting','exiting','free']);
  for(const r of tail){
    const k=r.game.steps;
    eq([r.game.torch,r.game.tablet,r.tablet,r.pulses,r.alerts.map(j=>[j.code,j.fixedAt])],
      [k>=trigger&&k<later,false,false,k<39452?8:k<fire?9:10,jobs],'guard '+k);
    if(k>split){
      eq(r.controls.right.axes,[null,null,0,0]);
      eq(r.controls.head.slice(0,3),p.rows[count-1].head.slice(0,3));
    }
  }
  return {trace,calls,grip:grip.map(r=>[r.game.steps,round(1000*r.cur.d),r.pulses]),
    click:p.free+1,presses:buttons('right',0)};
}

// Check hearing where the Listener stood BEFORE the move. Sound is
// generated at the guard's current feet. Basing hearing on the saved
// end-of-beat range would wrongly credit steps as the hunter closes.
// The observer independently reconstructs both partial graph links.
export function hearing(v,p){
  eq([l.hearRun,l.touch,l.memory,rules.dt],[20,.8,2.5,.25]);
  const rows=[],running=[],heard=[],contacts=[],signals=[];
  let err=0;
  for(const [i,b] of v.beats.entries()){
    if(b.step<p.free)continue;
    const w=b.witness,c=actor(w),prev=actor(v.beats[i-1].witness);
    const {input,step:k}=b,{guard,t}=w,feet=guardAt(...guard);
    const pre=separation(onLink({...prev,t:t-rules.dt}),feet),post=separation(onLink({...c,t}),feet);
    // The player crosses the Lobby moonlight even with both devices off.
    const moon=nav.moon[feet[0]]===1;
    eq([b.phase,w.hidden,w.entering>0,w.guardNode,input.x,input.y,w.lit,input.flash,input.tablet,input.hide,input.fix],
      ['free',-1,false,feet[0],...guard,moon,false,false,-1,-1],'feet '+k);
    close(post.path,c.path,'range '+k);close(post.direct,c.direct,'direct '+k);
    err=Math.max(err,Math.abs(post.path-c.path),Math.abs(post.direct-c.direct));
    // human() sends the fastest pace since the last rule call. The
    // 165 strides span twelve 15-step windows, not eleven whole ones:
    // fourteen moving steps at the start and just one at the end.
    const strides=Math.max(0,Math.min(k,p.arrival)-Math.max(k-per,p.free));
    const run=strides>0;
    eq(input.pace,run?'run':'still','pace '+k);
    eq(b.sounds.filter(e=>e.what==='steps').map(e=>e.pace),run?['run']:[],'audible cue '+k);
    eq(w.sound,run?[{node:feet[0],r:l.hearRun,loud:true,byPlayer:true,hide:-1,what:'run',self:true}]:[],'sound '+k);
    const audible=run&&pre.path<=l.hearRun;
    eq([c.heard,c.heard===t],[audible?t:prev.heard,audible],'heard '+k);
    const fresh=['hunt','search'].includes(c.mode)&&t-c.heard<=l.memory;
    const got=fresh&&post.direct<=l.touch&&post.path<=l.touch+1.2;
    eq(got,!!b.caught,'contact '+k);
    const events=b.events.filter(e=>e.who===id).map(e=>e.type);
    const cues=b.sounds.filter(s=>s.who===id).map(s=>s.what);
    const row={k,t,mode:c.mode,from:round(pre.path),path:round(post.path),direct:round(post.direct),
      run,strides,moon,audible,age:c.heard<0?null:round(t-c.heard),got};
    rows.push(row);
    if(run)running.push(row);if(audible)heard.push(k);if(got)contacts.push(k);
    if(events.length||cues.length)signals.push([k,events,cues]);
  }
  const lost=p.mode==='rush';
  eq(running.map(r=>r.strides),[14,...Array(10).fill(15),1]);
  eq(running.map(r=>r.moon),[...Array(8).fill(false),...Array(4).fill(true)]);
  eq(running.reduce((n,r)=>n+r.strides,0),p.arrival-p.free);
  eq(contacts,lost?[p.last-1]:[]);
  eq(heard[0]??null,lost?42945:null);
  const named=v.beats.filter(b=>b.step>=p.exit-1).flatMap(b=>b.events.map(e=>[b.step,e.type,e.who??null]));
  const expected=[[p.free-1,'unhide',null]];
  if(lost)expected.push([42945,'hunt',id],[42960,'aware',id],[43155,'caught',id]);
  eq(named,expected);
  eq(v.interruption.result.caughtBy,lost?id:null);
  if(lost){
    const end=rows.at(-1);
    // The public night report names the hunter and time. The rule call
    // records the player's activity, which is not exposed on that report.
    eq([end.got,end.t,v.interruption.result.endT,v.beats.at(-1).caught],[true,719.25,719.25,'idle']);
    assert(signals.some(([k,ev,a])=>k===42945&&ev.includes('hunt')&&a.includes('hunt starts')));
    assert(signals.some(([k,ev,a])=>k===43155&&ev.includes('caught')&&a.includes('catch hit')));
  }else eq(heard,[]);
  return {checks:rows.length,err,contacts,heard,named,signals,running,
    closest:running.reduce((a,b)=>a.from<b.from?a:b),finish:rows.slice(-3),digest:hash(rows)};
}

export async function replay(data,p,api,site,base,stay){
  const {v}=data;
  const screens=report(v,p,site.summary),net=network(v,site),same=primer(v,base),hand=controller(v,p,stay);
  const ref=await leaveGallery(api,{...p,commands:hash(p.rows)});
  const continuous=await leaveGallery(api,plan(times[p.mode]));
  eq(ref.steps,continuous.steps);eq(ref.beats,continuous.beats);eq(ref.events,continuous.events);
  const one={...v,log:v.log.slice(0,p.rows.length)};
  eq([v.beats.length,one.log.length-2],[ref.beats.length,ref.frames.length]);
  const match=matchPlay(one,{...p,points:landmarks('clear')},ref,awakeAt);
  const patrols=witness(one,ref),handle=pull(one),known=entry(ref),walk=physical(p,ref);
  eq(known.known,false);
  const ear=hearing(v,p);
  return {mode:p.mode,record:data.visit,store:hash(data.store),screens,net,same,patrols,handle,hand,
    known,walk,ear,errors:match.errors,clipped:match.clipped};
}
export async function check(names=order){
  const stay=await previous(),{after:{v:base,visit:id}}=await pair('clear');
  eq(id,'9a2162bcd25bcc2e02c3e451d4e4d9160d79aba880cf9fd1e4a61d8cfb06ca22');
  const {api}=await engine(),site=await candidate(process.env.GAME_ROOT||process.cwd());
  const delay=onlyWait(...order.map(program)),proof={};
  try{
    for(const m of names){
      proof[m]=await replay(await visit(m,false,stay),program(m),api,site,base,stay.v);
      console.log('Chase',m,JSON.stringify(proof[m]));
    }
    if(names.length===2){
      eq(names,order);
      const {rush:a,beat:b}=proof;
      for(const k of ['same','handle','known'])eq(a[k],b[k]);
      for(const k of ['trace','calls','presses'])eq(a.hand[k],b.hand[k]);
      eq(a.screens.lock,b.screens.lock);
      eq(a.walk.at+per,b.walk.at);
    }
    console.log('Breakaway check',hash({delay,proof}),JSON.stringify(delay));
    return {delay,proof};
  }finally{site.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const args=process.argv.slice(2);await check(args.length?args:order);
}
