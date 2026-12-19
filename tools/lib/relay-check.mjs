// State checks for R470. Keep controller pictures, body reads, and rules
// callbacks distinct. The rules step happens BEFORE its body's next read.
import q from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {gl} from './xr-edge-pair.mjs';
import {decode} from './mist-save.mjs';
import {sha,digest} from './locker-night.mjs';
import {replies,checkLight,samePose} from './mist-check.mjs';
import {cased} from './comfort-release.mjs';

const eq=q.deepEqual,plain=v=>JSON.parse(JSON.stringify(v));
const near=(a,b)=>q(Number.isFinite(a)&&Math.abs(a-b)<1e-7,a+' vs '+b);
export const hands=['right','left'],places=['open','hide'];
const stamps={
  joined:2221,first:2222,second:2223,rule:2236,settled:2251,
  fresh:2252,on:2266,lit:2281,'lit-again':2281,'lit-held':2296,'lit-up':2296,
  'switch-off':2297,dark:2311,unlit:2326,'dark-again':2326,'dark-held':2341,'dark-up':2341,
  'switch-on':2342,steady:2356,walk:2371,stop:2386,return:2401,'F-off':2416,'F-on':2431
};
const keys=['lit','unlit','return','F-off','F-on'];
const pulled=['fresh','on','lit-again','lit-held','switch-off','dark','dark-again','dark-held','switch-on'];
const theta=k=>Math.floor((k-1)/15)/4;
// k is the last completed body step, not the headset picture number.
const lit=(k,prior)=>prior?k>2221:(k>2251&&k<=2296)||(k>2341&&k<=2401)||k>2416;
const rules=(k,prior)=>lit(Math.floor((k-1)/15)*15,prior);
export function inputs(a,hand,prior){
  const h=a.history;
  eq([h.phases,h.poses,h.moves],[['night'],[],2221]);
  eq(h.inputs,prior?[]:[
    ['trigger',hand,1,2251,true],['held-at-entry',hand,1,2281,true],['trigger',hand,0,2296,true],['trigger',hand,1,2296,true],
    ['held-at-entry',hand,1,2326,true],['trigger',hand,0,2341,true],['trigger',hand,1,2341,true],['trigger',hand,0,2342,true],
    ['stick','left',-1,2356,true],['stick','left',0,2371,true]
  ]);
  eq(h.keys,prior?[]:[2401,2416].flatMap(k=>[['keydown','KeyF',true,k],['keyup','KeyF',true,k]]));
  eq(a.entry,{k:2221,source:'J3 walk',torch:false,wish:false,light:hand,device:'Meta Quest 3'});
  if(!prior){
    eq(a.back.length,2);
    eq(a.back.map(r=>[r.k,r.source,r.torch,r.light,r.device]),
      [true,false].map((t,i)=>[i?2326:2281,'keyboard and mouse',t,hand,'Meta Quest 3']));
  }
}
export function updates(steps,prior){
  eq(steps.length,prior?151:163);
  for(const [i,row] of steps.entries()){
    const k=i*15;
    eq([row[0],row[1],row[7].haze,row[7].camerasOut,row[9]],[k,i/4,k>=2010,false,[]]);
    eq(row[6].map(f=>[f.code,f.brokeAt,f.fixedAt]),k<2010?[]:[['J3',33.5,-1]]);
    if(k>=2220)eq(row[5],lit(k,prior),'body at rules update '+i);
  }
}
function light(s,mist,stereo,alpha){
  eq(s.spot.on,+s.torch);eq(s.beam,s.torch);
  if(stereo||alpha===.5)checkLight(s,mist,stereo,false);
  else{
    // The keyboard handback establishes a new display-time origin and
    // deliberately carries a quarter step. The mist has finished rising.
    eq([s.mist.visible,s.mist.mask,s.mist.depthWrite,s.mist.depthTest,s.mist.transparent],
      [true,1,false,true,true]);
    near(s.spot.alpha,alpha);near(s.spot.t,(s.k+alpha)/60);near(s.spot.level,1);
    if(s.beam){eq(s.spot.pos,s.spot.at);samePose(s.spot.dir,s.spot.aim);near(Math.hypot(...s.spot.dir),1);}
  }
}
export function sequence(a,hand,kind,prior,mist){
  const hidden=kind==='hide';
  const order=Object.keys(stamps).slice(0,prior?5:undefined);
  const all=[...a.frames,...a.flat??[]];
  eq(a.frames.map(f=>f.tag),order.filter(v=>!keys.includes(v)));
  eq((a.flat??[]).map(f=>f.tag),prior?[]:keys);
  const by=Object.fromEntries(all.map(f=>[f.tag,f])),start=a.before;
  const common=(s,k)=>{
    eq([s.k,s.t,s.rule,s.phase,s.hidden,s.room],[k,theta(k),4*theta(k)+1,
      hidden?'hidden':'free',hidden?19:-1,'paintings']);
    eq([s.fx.haze,s.fx.camerasOut,s.light,s.awake,s.panel[0]],[true,false,[],[false,false,false],false]);
    eq(s.jobs.map(j=>[j.code,j.room,j.brokeAt,j.fixedAt,j.worked]),[['J3','workshop',33.5,-1,0]]);
    eq([s.torch,s.beam],[lit(k,prior),lit(k,prior)],'guard and beam at '+k);
    if(hidden||k<2371)samePose(s.pose.slice(0,2),start.pose.slice(0,2));
  };
  common(start,2221);light(start,mist,false,.5);
  let prev=start.k,index=0;
  for(const tag of order){
    const f=by[tag],{state:s,eyes:e}=f,k=stamps[tag],flat=keys.includes(tag);
    eq(f.steps,k-prev,tag);prev=k;
    common(s,k);light(s,mist,!flat,flat?.25:0);
    if(flat){
      eq([f.source,f.rules],['keyboard and mouse',rules(k,prior)],tag);
      if(hidden)eq(s.message,'E: get out');
      continue;
    }
    eq([e.views,e.frame,e.light,e.source,e.use,e.grab],[2,++index,hand,'VR sticks and hands',false,false],tag);
    eq([e.trigger,e.wish,e.torch,e.beam,e.rules],
      [Number(pulled.includes(tag)),tag==='joined'&&prior?true:lit(k,prior),s.torch,s.beam,rules(k,prior)],tag);
    if(f.steps>0)eq(e.intent,s.torch,tag);
    if(tag==='joined')eq(e.intent,null);
    if(hidden){
      // The body computes its prompt on a read, not on an XR pose. A
      // zero-step entry still has the previous words under the black cut.
      if(['joined','lit-again','dark-again'].includes(tag))eq([s.message,e.veil.dark],['E: get out',1]);
      else eq(s.message,(hand==='right'?'Left':'Right')+' grip on the edge, pushed open: get out');
    }
    if(k>2251)eq(e.pad,[0,tag==='walk'?-1:0],tag);
    if(['settled','on'].includes(tag))
      eq([e.veil.dark,e.veil.cut,e.veil.edge,s.spot.level],[0,0,0,1]);
  }
  let motion=null;
  if(!prior){
    const [first,moved,stopped]=['steady','walk','stop'].map(tag=>by[tag]);
    const dist=(a,b)=>Math.hypot(...a.state.pose.slice(0,2).map((v,i)=>v-b.state.pose[i]));
    motion={steps:moved.steps,pace:moved.eyes.pace,requested:moved.eyes.wantPace,
      metres:dist(first,moved),afterRelease:dist(moved,stopped)};
    eq(motion.requested,'walk');
    eq(motion.pace,hidden?'still':'walk');
    if(hidden)eq(motion.metres,0);else q(motion.metres>0);
    eq(motion.afterRelease,0);eq(stopped.eyes.pace,'still');
  }
  return {by,motion};
}
export async function visit(dir,plan,kind,hand){
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes,{maxOutputLength:8e6}));
  const {release,m}=plan,take=plan[kind],prior=release===cased;
  const width=hand==='right'?1600:800,height=width/2;
  eq([a.release,a.served,a.kind,a.hand,a.errors,a.title],[release,release.js,kind,hand,[],[true,'statue',true,0]]);
  eq(a.query,{mode:'live',tier:'quest',seed:83,sound:0,...hand==='left'?{xrlight:hand}:{}});
  eq(a.size,{width,height});eq(a.device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(a.walk,plain(take.stats));eq(digest(take.commands),a.walk.commands);
  eq(a.fixture,plain({pose:take.pose,place:take.place,hide:take.hide}));samePose(a.before.pose.slice(0,4),take.pose);
  eq(a.route,digest(plan.facts));replies(a.requests,plan);
  eq(digest(a.history.geometry),'b715b0884bef6e8f13ad30a9b0cf6e6785f5f02afc2cb4461dcc4c6cedaeac62');
  const {mist,bake}=JSON.parse(m.pkg.site.read('config/showcase.json')).look;eq(bake.level,3);
  inputs(a,hand,prior);updates(a.history.steps,prior);
  const {by,motion}=sequence(a,hand,kind,prior,mist);
  if(motion&&! (kind==='hide'))q(motion.metres<=m.data.rules.player.walk*motion.steps/m.hz+1e-8);
  const images={},pixels={},probes={};
  eq(a.frames.filter(f=>f.raw).map(f=>f.tag),prior?['settled']:['settled','on']);
  eq(readdirSync(dir).sort(),['session.json.gz',...Object.values(a.files).map(f=>f.path)].sort());
  for(const f of a.frames.filter(f=>f.raw)){
    const rgb=await decode(dir,a.files,f.raw);
    eq([f.width,f.height,rgb.length],[width,height,width*height*3]);
    eq(f.gl,[gl(rgb,height,0),gl(rgb,height,1)]);
    q(f.gl.every(e=>e.lit>0&&e.mean>0));q.notEqual(f.gl[0].hash,f.gl[1].hash);
    images[f.tag]=f.raw;pixels[f.tag]=rgb;probes[f.tag]=f.gl;
  }
  eq(Object.keys(a.files).sort(),Object.values(images).sort());
  const strip=Object.entries(stamps).filter(([tag])=>by[tag]).map(([tag,k])=>{
    const {state:s,eyes:e,rules}=by[tag];
    return [tag,k,s.t,e?.trigger??null,e?.wish??null,e?.intent??null,s.torch,s.beam,s.spot.on,e?.rules??rules];
  });
  const metadata={dir,session:sha(bytes),hand,kind,size:a.size,route:a.route,walk:a.walk,images,probes,motion,
    requests:a.requests.length,draws:a.frames.length,flat:a.flat?.length??0,rules:a.history.steps.length,
    history:digest(a.history.steps),inputs:a.history.inputs,keys:a.history.keys,strip};
  return {a,by,metadata,pixels,mist};
}
