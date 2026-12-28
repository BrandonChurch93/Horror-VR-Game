// R792. Run the normal XR input, clock, 3D game and both views. The
// controller fixture is the only source of movement and game actions.
// node tools/lib/torchpass-play.mjs trial left sprint quiet
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';
import {nav,hz,per,hash} from './listener-walk.mjs';
import {free,base,setup,museum} from './crosshand-game.mjs';
import {seed} from './swivel-input.mjs';
import {endAge} from './daybreak-live.mjs';
import {fixtures} from './torchpass-game.mjs';
import {tape,other} from './torchpass-input.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
eq([seed,hz,per,endAge.caught],[19,60,15,180]);
export const options={
  exit:{},none:{action:'none'},same:{action:'same'},hold:{action:'hold'},
  double:{action:'double'},tablet:{action:'tablet'},sprint:{route:'sprint'},
  quiet:{route:'quiet'},walk:{route:'walk'},guards:{action:'guards'},
  leftward:{route:'sprint',face:true},rightward:{route:'quiet',face:true},
  escape:{route:'quiet',wait:300},still:{route:'quiet',wait:300,dial:'still'}
};
export async function play({lib,pool,device},p,{watch,each,refuse=false}={}){
  const {hand,out,action,route,rows,marks:m,legs,inputs}=p;
  const query={mode:'live',tier:'quest',xrlight:other(hand),seed};
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),{room,props}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const writes=[],store=new Map();
  const localStorage={getItem:key=>store.get(key)??null,setItem:(key,value)=>{
    eq(key,XR.settings.key);writes.push([clock.step,JSON.parse(value)]);
    if(refuse)throw new Error('No storage in this test');
    store.set(key,value);
  }};
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},window:{__headset:true,localStorage}});
  let vr,ctrl,torch;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,seed),b=game.body.state;
    const body=[],ears=[],beats=[],events=[],calls=[],changes=[],frames=[],screens=[],settings=[],samples=[],tabs=[];
    const moves=[],ticks=[],tail=[],cross=[],poses=[],active=[],pace={},bindings=[],probes=[];
    let drift=0,distance=0,old=null,session,night,close,done=0,light=other(hand),stop,last;
    const observed=Object.create(game,{step:{value(){
      const was=game.phase,prev=b.phase;
      game.step();
      if(was!=='night')return;
      session??=game.session;night??=session.night;assert(session===game.session&&night===session.night);
      const k=b.steps;
      eq(k,body.length+1);
      if(prev!==b.phase)changes.push([k,b.phase]);
      body.push([k,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
      if(k>=m.inside){
        const c=session.creature(2,0),j=night.jobs[0];
        eq([j.code,j.brokeAt,b.holding],['J3',30,-1]);
        if(j.prog!==done){ticks.push([k-1,j.prog]);done=j.prog;}
        ears.push([k,c.x,c.z,c.mode,night.C[2].heardAt]);
        if(k>=m.ready){
          const d=Math.hypot(c.x-b.x,c.z-b.z);
          if(!close||d<close[0])close=[d,k,c.mode];
          const l=legs.find(l=>l.start<=k&&k<=l.end);
          if(l){
            const t=(k-l.start+1)/(l.end-l.start+1);
            drift=Math.max(drift,Math.hypot(b.x-l.x-(l.u-l.x)*t,b.z-l.z-(l.v-l.z)*t));
          }
          if(old){
            const step=Math.hypot(b.x-old[0],b.z-old[1]);distance+=step;
            if(step>1e-7)pace[b.pace]=(pace[b.pace]??0)+1;
            if((old[0]>=34&&b.x<34&&b.z>36)||(old[1]>=30&&b.z<30)||(old[1]>=14&&b.z<14)||(old[1]>=10&&b.z<10))
              cross.push([k,round(b.x),round(b.z)]);
          }
          old=[b.x,b.z];
          moves.push([round(b.x),round(b.z),b.pace]);poses.push([b.yaw,b.pitch]);
        }
      }
      each?.({k,b,game,vr,p});
    }}});
    game.onScreen(ph=>screens.push([ph,b.steps]));
    game.onSounds((sounds,told,s)=>{
      const n=s.night,c=n.C[2];
      beats.push([b.steps,n.t,n.P.node,n.P.entering,n.P.hidden,c.mode,c.node,c.dP,c.heardAt,c.last,told,sounds]);
      for(const e of told)if(e.type!=='aware')events.push([b.steps,e.type,e.who??e.job??e.what??e.hide??null]);
      if(b.steps>=m.ready&&c.heardAt===n.t)active.push([b.steps,c.mode,round(c.dP),n.sounds.filter(x=>x.self).map(x=>x.what)]);
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    const sensor=d.xr.getFrame(),get=sensor.getPose;
    let count=0;
    const marks=new Set([3376,m.pass-1,m.pass,m.pass+1,m.pass+15,3410,m.grip,m.push,m.release,m.ready,
      m.arch,m.hover,m.lift,m.take,m.half,m.turned,m.dialRelease,m.resultRead,m.end]);
    async function frame(row){
      const {n,fault}=row;
      sample(row);const session=vr.session.session;
      if(fault){
        const [kind,side]=fault,pad=session.inputSources.find(s=>s.handedness===side);assert(pad);
        if(kind==='pad')session.inputSources=session.inputSources.filter(x=>x!==pad);
        else if(kind==='space')delete pad.gripSpace;
        else{assert(['grip','ray'].includes(kind));const missing=kind==='grip'?pad.gripSpace:pad.targetRaySpace;
          sensor.getPose=q=>q===missing?null:get(q);}
      }
      ctrl.hold(true,n||1);const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      sensor.getPose=get;count+=n;
      const k=b.steps,w=s.way,phase=game.phase,age=phase==='caught'?s.catch.steps:null,t=s.settings;
      eq([s.step,s.counts.steps,s.source,s.presenting,s.views,s.phase],[count,count,'VR sticks and hands',true,2,phase]);
      // Read each physical pad back from the source, not from the
      // chosen settings label. The new label applies on the next read.
      if(k>=m.inside&&phase==='night'){
        const pad=which=>session.inputSources.find(x=>x.gamepad===vr.input.wish.pads[which])?.handedness??null;
        const mate=other(light),missing=fault?.[0]==='pad'?fault[1]:null;
        eq([pad('left'),pad('right')],[mate===missing?null:mate,light===missing?null:light]);
        if(row.probe){
          eq([b.phase,t.open,t.light,settings.length,t.changes,t.writes],['hidden',false,other(hand),0,0,0]);
          probes.push([row.probe,k,n,s.wish.hands,pad('left'),pad('right'),w.pulses]);
        }
        if([m.pass-1,m.pass,m.pass+1,m.grip,m.push,m.ready,m.take,m.turned].includes(k)){
          bindings.push([k,pad('left'),pad('right'),t.light,t.mirrored,t.save,t.unsaved,w.cur?.rest[0]??null]);
        }
      }
      if(t.light!==light){light=t.light;settings.push([k,light,t.changes,t.writes,t.save]);}
      if(phase==='night'){
        if(w.pulses!==calls.length){
          eq(w.pulses,calls.length+1);calls.push([k,w.last.code,w.last.mode]);
        }
        const tw=game.tablet.words();
        if(tw&&k>=m.inside)tabs.push([k,tw.camera,tw.clock,tw.lines[1],tw.noPicture]);
        if(marks.has(k)){
          const c=w.cur,j=s.fix.pieces.J3;
          samples.push([k,b.phase,light,round(b.x),round(b.z),c?.rest[0]??null,c?.held??null,c?.spent??null,
            b.prompt,torch.on,t.open,...(k>=m.hover?[done,j.parts.map(v=>round(v.value))]:[])]);
        }
      }
      if(age!==null)tail.push([age,s.catch.who,round(s.veil.dark),game.caught().black]);
      frames.push([k,n,phase,age,b.phase,b.x,b.z,light,w.cur,w.pulses,s.hide.on,s.veil.dark,s.rig,s.wish,t.open]);
      if(k>=3269&&phase!=='title')watch?.({p,game,b,vr,row,scene,cameras,state:s,k,phase,age,torch,rig:game.creatures.rigs[2],pool});
    }
    for(const row of rows){
      await frame(row);if(game.phase==='caught'){last=row;break;}
    }
    stop=b.steps;
    const seal=hash(game.session.state()),finish=[game.phase,b.phase,b.hidden,round(b.x),round(b.z),b.tablet,b.torch];
    const jobs=night.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]);
    if(last){
      eq(last.n,1);const idle=structuredClone(last);idle.n=1;
      for(const pad of [idle.left,idle.right]){pad.axes.fill(0);pad.buttons.fill(0);}
      for(let j=1;j<=endAge.caught;j++)await frame(idle);
      eq(game.phase,'title');
    }
    eq(hash(rows),inputs);
    eq([body.length,beats.length,game.nights.length],[stop,Math.ceil(stop/per),+!!last]);
    const result={hand,out,action,route,wait:p.wait,look:p.look,face:p.face,dial:p.dial,inputs,seed,stop,finish,jobs,
      writes,settings,bindings,probes,calls,changes,events,screens,cross,first:active[0]??null,heard:active.length,
      closest:close&&[round(close[0]),...close.slice(1)],distance:round(distance),drift:round(drift),pace,
      samples,ticks,reads:tabs.filter((r,i)=>!i||i===tabs.length-1||tabs[i-1][1]!==r[1]),tablet:hash(tabs),
      tail:tail.filter(r=>[0,1,6,16,24,84,85,179].includes(r[0])),catch:hash(tail),
      steps:hash(body),path:hash(moves),gaze:hash(poses),actors:hash(ears),rules:hash(beats),
      frames:hash(frames),assets:hash(pool.assets),seal};
    assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting],['keyboard and mouse',true,false]);
    if(!last)eq(hash(game.session.state()),seal);
    return result;
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='trial',hand='left',...keys]=process.argv.slice(2),f=await fixtures();
  for(const key of keys.length?keys:['exit']){
    assert(Object.hasOwn(options,key));
    const p=tape(hand,options[key]),r=await play(f[which],p);
    console.log('Play',which,hand,key,hash(r),JSON.stringify(r));
  }
}
