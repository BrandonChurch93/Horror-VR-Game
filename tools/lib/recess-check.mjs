// R696. Compare two complete title starts with the already recorded
// window repair. Neither the route nor the replay receives game state.
// node tools/lib/recess-check.mjs [out/work/recess543] [out/work/transom542-level]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz,per,rules,nav} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {current,candidate} from './sill-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {observe} from './valve-glance-check.mjs';
import {shift} from './tree-xr-device.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {close,point,landmarks} from './crossing-play.mjs';
import {levelSchedule} from './transom-live.mjs';
import {continueNight} from './transom-gallery.mjs';
import {approach,split,count,prefix,dawn} from './recess-route.mjs';
import {order,contact,schedule} from './recess-live.mjs';
import {folder,open,report} from './recess-run.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b,id,e=2e-7)=>close(point(a,b),0,id,e);
export const awakeAt=t=>['statue','lamp','listener'].filter((_,j)=>t>=rules.wakes[j]);
const inputs={
  run:['b6f3eb35a481c0e60941de81d925613cd4ac1a66a6bbc9d2660e4bb30e6894df',
    '599d8a600e6c948007f731f5361f718a9f0ed0d7e8bb2381d1991c7a679dac77'],
  sneak:['60c7a348bddc8f4d2af958be70375882ba82ce01571d159071930aaba7768d14',
    '668837833e82b9fcdf4cbd1ed588389060ab44a800c735851cc4a9ec2488927c']
};
const jobs=[['J6',111.75],['J2',296.75],['J8',528]],cover=nav.hides[18];
const seal='f2b32652bd2968eaf97ee30ab71b142a9d97b5075ab49910a28e062555b712ac';
const at=(v,k)=>{const q=v.log.find(r=>r.game.steps===k);assert(q,'missing '+k);return q;};
export function prior(dir='out/work/transom542-level'){
  const {visits:[v],records}=JSON.parse(gunzipSync(readFileSync(dir+'/room.json.gz')));
  eq([records.run,sha(JSON.stringify(v)+'\n'),v.commands,v.log.length],[seal,seal,prefix,count]);
  observe(v,levelSchedule('run'),current);
  return v;
}
// Measurements added for this visit (gallery state, title, report,
// draw ordinals) didn't all exist on the previous trace. Compare the
// original positions, control reads, work, patrols and moving RGB.
export function compare(v,base){
  const state=x=>hash(x.log.slice(0,count).map(r=>[r.controls,r.game,r.t,r.player,r.actors,r.alerts,
    r.rig,r.head,r.intent,r.pulses,r.cur,r.prompt,r.tabletWords,r.veil,r.windowGrip,r.windowSignal,r.windowPart]));
  const rulesOf=x=>hash(x.beats.slice(0,base.beats.length).map(b=>[b.step,b.rule,b.input,b.events,b.sounds,
    b.awake,b.jobs,b.progress,b.witness.cast,b.witness.guard,b.witness.hidden,b.witness.entering]));
  const exposures=x=>x.cameras.slice(0,base.cameras.length).map(c=>[c.step,c.lit,c.hash]);
  const pair=x=>[31681,split].map(k=>x.shots.find(s=>s.step===k).frames[0].rgb);
  const a=state(v),b=rulesOf(v),c=pair(v),d=exposures(v);
  eq([a,b,c,d],[state(base),rulesOf(base),pair(base),exposures(base)],'R695 through latch release');
  eq(at(v,split).alerts.map(x=>[x.code,x.fixedAt]),jobs);
  return {seal,packets:count,steps:split,state:a,rules:b,moving:c,exposures:hash(d)};
}

// Check all 60 Hz displacements. Turning and sliding must never
// contribute a single step to the distance down the aisle.
function movement(v,p,ref){
  const {pace,leave,enter,hidden,slide,z}=p.opts,{steps}=ref;
  const fast=p.caught,ratio=fast?1:4,turn=31772,end=turn+169*ratio;
  eq([p.mode,pace,leave,p.labels.benchLane,p.labels.byCurtain,p.labels.faceCurtain,slide,enter,hidden],
    [fast?'run':'sneak',p.mode,turn+1,turn+13*ratio,end,end+60,fast?32037:32544,
      fast?32041:32551,fast?32116:32626]);
  const stride=rules.player[pace]/hz,from=[58,39.2],to=[cover.ex,z],travel=[];
  near(steps[split-1].slice(0,2),from,'window');
  near(steps[end-1].slice(0,2),to,'curtain');
  for(let k=split+1;k<=p.last;k++){
    const a=steps[k-2],b=steps[k-1],id=pace+' '+k;
    const moving=k>=leave&&k<=end,walkZ=k<=p.labels.benchLane;
    const phase=k<enter?'free':k<hidden?'entering':'hidden';
    eq(b.slice(4),[moving?pace:'still',phase,k<enter?-1:18,false,k>=33001&&k<33061,k===slide],id);
    if(k<enter){
      const delta=[b[0]-a[0],b[1]-a[1]];
      near(delta,!moving?[0,0]:walkZ?[0,-stride]:[-stride,0],id,1e-10);
      if(moving)travel.push(Math.hypot(...delta));
    }else{
      const f=Math.min(1,(k-enter+1)/(hz*rules.player.hideEnter));
      near(b.slice(0,2),[cover.x,z+f*(cover.y-z)],id);
    }
  }
  const rows=v.log.slice(count);
  eq(rows.filter(r=>r.controls.left.buttons[3]).map(r=>r.game.steps),fast?[leave]:[]);
  eq(rows.filter(r=>r.controls.left.buttons[4]).map(r=>r.game.steps),fast?[]:[33001,33061]);
  assert(rows.every(r=>r.player.room==='paintings'&&r.controls.right.buttons.every(x=>!x)));
  eq(travel.length,169*ratio);
  // Forward in the body is (-sin(yaw), -cos(yaw)); west is +90.
  close(at(v,turn).game.yaw,90,'turn west',1e-6);
  close(at(v,end+60).game.yaw,180,'face cloth',1e-6);
  if(!fast){
    close(steps[hidden-1][2],Math.PI,'just inside',1e-9);
    close(steps[hidden][2],2*Math.PI,'face out on next step',1e-9);
  }
  return {from,to,steps:travel.length,metres:round(travel.reduce((x,y)=>x+y,0)),max:round(Math.max(...travel)),end};
}

// Reconstruct the grip from the controller in the world basis at yaw pi.
// Its last millimetre goes beyond the stop, but the bar must not.
export function cloth(v,p){
  const {slide,enter}=p.opts,W=XR.way,off=shift('left');
  const x=cover.ex-W.aside,y=W.high,z=cover.ey+W.in,pull=[];
  const requests=[0,20,40,60,80,100,120,140,160,180,199,201];
  eq([W.pull,at(v,slide-12).cur.held,at(v,slide-12).pulses],[.2,false,6]);
  for(const [j,mm] of requests.entries()){
    const k=slide-11+j,r=at(v,k),c=r.cur,{left}=r.controls,id='pull '+k,paid=k===slide;
    eq([r.controls.n,left.buttons[1],left.rot,r.game.phase,r.game.focus,c.code,c.mode,c.kind,c.open,
      c.held,c.spent,c.need,r.intent.use,r.pulses],[1,1,[0,0,0,1],'free',{kind:'hide',i:18},'H19','in',
      'soft',true,true,paid,W.pull,paid,paid?7:6],id);
    eq(r.raw,left.pos.map((n,i)=>Math.fround(n+off[i])),id);
    close(r.game.yaw,180,id,1e-6);
    const world=[r.game.x-r.raw[0],r.raw[1],r.game.z-r.raw[2]];
    near(world,[x+mm/1000,y,z],id);near(world,r.intent.hand,id);near(world,r.grasp.grip,id);
    near(c.rest,[x,y,z],id);near(c.way,[1,0,0],id);
    close(c.d,Math.min(W.pull,mm/1000),id,1e-7);
    if(paid)eq(c.d,W.pull);else assert(c.d<W.pull);
    near(c.handle,[x+c.d,y,z],id);near(r.bar,c.handle,id);
    pull.push([k,mm,round(c.d*1000),r.pulses]);
  }
  const release=at(v,slide+1),body=at(v,enter);
  eq([release.cur.held,release.controls.left.buttons[1],body.game.phase,body.game.hidden],
    [false,0,'entering',18]);
  for(const r of v.log.filter(q=>q.game.steps>=slide))eq(r.pulses,7);
  return pull;
}

export function outcome(v,p,ref,match){
  const fast=p.caught,end=v.log.at(-1),a=end.result;
  const orders=[[4200,70,15],[7740,129,11],[17925,298.75,5],[p.opts.enter-1,(p.opts.enter-1)/hz,18]];
  eq(match.orders,orders);
  for(const [key,value] of Object.entries(a))eq(value,ref.summary.result[key],'result '+key);
  eq([end.game.steps,end.t,end.game.phase,a.win,a.caughtBy,a.jobs,a.jobsFixed,a.faultsAtEnd],
    [p.last,fast?534.25:719.75,fast?'entering':'hidden',!fast,fast?'listener':null,['J6','J2','J8'],3,[]]);
  const tail=v.beats.filter(b=>b.step>split);
  const events=match.events.filter(q=>q.step>split&&q.type!=='aware');
  eq(events,fast?[{step:31830,t:530.5,type:'hunt',who:'listener'},
    {step:32055,t:534.25,type:'caught',who:'listener'}]:
    [{step:32625,t:543.75,type:'hide',hide:'H19',forced:false}]);
  for(const b of tail){
    eq([b.jobs,b.input.fix,b.progress,b.witness.gallery],[jobs,-1,[['J6',4],['J2',4],['J8',3]],[1,0]]);
    const w=b.witness;
    eq(w.cast[2].mode,fast&&w.t>=530.5?'hunt':'patrol');
    if(!fast&&w.t>=543.75){
      eq([w.hidden,w.guardNode,w.cast.some(c=>c.knows===18),w.cast[0].mode],[18,cover.node,false,'patrol']);
    }
  }
  const nearest=[0,1,2].map(i=>{
    const t=tail.reduce((a,b)=>a.witness.cast[i].direct<=b.witness.cast[i].direct?a:b);
    const w=t.witness,c=w.cast[i];return [c.id,w.t,round(c.direct),c.mode,c.heard];
  });
  // The player-facing summary only names the hunter. Check the action
  // at contact on the actual last rule tick, not on a later catch pose.
  const last=tail.at(-1),when=last.caught;
  eq(when,ref.summary.result.catchWhile);
  const listener=tail.filter(b=>b.witness.cast[2].heard===b.witness.t)
    .map(b=>[b.witness.t,b.input.pace,b.witness.cast[2].mode]);
  if(fast){
    eq(listener,Array.from({length:9},(_,i)=>[530.5+i*rules.dt,'run','hunt']));
    eq([p.last,when,last.witness.hidden,nearest[2][4]],[contact,'getting in',-1,532.5]);
    assert(last.witness.entering>0);
    assert(last.witness.t-last.witness.cast[2].heard<=rules.listener.memory);
    assert(last.witness.cast[2].path<=rules.listener.touch);
  }else{
    eq(listener,[]);
    eq([p.last,nearest[0][1],end.player.hidden],[dawn,632.25,'H19']);
  }
  return {orders,events,nearest,listener,when,result:a};
}

export async function replay(v,p,api,site,base){
  const ending=report(v,p,site.summary),net=network(v,site),shared=compare(v,base);
  const original=await continueNight(api,approach(p.mode));
  // The recorder hashes the post-game inputs too. They must not be
  // given to the independent first-night simulation.
  const ref=await continueNight(api,{...p,commands:hash(p.rows)}),s=ref.summary;
  eq([s.steps,s.calls,s.tape,ref.frames.length],[p.last,v.beats.length,hash(p.rows),p.rows.length-2]);
  eq([s.body,s.rules],inputs[p.mode]);
  eq(ref.steps,original.steps);eq(ref.beats,original.beats);eq(ref.events,original.events);
  const one={...v,log:v.log.slice(0,p.rows.length),shots:v.shots.filter(x=>x.index<p.rows.length)};
  const match=matchPlay(one,{...p,points:landmarks('clear')},ref,awakeAt),actors=witness(one,ref);
  const journey=movement(one,p,ref),pull=cloth(one,p),proof=outcome(one,p,ref,match);
  return {mode:v.mode,ending,net,shared,actors,controls:v.commands,observer:v.program,body:s.body,
    rules:s.rules,calls:s.calls,clipped:match.clipped,errors:match.errors,journey,pull,proof};
}

export async function check(dir=folder,previous,log=false){
  const {result,store}=await open(dir),base=prior(previous),{api}=await engine();
  const site=await candidate(),checks={};
  try{
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode);
      const q=await replay(v,p,api,site,base);
      checks[mode]=q;
      if(log)console.log('Replayed',JSON.stringify(q));
    }
  }finally{site.site.clean();}
  eq(checks.run.shared,checks.sneak.shared);
  eq(checks.run.pull.map(x=>x.slice(1)),checks.sneak.pull.map(x=>x.slice(1)));
  eq(checks.run.journey.metres,checks.sneak.journey.metres);
  return {store,checks};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const a=await check(process.argv[2],process.argv[3],true);
  console.log('Recess',hash(a),JSON.stringify(a.store));
}
