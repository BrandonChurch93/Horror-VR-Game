// R739. As in riser-room, feed the full title-to-result packets to
// installXR with the Touch Plus device fixture. This version follows
// either attacker and checks both rooms and the VR repair controls.
// No graphics context, saved state, forced position, chase or restart.
// node tools/lib/backtrack-room.mjs [sprint quiet walk shallow late read down glance linger]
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
import {callback} from './riser-play.mjs';
import {seed} from './riser-route.mjs';
import {route,routes,keys,first} from './backtrack-route.mjs';
import {play} from './backtrack-play.mjs';

export {stage};
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const {corridor,armour}=JSON.parse(read('data/rooms.json'));
export const rooms={
  corridor:'dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5',
  armour:'9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c'
};
async function room(api){
  const sources=new Map();
  for(const [id,r] of Object.entries({corridor,armour})){
    const b=read('public/'+r.file);
    eq([r.sha256,sha(b),b.length],[rooms[id],rooms[id],r.bytes]);
    sources.set(base+r.file,b);
  }
  const host=setup({fetch:async req=>{
    const b=sources.get(req.url);assert(b&&sources.delete(req.url));return new Response(b);
  },ProgressEvent:class{constructor(type,data){Object.assign(this,data,{type});}}});
  try{
    const {group}=await api.loadRooms({corridor,armour},base,{plain:true,baked:false});
    const names=[];group.traverse(m=>{if(m.isMesh)names.push(m.name);});
    eq(sources.size,0);
    for(const part of ['corridor_metal','corridor_plaster','corridor_floor','armour_metal','armour_floor','armour_wood'])
      assert(names.includes(part),names.join(' '));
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
  const {p,steps:control,beats:rules}=ref,{path:mode,query}=p,last=control.length;
  const who=ref.report?.caughtBy??'lamp';
  assert(who==='lamp'||who==='listener');
  const caught=ref.end==='caught',tape=inputs(p,last,caught);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,cameras,sample}=device(camera),clock=new Clock();
  scene.add(camera,await room(lib.api),await mount(lib.api,['climate_dial','climate_reset','torch']));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch,serial=0;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,seed),b=game.body.state;
    const steps=[],beats=[],starts=[],screens=[],next=[],calls=[],log=[],ages=[],cover=[],buttons=[],pages=[];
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
      if(age!==null){
        const c=game.caught();
        eq([k,c.who,c.black,s.hide.on],[last,who,age>=85,false]);
        if(!c.black)assert(c.beam&&torch.on&&s.catch.aim);
        else eq([s.veil.dark,s.catch.aim],[1,null]);
        ages.push([age,round(s.veil.dark),round(s.veil.cut),b.phase]);
      }
      if(serial===1&&phase==='night'&&k>=p.tail.stop){
        const a=ref.panel[buttons.length],q=s.fix.pieces.J6;
        eq(k,a.k);
        const caps=keys.map(id=>lib.api.propBody(id+'@J6').position.toArray());
        eq([q,caps,s.fix.hand?.tip],[a.q,a.caps,a.tip],mode+' XR keys '+k);
        const ring=scene.getObjectByName('ring J6');
        eq(ring.visible,q.turn>=0);
        if(ring.visible)eq(ring.position.toArray(),q.parts[q.turn].face);
        const f=ref.frames.find(f=>f.k===k),n=game.session.night;
        const signal=game.things.tellLight().tells.find(t=>t.code==='J6');
        const lights=game.things.group.children.filter(l=>l.isPointLight&&l.distance===24&&l.color.getHexString()==='e8f0ff');
        eq([s.words.prompt??'',s.game.prompt,signal.set,signal.colour,!!n.F.strobe,lights.map(l=>l.intensity)],
          [f.prompt,f.prompt,a.signal,a.signal,a.strobe,[a.lamp]]);
        buttons.push([k,q.pressed,q.use,q.turn,q.parts.map(t=>t.value),s.words.prompt]);
        // shown is a zero-based camera index, not a visibility flag.
        // The tablet can still be going down after the sheet clears.
        eq([s.game.tablet,s.tablet.shown,game.tablet.words()],[f.tablet,f.tablet?0:-1,f.words]);
        eq(!!s.tablet.eyes,game.tablet.group.visible);
        if(s.game.tablet){
          const page=game.tablet.words();
          const eyes=s.tablet.eyes;eq(eyes.length,2);
          eq(game.tablet.tiles().filter(t=>t.shown).map(t=>t.number),[1]);
          for(const e of eyes)assert(e.front&&e.turned<7&&(f.label==='back-tablet-on'||e.worst<1));
          pages.push({k,t:a.t,label:f.label,words:page.lines,eyes});
        }
      }
      if(serial===1&&k>=first&&(phase==='night'||phase==='caught')){
        const label=i<=tape.stop&&k===p.timeline[i].k?p.timeline[i].label:'';
        watch({mode,scene,cameras,game,state:s,row,k,label,age,torch,rig:game.creatures.rigs[who==='lamp'?1:2],api:lib.api});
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
      eq([b.phase,b.hidden,game.phase,next.length,ages.length],['free',-1,'night',0,0]);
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
      first:cover[0]??null,covered:cover.length,age:ages.filter(([a])=>[0,1,6,18,42,84,85].includes(a)),
      buttons:hash(buttons),pages,cut:hash(ages),result:ref.report?.endT??null,log:hash(log),state,second:hash(next)};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const fixture=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(routes)){
    const ref=await play(fixture.lib,route(name)),v=await visit(fixture,ref);
    console.log(name,hash(v),JSON.stringify(v));
  }
}
