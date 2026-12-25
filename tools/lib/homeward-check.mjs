// R702. Check the walk, pursuit and result independently of the pictures.
// DIORAMA=out/work/diorama532 node tools/lib/homeward-check.mjs [all|controls|visits] [dark|lit|locker ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,rules,nav,map,world,sim} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {shift} from './tree-xr-device.mjs';
import {landmarks,close,point} from './crossing-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {awakeAt} from './recess-check.mjs';
import {current,candidate} from './unveil-build.mjs';
import {pair} from './unveil-run.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {prefix,count,start,trigger,choices,order,ends,plan} from './homeward-route.mjs';
import {program,read} from './homeward-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),door=nav.hides[21];
const jobs=[['J6',111.75],['J2',296.75],['J8',528]];
const at=(v,k)=>{const r=v.log.find(r=>r.game.steps===k);assert(r,'missing '+k);return r;};
const near=(a,b,id,e=2e-6)=>close(point(a,b),0,id,e);
const old='9a2162bcd25bcc2e02c3e451d4e4d9160d79aba880cf9fd1e4a61d8cfb06ca22';
const history=['666bd9c4a9ec17ccbac7431b7251a51baa1a5ac0270d28205d3ab621d59525ba',
  'c0f3b3d59061cd23f5f5e4769c0bbec10f28e1371badef5c4208875a7587346e'];

export function report(v,p){
  const first=displays(v,p,current,{seed:9,count,tape:prefix});
  return {...first,...ending(v,p,{seed:9,hide:p.caught?null:'H22'})};
}
// Different photography before the stop changes the number of paused
// redraws. Compare the controls, game and patrols rather than their draw
// ordinals. Use only live readbacks for the common end of the recording.
export function primer(v,base){
  const state=q=>hash(q.log.slice(0,count).map(r=>[r.controls,r.game,r.player,r.actors,r.rig,r.head,
    r.t,r.intent,r.alerts,r.pulses,r.cur,r.tabletWords,r.prompt,r.veil]));
  const calls=q=>hash(q.beats.slice(0,base.beats.length).map(b=>[b.step,b.rule,b.phase,b.input,b.events,
    b.sounds,b.awake,b.jobs,b.progress,b.witness.cast,b.witness.guard,b.witness.hidden,b.witness.entering]));
  const picture=q=>q.shots.find(s=>s.step===start).frames[0].rgb;
  const cameras=q=>q.cameras.map(c=>[c.step,c.lit,c.hash]);
  const before=q=>[state(q),calls(q),picture(q),hash(cameras(q))];
  eq([base.summary,base.commands,base.log.length,base.beats.length,base.cameras.length],
    [current,prefix,count,Math.ceil(start/per),10]);
  const same=before(v);
  eq(same,before(base),'first night differs from the recorded gallery escape');
  eq(at(v,start).alerts.map(a=>[a.code,a.fixedAt]),jobs);
  return same;
}

// One comparison changes exactly one right-trigger sample. The locker
// comparison moves just the off press. Expand packet boundaries back
// into physical reads: requesting another photograph is not an input.
export function onlySwitch(a,b,until,changes){
  const stream=p=>{
    eq(hash(p.rows.slice(0,count)),prefix);
    return p.rows.slice(count).flatMap(({n,...row})=>Array(n).fill(row)).slice(0,until-start);
  };
  const left=stream(a),right=stream(b),found=[];
  eq([left.length,right.length],[until-start,until-start]);
  for(const [i,r] of left.entries()){
    const s=right[i],k=start+1+i;
    if(r.right.buttons[0]!==s.right.buttons[0])found.push([k,r.right.buttons[0],s.right.buttons[0]]);
    eq(r,{...s,right:{...s.right,buttons:[r.right.buttons[0],...s.right.buttons.slice(1)]}},'control '+k);
  }
  eq(found,changes);
  return found;
}

// Coordinates here are predictions, not inputs. In particular, the
// measured path through the doors must clear both jambs without a slide.
export function stepsOf(p,ref){
  const {summary:s,steps,beats,frames}=ref,locker=p.mode==='locker';
  eq([p.last,p.locker,p.arrived,s.steps,s.calls,s.tape,frames.length],
    [ends[p.mode],locker,locker?39352:39217,p.last,Math.ceil(p.last/per),hash(p.rows),p.rows.length-2]);
  eq([hash(steps.slice(0,start)),hash(beats.filter(b=>b.step<start))],history);
  eq([s.body,s.rules],[hash(steps),hash(beats)]);
  const legs=[[38821,-1,0],[38908,0,-1],[39097,-1,0],[39172,0,1],
    ...locker?[[39271,-1,0],[39277,0,1],[39340,-1,0],[39352,0,1]]:[[39202,-1,0],[39217,0,1]]];
  const enter=39466,hide=39541,pace=rules.player.run/hz;
  const gates=['D19','D21'].map(code=>map.doors.find(r=>r.code===code)),across=[];
  let x=53.6,z=38.3,ran=0,largest=0,metres=0;
  near(steps[start-1].slice(0,2),[x,z],'start');
  for(let k=start+1;k<=p.last;k++){
    const old=steps[k-2],r=steps[k-1],id=p.mode+' '+k;
    const leg=k>trigger&&legs.find(q=>k<=q[0]);
    const phase=k<enter?'free':k<hide?'entering':'hidden';
    eq(r.slice(4),[leg?'run':'still',phase,phase==='free'?-1:21,
      p.mode!=='dark'&&k>=trigger&&k<39528,false,k===39452],id);
    if(leg){
      x+=leg[1]*pace;z+=leg[2]*pace;ran++;
      const d=point(r.slice(0,2),old);
      close(d,pace,id+' stride',1e-8);largest=Math.max(largest,d);metres+=d;
      const g=gates[across.length];
      if(g&&old[0]>g.x&&r[0]<=g.x){
        const crossing=old[1]+(r[1]-old[1])*(g.x-old[0])/(r[0]-old[0]);
        const margin=g.w/2-rules.hand.body-Math.abs(g.y-crossing);
        assert(margin>0,id+' jamb');across.push([g.code,k,round(crossing),round(margin)]);
      }
    }
    if(k>=enter)z=door.ey+(door.y-door.ey)*Math.min(1,(k-enter+1)/(hz*rules.player.hideEnter));
    near(r.slice(0,2),[x,z],id);
  }
  eq(across.map(g=>g[0]),locker?['D19','D21']:['D19']);
  eq(ran,Math.min(p.last,p.arrived)-trigger);
  eq(s.uses.filter(([k])=>k>start),locker?[[39452,'free']]:[]);
  eq(s.changes.filter(([k])=>k>start),locker?[[enter,657.75,'entering'],[hide,659,'hidden']]:[]);
  const end=steps.at(-1).slice(0,2).map(round);
  near(end,locker?[21.2,39.5]:p.mode==='lit'?[30,38.5]:[32,35.1],'end');
  return {ran,metres:round(metres),largest:round(largest),across,end,at:p.last>=p.arrived?p.arrived:null};
}

// Reconstruct the outside grip from the tracked left controller, not
// from the displayed bar. A pull follows a hinge, not a straight slide.
export function pull(v){
  const W=XR.way,span=2*W.aside,offset=shift('left'),handle=[21.38,1.02,39.15];
  const onArc=d=>[handle[0]-span+Math.sqrt(span**2-d**2),handle[1],handle[2]-d];
  const lengths=[0,25,50,75,100,125,150,175,199,201],positions=[];
  eq([W.pull,at(v,39442).cur.held,at(v,39442).pulses],[.2,false,8]);
  for(const [i,mm] of lengths.entries()){
    const k=39443+i,r=at(v,k),{left}=r.controls,c=r.cur,pay=k===39452;
    eq([r.controls.n,left.rot,left.buttons[1],r.game.phase,r.game.focus,c.code,c.mode,c.kind,
      c.need,c.held,c.spent,c.open,r.intent.use,r.pulses],
      [1,[0,0,0,1],1,'free',{kind:'hide',i:21},'H22','in','shut',W.pull,true,pay,true,pay,pay?9:8]);
    eq(r.raw,left.pos.map((x,j)=>Math.fround(x+offset[j])));
    close(Math.cos(r.game.yaw*Math.PI/180),-1,'south '+k,1e-10);
    const measured=[r.game.x-r.raw[0],r.raw[1],r.game.z-r.raw[2]];
    near(measured,onArc(mm/1000),'controller '+k);
    near(measured,r.grasp.grip,'grip '+k);near(measured,r.intent.hand,'hand '+k);
    near(c.rest,handle,'rest '+k);near(c.way,[0,0,-1],'pull '+k);
    close(c.d,Math.min(W.pull,mm/1000),'depth '+k,2e-6);
    if(pay)eq(c.d,W.pull);else assert(c.d<W.pull);
    near(onArc(c.d),c.handle,'edge '+k);near(c.handle,r.bar,'drawn '+k);
    positions.push([k,mm,round(c.d*1000),r.pulses]);
  }
  eq([at(v,39453).cur.held,at(v,39466).game.phase,at(v,39541).player.hidden],[false,'entering','H22']);
  return positions;
}

export function entry(ref){
  // finishEnter checks the pre-motion node. Reconstruct it from the
  // previous rule. Looking at the eventual search position is too late.
  const prev=ref.beats[39525/per],now=ref.beats[39540/per],i=prev.actors[0].node,j=door.node;
  const distance=Math.hypot(world.X[i]-world.X[j],world.Y[i]-world.Y[j]);
  const range=now.lit?rules.statue.seeLit:rules.statue.seeDark,los=sim.los(i,j);
  const known=distance<=range&&!!los;
  eq([prev.step,prev.hidden,prev.actors[0].knows,now.step,now.hidden,now.guardNode,now.lit],
    [39525,-1,-1,39540,21,j,false]);
  eq(now.actors[0].knows,known?21:-1);
  eq(now.events.filter(e=>e.type==='found'),known?[{type:'found',who:'statue',hide:'H22',how:'saw you get in'}]:[]);
  return {from:i,to:j,distance:round(distance),range,los,known};
}
// Three distinct Statue tests. The free-space radius does not apply
// during transfer, and sight alone is not enough once the door is shut.
export function statueHit({hidden,entering,knows,sees,freeze,mode,dist,direct}){
  if(freeze)return false;
  if(hidden>=0)return knows===hidden&&dist<=1.2;
  if(entering>0)return ['chase','goto','search','hunt','open'].includes(mode)&&sees&&dist<=rules.catchR+.5;
  return sees&&direct<=rules.catchR&&dist<=rules.catchR+1.2;
}
export function pursuit(v,p,ref,match){
  const {mode}=p,locker=mode==='locker',dark=mode==='dark',a=at(v,p.last),s=ref.summary.result;
  // A request at the curtain starts the move. The hide event comes
  // only when the guard is completely inside, 75 steps later.
  const orders=[[4200,70,15],[7740,129,11],[17925,298.75,5],[32550,542.5,18]];
  if(locker)orders.push([39465,657.75,21]);
  eq(match.orders,orders);
  const entries=[[4275,'H16'],[7815,'H12'],[18000,'H6'],[32625,'H19']];
  if(locker)entries.push([39540,'H22']);
  eq(match.events.filter(e=>e.type==='hide').map(e=>[e.step,e.hide]),entries);
  // The body interpolates continuously, but finishEnter is tested only
  // on the next rule update after the timer reaches zero.
  const interval=Math.ceil(rules.player.hideEnter/rules.dt)*per;
  eq(entries.map(([step],i)=>step-orders[i][0]),orders.map(()=>interval));
  eq(v.interruption.result,a.result);
  for(const [k,value] of Object.entries(a.result))eq(value,s[k],'public '+k);
  eq([a.t,a.player.room,a.game.phase,s.win,s.caughtBy,s.catchWhile,s.jobs,s.jobsFixed,s.faultsAtEnd],
    [locker?719.75:dark?652.25:654,locker?'office':'lobby',locker?'hidden':'free',locker,
      locker?null:'statue',locker?null:dark?'travel':'idle',jobs.map(j=>j[0]),3,[]]);
  const events=match.events.filter(e=>e.step>start).map(e=>[e.step,e.type,e.who??e.hide]);
  eq(events,dark?[[38805,'aware','statue'],[39075,'hunt','statue'],[39135,'caught','statue']]:
    [[38700,'hunt','statue'],...locker?[[39540,'hide','H22'],[40470,'giveup','statue'],[42180,'aware','listener']]:
      [[39240,'caught','statue']]]);
  const tail=v.beats.filter(b=>b.step>start),holds=[],seen=[],states=[],contact=[];
  for(const b of tail){
    const w=b.witness,k=b.step;
    eq([w.office,w.staff,w.gallery,b.jobs,b.input.fix,b.input.tablet,b.progress],
      [1,1,[1,0],jobs,-1,false,[['J6',4],['J2',4],['J8',3]]]);
    eq(b.input.flash,!dark&&k>trigger&&k<39528,'beam '+k);
    if(states.at(-1)?.[1]!==w.mode)states.push([k,w.mode]);
    if(w.sees)seen.push(k);
    if(w.freeze){
      const before=v.beats[k/per-1].witness;
      eq(w.at,before.at,'movement in beam '+k);
      if(holds.at(-1)?.end===k-per)holds.at(-1).end=k;
      else holds.push({start:k,end:k,where:w.at.map(round)});
    }
    eq([w.cast[0].awake,w.entering>0,w.hidden],[true,k>=39465&&k<39540,k>=39540?21:-1]);
    const hit=statueHit(w);
    eq(hit,b.caught!==null,'contact '+k);
    if(hit)contact.push([k,round(w.direct),round(w.dist),b.caught]);
    if(k>=39540)eq([w.hidden,w.guardNode,w.knows],[21,door.node,-1]);
  }
  eq(contact.map(q=>q[0]),locker?[]:[p.last-1]);
  eq(seen[0],dark?39075:38700);
  if(dark)eq(holds,[]);
  if(locker){
    eq(holds.at(-1).start,39345);eq(holds.at(-1).end,39525);
    eq(states.slice(-2),[[39750,'search'],[40470,'patrol']]);
    eq(entry(ref).known,false);
  }
  return {orders,events,states,holds,seen:[seen[0],seen.at(-1)],contact,result:a.result,
    discovery:locker?entry(ref):null};
}

// Real engine only. Neither negative example is presented as an XR image.
export async function controls(api){
  const p=plan(choices.locker),e=plan({...choices.locker,off:39352});
  const triggers=onlySwitch(e,p,39541,[[39352,1,0],[39528,0,1]]);
  const early=await leaveGallery(api,e),late=await leaveGallery(api,p);
  eq([early.summary.steps,early.summary.result.catchWhile,early.summary.result.caughtBy,
    late.summary.steps,late.summary.result.win],[39541,'hidden','statue',43186,true]);
  eq(early.steps.slice(0,39351),late.steps.slice(0,39351));
  eq(early.beats.slice(0,39360/per),late.beats.slice(0,39360/per));
  for(let i=39351;i<early.steps.length;i++){
    const a=early.steps[i],b=late.steps[i];
    eq(a.slice(0,7),b.slice(0,7),'body '+(i+1));eq(a.slice(8),b.slice(8),'use '+(i+1));
  }
  eq(early.summary.uses,late.summary.uses);eq(early.summary.changes,late.summary.changes);
  const detect=[entry(early),entry(late)];eq(detect.map(d=>d.known),[true,false]);
  for(const [i,run] of [early,late].entries()){
    const failures=run.beats.filter(b=>b.step>start&&statueHit({...b,...b.actors[0],dist:b.actors[0].path}));
    eq(failures.map(b=>b.step),i?[]:[39540]);
  }
  const unturned=[];
  for(const mode of ['dark','lit']){
    const ref=await leaveGallery(api,plan({...choices[mode],look:false})),s=ref.summary;
    eq([s.steps,s.result.caughtBy],[ends[mode],'statue']);
    unturned.push([mode,s.steps,s.t,s.body,s.rules]);
  }
  return {triggers,detect,unturned,early:early.summary.body,late:late.summary.body};
}
export async function replay(v,p,api,site,base){
  eq([p.seed,p.fifth,p.enemy,site.summary],[9,'H22',0,current]);
  const screens=report(v,p),net=network(v,site),same=primer(v,base);
  const ref=await leaveGallery(api,{...p,commands:hash(p.rows)});
  const unsplit=await leaveGallery(api,plan(choices[p.mode]));
  eq(ref.steps,unsplit.steps);eq(ref.beats,unsplit.beats);eq(ref.events,unsplit.events);
  const one={...v,log:v.log.slice(0,p.rows.length)};
  eq(ref.beats.length,v.beats.length);
  const match=matchPlay(one,{...p,points:landmarks('clear')},ref,awakeAt);
  const actors=witness(one,ref),journey=stepsOf(p,ref);
  const last=one.log.slice(count),step=r=>r.game.steps;
  eq(last.filter(r=>r.controls.left.buttons[3]).map(step),[trigger+1]);
  eq(last.filter(r=>r.controls.right.buttons[0]).map(step),p.mode==='dark'?[]:p.locker?[trigger,39528]:[trigger]);
  for(const r of last)eq([r.game.tablet,r.tablet,r.pulses,r.alerts.map(j=>[j.code,j.fixedAt])],
    [false,false,step(r)<39452?8:9,jobs]);
  const handle=p.locker?pull(one):[];
  const hunter=pursuit(v,p,ref,match),{errors,clipped}=match;
  return {mode:v.mode,net,same,screens,actors,journey,handle,hunter,errors,clipped,
    body:ref.summary.body,rules:ref.summary.rules,calls:ref.summary.calls};
}
export async function check(op='all',modes=order){
  assert(['all','controls','visits'].includes(op));
  const {api}=await engine(),checks={};
  const changed=onlySwitch(program('dark'),program('lit'),ends.dark,[[trigger,0,1]]);
  const negative=op==='visits'?null:await controls(api);
  if(negative)console.log('Control',JSON.stringify(negative));
  if(op!=='controls'){
    const {after:{v:base,visit}}=await pair('clear');eq(visit,old);
    const site=await candidate(process.env.GAME_ROOT||process.cwd());
    try{
      for(const mode of modes){
        const {v}=await read(mode),r=checks[mode]=await replay(v,program(mode),api,site,base);
        console.log('Visit',JSON.stringify(r));
      }
    }finally{site.site.clean();}
    if(negative&&checks.locker)eq(negative.late,checks.locker.body);
  }
  const summary={changed,negative,checks};
  console.log('Homeward check',hash(summary));
  return summary;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...modes]=process.argv.slice(2);await check(op,modes.length?modes:order);
}
