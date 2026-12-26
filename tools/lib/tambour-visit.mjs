// R736. H6, through the game's existing two-eye loop. The observations
// are 3-D poses; no GL context, image exposure or headset is simulated.
// node tools/lib/tambour-visit.mjs [left|right|now|24030|24060 ...]
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,map,hash,sha,hz,per} from './listener-walk.mjs';
import {setup,free,museum,beat,fixtures,play as controls} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {schedule,payload} from './crosshand-live.mjs';
import {trace} from './crosshand-play.mjs';
import {depart,linger} from './catchplate-exit.mjs';
import {openings,entry,hidden} from './catchplate-live.mjs';
import {playCover} from './earpiece-replay.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {modules} from './regrip-room.mjs';
import {route,play} from './stillcut-route.mjs';
import {observing} from './stillcut-source.mjs';

const eq=assert.deepStrictEqual,span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
export const trips=['left','right','now','24030','24060'];
export const see=[...openings];
export const onFloor=21873;
const expected=[[21904,'in'],[34977,'out']];
eq([entry,hidden,hz,per,linger,see],[21916,21991,60,15,2700,[24016,24076,29491,31576,31696,31951]]);

// Give names to the same two local-only fixtures R734 uses rather
// than making a second copy of the GLB loader or stereo rig. Never
// patch the installed module, any recording or the input plan.
export async function stage(){
  const lib=await modules();
  const url=new URL('./regrip-room.mjs?tambour',import.meta.url);
  const code=readFileSync(url,'utf8');
  eq(sha(code),'099b88f1d48f8b255a1d9acb33fcf78d44b21d94bd041833e8c1a849f6550f26');
  const load='let s;export function initialize(x){s=x}export function load(u,c,n){return u===s.url?{format:"module",shortCircuit:true,source:s.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(load),{data:{url:url.href,code:code+'\nexport {room,device};'}});
  const {room,device}=await import(url.href);
  return {lib,room,device};
}

function packets(original,marks){
  const shifted={...original,commands:hash(original.rows)};
  if(original.extra)eq(hash([...original.rows,...original.extra]),original.commands);
  else eq(shifted.commands,original.commands);
  return markPackets(shifted,marks);
}
// Split only into packets with exactly the same poses, sticks and
// buttons. The first hidden display, and thus the rig facing change,
// advances when we request one picture per tick. Compare explicitly.
export function itinerary(name,dense=true){
  const now=name==='now',hand=now?'left':name;
  const p=now?depart('push'):schedule('beam',hand);
  const delay=now?0:linger,exit=34981+delay-linger,back=exit+45;
  const l=p.labels;
  eq([l.stopH6,l.gripBar,l.beginExit,l.firstOutside],[onFloor,exit-8,exit,back]);
  const windows=dense==='full'?[[onFloor,back+hz]]:[[onFloor,hidden+hz],[exit-29,back+hz]];
  const marks=dense?windows.flatMap(([a,b])=>span(a,b)):[];
  return {name,hand,p,exit,back,windows,tape:packets(p,marks)};
}

// Compare the extra display schedule to (1) the original independent
// controls, byte for byte outside the facing interval, and (2) another
// run through those controls at the new cadence including the turn.
async function controlsFor(lib,name,p){
  if(name==='now')return playCover(lib.api,p);
  const {driver,args}=payload(p.code);
  const code=driver+'('+JSON.stringify({...args,rows:p.rows})+')';
  return controls(lib,{...p,code,program:sha(code),commands:hash([...p.rows,...p.extra])});
}
async function readback(lib,{name,p,tape}){
  const old=await controlsFor(lib,name,p);
  if(name!=='now')trace('beam',old.steps,old.beats);
  const a=hash(old.steps),b=hash(old.beats);
  const fresh=!tape.marks.length?old:await controlsFor(lib,name,tape);
  eq([fresh.steps.length,fresh.beats.length],[old.steps.length,old.beats.length]);
  const turn=[],fields={};
  for(const [i,r] of old.steps.entries()){
    const t=fresh.steps[i];
    if(t[2]!==r[2]){
      turn.push(i+1);
      assert(Math.abs(Math.abs(t[2]-r[2])-Math.PI)<1e-6);
    }
    eq([...t.slice(0,2),...t.slice(3)],[...r.slice(0,2),...r.slice(3)],'body '+(i+1));
  }
  for(const [i,r] of old.beats.entries()){
    const {input,...other}=fresh.beats[i];
    eq({...other,input:r.input},r,'rule '+i);
    eq(Object.keys(input),Object.keys(r.input));
    for(const k of Object.keys(input))if(JSON.stringify(input[k])!==JSON.stringify(r.input[k]))
      (fields[k]??=[]).push(r.step);
  }
  const first=p.timeline.find(t=>t.k>=hidden).k;
  eq(first,22049);
  if(tape.marks.length){
    eq(turn,span(hidden+1,first));
    for(const t of Object.values(fields).flat())assert(t>=hidden&&t<=first);
  }else eq([fields,turn],[{},[]]);
  return {body:hash(fresh.steps),rules:hash(fresh.beats),steps:fresh.steps.length,
    control:{body:a,rules:b,first,turn:[turn[0],turn.at(-1),turn.length],fields}};
}

async function ordinary({lib,room,device},it,watch){
  const {name,p,tape,exit,back}=it,{query,rows,timeline}=tape,after=p.extra??[];
  const now=name==='now',all=rows.concat(after),original=hash(all);
  const ref=await readback(lib,it);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await room(lib.api),await mount(lib.api,fixtures));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch,serial=0;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,query.seed),b=game.body.state;
    const steps=[],beats=[],next=[],starts=[],screens=[],events=[],pulses=[],times=[];
    const observed=Object.create(game,{step:{value(){
      const was=game.phase,prev=b.phase;
      game.step();
      if(was!=='night'||serial!==1)return;
      steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
      if(prev!==b.phase)events.push([b.steps,b.phase,b.hidden]);
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((s,e,n)=>(serial===1?beats:next).push(beat(game,s,e,n)));
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;assert(await ctrl.enter());await vr.hands.load();
    eq(vr.hands.state.gloves,'on');
    let elapsed=0,last=-1,first=null;
    for(const [i,row] of all.entries()){
      const {n}=row;sample(row);ctrl.hold(true,n||1);
      const done=ctrl.after(n);assert(vr.frame(n/hz));const s=await done;
      elapsed+=n;
      eq([s.step,s.counts.steps,s.settings.light,s.presenting,s.views,s.phase],
        [elapsed,elapsed,query.xrlight,true,2,game.phase]);
      const k=b.steps;
      if(i<rows.length)eq(k,timeline[i].k);
      if(serial!==1||k<onFloor||k>back+hz)continue;
      assert(k>last);last=k;
      const c=s.way.cur;
      if(c?.code==='H6'&&c.spent&&c.held&&pulses.at(-1)?.[1]!==c.mode)pulses.push([k,c.mode]);
      if(s.hide.on&&first===null)first=k;
      if(see.includes(k)){
        const a=game.session.night.C[1];
        eq([b.phase,b.hidden,s.hide.on,s.hide.i,a.mode,a.sees,a.knowsHide],['hidden',5,true,5,'patrol',false,-1]);
      }
      times.push(k);
      watch({scene,cameras,game,state:s,row,serial,index:i,rig:game.creatures.rigs[1],torch,age:null});
    }
    const body=hash(steps),rules=hash(beats);
    eq(events.slice(4,8),[[entry,'entering',5],[hidden,'hidden',5],[exit,'exiting',5],[back,'free',-1]]);
    eq(pulses,expected.map(([k,m])=>[k-(now&&m==='out'?linger:0),m]));
    eq(times.filter(t=>see.includes(t)),see);
    if(tape.marks.length)for(const [a,b] of it.windows)eq(times.filter(k=>k>=a&&k<=b),span(a,b));
    eq([body,rules,steps.length],[ref.body,ref.rules,ref.steps]);
    if(now){
      eq([b.phase,b.hidden,game.phase],['free',-1,'night']);
    }else{
      eq([game.nights[0].win,game.nights[0].jobsFixed,game.nights[0].reason,game.session.seed,b.steps,next.length],
        [true,3,'dawn',8,per,1]);
      eq(starts,[7,8].map(seed=>[seed,0,map.start.x,map.start.y]));
      eq(screens,[['title',0],['night',0],['dawn',p.last],['title',p.last],['night',0]]);
    }
    const saved=hash(game.session.state());
    assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state()),hash(all)],
      ['keyboard and mouse',true,false,saved,original]);
    return {name,commands:p.commands,played:original,packets:all.length,body,rules,control:ref.control,first,events,pulses,starts,screens,
      observed:times.length,display:hash(times),state:saved,steps:steps.length,decisions:beats.length};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}

export async function inspect(fixture,name,watch=()=>{},dense=true){
  assert(trips.includes(name));
  if(!Number.isInteger(+name))return ordinary(fixture,itinerary(name,dense),watch);
  const {lib}=fixture,job=await route(lib,[+name,'level']),ages=[],before=[];
  const {verdict:v}=await play(lib,job,ctx=>{
    const {state:s,serial,age}=ctx,k=s.game.steps;
    if(serial!==1||!['night','caught'].includes(s.phase)||k<23910||age>85)return;
    if(age===null)before.push(k);else ages.push(age);
    watch(ctx);
  },await observing());
  eq([before,ages,v.outcome,v.report.caughtBy],[span(23910,24060),span(0,85),'entering','lamp']);
  return {name,commands:v.commands,packets:v.frames,body:v.body,rules:v.rules,first:null,starts:v.starts,
    screens:v.screens,observed:before.length+ages.length,display:hash([before,ages]),state:v.snapshot,steps:v.last};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const fixture=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:trips){
    const q=await inspect(fixture,name);
    console.log(name,hash(q),JSON.stringify(q));
  }
}
