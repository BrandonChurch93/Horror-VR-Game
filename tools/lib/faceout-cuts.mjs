// R704. Exercise the real per-step observer and per-picture XR fade in
// the baseline and reconstructed trial. Game transitions below are scripted unit inputs,
// never edits to the full browser nights. Run: node tools/lib/faceout-cuts.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {makeBody} from '../../src/xr/body.js';
import {makeBody as player} from '../../src/game/body.js';
import {XR as settings} from '../../src/xr/numbers.js';
import {rules,hz,map,hash,world} from './listener-walk.mjs';
import {delivery} from './faceout-build.mjs';
import {fixture} from './faceout-source.mjs';
import {delivery as original} from './unveil-build.mjs';
const eq=assert.deepStrictEqual,near=(x,y)=>assert(Math.abs(x-y)<1e-11,x+' / '+y);
const {nav,sight}=world,gridMask=new Uint8Array(read('data/free.u8'));
const {hides}=player({nav,sight,rules,map,free:gridMask});
const limit=settings.dark.cut,ticks=limit*hz,eye=rules.hand.eye,height=Math.fround(eye);
const id=f=>createHash('sha1').update('blob '+Buffer.byteLength(f)+'\0').update(f).digest('hex');
const raw=(rev,f)=>execFileSync('git',['show',rev+':src/xr/'+f+'.js'],{encoding:'utf8'});
const part=(src,a,b)=>{
  const i=src.indexOf(a),j=src.indexOf(b,i);
  assert(i>=0&&j>i,a);return src.slice(i,j);
};
eq([ticks,hz,hides.length,hides[18].code],[18,60,23,'H19']);
eq(hides.map(h=>h.code),map.hides.map(h=>h.code));
function source(n,blob){
  const src=n?raw(n,'index'):fixture()['xr/index'],cut=(a,b)=>part(src,a,b);
  eq(id(src),blob);
  for(const f of ['body','hide','numbers'])eq(raw(delivery.records,f),read('src/xr/'+f+'.js','utf8'));
  const look=part(raw(delivery.records,'hide'),'  const aim = (h)','  // (R494)');
  const init=cut('  let placed =','  const source = makeSource(');
  const seats=cut('  let seatHead =','  const settings = makeSettings(');
  const spot=cut('  const eyeOf =','  function frame(dt)');
  const bodyStep=cut('      let galleryContact =','      if (fed >= 0) { for');
  const fade=cut('      const hiding = ph','      const r = body.rig(clock.alpha)');
  const veil=cut('      const black = Math.max(b.dark','      veil.frame(');
  // Reset the function's closure AND the physical body for each independent
  // trace. Carry every piece of state between the displays of a trace.
  return new Function('hides','body','XR','live',`
    "use strict";
    const n={cuts:0,lifts:0,liftsSeen:0,seats:0,seatsSeen:0,nightSteps:0};
    const gb={state:{x:2,z:2,yaw:0,pitch:0,phase:'free',hidden:-1},hides};
    const test={eyes:{},roofs:{}},wish={pace:'still',snaps:0,turn:0,use:true,crouch:false};
    const b=body.state,G={phase:'night',caught:()=>G.who?{who:G.who}:null};
    ${look}
    const turns=[],hide={lookOut:h=>{turns.push(h.code);return lookOut(h);}};
    ${init}
    ${seats}
    ${spot}
    const hands={rest(){}},handFloor=()=>0,source={last:null};
    n.steps=n.titleSteps=n.caughtSteps=n.beamUnder=0;
    return ({code='H22',phase='free',ph='night',who='statue',x=0,y=height0,yaw=0,pitch=0,
             seated,crouch=false,turn=true,global=true,axis=0,snaps=0,roof,other=false,dt=1/hz0,full=0,
             batch=[{phase,ph,who,code}]})=>{
      const w={black:full},at=hides.findIndex(h=>h.code===code);
      const heightBefore=b.lift,offsetBefore=b.seat;
      turns.length=0;
      body.setHead(x,y,0,yaw,pitch);
      XR.hide.turn=turn;live.stage.hide.turn=global;
      if(seated!==undefined){XR.seat.mode=seated?'seated':'standing';takeSeat();cutNow();}
      if(other)cutNow();
      if(roof!==undefined)test.roofs[at]=roof;
      Object.assign(wish,{turn:axis,snaps,crouch});
      ${bodyStep}
      for(const change of batch){
        G.step=()=>{
          gb.state.phase=change.phase;
          gb.state.hidden=change.phase==='free'?-1:hides.findIndex(h=>h.code===(change.code??code));
          G.phase=change.ph??'night';G.who=change.who??who;
        };
        if(G.phase==='night')body.ask(wish,gb.state);
        step1();
      }
      ph=G.phase;
      ${fade}
      ${veil}
      if((b.lift!==heightBefore||b.seat!==offsetBefore)&&black!==1)throw Error('uncovered height');
      return {ph,phase:gb.state.phase,black,cut,cuts:n.cuts,liftsSeen:n.liftsSeen,seatsSeen:n.seatsSeen,
        turns:turns.slice(),seat:b.seat,low:b.low,eye:b.eye,hideEye:b.hideEye,lift:b.lift,
        lean:b.lean,rise:b.rise,dark:b.dark,hx:b.hx,hz:b.hz,turned:b.turned,head:{...b.head},look:b.look,rig:body.rig(.5)};
    };`.replace('height0',String(height)).replace('hz0',String(hz)));
}
const before=source(delivery.records,original.blobs[0]);
const trial=source(null,delivery.blobs[0]);
function fresh(factory){
  const grid={NX:40,NY:40,res:.1},space=new Uint8Array(1600).fill(1);
  for(let row=0;row<40;row++)space[row*40+24]=0;
  const body=makeBody({free:space,sight:null,grid,speeds:rules.player,share:rules.hand.crouch/eye});
  body.setHead(0,height,0,0,0);body.place(2,2,0);
  return factory(hides,body,structuredClone(settings),structuredClone(rules));
}

// For any negative case demand field-for-field equality, including
// the old turn, other partial fades, both sticks and headset pivots.
const tracks=new Map();
let displays=0,turns=0,disabled=0;
const enter={phase:'entering'},inside={phase:'hidden'},free={phase:'free'},exit={phase:'exiting'};
const hit={...inside,ph:'caught',who:'statue'};
const look=v=>Math.atan2(Math.sin(v),Math.cos(v));
function test(name,seq,at=-1){
  assert(!tracks.has(name),name);
  const a=fresh(before),b=fresh(trial),log=[];
  for(const [i,q] of seq.entries()){
    const old=a(q),now=b(q),where=name+' display '+i;
    displays++;
    if(at===-1||i<at)eq(now,old,where);
    eq(now.black,Math.max(now.dark,now.cut,q.full??0),where);
    eq([now.liftsSeen,now.seatsSeen],[0,0]);
    if(i===at){
      eq([log[i-1].black,log[i-1].cut,log[i-1].phase],[1,1,'entering']);
      eq([old.turns,now.turns,now.ph,now.phase],[[],['H22'],'caught','hidden'],where);
      near(look(now.look),0);
      // A body.face call is not a head turn, stick turn or step.
      for(const k of ['head','turned','seat','rise','eye','lift','hideEye','low','cut','black','dark','cuts'])
        eq(now[k],old[k],where+' '+k);
      near(old.hx,now.hx);near(old.hz,now.hz);
      near(now.rig.yaw+now.head.yaw,now.look);
      turns++;
    }else if(at>=0&&i>at)eq(now.turns,[],where+' duplicate turn');
    log.push(now);
  }
  tracks.set(name,hash(log));
  return log;
}
eq([hides[21].code,settings.hide.turn,rules.stage.hide.turn],['H22',true,true]);
for(const {code} of hides){
  const at=q=>({...q,code,yaw:Math.PI});
  const normal=test('hide '+code,[free,enter,enter,inside,inside,exit,free].map(at));
  eq(normal[3].turns,[code]);
  for(const who of ['statue','lamp','listener']){
    const label=code+' '+who;
    const catchAt=phase=>at({...phase,ph:'caught',who}),c=catchAt(inside);
    const first=code==='H22'&&who==='statue';
    const seq=[at(free),at(enter),c,c,{...c,full:1}];
    const rows=test('finish '+label,seq,first?2:-1);
    if(first){
      near(rows[2].look,normal[3].look);eq(rows[2].rig,normal[3].rig);
      near(rows[2].cut,1-1/ticks);eq(rows.at(-1).black,1);
    }
    for(const [kind,steps] of [
      ['during entry',[at(enter),catchAt(enter)]],
      ['after entry',[at(enter),at(inside),c]],
      ['later step in batch',[at(enter),at({batch:[at(inside),c]})]],
      ['no previous blackout',[at(free),at({batch:[at(enter),c]})]],
      ['already inside',[at(inside),c,c]],['on exit',[at(inside),at(exit),catchAt(free)]],
      ['in the open',[at(free),catchAt(free)]],
      ['dawn',[at(enter),at({...inside,ph:'dawn'})]]])
      test(kind+' '+label,steps);
    for(const [turn,global] of [[false,true],[true,false],[false,false]]){
      const off=seq.map(q=>({...q,turn,global}));
      eq(test('off '+label+turn+global,[...off,c])[2].turns,[]);disabled++;
      eq(test('off regular '+label+turn+global,[off[1],{...at(inside),turn,global}])[1].turns,[]);
    }
  }
}
// A catch in any position of a batched display; releasing the captured
// grip, an extra redraw and later head motion must not re-aim the rig.
for(const previous of [0,1,3])for(const later of [0,1,5]){
  const batch=[...Array(previous).fill(enter),hit,...Array(later).fill(hit)];
  const t=test('batch '+previous+' '+later,[{...enter,yaw:-2},{batch,yaw:-2,dt:batch.length/hz},
    {batch:[],dt:0,yaw:-2},{...hit,yaw:-1.7,pitch:.2},{...hit,yaw:-1.7,pitch:.2,axis:.5}],1);
  near(t[1].cut,1-batch.length/ticks);near(look(t[2].look),0);
  near(look(t[3].look),.3);near(t[3].head.pitch,.2);assert(t[4].look<t[3].look);
}
for(const x of [-.18,0,.16])for(const y of [1.2,eye,1.86])for(const yaw of [-2.8,0,1.7])
for(const posture of [{seated:true},{seated:false},{crouch:true}]){
  const profile={x,y,yaw,pitch:-.19,...posture};
  const t=test('head '+JSON.stringify(profile),[{...enter,...profile},{...hit,x,y,yaw,pitch:-.19},
    {...hit,x,y,yaw:yaw+.2,pitch:.15,full:1}],1);
  near(look(t[2].look),.2);eq(t[2].black,1);
}
for(const dt of [0,1/120,1/90,1/72,1/hz,.15,limit,.5])for(const full of [0,.6,1]){
  const t=test('timing '+[dt,full],[enter,{...hit,dt,full},{...hit,dt,full}],1);
  near(t[1].cut,Math.max(0,1-dt/limit));near(t[2].cut,Math.max(0,1-2*dt/limit));
}
const trace=test('all fades',[enter,...Array(ticks+1).fill(hit),{...hit,full:1}],1);
for(let i=1;i<trace.length;i++)near(trace[i].cut,Math.max(0,1-i/ticks));
eq(trace.at(-1).black,1);
console.log('Turn cases',JSON.stringify({hides:hides.length,traces:tracks.size,displays,disabled,turns,hash:hash([...tracks])}));
