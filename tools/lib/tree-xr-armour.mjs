// R562. Does the ten-second escape buy time for a second repair?
// This is a controller replay, not a rendered headset visit. Every run
// starts at the title. There is no second start at the wheel or panel.
// node tools/lib/tree-xr-armour.mjs [sneak walk run lit keys fast]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {map,hz,per,sha,hash,rules} from './listener-walk.mjs';
import {device,shift} from './tree-xr-device.mjs';
import {run} from './tree-xr-replay.mjs';
import {onward} from './tree-xr-pipe.mjs';

const eq=assert.deepEqual,f=Math.fround,round=x=>+x.toFixed(6);
const keep='59d413437213d9063ceb8af12530c9094b9771207113b31cb7556e046e0e7d2d';
const route={
  sneak:'64e9bf0c7da0a5ecc577ebf7df32e19b52d9205ac1ce67c82e451abb20e108b3',
  walk:'195cb1d9fbea04e25a6a3598d2d08dc0d247aec5e92a05593f7cf5a56c1a39a5',
  run:'4f86224342ec0fa7efabc1a113a6c619de36e929c83e73876f14524fb468ef1e'
};
export const approaches=[...Object.keys(route),'lit','keys','fast'];
// The night builder's 36 grid legs. Signed duration at 1 m/s. Odd legs
// are strafes. Even legs go forward (facing south). No actor input.
const legs=[234,-204,6,-12,12,-6,324,-84,6,-12,12,-6,6,-228,-6,-12,-12,-6,
  -90,-162,6,-12,12,-6,360,-66,6,-12,12,-6,18,-390,6,-12,12,-108];
const job=map.jobs.find(o=>o.code==='J6');
eq([job.room,job.x,job.y,job.secs,job.loud],['armour',.9,23.3,4,false]);
eq([hz,per,rules.player.sneak,rules.player.walk,rules.player.run,XR.fix.in],[60,15,1,2,4,.006]);
const props=JSON.parse(read('data/props.json')),keys=['1','5','9','enter'].map(v=>'reset_key_'+v);
const bodies=keys.map(k=>k+'@J6'),hand='left',shifted=shift(hand);
// Plan the open fingertip relative to the unpressed face. Local +Z faces
// east. Confirm the front extent from the input GLB, not a screenshot.
const targets=keys.map(k=>{
  const m=props[k],b=read('public/'+m.file),q=m.place.find(o=>o.code==='J6');
  eq([sha(b),b.length,q.rot,q.x],[m.sha256,m.bytes,90,.214]);
  const header=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
  const index=header.meshes[0].primitives[0].attributes.POSITION;
  const front=header.accessors[index].max[2];eq(round(front),.032);
  return [q.x+front,q.y,q.z];
});
function point(i,depth){
  // At the grid stop the rig has turned west. Relative +X is north,
  // local -Z is west. No pitch rotation is applied to a controller.
  const [x,y,z]=targets[i];
  return [23.35-z,y,x-depth-.95].map((v,j)=>f(v-XR.fix.tipGlove[j]-shifted[j]));
}
const mix=(a,b,t)=>a.map((x,i)=>f(x+t*(b[i]-x))||0);
export function onwardToPanel(name){
  assert(approaches.includes(name));
  const p=onward(hand,'sneak',{path:'corners',delay:10*hz});
  const {rows,timeline,labels}=p,rest=rows.at(-1);
  let k=timeline.at(-1).k;
  eq([rows.length,k,p.commands,rest.left.rot],[282,9300,keep,[0,0,0,1]]);
  const pace=name==='lit'||name==='keys'?'sneak':name==='fast'?'walk':name;
  const press=name==='keys'||name==='fast';
  const index=rows.length;
  function send(n,label,{x=0,y=0,click=false,light=false,turn=0,tablet=false,pos=rest.left.pos,pitch=0}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(labels,label)),label);
    const a=pitch*Math.PI/360;
    while(n){
      const q=structuredClone(rest);q.n=Math.min(n,hz);
      q.left.axes.splice(2,2,x||0,y||0);q.right.axes[2]=turn;
      q.left.buttons[3]=+click;q.right.buttons[0]=+light;q.left.buttons[4]=+tablet;
      q.left.pos=[...pos];q.head.splice(3,4,f(Math.sin(a))||0,0,0,f(Math.cos(a)));
      n-=q.n;k+=q.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(q);
    }
    if(label)labels[label]=k;
  }
  send(8400,'wait-at-wheel');send(1,'tablet-up',{tablet:true});send(120,'read-tablet');
  send(1,'tablet-down',{tablet:true});send(29,'breath');
  if(name==='lit')send(1,'light-on',{light:true});
  const speed=rules.player[pace],click=pace==='run';
  for(const [i,q] of legs.entries()){
    const n=Math.floor(Math.abs(q)/speed),r=Math.abs(q)%speed;
    const axis=factor=>i%2?{y:Math.sign(q)*factor}:{x:Math.sign(q)*factor};
    const id='path'+(i+1);
    if(n)send(n,id,{...axis(speed===1?.5:1),click});
    if(r){
      if(n&&click)send(1,id+'-let-go');
      send(r,id+'-ease',axis(.5));
    }
  }
  send(6,'stop-at-fault');send(hz,'face-fault',{turn:1});
  if(!press)send(10*hz,'hold-at-fault');
  else{
    const slope=-30;
    // Keep the hand in front of the box while passing the other keys.
    let from=rest.left.pos;
    for(let i=0;i<4;i++){
      const name=keys[i],hover=point(i,-.022),press=point(i,.010);
      const count=i?3:6;
      for(let j=1;j<=count;j++)send(i?3:5,j===count?'hover-'+name:'',{
        pos:mix(from,hover,j/count),pitch:i?slope:slope*j/count});
      send(1,'short-'+name,{pos:point(i,.005),pitch:slope});
      send(1,'touch-'+name,{pos:press,pitch:slope});
      // Hold to four subsequent callback boundaries. The initial press
      // itself may land on a callback, so never infer the work from
      // the packet names. No observation advances the hand to a key.
      for(let j=1;j<=4;j++)send(per-(k-1)%per,'hold-'+name+'-'+j,{pos:press,pitch:slope});
      send(4,'lift-'+name,{pos:hover,pitch:slope});
      from=hover;
    }
    for(let j=1;j<=6;j++)send(5,j===6?'hand-clear':'',{pos:mix(from,rest.left.pos,j/6),pitch:slope*(1-j/6)});
    send(1,'check-sensor',{tablet:true});send(120,'read-result');
    send(1,'lower-pad',{tablet:true});send(hz,'look-up');
  }
  eq(hash(rows.slice(0,index)),keep);
  const commands=hash(rows);
  if(route[name])eq(commands,route[name]);
  return {...p,index,kept:keep,commands,name,pace,press};
}

// Match the room bindings, including the 2 mm spring travel of all
// four keys. The prop registry is per visit. No browser or texture IO.
export async function mount(api,extra=[]){
  const bag=Object.fromEntries([...keys,'valve_wheel','shatter','shatter_broken',...extra].map(k=>[k,props[k]]));
  const root='https://fixture.invalid/',files=new Map(Object.values(bag).map(m=>[root+m.file,m]));
  if(bag.torch)assert(files.delete(root+bag.torch.file)); // The lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,texture=T.TextureLoader.prototype,load=texture.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const m=files.get(req.url);assert(m,req.url);files.delete(req.url);
      const b=read('public/'+m.file);eq([b.length,sha(b)],[m.bytes,m.sha256]);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,data){Object.assign(this,data,{type});}};
    texture.loadAsync=async()=>new T.Texture();
    const props=await api.loadProps(bag,root);eq([props.standIns,files.size],[[],0]);
    return props.group;
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;texture.loadAsync=load;}
}
export async function playPanel(api,plan){
  const parts=await mount(api),panel=[],byStep=new Map(plan.timeline.map(q=>[q.k,q]));
  const wrapped={...device(api,hand),makeFix(args){
    args.scene.add(parts);
    const fix=api.makeFix(args),{game}=args;
    return {...fix,frame(opts){
      fix.frame(opts);
      const {steps:k}=game.body.state,n=game.session.night;
      if(k<plan.labels['face-fault'])return;
      const a=fix.state(),p=a.pieces.J6,j=n.jobs.find(q=>q.code==='J6');
      // J6 is already declared as four buttons, so it directly binds
      // the four slides. Unlike J4 it does NOT change its input kind.
      eq([p.real,p.adopted,p.told,p.drawn,p.parts.map(o=>o.body)],[true,false,true,false,bodies]);
      eq(p.parts.map(o=>o.kind),Array(4).fill('button'));
      eq(p.parts.map(o=>o.back),Array(4).fill(true));
      eq(p.parts.map(o=>o.to),[.25,.5,.75,1]);
      for(const [i,q] of p.parts.entries()){
        const pad=api.propBody(bodies[i]);
        eq(pad.parent,parts);
        const [x,y,z]=targets[i];
        assert(q.value>=-.002&&q.value<=0);
        assert(Math.abs(q.value+.002*q.local)<1e-9);
        // Check the model transform as well as the input reader's face.
        const pos=pad.position;
        assert(Math.hypot(pos.x-(x-.032+q.value),pos.y-y,pos.z-z)<1e-6);
        assert(Math.hypot(q.face[0]-pos.x-.032,q.face[1]-pos.y,q.face[2]-pos.z)<1e-6);
      }
      const signal=game.things.tellLight().tells.find(s=>s.code==='J6');
      const lamps=game.things.group.children.filter(l=>l.isPointLight&&l.distance===24&&l.color.getHexString()==='e8f0ff');
      eq(lamps.length,1);
      const flash=lamps[0].intensity;
      eq(flash,n.F.strobe&&n.t%1.2<.6?90:0);
      eq(signal.colour,signal.set);
      eq(signal.set,j.fixedAt<0?(n.t*2%1<.5?'#ff2a1a':'#400000'):'#30d060');
      const tip=a.hand?.tip?.map(round),name=byStep.get(k)?.label??'';
      panel.push({k,t:n.t,name,tip,use:p.use,pressed:p.pressed,turn:p.turn,strobe:!!n.F.strobe,
        signal:signal.colour,flash,
        work:j.prog,fixed:j.fixedAt,broken:p.broken,buttons:p.parts.map(q=>q.value),depth:p.parts.map(q=>q.fromRest)});
    }};
  }};
  const ref=run(wrapped,plan),{events,beats,summary:s,frames}=ref;
  const log=frames.filter(q=>q.k>9300&&q.label);
  const visit=label=>log.find(q=>q.label===label);
  eq([visit('tablet-up').t,visit('read-tablet').t,visit('read-tablet').tablet,visit('tablet-down').tablet],
    [295,297,true,false]);
  eq(events.filter(e=>e.type==='break').map(e=>[e.t,e.job]),[[26,'J4'],[294.5,'J6']]);
  eq(beats.find(q=>q.t===154.75).jobs,[['J4',131.75]]);
  const face=visit('face-fault'),stop=visit('stop-at-fault');
  if(face)eq([round(face.x),round(face.z),face.focus,face.torch],[.95,23.35,'J6',plan.name==='lit']);
  // J6 isn't loud: the last count emits 'fault fixed', NOT 'fixing'.
  // Read the actual requests and the model's earned time independently.
  const actions=beats.filter(b=>b.input.fix===1);
  const work=actions.map(b=>b.t);
  // Give the terminal state as well as each actual press, even when a
  // hand misses. A panel in focus is not a completed job.
  const fixed=events.filter(e=>e.type==='fixed'&&e.job==='J6');
  const strikes=panel.filter(q=>q.name.startsWith('touch-'));
  const held=panel.filter(q=>q.name.startsWith('hold-'));
  const reached=!!face&&plan.press;
  if(!reached)eq([work,fixed], [[],[]]);
  const added=plan.rows.slice(plan.index);
  const presses=added.reduce((n,q)=>n+Number(q.left.buttons[1]!==0||q.right.buttons[1]!==0),0);
  eq(presses,0);
  const fingers=plan.timeline.filter(({k})=>plan.labels['face-fault']<k&&k<=plan.labels['hand-clear'])
    .map(({i})=>plan.rows[i]);
  for(const f of fingers)for(const h of [f.left,f.right]){
    eq(h.buttons,Array(7).fill(0));eq(h.axes.slice(2),[0,0]);
  }
  const sequence=[];
  if(plan.press){
    eq([reached,s.result,strikes.length,held.length,fingers.length],[true,null,4,16,49]);
    eq([work.length,fixed.map(e=>e.t),visit('read-result').tablet,visit('look-up').tablet],
      [job.secs/rules.dt,[work.at(-1)],true,false]);
    const calls=what=>beats.filter(b=>b.sounds.some(e=>e.job==='J6'&&e.what===what)).map(b=>b.t);
    eq(calls('fixing'),work.slice(0,-1));eq(calls('fault fixed'),work.slice(-1));
    eq(calls('fault starts'),[294.5]);
    const pad=name=>panel.find(q=>q.name===name);
    for(const [i,key] of keys.entries()){
      const steps=actions.slice(i*4,(i+1)*4);
      const hover=pad('hover-'+key),short=pad('short-'+key),press=pad('touch-'+key),lift=pad('lift-'+key);
      eq([hover.turn,short.turn,hover.pressed,short.pressed,press.pressed,press.use,lift.use],
        [i,i,-1,-1,i,true,false],key);
      eq([hover.work,short.work,lift.work],[i,i,i+1]);
      const depths=[hover,short,press].map(q=>Math.round(q.depth[i]*1000));
      eq(depths,[-22,5,10]);
      const before=targets[i];
      for(const [index,q] of [hover,short,press].entries()){
        const [x,y,z]=q.tip;
        assert(Math.hypot(before[0]-x-depths[index]/1000,y-before[1],z-before[2])<2e-6);
      }
      const pushed=panel.filter(b=>b.k>=press.k&&b.k<=lift.k).map(b=>-b.buttons[i]*1000);
      const travel=round(Math.max(...pushed));assert(travel>0&&travel<=2);
      for(const [j,b] of steps.entries()){
        const sample=panel.find(q=>q.k===b.step+1);
        assert(sample,key+' request at '+b.step);
        eq([b.step,b.phase,b.input.pace,b.input.flash,b.input.tablet,b.guard.map(round)],
          [steps[0].step+j*per,'free','still',false,false,[.95,23.35]]);
        eq([sample.pressed,sample.work],[i,i+(j+1)*rules.dt]);
      }
      sequence.push({key,depths,travel,steps:steps.map(q=>q.t)});
    }
    for(const a of panel){
      const done=a.t>=work.at(-1);
      eq([a.strobe,a.broken,a.fixed],[!done,!done,done?work.at(-1):-1]);
      if(done)eq([a.signal,a.flash,a.turn],['#30d060',0,-1]);
    }
    eq(panel.at(-1).buttons.map(x=>Math.abs(x)),[0,0,0,0]);
  }
  const r={mode:plan.name,commands:plan.commands,packets:plan.rows.length,through:frames.at(-1).i,
    steps:s.steps,t:s.t,prefix:hash(ref.steps.slice(0,9300)),rulesPrefix:hash(beats.filter(b=>b.step<9300)),
    body:s.body,rules:s.rules,panel:hash(panel),jobs:beats.at(-1).jobs,work,events:events.filter(e=>e.step>=9300),
    result:s.result?[s.result.caughtBy,s.result.catchWhile]:null,stop:stop?.t,face:face?.t,
    report:visit('read-result')?.tablet,presses,neutral:fingers.length,sequence,contact:strikes.map(q=>q.pressed),counted:held.map(q=>q.work),
    signals:[...new Set(panel.map(q=>q.signal))],flashes:[...new Set(panel.map(q=>q.flash))],
    pad:panel.filter(o=>o.name||o===panel.at(-1))};
  return {ref,panel,r};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const names=process.argv.slice(2),{api}=await engine(),out=[];
  for(const name of names.length?names:approaches){
    const {r}=await playPanel(api,onwardToPanel(name));
    if(out.length)eq([r.prefix,r.rulesPrefix],[out[0].prefix,out[0].rulesPrefix]);
    out.push(r);console.log(JSON.stringify(r));
  }
  console.log('Verified panel approaches',hash(out));
}
