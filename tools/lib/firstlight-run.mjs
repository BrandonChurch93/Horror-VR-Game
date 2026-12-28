// R797. Run a title-started XR night using the game's input, head,
// hands, clock, rules and two view matrices. A draw request does not
// prove a picture or performance. The observer never writes game state.
// node --max-old-space-size=3900 tools/lib/firstlight-run.mjs run quiet
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';
import {base,setup,free,museum} from './crosshand-game.mjs';
import {map,nav,hz,per,hash,sha,rules} from './listener-walk.mjs';
import {other} from './torchpass-input.mjs';
import {fixtures,seal} from './dialtone-room.mjs';
import {take,dawn,seed} from './firstlight-input.mjs';
export {fixtures};

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const span=rules.stage.dawn.doors*hz;
// Read the same ten chain instance matrices and generate the same
// end-screen controls as R774. Keep that signed control file intact.
async function ending(){
  const u=new URL('./matins-room.mjs?firstlight',import.meta.url),code=readFileSync(u,'utf8');
  eq(sha(code),'0b5681dad514dc0c1ac65c621735515304d1b63bba84c7ce2cbc780689840c8a');
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:u.href,code:code+'\nexport {tail,metal};'}});
  return import(u.href);
}
const {tail,metal,bodyRow,ruleRow}=await ending();
export async function play(f,p,{watch,capture}={}){
  const {hand,out,action,rows,m,t}=p;
  const {lib,device,pool}=f[action==='same'?'stock':'trial'];
  eq(hash(pool.assets),seal);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),{room,props,api}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const query={mode:'live',tier:'quest',xrlight:other(hand),seed};
  const writes=[],store=new Map();
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{
      getItem:k=>store.get(k)??null,
      setItem(k,v){eq(k,XR.settings.key);writes.push([clock.step,JSON.parse(v)]);store.set(k,v);}
    }}});
  let ctrl,game,vr,torch,serial=0;
  try{
    game=await museum(lib.makeGame,scene,camera,d,seed);
    const b=game.body.state,steps=[],beats=[],next=[],screens=[],starts=[],events=[],calls=[],frames=[];
    const grips=[],pages=[],draws=[],doors=[],verdict=[],ages=[],signals=[],hidden=[],changes=[],bind=[];
    const feet=[],gaze=[],closest=[],hearing=[],look=[],renderer=d.render;
    // Same tick-level observations as the independent rules survey.
    // Keep these separate from the between-tick pose drawn in the eyes.
    const trace=[],ear=[];
    const gripMarks=new Set([m.miss,m.closed,m.again,m.take,m.half,m.short,m.pull,m.release]);
    d.render=(g,lens)=>{
      if(lens===game.tablet.lens){
        eq([g===scene,d.xr.enabled,b.tablet,game.tablet.group.visible,game.session.night.F.nocam],
          [true,false,true,false,false]);
        const c=map.cams[b.cam],a=c.dir*Math.PI/180;
        eq(lens.position.toArray().map(round),[c.x+.2*Math.cos(a),c.h-.1,c.y+.2*Math.sin(a)].map(round));
        draws.push([b.steps,b.cam+1]);
      }
      return renderer(g,lens);
    };
    const observed=Object.create(game,{step:{value(){
      const was=game.phase,before=b.phase;
      game.step();
      if(was!=='night'||serial!==1)return;
      const k=b.steps;
      eq(k,steps.length+1);
      steps.push(bodyRow(b,vr.source.last.use));
      if(before!==b.phase)changes.push([k,b.phase]);
      if(k>=m.start){
        feet.push([round(b.x),round(b.z),b.pace,b.phase,b.hidden]);
        gaze.push([round(b.yaw),round(b.pitch)]);
        for(const i of [0,1,2]){
          const c=game.session.creature(i,0),dist=Math.hypot(c.x-b.x,c.z-b.z);
          if(!closest[i]||dist<closest[i][0])
            closest[i]=[dist,k,c.mode,round(c.x),round(c.z),b.phase];
        }
      }
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((sounds,told,s)=>{
      const n=s.night;
      (serial===1?beats:next).push(ruleRow(b,n,told,sounds));
      if(serial!==1)return;
      for(const e of told)if(e.type!=='aware')events.push([b.steps,e.type,e.job??e.hide??e.who??null]);
      if(capture&&b.steps>=m.start){
        const c=n.C[2];
        trace.push([b.steps,n.P.px,n.P.py,n.P.mode,n.P.hidden,n.C.map(a=>[a.mode,a.node,a.eP,a.dP])]);
        if(c.heardAt===n.t||n.done)ear.push([b.steps,c.heardHide,c.heardAt*hz,n.P.hidden,
          round(c.eP),round(c.dP),n.sounds.filter(s=>s.self).map(s=>s.what)]);
      }
      if(b.steps>=m.start&&n.C[2].heardAt===n.t)hearing.push([b.steps,n.C[2].mode,
        round(n.C[2].dP),n.sounds.filter(q=>q.self).map(q=>q.what)]);
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let total=0,session,last,stop,finish,paid=null;
    async function frame(row,elapsed=0){
      const {n}=row;
      assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      total+=n;
      const k=b.steps,phase=game.phase,w=s.way;
      eq([s.step,s.counts.steps,s.phase,s.source,s.presenting,s.views],[total,total,phase,'VR sticks and hands',true,2]);
      if(serial!==1)return;
      session??=game.session;assert(session===game.session);
      if(w.pulses!==calls.length){
        eq(w.pulses,calls.length+1);calls.push([k,w.last.code,w.last.mode]);
      }
      if(phase==='night'){
        if(k>=t.start){
          const role=side=>Array.from(vr.session.session.inputSources)
            .find(x=>x.gamepad===vr.input.wish.pads[side])?.handedness;
          eq([role('left'),role('right'),s.settings.light],[out,other(out),other(out)]);
          if(k===t.start||k===t.grip||k===m.start||k===m.take||k===m.up)
            bind.push([k,out,s.settings.light,s.settings.writes]);
          const j=session.night.jobs[2],h=s.fix.pieces.J11;
          if(k===t.start||k===t.touch||k===t.off||k===m.start||k===m.pull||k===m.page||j.prog!==paid){
            const light=game.things.tellLight().tells.find(x=>x.code==='J11').set;
            eq([h.broken,session.night.F.nocam,light==='#30d060'],[j.fixedAt<0,j.fixedAt<0,j.fixedAt>=0]);
            signals.push([k,j.prog,j.fixedAt,light,h.use]);paid=j.prog;
          }
          if(b.tablet){
            const tab=game.tablet,words=tab.words(),cam=b.cam+1,eyes=s.tablet.eyes;
            eq([words.camera,words.clock,s.hands.tabletOnHand,eyes.length,tab.cost.drawn],
              [cam,session.clock,true,2,draws.length]);
            eq([s.tablet.shown,tab.tiles().filter(q=>q.shown).map(q=>q.number)],
              words.noPicture?[-1,[]]:[b.cam,[cam]]);
            pages.push([k,cam,words.clock,words.lines[1],words.noPicture,draws.length,eyes.map(v=>round(v.worst))]);
          }
        }
        if(k>=m.start){
          if(s.hide.on){
            eq([b.phase,s.hide.i,s.hide.at,s.hide.aimed,s.hide.byBand],['hidden',21,[21.2,1.62,39],false,true]);
            hidden.push([k,round(s.veil.dark),w.cur?.mode??null]);
          }
          if(gripMarks.has(k)){
            const g=w.cur;
            grips.push([k,g?.code??null,g?.held??false,g?.spent??false,round(1000*(g?.d??0)),w.pulses,
              row[out].buttons[1],b.hand?.map(round)??null,g?.rest?.map(round)??null]);
          }
          if(k>=m.leave&&k<=m.outlook&&(k===m.leave||k%15===0||k===m.take||k===m.pull||k===m.hidden)){
            const c=session.creature(2,0);
            look.push([k,round(b.x),round(b.z),round(b.yaw),round(b.pitch),round(c.x),round(c.z),c.mode]);
          }
        }
      }else if(phase==='caught'){
        const c=game.caught();
        eq([s.catch.steps,c.who,c.black,s.hide.on],[elapsed,game.nights[0].caughtBy,elapsed>=85,false]);
        if(c.black)eq([s.veil.dark,s.catch.aim],[1,null]);
        ages.push([elapsed,round(s.veil.dark),round(s.veil.cut),c.beam]);
      }else if(phase==='dawn'){
        const win=game.nights[0].win;
        const text=elapsed<=span*.35?'':win?'6 AM. The chain drops from the front doors.':
          '6 AM. The doors stay chained: something is still broken.';
        eq([game.screens.text().words,s.words.screenLines,s.hide.on],[text,text?[text]:[],false]);
        doors.push(metal(scene,elapsed,win));
        if(text&&!verdict.length)verdict.push([elapsed,text]);
      }else{
        eq(phase,'title');
        const line=game.nights[0].line;
        eq([game.screens.text().last,s.words.screenLines[1]],[line,line]);
        verdict.push([elapsed,line]);
      }
      frames.push([k,n,elapsed,phase,round(s.veil.dark),b.phase,s.hide.on,w.pulses,s.tablet.shown,s.words.prompt]);
      if(k>=t.start)watch?.({k,phase,elapsed,scene,game,vr,api,b,cameras,hand:out,row,torch,state:s,
        rig:game.creatures.rigs[2],mode:'wait',p,pool});
    }
    for(const row of rows){
      await frame(row);
      if(serial===1&&game.phase!=='night'){
        stop=b.steps;finish=game.phase;last=row;break;
      }
    }
    assert(last&&stop<=dawn);
    const report=game.nights[0],jobs=session.night.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]);
    const result=structuredClone(session.night.result),end=tail(last,finish),rulesInput=hash(session.inputs);
    capture?.({session,steps,beats,feet,gaze,look,trace,ear});
    for(const [i,row] of end.rows.entries())await frame(row,end.ages[i]);
    eq([steps.length,beats.length,next.length,game.nights.length],[stop,Math.ceil(stop/per),1,1]);
    eq(starts,[seed,seed+1].map(n=>[n,0,map.start.x,map.start.y]));
    eq(screens,[['title',0],['night',0],[finish,stop],['title',stop],['night',0]]);
    eq([game.phase,b.steps,b.phase,b.hidden,game.session.seed],['night',per,'free',-1,seed+1]);
    metal(scene,0,false);
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,state]);
    eq(hash(rows),p.inputs);
    return {key:p.key,hand,out,action,inputs:p.inputs,prefix:p.seal,rulesInput,stop,finish,report,result,
      jobs,events,changes,calls,bind,writes,screens,starts,grips,hidden,signals,pages,draws,
      doors,ages,verdict,closest:closest.map(([d,...x])=>[round(d),...x]),hearing,look,
      path:hash(feet),head:hash(gaze),steps:hash(steps),beats:hash(beats),frames:hash(frames),
      second:hash(next),restart:state,tail:hash(end.rows)};
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();game?.things.leaveTo(null);}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await fixtures();
  for(const key of process.argv.slice(2)){
    const p=take(key),r=await play(f,p);
    console.log('Result',key,hash(r),JSON.stringify([r.jobs,r.report,r.events.slice(15),r.calls.slice(5),
      r.changes.slice(10),r.grips,r.hidden[0],r.hidden.at(-1),r.draws.length,r.pages.at(-1),
      r.closest,r.hearing[0],r.hearing.length,r.verdict,r.second]));
  }
}
