// R774. From a fresh title through installXR(), the end screen and a
// second start. The device emits float32 Touch Plus poses. The renderer
// records draw requests and both eye transforms, never GL or light.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {Clock} from '../../src/core/time.js';
import {nav,map,hash,sha,hz,per,rules} from './listener-walk.mjs';
import {free,setup,museum,base} from './crosshand-game.mjs';
import {stage} from './tambour-visit.mjs';
import {swap} from './tins-route.mjs';
import {endAge} from './daybreak-live.mjs';
import {record,seed,start,dawn} from './matins-input.mjs';
import {links,lock,transform} from './redial-metal.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const span=rules.stage.dawn.doors*hz;
eq([span,hz,per,endAge.dawn,endAge.caught],[210,60,15,390,180]);
const copy=x=>JSON.parse(JSON.stringify(x));
export async function lab(){
  // stage has already verified and loaded both GLBs for the hands.
  // load() from R773 expects a cold hand cache. Instead bind the same
  // 36 route assets to this stage and verify the whole ordered list.
  const f=await stage(),{api}=f.lib;
  const {office,lobby,hall,corridor,workshop,armour,sculpture}=JSON.parse(read('data/rooms.json'));
  const rooms={office,lobby,hall,corridor,workshop,armour,sculpture};
  const items=Object.fromEntries(Object.entries(JSON.parse(read('data/props.json')))
    .filter(([k,p])=>k==='torch'||p.place.some(v=>Object.hasOwn(rooms,v.room))));
  const assets=[...Object.values(rooms),...Object.values(items)],files=new Map(assets.map(p=>[base+p.file,p]));
  eq([files.size,hash(assets.map(p=>[p.file,p.sha256]))],[36,'30c2f53d1c4f34fee73d0c01e7690b048f6711338d39a9a6472a57d86628b9f8']);
  assert(files.delete(base+items.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const proto=T.TextureLoader.prototype,old=proto.loadAsync;
  const host=setup({fetch:async req=>{
    const p=files.get(req.url);assert(p&&files.delete(req.url));
    const b=read('public/'+p.file);eq([b.length,sha(b)],[p.bytes,p.sha256]);return new Response(b);
  },ProgressEvent:class{constructor(type,o){Object.assign(this,o,{type});}}});
  try{
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms(rooms,base,{plain:true,baked:false}),props=await api.loadProps(items,base);
    eq([files.size,props.standIns,room.ids.slice().sort()],[0,[],Object.keys(rooms).sort()]);
    return {...f,pool:{api,room,props}};
  }finally{proto.loadAsync=old;host.restore();}
}
// Read the actual rendered instances, not just the named (empty)
// transform. The camber of the chain matters on the last step.
function metal(scene,elapsed,won){
  const boxes=scene.getObjectByName('night things: boxes'),hook=scene.getObjectByName('front door chain');
  const f=won?T.MathUtils.clamp((elapsed/span-.3)/.4,0,1)**2:0;
  eq([hook.children.length,round(hook.position.y),round(hook.rotation.x)],[0,round(1.15-1.1*f),round(1.3*f)]);
  const m=new T.Matrix4(),col=new T.Color(),heights=[];
  for(const i of links){
    assert(i<boxes.count);
    boxes.getMatrixAt(i,m);m.premultiply(boxes.matrixWorld);boxes.getColorAt(i,col);
    const expected=transform(i,f);
    assert(m.elements.every((v,j)=>Math.abs(v-expected.elements[j])<2e-6),'link '+i+' age '+elapsed);
    eq(col.getHexString(),i===lock?'b08d3c':'9a9aa0');
    heights.push(round(m.elements[13]));
  }
  return [elapsed,round(f),...heights];
}
// End the controller recording at contact. Releasing the sticks and
// holding still through the title cannot start another night. A single
// new trigger edge one second into the title, with NO steps, can.
function tail(last,phase){
  const title=endAge[phase],a=[];
  assert(title);
  for(let i=1;i<=title+hz;i++){
    if(phase==='dawn'&&i>span&&i<title-1&&i%hz)continue;
    if(i>title&&i<title+hz)continue;
    a.push(i);
  }
  a.push(title+hz,title+hz+per);
  const rows=a.map((age,i)=>{
    const row=structuredClone(last);row.n=age-(a[i-1]??0);
    for(const h of [row.left,row.right]){h.buttons.fill(0);h.axes.fill(0);}
    if(i===a.length-2)row.left.buttons[0]=1;
    return row;
  });
  return {ages:a,rows};
}
export const bodyRow=(b,use)=>[b.steps,round(b.x),round(b.z),b.pace,b.phase,b.hidden,b.torch,b.tablet,b.cam,use];
const ruleRow=(b,n,told,sounds)=>copy([b.steps,n.t,n.P.mode,n.P.hidden,n.P.entering,n.P.hop,
  n.C.map(c=>[c.mode,c.node,c.heardAt,c.knowsHide,c.dP,n.posOf(c)]),n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),told,sounds]);
export {ruleRow};
export async function play({lib,device,pool},p,inspect=()=>{},capture){
  const {hand,marks:m}=p,light=hand==='left'?'right':'left';
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),{room,props,api}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const query={mode:'live',tier:'quest',xrlight:light,seed};
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,torch,serial=0,game;
  const rows=hand==='left'?p.rows:p.rows.map(swap),pad=hash(rows);
  try{
    const ink=new WeakMap(),element=document.createElement;
    document.createElement=(...args)=>{
      const el=element(...args),context=el.getContext;
      el.getContext=(...args)=>{
        const ctx=context(...args),stroke=ctx.strokeText;
        ctx.strokeText=(n,...rest)=>{ink.set(el,n);return stroke(n,...rest);};
        return ctx;
      };
      return el;
    };
    game=await museum(lib.makeGame,scene,camera,d,seed);
    const b=game.body.state,tiles=game.tablet.group.getObjectByName('camera tiles').material.map.image;
    const starts=[],screens=[],steps=[],beats=[],second=[],requests=[],pages=[],calls=[],hidden=[],grip=[],events=[];
    const doors=[],verdict=[],ages=[],checks=[],draw=d.render,frameLog=[],signals=[];
    d.render=(g,lens)=>{
      if(lens===game.tablet.lens){
        eq([g===scene,d.xr.enabled,game.tablet.group.visible,!!game.session.night.F.nocam,b.tablet],
          [true,false,false,false,true]);
        const c=map.cams[b.cam],a=c.dir*Math.PI/180;
        eq(lens.position.toArray().map(round),[c.x+.2*Math.cos(a),c.h-.1,c.y+.2*Math.sin(a)].map(round));
        const aim=new T.Vector3(c.x+7*Math.cos(a),map.cam_target,c.y+7*Math.sin(a)).sub(lens.position).normalize();
        assert(lens.getWorldDirection(new T.Vector3()).distanceTo(aim)<1e-6);
        requests.push([b.steps,b.cam+1,game.session.night.t]);
      }
      return draw(g,lens);
    };
    const observed=Object.create(game,{step:{value(){
      const was=game.phase;
      game.step();
      if(was==='night'&&serial===1)steps.push(bodyRow(b,vr.source.last.use));
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((sounds,told,s)=>{
      (serial===1?beats:second).push(ruleRow(b,s.night,told,sounds));
      if(serial===1)for(const e of told)if(e.type!=='aware')events.push([b.steps,e.type,e.job??e.hide??e.who??null]);
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let count=0,prior=0,stop=null,finish=null,lastRow,frames=0;
    async function frame(row,elapsed=0){
      const n=row.n;assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      count+=n;frames++;
      const k=b.steps,phase=game.phase,w=s.way;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views,s.phase],
        [count,count,'VR sticks and hands',light,true,2,phase]);
      if(serial!==1)return;
      if(w.pulses!==prior){
        eq(w.pulses,prior+1);prior++;calls.push([k,w.last.code,w.last.mode]);
      }
      if(phase==='night'){
        if([8041,21016,21991,31936,35025,35026,start,m.pull,m.hidden].includes(k)){
          const j=game.session.night.jobs[2];
          checks.push([k,b.phase,b.hidden,w.pulses,j?.prog??null,j?.fixedAt??null,game.session.night.F.nocam]);
        }
        if([31936,35025,35026,35132,35193,start,m.pull,m.page].includes(k)){
          const j=game.session.night.jobs[2],green=p.press==='full'&&k>35025;
          const lamp=game.things.tellLight().tells.find(x=>x.code==='J11').set;
          eq([j.code,game.session.night.F.nocam,s.fix.pieces.J11.broken,lamp==='#30d060'],
            ['J11',!green,!green,green],'signal at '+k);
          if(!green)assert(['#ff2a1a','#400000'].includes(lamp));
          signals.push([k,j.prog,j.fixedAt,lamp]);
        }
        if(k>=start){
          if(s.hide.on){
            eq([b.phase,s.hide.i,s.hide.at,s.hide.aimed,s.hide.byBand],['hidden',21,[21.2,1.62,39],false,true]);
            hidden.push([k,round(s.veil.dark),w.cur?.mode??null]);
          }
          if([m.miss,m.closed,m.again,m.take,m.half,m.short,m.pull,m.release].includes(k))
            grip.push([k,w.cur?.code??null,w.cur?.held??false,w.cur?.spent??false,round(1000*(w.cur?.d??0)),w.pulses]);
          if(b.tablet){
            const words=game.tablet.words(),eye=s.tablet.eyes,cam=b.cam+1;
            eq([words.camera,ink.get(tiles),words.clock,s.hands.tabletOnHand,eye.length],[cam,String(cam),game.session.clock,true,2]);
            const shown=game.tablet.tiles().filter(q=>q.shown).map(q=>q.number);
            eq([s.tablet.shown,shown],words.noPicture?[-1,[]]:[b.cam,[cam]]);
            eq(game.tablet.cost.drawn,requests.length);
            pages.push([k,words.clock,cam,s.tablet.shown,words.lines[1],words.noPicture,requests.length,eye.map(v=>round(v.worst))]);
          }
        }
      }else if(phase==='caught'){
        const c=game.caught();
        eq([s.catch.steps,c.who,c.black,s.hide.on],[elapsed,'listener',elapsed>=85,false]);
        if(c.black)eq([s.veil.dark,s.catch.aim],[1,null]);
        ages.push([elapsed,round(s.veil.dark),round(s.veil.cut),c.beam]);
      }else if(phase==='dawn'){
        const win=game.nights[0].win;
        const line=elapsed<=span*.35?'':win?'6 AM. The chain drops from the front doors.':
          '6 AM. The doors stay chained: something is still broken.';
        eq([game.screens.text().words,s.words.screenLines,s.hide.on],[line,line?[line]:[],false]);
        doors.push(metal(scene,elapsed,win));
        if(line&&verdict.length===0)verdict.push([elapsed,line]);
      }else{
        eq(phase,'title');
        const report=game.nights[0].line;
        eq([game.screens.text().last,s.words.screenLines[1]],[report,report]);
        verdict.push([elapsed,report]);
      }
      frameLog.push([k,elapsed,phase,round(s.veil.dark),b.phase,s.hide.on,w.pulses,s.tablet.shown,s.words.prompt]);
      if(k>=start)inspect({scene,game,api,cameras,state:s,rig:game.creatures.rigs[2],mode:'wait',
        k,elapsed,phase,hand,torch,row,requests});
    }
    for(const [i,row] of rows.entries()){
      await frame(row);
      if(serial===1&&game.phase!=='night'){
        stop=b.steps;finish=game.phase;lastRow=row;
        assert(i>=2&&stop<=dawn);break;
      }
    }
    assert(lastRow,'recording ended without a verdict');
    const end=tail(lastRow,finish);
    for(const [j,row] of end.rows.entries())await frame(row,end.ages[j]);
    eq([steps.length,beats.length,second.length,game.nights.length],[stop,Math.ceil(stop/per),1,1]);
    eq(starts,[seed,seed+1].map(n=>[n,0,map.start.x,map.start.y]));
    // onScreen delivers the current play title immediately on registration.
    eq(screens,[['title',0],['night',0],[finish,stop],['title',stop],['night',0]]);
    eq([game.phase,b.steps,b.phase,b.hidden,game.session.seed],['night',per,'free',-1,seed+1]);
    metal(scene,0,false);
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,state]);
    eq([hash(rows),hash(p.rows)],[pad,p.commands]);
    capture?.({steps,beats});
    return {hand,stop,finish,frames,pad,tail:hash(end.rows),body:hash(steps),rules:hash(beats),events,
      screens,starts,checks,signals,requests:requests.filter(r=>r[0]>=35000),pages,calls,grip,hidden,doors,
      ages,report:game.nights[0],verdict,log:hash(frameLog),next:hash(second)};
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();game?.things.leaveTo(null);}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand='left',press='full',delay=0,counter=0]=process.argv.slice(2);
  const f=await lab(),p=record(hand,{press,delay:+delay,counter:+counter});
  const r=await play(f,p);
  console.log('Night',JSON.stringify({...r,pages:[r.pages[0],r.pages.at(-1)],hidden:[r.hidden[0],r.hidden.at(-1)],
    doors:[r.doors[0],r.doors[105],r.doors[180]],ages:r.ages.filter(a=>[0,18,84,85].includes(a[0]))}));
  console.log('Measured',hash(r));
}
