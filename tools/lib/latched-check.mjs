// R703. DIORAMA=out/work/diorama532 GAME_ROOT=out/work/trial548 node tools/lib/latched-check.mjs before
// Verify the whole night, then change the time of *one* flashlight press.
// The moment of detection is a rule beat, not the render packet number.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,per,nav,hz,rules} from './listener-walk.mjs';
import {landmarks} from './crossing-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {awakeAt} from './recess-check.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {pair} from './unveil-run.mjs';
import * as original from './unveil-build.mjs';
import {prefix,count,start,trigger,plan,choices} from './homeward-route.mjs';
import {primer,stepsOf,onlySwitch,pull,entry,statueHit,pursuit} from './homeward-check.mjs';
import {mode,off,hit,options} from './latched-live.mjs';
import {program,previous,archive} from './latched-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const jobs=[['J6',111.75],['J2',296.75],['J8',528]];
const bodies=['d90861dd0543309a238d49f6f677450949dd79aec4bbb1aa2a9b58a7ee115ad5',
  '2f701c9a34b45609e022dcec1dd4decc732b81a58873a1ecc7c46833b8c240a3'];
const press=choices.locker.off;
export function report(v,p,current){
  const screens=displays(v,p,current,{seed:9,count,tape:prefix});
  return {...screens,...ending(v,p,{seed:9,hide:'H22'})};
}
export async function sources(){
  const winner=await previous(),before=await archive('before',false,winner);
  return {early:before,late:winner,build:original};
}
export function detected(v,ref,m){
  const done=hit-1,b=v.beats.at(-1),w=b.witness,last=v.log[v.interruption.i],s=ref.summary;
  const events=m.events.filter(e=>e.step>start).map(e=>[e.step,e.type,e.who??e.hide]);
  // The rule beat stores catchWhile. The event and public report name the hunter.
  eq([w.hidden,w.guardNode,w.knows,w.freeze,b.step,w.t,b.caught],
    [21,nav.hides[21].node,21,false,done,659,'hidden']);
  eq([last.game.phase,last.player.hidden,last.player.room,last.t,last.catch.steps,last.caught.who],
    ['hidden','H22','office',659,0,'statue']);
  eq(m.orders.at(-1),[39465,657.75,21]);
  eq(done-m.orders.at(-1)[0],Math.ceil(rules.player.hideEnter/rules.dt)*per);
  const found={type:'found',who:'statue',hide:'H22',how:'saw you get in'};
  eq(b.events.filter(e=>e.type==='found'),[found]);
  eq(events.filter(e=>e[0]===done),[[done,'found','statue'],[done,'hide','H22'],[done,'caught','statue']]);
  eq([s.result.win,s.result.caughtBy,s.result.catchWhile,s.result.jobs,s.result.jobsFixed,s.result.faultsAtEnd],
    [false,'statue','hidden',jobs.map(j=>j[0]),3,[]]);
  for(const [key,value] of Object.entries(last.result))eq(value,s.result[key],'result '+key);
  const trail=[],contacts=[];
  for(const row of v.beats.filter(q=>q.step>start)){
    const {witness:d,step:k,input}=row;
    eq([d.office,d.staff,d.gallery,row.jobs,input.fix,input.tablet,row.progress,input.flash],
      [1,1,[1,0],jobs,-1,false,[['J6',4],['J2',4],['J8',3]],k>trigger&&k<off],'witness '+k);
    eq([d.entering>0,d.hidden,d.knows],[k>=39465&&k<done,k===done?21:-1,k===done?21:-1]);
    if(k>=39345)trail.push([k,d.mode,d.at.map(round),d.sees,d.freeze,round(d.dist),round(d.direct)]);
    const hit=statueHit(d);eq(hit,row.caught!==null,'contact '+k);
    if(hit)contacts.push(k);
  }
  eq(contacts,[done]);eq(trail.map(q=>q[4]),trail.map((q,i)=>!i));
  const seen=entry(ref);eq(seen.known,true);
  return {seen,events,trail,contact:contacts[0],result:last.result};
}
// Verify positions with the cardinal leg and hinge models from R702.
// Compare *all* body steps before the guard is found. The flashlight is
// deliberately excluded from pose equality and checked independently.
export function path(a,b){
  const changed=onlySwitch(program(),program('locker'),hit,[[off,1,0],[press,0,1]]);
  eq([a.summary.body,b.summary.body],bodies);
  eq([a.steps.length,a.beats.length,b.steps.length,b.beats.length],[hit,Math.ceil(hit/per),43186,2880]);
  eq([a.summary.uses,a.summary.changes],[b.summary.uses,b.summary.changes]);
  eq(a.beats.slice(0,Math.ceil(off/per)),b.beats.slice(0,Math.ceil(off/per)));
  for(const [i,step] of a.steps.entries()){
    const other=b.steps[i],k=i+1;
    if(k<off||k>=press)eq(step,other,'position '+k);
    else{eq(other[7],true);eq(step,[...other.slice(0,7),false,...other.slice(8)],'beam '+k);}
  }
  const journey=stepsOf(program('locker'),b);
  eq([journey.at,journey.metres,journey.end],[off,44.4,[21.2,39.5]]);
  return {changed,steps:a.steps.length,interval:(press-off)/hz,journey};
}
export async function replay(v,api,site,base,early){
  const p=program(early?mode:'locker'),stop=early?off:press;
  const screens=report(v,p,site.summary),net=network(v,site),same=primer(v,base);
  const ref=await leaveGallery(api,{...p,commands:hash(p.rows)});
  const continuous=await leaveGallery(api,plan(early?options:choices.locker));
  eq(ref.steps,continuous.steps);eq(ref.beats,continuous.beats);eq(ref.events,continuous.events);
  const one={...v,log:v.log.slice(0,p.rows.length)};
  eq([v.beats.length,one.log.length-2],[ref.beats.length,ref.frames.length]);
  const match=matchPlay(one,{...p,points:landmarks('clear')},ref,awakeAt);
  const patrols=witness(one,ref),handle=pull(one),tail=one.log.slice(count);
  const presses=(hand,key)=>tail.filter(r=>r.controls[hand].buttons[key]).map(r=>r.game.steps);
  eq([presses('right',0),presses('left',3)],[[trigger,stop],[trigger+1]]);
  for(const r of tail){
    const k=r.game.steps;
    eq([r.game.torch,r.game.tablet,r.tablet,r.pulses,r.alerts.map(j=>[j.code,j.fixedAt])],
      [k>=trigger&&k<stop,false,false,k<39452?8:9,jobs],'guard '+k);
    if(k>=39466&&k<hit)eq([r.phase,r.game.phase,r.veil.dark,r.veil.cut],['night','entering',1,1]);
  }
  const outcome=early?detected(v,ref,match):pursuit(v,p,ref,match);
  const {body,rules,calls}=ref.summary;
  return {ref,proof:{screens,net,same,patrols,handle,outcome,body,rules,calls,errors:match.errors,clipped:match.clipped}};
}
export async function check(key){
  eq(key,'before');
  const {early,late,build}=await sources();
  const {after:{v:base,visit}}=await pair('clear');
  eq(visit,'9a2162bcd25bcc2e02c3e451d4e4d9160d79aba880cf9fd1e4a61d8cfb06ca22');
  const {api}=await engine(),site=await build.candidate(process.env.GAME_ROOT||process.cwd());
  try{
    const a=await replay(early.v,api,site,base,true),b=await replay(late.v,api,site,base,false);
    eq(a.proof.handle,b.proof.handle);eq(a.proof.same,b.proof.same);
    const motion=path(a.ref,b.ref);
    const proof={early:a.proof,late:b.proof,motion};
    for(const [name,row] of Object.entries(proof))console.log(name,JSON.stringify(row));
    console.log('Latched check',key,hash(proof));
    return proof;
  }finally{site.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);await check(process.argv[2]);
}
