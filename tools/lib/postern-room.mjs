// R740. Run installXR against a Touch Plus fixture and the installed
// museum/rig assets. Sample the actual hide mask, keypad and tablet.
// There is no GL or camera imagery here: only poses and draw requests.
// node tools/lib/postern-room.mjs [early late walk wheel rim around gaze short check]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,map,hash,hz,per,rules as config} from './listener-walk.mjs';
import {base,free,setup,museum} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {stage} from './tambour-visit.mjs';
import {callback} from './riser-play.mjs';
import {seed} from './riser-route.mjs';
import {keys} from './backtrack-route.mjs';
import {fixture} from './postern-fixture.mjs';
import {route,routes,fork} from './postern-route.mjs';
import {play} from './postern-play.mjs';

const {room,rooms,inputs}=await fixture('room');
export {stage,rooms};
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
export async function visit({lib,device},ref,watch=()=>{}){
  const {p,steps:control,beats:rules}=ref,{path:mode,query}=p,last=control.length;
  const who=ref.report?.caughtBy??'lamp',which=['statue','lamp'].indexOf(who);
  assert(which>=0);
  const caught=ref.end==='caught',tape=inputs(p,last,caught);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await room(lib.api),await mount(lib.api,['climate_dial','climate_reset','torch']));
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
    const h11=[],leaves=[],fIndex=new Map(ref.frames.map(f=>[f.k,f]));
    let feed=-1;const draws=[];
    const oldRender=d.render;
    d.render=(s,c)=>{
      if(c===game.tablet.lens){
        eq([s===scene,d.xr.enabled,game.tablet.group.visible],[true,false,false]);
        draws.push([b.steps,b.cam,game.session.night.t]);
      }
      return oldRender(s,c);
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
        if(s.hide.on&&s.hide.i===9){
          eq([b.phase,b.hidden,phase],['hidden',9,'night']);
          cover.push([k,round(s.veil.dark),s.hide.at]);
        }
      }
      if(serial===1&&phase==='night'&&k>=fork){
        const f=fIndex.get(k);assert(f);
        eq([w.cur,w.near,w.bar,w.panel,w.inner,w.last,w.pulses],
           [f.cur,f.near,f.bar,f.panel,f.inner,f.last,f.pulses],mode+' grip at '+k);
        eq([s.game.hidden,s.hide.on,s.wish.hands],[b.hidden,!!f.opening,2]);
        if(s.hide.on){
          eq([s.hide.i,b.phase,b.hidden,s.hide.aimed,s.hide.byBand],[10,'hidden',10,false,true]);
          eq(s.hide.corner,f.opening.corner);eq(s.hide.at,f.opening.at);
          assert(s.hide.corner&&Math.abs(Math.cos(s.hide.look*Math.PI/180)+1)<1e-7);
          h11.push([k,round(s.veil.dark),s.hide.at,w.cur?.mode,s.hands.tabletShown]);
        }
        if(w.cur?.code==='H11'&&k<=p.move.slit)
          leaves.push([k,w.cur.mode,round(w.cur.d),w.cur.held,w.cur.spent,w.pulses,w.bar,w.inner]);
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
      if(serial===1&&phase==='night'&&k>=p.tail.stop){
        const a=ref.panel[buttons.length],q=s.fix.pieces.J6;
        eq(k,a.k);
        const caps=keys.map(id=>lib.api.propBody(id+'@J6').position.toArray());
        eq([q,caps,s.fix.hand?.tip],[a.q,a.caps,a.tip],mode+' XR keys '+k);
        const ring=scene.getObjectByName('ring J6');
        eq(ring.visible,q.turn>=0);
        if(ring.visible)eq(ring.position.toArray(),q.parts[q.turn].face);
        const f=fIndex.get(k),n=game.session.night;
        const signal=game.things.tellLight().tells.find(t=>t.code==='J6');
        const lights=game.things.group.children.filter(l=>l.isPointLight&&l.distance===24&&l.color.getHexString()==='e8f0ff');
        eq([s.words.prompt??'',s.game.prompt,signal.set,signal.colour,!!n.F.strobe,lights.map(l=>l.intensity)],
          [f.prompt,f.prompt,a.signal,a.signal,a.strobe,[a.lamp]]);
        buttons.push([k,q.pressed,q.use,q.turn,q.parts.map(t=>t.value),s.words.prompt]);
        // A camera change can select a new tile without drawing a new
        // camera picture. The recorder can fail while the tablet is up.
        const words=game.tablet.words(),eyes=s.tablet.eyes;
        if(!b.tablet)feed=-1;else if(!words.noPicture)feed=b.cam;
        eq([s.game.tablet,s.game.cam,s.tablet.shown,words],[f.tablet,f.cam,feed,f.words]);
        eq([!!eyes,s.hands.tabletOnHand],[game.tablet.group.visible,true]);
        eq(game.tablet.cost.drawn,draws.length);
        if(b.tablet){
          eq(eyes.length,2);eq(words.camera,b.cam+1);
          // tiles().shown is the live-feed index, not the selection passed to drawTiles.
          eq(game.tablet.tiles().filter(t=>t.shown).map(t=>t.number),feed<0?[]:[feed+1]);
          if(words.noPicture)assert(draws.at(-1)?.[0]<k||!draws.length);
          const lifting=['back-tablet-on','box-up','box-light'].includes(f.label);
          for(const e of eyes)assert(e.front&&e.turned<7&&(lifting||e.worst<1),mode+' '+k+' '+JSON.stringify(e));
          pages.push({k,t:n.t,label:f.label,cam:b.cam,tile:painted.get(tiles),shown:feed,draws:draws.length,
            words:words.lines,card:words.noPicture,corners:eyes.map(e=>round(e.worst))});
        }
      }
      if(serial===1&&k>=fork&&(phase==='night'||phase==='caught')){
        const label=i<=tape.stop&&k===p.timeline[i].k?p.timeline[i].label:'';
        watch({mode,scene,cameras,game,state:s,row,k,label,age,torch,rig:game.creatures.rigs[which],api:lib.api});
      }
      log.push([i,k,serial,phase,b.phase,b.hidden,b.x,b.z,s.hide.on,s.veil.dark,s.veil.cut,
        w.pulses,w.cur?.d,s.words.prompt,s.tablet.shown,torch.on,age]);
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
      eq([b.phase,b.hidden,game.phase,next.length,ages.length],['hidden',10,'night',0,0]);
    }
    eq(h11.length>0,ref.turns.length===3);
    if(h11.length){
      eq(h11[0][0],p.move.inside);assert(h11.some(a=>!a[1]));
      for(const q of h11)eq(q[2],[.9,1.62,14.4]);
    }
    eq(buttons.length,ref.panel.length);
    eq(pages.map(a=>a.k),ref.frames.filter(a=>a.k>=p.tail.stop&&a.ph==='night'&&a.tablet).map(a=>a.k));
    eq(cover[0][0],ref.changes[5][0]);
    assert(cover.some(x=>x[1]===0));
    for(const q of cover)eq(q[2],cover[0][2]);
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,state]);
    eq([hash(p.rows),hash(tape.rows)],[p.commands,tape.original]);
    return {mode,rooms,commands:p.commands,played:tape.original,frames:log.length,short:tape.short,
      steps:last,rules:beats.length,body:hash(steps),events:hash(beats),seal,calls,starts,screens,
      first:cover[0],h10:cover.length,h11:h11.length,inside:h11[0]??null,mask:hash(h11),
      ages:ages.filter(([a])=>[0,1,6,18,42,84,85].includes(a)),leaves:hash(leaves),
      flickers:ages.filter((a,i)=>i&&a[4]!==ages[i-1][4]).map(a=>[a[0],a[4],a[5]]),
      buttons:hash(buttons),pages,draws,cut:hash(ages),result:ref.report?.endT??null,log:hash(log),state,second:hash(next)};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(routes)){
    const v=await play(f.lib,route(name)),r=await visit(f,v);
    console.log('Matched',name,r.steps,r.rules,r.frames,r.h11,r.result,hash(r));
    console.log('Visit',name,JSON.stringify(r));
  }
}
