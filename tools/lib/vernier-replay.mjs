// R790. Independent inputs for the stall handle, including the exit.
// Start at the title each time. Never set a body, focus, animation,
// sound, camera, creature or rules field to make a case happen.
// node tools/lib/vernier-replay.mjs [stock|trial] [left|right] [case...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';
import {nav,hz,per,hash} from './listener-walk.mjs';
import {free,base,setup,museum,sensors} from './crosshand-game.mjs';
import {swap} from './tins-route.mjs';
import {tape} from './tins-input.mjs';
import {seed} from './swivel-input.mjs';
import {bin,grip,stall} from './bin-route.mjs';
import {escape,index} from './draught-route.mjs';
import {routes} from './baffle-room.mjs';
import {hands,fixtures} from './vernier-game.mjs';

const eq=assert.deepStrictEqual,mm=x=>+(1000*x).toFixed(7);
const W=XR.way,I=W.inside,V=(...a)=>new T.Vector3(...a);
eq([bin.code,stall.code,index,hz,per,seed,W.grip,W.hold,W.back,I.push],
  ['N33','H23',31,60,15,19,.14,.3,.4,.15]);
export const adjacent=['minus2','minus1','centre','alias','plus1','plus2'];
export const interruptions=['still','sideways','outside','lostHold','release','closedEarly',
  'grip','pad','gripGap','padGap','bent','wrist','stick','regrip'];
export const exits=['exit149','exit150','exit151','escape'];
const programs=[...adjacent,...interruptions,...exits];
const shift={minus2:-2,minus1:-1,plus1:1,plus2:2};
// Walk the binary32 target-ray coordinate itself. Do not call two
// nominal plans different when the device reports identical samples.
export function neighbour(z,n){
  assert(Number.isFinite(z)&&z<0&&Number.isInteger(n)&&Math.abs(n)<=2);
  const f=new Float32Array([z]),u=new Uint32Array(f.buffer);
  u[0]-=n;assert(f[0]<0);return f[0];
}
function reading(row,h){
  const pad=sensors(row).pads.find(p=>p.handedness===h);
  const grip=pad.gripSpace.transform,ray=pad.targetRaySpace.transform;
  return [grip.position.z,ray.position.z,hash([grip,ray])];
}
export function plan(hand,name){
  assert(hands.includes(hand)&&programs.includes(name));
  const leaving=exits.includes(name),push=name==='escape'?151:+name.slice(4);
  const interrupted=['release','outside','lostHold','closedEarly','grip','pad','gripGap','padGap'];
  const travel=((leaving&&name!=='escape')||interrupted.includes(name))?201:200;
  const src=escape(hand,[...routes.quiet.slice(0,5),travel]);
  const {marks:m}=src,all=hand==='left'?src.rows:src.rows.map(swap);
  eq([m.grab,m.pull,m.end],[3285,3298,4066]);
  let k=0;
  const rows=[],keys=new Map(),faults=[];
  // Never edit a shared row or its other hand.
  for(const [i,row] of all.entries()){
    if(i>=2)k+=row.n;
    if(k>3410)break;
    rows.push(structuredClone(row));if(i>=2)keys.set(k,rows.at(-1));
  }
  eq(k,3411);
  const at=i=>{const r=keys.get(i);assert(r&&r.n===1,'packet '+i);return r;};
  const pad=i=>at(i)[hand],first=pad(m.grab),last=pad(m.pull);
  const raw=reading(at(m.pull),hand);
  const copy=(i,a)=>{at(i)[hand]=structuredClone(a);};
  const move=(i,n,axis=0)=>{pad(i).pos[axis]+=n;};
  const open=i=>{pad(i).buttons[1]=0;};
  const smooth=(i,n)=>T.MathUtils.smoothstep(i,0,n);
  const controls=[m.grab,3291,m.pull-1,m.pull,m.pull+1];
  if(Object.hasOwn(shift,name)||name==='alias'){
    const target=name==='alias'?last.pos[2]-20e-9:neighbour(last.pos[2],shift[name]);
    for(const i of [m.pull,m.pull+1])pad(i).pos[2]=target;
    const adjusted=reading(at(m.pull),hand);
    if(name==='alias')eq(adjusted,raw);
    else{
      eq(adjusted.slice(0,2),raw.slice(0,2).map(x=>neighbour(x,shift[name])));
      assert(adjusted[2]!==raw[2]);
    }
  }
  if(name==='still'||name==='sideways'){
    for(let j=1;j<=14;j++){
      copy(m.grab+j,first);
      if(name==='sideways')move(m.grab+j,.2*smooth(j,13));
      if(j===14)open(m.grab+j);
    }
  }
  if(name==='outside')move(m.grab,W.grip+.001,1);
  if(name==='lostHold')move(3291,W.hold+.001,1);
  if(name==='release')open(m.pull);
  if(name==='closedEarly'){
    pad(m.grab-1).buttons[1]=1;move(m.grab-1,-.151,1);
    controls.unshift(m.grab-1);
  }
  if(['grip','pad','gripGap','padGap'].includes(name)){
    const gap=name.endsWith('Gap'),fault=name.startsWith('grip')?'grip':'pad';
    const old=at(3291),row=gap?structuredClone(old):old;
    if(gap){row.n=0;rows.splice(rows.indexOf(old),0,row);}
    row.fault=fault;faults.push([gap?3290:3291,row.n,fault]);
    controls.push(3292);
  }
  if(name==='bent')move(3291,.02);
  if(name==='wrist')pad(3291).rot=new T.Quaternion().setFromAxisAngle(V(1,0,0),-.37).toArray();
  if(name==='stick')at(3291).left.axes[2]=.52;
  if(name==='regrip'){
    // Let go at 199. Return to the rest plane, wait longer than the
    // door's own return time, then actually squeeze a second time.
    copy(m.pull,pad(m.pull-1));open(m.pull);
    for(let j=1;j<=32;j++){
      const i=m.pull+j;copy(i,first);open(i);
      move(i,.199*(1-smooth(j,12)),2);
    }
    for(let j=0;j<=14;j++){
      const i=3331+j;copy(i,first);
      move(i,j<13?.199*smooth(j,12):.2,2);if(j===14)open(i);
    }
    const rest=structuredClone(pad(3361));
    for(let j=1;j<=15;j++){
      const i=3345+j;copy(i,rest);
      pad(i).pos=rest.pos.map((x,a)=>T.MathUtils.lerp(pad(3345).pos[a],x,smooth(j,15)));
    }
    controls.push(3330,3331,3343,3344,3345);
  }
  let step=3410;
  const append=(n=1)=>{const r=structuredClone(at(3410));r.n=n;step+=n;rows.push(r);return r;};
  if(leaving){
    assert([149,150,151].includes(push));
    const sign=hand==='left'?1:-1,neutral=pad(3410),q=new T.Quaternion(...neutral.rot);
    const offset=V(...tape.offset).applyQuaternion(q);
    const home=V(-I.aside*sign,at(3410).head[1]-I.under,-I.far).sub(offset);
    function reach(portion,d=0,held=false){
      const glove=append()[hand],tip=home.clone();tip.z-=d/1000;
      glove.pos=V(...neutral.pos).lerp(tip,portion).toArray();glove.buttons[1]=Number(held);
    }
    for(let j=1;j<=15;j++)reach(smooth(j,15));
    reach(1,0,true);eq(step,3426);
    for(let j=1;j<=12;j++)reach(1,149*smooth(j,12),true);
    reach(1,push,true);eq(step,3439);reach(1,push);
    for(let j=14;j>=0;j--)reach(smooth(j,15),push);
    // A deliberate second stick motion, only in the 151 mm runs.
    while(step<3525)append();
    if(push===151)for(let j=0;j<hz;j++)append().left.axes[3]=-.52;
    controls.push(3410,3426,3438,3439,3440,3525);
    if(push===151)controls.push(3585);
  }
  while(step<m.end)append(Math.min(30,m.end-step));
  eq(step,m.end);
  const start=reading(at(m.grab),hand),stop=reading(at(m.pull),hand);
  const marks={start,stop,grip:mm(stop[0]-start[0]),ray:mm(stop[1]-start[1])};
  return {hand,name,travel,leaving,rows,marks,controls,expectedFaults:faults};
}

export async function play({lib,pool,device},p,watch=()=>{}){
  const {hand,name,travel,rows,marks,expectedFaults,controls}=p;
  const inputs=hash(rows),light=hand==='left'?'right':'left';
  const query={mode:'live',tier:'quest',xrlight:light,seed};
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),{room,props}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let vr,ctrl,torch;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,seed),b=game.body.state;
    const steps=[],decisions=[],events=[],calls=[],changes=[],frames=[],facts=[],faults=[],poses=[];
    const observed=Object.create(game,{step:{value(){
      const was=game.phase,prev=b.phase;
      game.step();
      if(was!=='night')return;
      if(prev!==b.phase)changes.push([b.steps,b.phase]);
      steps.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
    }}});
    game.onSounds((sounds,told,s)=>{
      const n=s.night,c=n.C[2];
      decisions.push([b.steps,n.t,n.P.node,n.P.entering,n.P.hidden,c.mode,c.node,c.dP,c.heardAt,c.last,told,sounds]);
      for(const e of told)if(['hunt','bump','hide','caught','leave','exit'].includes(e.type))
        events.push([b.steps,e.type,e.who??e.what??e.hide]);
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let count=0;
    const sensor=d.xr.getFrame(),get=sensor.getPose;
    for(const row of rows){
      const {n,fault}=row;sample(row);
      const session=vr.session.session,src=session.inputSources.find(q=>q.handedness===hand);
      eq(session.inputSources.length,2);assert(src);
      // Remove a sensor reading or the physical input source, not a
      // wish, button, game flag, or one of the derived world poses.
      let missed=0;
      if(fault==='pad')session.inputSources=session.inputSources.filter(q=>q!==src);
      if(fault==='grip')sensor.getPose=(q,...more)=>q===src.gripSpace?(missed++,null):get(q,...more);
      ctrl.hold(true,n||1);const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      sensor.getPose=get;count+=n;
      const k=b.steps,w=s.way,c=w.cur;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views,s.phase],
        [count,count,'VR sticks and hands',light,true,2,game.phase]);
      if(fault){
        eq([s.wish.hands,missed>0],[fault==='pad'?1:2,fault==='grip']);
        faults.push([k,n,fault]);
      }
      if(k<3269)continue;
      eq([game.phase,game.things.as(index),game.things.drawn(index),game.things.as(32),game.things.drawn(32)],
        ['night','room','standing','copy','standing']);
      if(w.pulses!==calls.length){
        eq(w.pulses,calls.length+1);eq(w.last.code,'H23');calls.push([k,w.last.mode]);
      }
      if(c){
        eq([c.code,c.open,c.kind,c.need,c.way[2]],['H23',true,'shut',c.mode==='in'?W.pull:I.push,-1]);
        if(c.mode==='in')eq(c.rest,grip);
        else eq(c.rest,[hand==='left'?36.35:36.65,1.32,38.75]);
      }
      if(k>=3285&&k<=3299)poses.push([k,n,fault??null,reading(row,hand)]);
      if(n&&controls.includes(k)){
        const axial=c&&b.hand?mm(c.rest[2]-b.hand[2]):null;
        facts.push([k,axial,c?mm(c.d):null,c?.held??false,c?.spent??false,w.pulses,b.phase]);
      }
      frames.push([k,n,b.phase,b.x,b.z,w.cur,w.pulses,w.panel,w.inner,s.hide.on,s.veil.dark,s.rig,s.wish]);
      watch({p,game,b,vr,row,scene,cameras,state:s,k,phase:game.phase,age:null,torch,rig:game.creatures.rigs[2]});
    }
    eq(faults,expectedFaults);eq(hash(rows),inputs);
    eq([b.steps,steps.length,decisions.length,game.nights.length],[4066,4066,Math.ceil(4066/per),0]);
    const seal=hash(game.session.state()),result={name,hand,travel,inputs,marks,poses:hash(poses),
      faults,calls,changes,events,facts,body:hash(steps),rules:hash(decisions),frames:hash(frames),
      finish:[b.phase,b.hidden,mm(b.x),mm(b.z)],seal,steps:b.steps};
    assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,seal]);
    return result;
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode='stock',hand='right',...names]=process.argv.slice(2);
  assert(['stock','trial'].includes(mode));
  const f=await fixtures();
  for(const name of names.length?names:['centre']){
    const result=await play(f[mode],plan(hand,name));console.log('Run',hash(result),JSON.stringify(result));
  }
}
