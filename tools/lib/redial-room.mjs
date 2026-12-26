// R741. Play the fixed controls twice: once through the gameplay
// adapter and once through installXR's actual input and rendering loop.
// The fixture observes lens requests, shell positions and the model of
// the chain, not WebGL pixels, headset performance or legibility.
// node tools/lib/redial-room.mjs [locker unfixed wait beam stay]
import {readFileSync as read} from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,map,sha,hash,hz,per,rules as config} from './listener-walk.mjs';
import {base,free,setup,museum} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {stage} from './tambour-visit.mjs';
import {callback} from './riser-play.mjs';
import {seed} from './riser-route.mjs';
import {fixture} from './postern-fixture.mjs';
import {endAge} from './daybreak-live.mjs';
import {route,routes,from,dawn} from './redial-route.mjs';
import {play,extra,sample as recorder} from './redial-play.mjs';

const {room,rooms:previous,inputs}=await fixture('room');
export {stage};
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const {sculpture,office,lobby}=JSON.parse(read('data/rooms.json'));
export const rooms={...previous,
  sculpture:'c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837',
  office:'5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b',
  lobby:'b7d8315d32de00af38c4dbea3763fa8cd8ba1bcb448adcf0ad7c432b41675761'
};
async function museumFloor(api){
  const group=await room(api),files=new Map(),more={sculpture,office,lobby};
  for(const [id,r] of Object.entries(more)){
    const b=read('public/'+r.file);
    eq([sha(b),r.sha256,b.length],[rooms[id],rooms[id],r.bytes]);files.set(base+r.file,b);
  }
  const local=setup({fetch:async req=>{
    const b=files.get(req.url);assert(b&&files.delete(req.url));return new Response(b);
  },ProgressEvent:class{constructor(type,data){Object.assign(this,data,{type});}}});
  try{
    const next=await api.loadRooms(more,base,{plain:true,baked:false});eq(files.size,0);
    group.add(...[...next.group.children]);
    for(const id of Object.keys(rooms))assert(group.getObjectByName(id)?.children.length,id);
    return group;
  }finally{local.restore();}
}
function packets(p,last,end,stepDoors){
  const tape=inputs(p,last,end==='caught');
  if(end!=='dawn')return tape;
  eq([last,endAge.dawn,tape.short],[dawn,390,0]);
  // Hands relaxed through the report. Only the new trigger edge at
  // 450, on a picture without a body step, may start Night 2.
  // Optionally split idle packets *after* the verdict, not the game.
  // Keep the identical held poses and release / restart edges.
  const view=stepDoors?Array.from({length:config.stage.dawn.doors*hz},(_,i)=>i+1):[60,90,120,180,210];
  const ages=[...view,240,300,360,389,390,450,450,465];
  for(const [i,age] of ages.entries()){
    const row=structuredClone(p.rows.at(-1));row.n=age-(ages[i-1]??0);
    for(const h of [row.left,row.right]){h.buttons.fill(0);h.axes.fill(0);}
    if(i===ages.length-2)row.left.buttons[0]=1;
    tape.rows.push(row);
  }
  return {...tape,ages,original:hash(tape.rows)};
}
function doors(game,s,age,report){
  const d=config.stage.dawn,seconds=age/hz,title=age>=endAge.dawn;
  const words=title||seconds<=d.doors*.35?'':report.win?'6 AM. The chain drops from the front doors.':
    '6 AM. The doors stay chained: something is still broken.';
  const read=game.screens.text(),link=game.things.group.getObjectByName('front door chain');
  const fall=title||!report.win?0:Math.max(0,Math.min(1,(seconds-d.doors*.3)/(d.doors*.4)));
  const y=round(link.position.y),rx=round(link.rotation.x);
  eq([game.phase,read.title,read.words,s.words.screen,s.hide.on,y,rx],
    [title?'title':'dawn',title,words,title?'title':words?'words':null,false,round(1.15-1.1*fall**2),round(1.3*fall**2)],'doors '+age);
  if(title)eq([s.words.screenLines[1],read.last],[report.line,report.line]);
  else eq(s.words.screenLines,words?[words]:[]);
  return [age,y,rx,round(s.veil.dark),s.words.screen,title?read.last:words];
}

export async function visit({lib,device},ref,watch=()=>{},{stepDoors=false}={}){
  const {p,steps:control,beats:rules}=ref,{path:mode,query}=p,last=control.length;
  const who=ref.report?.caughtBy??'statue',which=['statue','lamp','listener'].indexOf(who);
  assert(which>=0);
  const caught=ref.end==='caught',morning=ref.end==='dawn',tape=packets(p,last,ref.end,stepDoors);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await museumFloor(lib.api),await mount(lib.api,['climate_dial','climate_reset','torch',...extra]));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch,serial=0;
  try{
    // Record the text-stroke request on the camera number canvas itself.
    // The headless drawing sink does not rasterize it or measure fit.
    const painted=new WeakMap(),element=document.createElement;
    document.createElement=(...args)=>{
      const el=element(...args),context=el.getContext;
      el.getContext=(...args)=>{
        const g=context(...args),stroke=g.strokeText;
        g.strokeText=(number,...coords)=>{painted.set(el,number);return stroke(number,...coords);};
        return g;
      };
      return el;
    };
    const game=await museum(lib.makeGame,scene,camera,d,seed),b=game.body.state;
    const tiles=game.tablet.group.getObjectByName('camera tiles').material.map.image;
    const steps=[],beats=[],starts=[],screens=[],next=[],calls=[],log=[],ages=[],cover=[],buttons=[],pages=[];
    const masks=[],closing=[],fIndex=new Map(ref.frames.map(f=>[f.k,f]));
    const chain=game.things.group.getObjectByName('front door chain');
    const draws=[];let feed=-1;
    const oldRender=d.render;
    d.render=(sceneDraw,lens)=>{
      if(lens===game.tablet.lens){
        eq([sceneDraw===scene,d.xr.enabled,game.tablet.group.visible,!!game.session.night.F.nocam],
          [true,false,false,false]);
        const c=map.cams[b.cam],a=c.dir*Math.PI/180;
        eq(lens.position.toArray().map(round),[c.x+.2*Math.cos(a),c.h-.1,c.y+.2*Math.sin(a)].map(round));
        const dir=new T.Vector3(c.x+7*Math.cos(a),map.cam_target,c.y+7*Math.sin(a)).sub(lens.position).normalize();
        assert(lens.getWorldDirection(new T.Vector3()).distanceTo(dir)<1e-6);
        draws.push([b.steps,b.cam,game.session.night.t]);
      }
      return oldRender(sceneDraw,lens);
    };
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
      }
      if(serial===1&&phase==='night'&&k>=31742){
        const f=fIndex.get(k);assert(f);
        // The reference serializes its frame via JSON. A left-opening
        // panel at rest can have a -0 angle before that serialization.
        const panel=Object.is(w.panel?.turn,-0)?{...w.panel,turn:0}:w.panel;
        eq([w.cur,w.near,w.bar,panel,w.inner,w.last,w.pulses],
          [f.cur,f.near,f.bar,f.panel,f.inner,f.last,f.pulses],mode+' grip at '+k);
        eq([s.game.hidden,s.hide.on,s.wish.hands],[b.hidden,!!f.opening,2]);
        if(s.hide.on){
          const j=b.hidden;assert(j===10||j===21);
          eq([s.hide.i,b.phase,s.hide.aimed,s.hide.byBand],[j,'hidden',false,true]);
          eq(s.hide.corner,f.opening.corner);eq(s.hide.at,f.opening.at);
          eq(!!s.hide.corner,j===10);
          eq(s.hide.at,j===10?[.9,1.62,14.4]:[21.2,1.62,39]);
          masks.push([k,j,round(s.veil.dark),s.hide.at,w.cur?.mode,s.hands.tabletShown]);
        }
        eq([s.words.prompt??'',s.game.prompt],[f.prompt,f.prompt],mode+' prompt '+k);
        if(k>=from){
          const read=recorder(game,lib.api,s.fix);
          eq(read,ref.press[buttons.length],mode+' recorder at '+k);buttons.push(read);
        }
        const words=game.tablet.words(),eyes=s.tablet.eyes;
        if(!b.tablet)feed=-1;else if(!words.noPicture)feed=b.cam;
        eq([s.game.tablet,s.game.cam,s.tablet.shown,words],[f.tablet,f.cam,feed,f.words]);
        eq([!!eyes,s.hands.tabletOnHand],[game.tablet.group.visible,true]);
        eq(game.tablet.cost.drawn,draws.length);
        if(b.tablet){
          eq(eyes.length,2);eq(words.camera,b.cam+1);
          eq(game.tablet.tiles().filter(t=>t.shown).map(t=>t.number),feed<0?[]:[feed+1]);
          if(words.noPicture)assert(draws.at(-1)?.[0]<k||!draws.length);
          for(const eye of eyes)assert(eye.front&&eye.turned<7);
          pages.push({k,t:game.session.night.t,label:f.label,cam:b.cam,tile:painted.get(tiles),shown:feed,
            draws:draws.length,words:words.lines,card:words.noPicture,corners:eyes.map(e=>round(e.worst))});
        }
      }
      if(age!==null){
        const c=game.caught();
        eq([k,c.who,c.black,s.hide.on],[last,who,age>=85,false]);
        if(!c.black){
          const z=config.stage.catch,cycles=(age/hz-z.turn/2)*z.flickers/(z.face*z.gutter);
          const on=who!=='statue'||cycles<0||cycles>=z.flickers||cycles%1<z.lit;
          eq([c.beam,torch.on,!!s.catch.aim],[on,on,true],mode+' light at '+age);
        }
        else eq([s.veil.dark,s.catch.aim],[1,null]);
        ages.push([age,round(s.veil.dark),round(s.veil.cut),b.phase,c.beam,c.k]);
      }
      const after=i===tape.stop?0:tape.ages[i-tape.stop-1];
      if(serial===1&&i>=tape.stop){
        if(morning)closing.push(doors(game,s,after,ref.report));
        if(caught&&after>=endAge.caught)eq([phase,s.words.screenLines[1]],['title',ref.report.line]);
      }
      if(serial===1&&k>=from){
        const label=i<=tape.stop&&k===p.timeline[i].k?p.timeline[i].label:'';
        watch({mode,scene,cameras,game,state:s,row,k,label,age,torch,rig:game.creatures.rigs[which],
          elapsed:after,phase,api:lib.api});
      }
      log.push([i,k,serial,phase,b.phase,b.hidden,b.x,b.z,s.hide.on,s.veil.dark,s.veil.cut,
        w.pulses,w.cur?.d,s.words.prompt,s.tablet.shown,torch.on,age]);
    }
    eq(calls,ref.uses);
    eq([hash(steps),hash(beats),game.nights[0]??null],[hash(control),hash(rules),ref.report]);
    eq(buttons.length,ref.press.length);
    eq(pages.map(q=>q.k),ref.frames.filter(f=>f.k>=31742&&f.ph==='night'&&f.tablet).map(f=>f.k));
    eq(ages.map(a=>a[0]),caught?[0,...tape.ages.filter(a=>a<endAge.caught)]:[]);
    eq(closing.map(a=>a[0]),morning?[0,...tape.ages.slice(0,-2)]:[]);
    for(const j of [10,21]){
      const frames=masks.filter(a=>a[1]===j);
      eq(frames.length>0,j===10||morning);
      if(frames.length)assert(frames.some(a=>a[2]===0));
      cover.push([j,frames.length,frames[0]?.[0],frames.at(-1)?.[0]]);
    }
    if(caught||morning){
      eq(starts,[seed,seed+1].map(x=>[x,0,map.start.x,map.start.y]));
      eq(screens,[...ref.screens,['title',last],['night',0]]);
      eq([game.phase,b.steps,b.phase,b.hidden,game.session.seed,next.length,game.nights.length,chain.position.y],
        ['night',per,'free',-1,seed+1,1,1,1.15]);
    }else{
      eq(starts,[[seed,0,map.start.x,map.start.y]]);eq(screens,ref.screens);
      eq([b.phase,b.hidden,game.phase,next.length],[...steps.at(-1).slice(5,7),'night',0]);
    }
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,state]);
    eq([hash(p.rows),hash(tape.rows)],[p.commands,tape.original]);
    return {mode,rooms,commands:p.commands,played:tape.original,frames:log.length,short:tape.short,
      steps:last,rules:beats.length,body:hash(steps),events:hash(beats),seal,calls,starts,screens,
      cover,mask:hash(masks),closing,
      ages:ages.filter(([a])=>[0,1,6,18,42,84,85].includes(a)),
      flickers:ages.filter((a,i)=>i&&a[4]!==ages[i-1][4]).map(a=>[a[0],a[4],a[5]]),
      buttons:hash(buttons),pages,draws,cut:hash(ages),result:ref.report?.endT??null,log:hash(log),state,second:hash(next)};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(routes)){
    const v=await play(f.lib,route(name)),r=await visit(f,v);
    console.log('Matched',name,r.steps,r.rules,r.frames,r.cover,r.result,hash(r));
    console.log('Visit',name,JSON.stringify(r));
  }
}
