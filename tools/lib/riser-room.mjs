// R738. Replay the controller tape through installXR. A second observer
// compares every body step and every night callback with riser-play.
// This fixture records matrices and states; no GL, browser or RGB.
// node tools/lib/riser-room.mjs [hold twitch wait clean ...]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,map,sha,hash,hz,per} from './listener-walk.mjs';
import {base,free,setup,museum} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {stage} from './tambour-visit.mjs';
import {endAge} from './daybreak-live.mjs';
import {callback,play} from './riser-play.mjs';
import {route,modes,seed} from './riser-route.mjs';

export {stage};
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const corridor=JSON.parse(read('data/rooms.json')).corridor;
export const roomHash='dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5';
async function room(api){
  const b=read('public/'+corridor.file);
  eq([corridor.sha256,sha(b),b.length],[roomHash,roomHash,corridor.bytes]);
  const host=setup({fetch:async req=>{
    eq(req.url,base+corridor.file);return new Response(b);
  },ProgressEvent:class{constructor(type,data){Object.assign(this,data,{type});}}});
  try{
    const {group}=await api.loadRooms({corridor},base,{plain:true,baked:false});
    const names=[];group.traverse(m=>{if(m.isMesh)names.push(m.name);});
    for(const part of ['metal','plaster','floor','wood'])assert(names.includes('corridor_'+part),names.join(' '));
    return group;
  }finally{host.restore();}
}

// End the last held packet at the exact rules contact. Do not change
// any transform, button, click or axis to progress as far as that step.
// After the catch let the game decide the black, title and restart.
function inputs(p,last,caught){
  const stop=p.timeline.findIndex((q,i)=>i>=3&&q.k>=last);
  assert(stop>=3);
  const rows=p.rows.slice(0,stop+1),end=rows.at(-1);
  const short=p.timeline[stop].k-last;
  assert(short>=0&&short<end.n);
  rows[stop]={...end,n:end.n-short};
  const ages=[];
  if(caught){
    eq(endAge.caught,180);
    ages.push(...Array.from({length:86},(_,i)=>i+1),145,179,180,240,240,255);
    for(const [i,age] of ages.entries()){
      const r=structuredClone(end);r.n=age-(ages[i-1]??0);
      for(const h of [r.left,r.right]){h.axes.fill(0);h.buttons.fill(0);}
      if(i===ages.length-2)r.left.buttons[0]=1;
      rows.push(r);
    }
  }else eq([short,hash(rows)],[0,p.commands]);
  return {stop,short,rows,ages,original:hash(rows)};
}

export async function visit({lib,device},ref,watch=()=>{}){
  const {p,steps:control,beats:rules}=ref,{mode,query}=p,last=control.length;
  const caught=ref.end==='caught',tape=inputs(p,last,caught);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await room(lib.api),await mount(lib.api,['climate_dial','climate_reset','torch']));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch,serial=0,frameResets=0;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,seed),b=game.body.state;
    const steps=[],beats=[],starts=[],screens=[],next=[],calls=[],log=[],ages=[],cover=[];
    const observed=Object.create(game,{step:{value(){
      const was=game.phase;game.step();
      if(was==='night'&&serial===1)
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,vr.source.last.use]);
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((s,e,n)=>(serial===1?beats:next).push(callback(game,s,e,n)));
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      resetFrameTime:()=>{frameResets++;},
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let used=0,seal=null,prior=0;
    for(const [i,row] of tape.rows.entries()){
      const {n}=row;assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      used+=n;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views,s.phase],
        [used,used,'VR sticks and hands','right',true,2,game.phase]);
      const k=b.steps,phase=game.phase,age=phase==='caught'?s.catch.steps:null;
      if(i<=tape.stop)eq(k,Math.min(last,p.timeline[i].k),'packet '+i+' in '+mode);
      if(i===tape.stop){
        eq([steps.length,beats.length,phase],[last,rules.length,ref.end]);
        for(const [j,r] of steps.entries())eq(r,control[j],mode+' body step '+(j+1));
        for(const [j,r] of beats.entries())eq(r,rules[j],mode+' rule callback '+j);
        seal=hash(game.session.state());eq(seal,ref.state);
      }
      const w=s.way;
      if(serial===1&&i>=2&&i<=tape.stop){
        if(w.pulses!==prior){
          eq(w.pulses,prior+1);prior++;
          calls.push([k,w.last.code,w.last.mode]);
        }
        if(s.hide.on&&s.hide.i===9){
          eq([b.phase,b.hidden,phase],['hidden',9,'night']);
          cover.push([k,round(s.veil.dark),s.hide.at]);
        }
      }
      if(age!==null){
        const c=game.caught();
        eq([k,c.who,c.black,s.hide.on],[last,'listener',age>=85,false]);
        if(!c.black)assert(c.beam&&torch.on&&s.catch.aim);
        else eq([s.veil.dark,s.catch.aim],[1,null]);
        ages.push([age,round(s.veil.dark),round(s.veil.cut),b.phase]);
      }
      if(serial===1&&i>=p.cut-1&&(phase==='night'||phase==='caught')){
        const label=i<=tape.stop&&k===p.timeline[i].k?p.timeline[i].label:'';
        watch({mode,scene,cameras,game,state:s,row,k,label,age,torch,rig:game.creatures.rigs[2]});
      }
      log.push([i,k,serial,phase,b.phase,b.hidden,b.x,b.z,s.hide.on,s.veil.dark,s.veil.cut,
        w.pulses,w.cur?.d,s.words.prompt,s.tablet.on,torch.on,age]);
    }
    eq(calls,ref.uses);
    eq([hash(steps),hash(beats),game.nights[0]??null],[hash(control),hash(rules),ref.report]);
    if(caught){
      eq(ages.map(a=>a[0]),[0,...tape.ages.filter(a=>a<180)]);
      eq(starts,[seed,seed+1].map(x=>[x,0,map.start.x,map.start.y]));
      eq(screens,[...ref.screens,['title',last],['night',0]]);
      eq([game.phase,b.steps,b.phase,b.hidden,game.session.seed,next.length,game.nights.length],
        ['night',per,'free',-1,seed+1,1,1]);
    }else{
      eq(starts,[[seed,0,map.start.x,map.start.y]]);eq(screens,ref.screens);
      eq([b.phase,b.hidden,game.phase,next.length,ages.length],['free',-1,'night',0,0]);
    }
    if(['hold','wait'].includes(mode)){
      eq(cover[0][0],ref.changes[5][0]);
      assert(cover.some(x=>x[1]===0));
      for(const q of cover)eq(q[2],cover[0][2]);
    }else eq(cover,[]);
    // Finishing this tape while in play must keep the night parked for
    // Resume VR. Only an explicit desktop resume should hand it to keys.
    const active=game.session,state=hash(active.state()),beforeLeave=frameResets;
    eq(game.screens.paused,false);
    assert(await ctrl.leave());assert(await ctrl.leave());
    assert.strictEqual(game.session,active);
    eq(frameResets-beforeLeave,1);
    eq([game.screens.paused,game.screens.desktopPaused,game.source.name,camera.parent===scene,
      vr.session.presenting,hash(game.session.state())],[true,false,'VR sticks and hands',true,false,state]);
    eq([hash(p.rows),hash(tape.rows)],[p.commands,tape.original]);
    return {mode,room:roomHash,commands:p.commands,played:tape.original,frames:log.length,short:tape.short,
      steps:last,rules:beats.length,body:hash(steps),events:hash(beats),seal,calls,starts,screens,
      first:cover[0]??null,covered:cover.length,age:ages.filter(([a])=>[0,1,6,18,42,84,85].includes(a)),
      cut:hash(ages),result:ref.report?.endT??null,log:hash(log),state,second:hash(next)};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const fixture=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:modes){
    const ref=await play(fixture.lib,route(name)),v=await visit(fixture,ref);
    console.log(name,hash(v),JSON.stringify(v));
  }
}
