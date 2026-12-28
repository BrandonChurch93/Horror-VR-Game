// R788. Take the same hand-dryer inputs through the two-eye game loop.
// Both physical Touch Plus transforms go through Float32. No direct
// player, door, camera, noise, rule or creature writes.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,map,rules,hash,hz,per} from './listener-walk.mjs';
import {base,free,setup,museum} from './crosshand-game.mjs';
import {stage} from './tambour-visit.mjs';
import {endAge} from './daybreak-live.mjs';
import {prepare,swap} from './tins-route.mjs';
import {seed} from './swivel-input.mjs';
import {mm} from './stile-contact.mjs';
import {stall,grip} from './bin-route.mjs';
import {escape,index} from './draught-route.mjs';
import {fixture,replay} from './draught-check.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(7),point=a=>a.map(mm);
export const routes={
  brush:['walk',3166,899,'walk',0,200],
  short:['walk',3166,899,'walk',0,199],
  wide:['walk',3166,901,'walk',0,200],
  quiet:['sneak',3166,899,'walk',0,200],
  dash:['run',3166,899,'walk',0,200]
};
eq([seed,hz,per,endAge.caught,stall.code],[19,60,15,180,'H23']);
export async function room(){
  const f=await stage(),pool=await prepare('N29',true,{rest:true,staged:true});
  return {...f,pool,stock:fixture(pool)};
}

// The two forms of "near" differ. While entering, the night uses
// the point inside the stall. The viewer has not yet reached it.
export function measure(game){
  const {session,body:{state:b}}=game,{P,C,t}=session.night,c=C[2],a=session.creature(2,0);
  const distance=Math.hypot(P.px-c.px,P.py-c.py);
  assert(Math.abs(c.eP-distance)<1e-8);
  return {k:b.steps-1,t,mode:c.mode,target:c.last,heard:c.heardAt,entry:P.entering,hidden:P.hidden,
    rule:point([P.px,P.py]),listener:point([c.px,c.py]),direct:mm(distance),path:mm(c.dP),
    body:point([b.x,b.z]),anchor:point([a.x,a.z]),gap:mm(Math.hypot(b.x-a.x,b.z-a.z))};
}

export async function visit({lib,device,pool,stock},hand,key,watch=()=>{},travel=routes[key][5]){
  const job=[...routes[key].slice(0,5),travel];
  const p=escape(hand,job),m=p.marks;
  const control=await replay(pool,hand,job);
  const rows=hand==='left'?p.rows:p.rows.map(swap),inputs=hash(rows);
  eq(inputs,control.inputs);
  const light=hand==='left'?'right':'left',query={mode:'live',tier:'quest',xrlight:light,seed};
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),{room,props}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let vr,ctrl,torch;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,seed),b=game.body.state;
    const steps=[],rulesLog=[],events=[],calls=[],arm=[],states=[],frames=[],screens=[],changes=[],end=[];
    const observed=Object.create(game,{step:{value(){
      const was=game.phase,prev=b.phase;
      game.step();
      if(was!=='night')return;
      if(prev!==b.phase)changes.push([b.steps,b.phase]);
      if(b.steps%per===1&&b.steps>3150)states.push(measure(game));
      steps.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
    }}});
    game.onScreen(ph=>screens.push([ph,b.steps]));
    game.onSounds((sounds,told,s)=>{
      const n=s.night,c=n.C[2];
      rulesLog.push([b.steps,n.t,n.P.node,n.P.entering,n.P.hidden,c.mode,c.node,c.dP,c.heardAt,c.last,told,sounds]);
      for(const e of told)if(['hunt','bump','hide','caught'].includes(e.type))
        events.push([b.steps,e.type,e.who??e.what??e.hide]);
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let count=0,last=null;
    async function frame(row){
      const n=row.n;assert(Number.isSafeInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      count+=n;
      const k=b.steps,phase=game.phase,w=s.way,age=phase==='caught'?s.catch.steps:null;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views,s.phase],
        [count,count,'VR sticks and hands',light,true,2,phase]);
      if(phase==='night'){
        if(w.pulses!==calls.length){eq(w.pulses,calls.length+1);calls.push([k,w.last.code,w.last.mode]);}
        if([m.grab,m.pull-1,m.pull,m.pull+1].includes(k)){
          const c=w.cur;
          eq([c.code,c.rest,c.way,c.need],[stall.code,grip,[0,0,-1],.2]);
          arm.push([k,round(c.d*1000),c.held,c.spent,w.pulses,round((grip[2]-b.hand[2])*1000)]);
        }
      }
      if(age!==null){
        const c=game.caught();
        eq([c.who,c.black,s.hide.on],['listener',age>=85,false]);
        if(c.black)eq([s.veil.dark,s.catch.aim],[1,null]);
        else assert(c.beam&&torch.on&&s.catch.aim);
        end.push([age,round(s.veil.dark),round(s.veil.cut),c.k]);
      }
      frames.push([k,phase,b.phase,b.hidden,b.x,b.z,w.drawn?.code,w.panel?.turn,w.cur?.d,
        w.pulses,s.hide.on,round(s.veil.dark),round(s.veil.cut),torch.on,age]);
      if(k>=m.face&&phase!=='title'){
        eq([game.things.as(index),game.things.drawn(index)],['room','standing']);
        watch({p,key,hand,game,b,vr,row,scene,cameras,state:s,k,phase,age,torch,rig:game.creatures.rigs[2]});
      }
    }
    for(const row of rows){
      await frame(row);
      if(game.phase==='caught'){last=row;break;}
    }
    const stop=b.steps,seal=hash(game.session.state());
    if(last){
      eq(last.n,1);
      const idle=structuredClone(last);idle.n=1;
      for(const pad of [idle.left,idle.right]){pad.axes.fill(0);pad.buttons.fill(0);}
      for(let j=1;j<=endAge.caught;j++)await frame(idle);
      eq(game.phase,'title');
    }
    eq(hash(rows),inputs);eq(steps.length,stop);eq(rulesLog.length,Math.ceil(stop/per));
    const out={hand,key,travel,inputs,control:hash(control),expected:control.outcome,ear:control.ear,
      baseline:control.comparison,stop,events,changes,calls,arm,
      positions:states.filter(a=>[3285,3300,3315,3960].includes(a.k)),screens,report:game.nights[0]??null,
      clear:end.find(r=>!r[1])?.[0]??null,tail:end.filter(r=>[0,1,6,12,15,16,17,18,24,84,85].includes(r[0])),
      length:frames.length,night:hash(rulesLog),steps:hash(steps),states:hash(states),views:hash(frames),seal,
      end:hash(end),assets:stock.assets};
    assert(await ctrl.leave());eq(fixture(pool),stock);
    return out;
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key='brush',hand='left',distance]=process.argv.slice(2),f=await room();
  const out=await visit(f,hand,key,undefined,distance?Number(distance):undefined);
  console.log('Visit',hash(out),JSON.stringify(out));
}
