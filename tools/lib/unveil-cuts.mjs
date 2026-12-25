// R701. Exercise the real per-step observer and per-picture XR fade in
// both committed sources. Game transitions below are scripted unit inputs,
// never edits to the full browser nights. Run: node tools/lib/unveil-cuts.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {makeBody} from '../../src/xr/body.js';
import {makeBody as player} from '../../src/game/body.js';
import {XR as settings} from '../../src/xr/numbers.js';
import {rules,hz,map,hash,world} from './listener-walk.mjs';
import {game,delivery} from './unveil-build.mjs';
import {delivery as original} from './aperture-build.mjs';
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
  const src=raw(n,'index'),cut=(a,b)=>part(src,a,b);
  eq(id(src),blob);
  for(const f of ['body','hide','numbers'])eq(raw(n,f),read('src/xr/'+f+'.js','utf8'));
  const look=part(raw(n,'hide'),'  const aim = (h)','  // (R494)');
  const init=cut('  let placed =','  const source = makeSource(');
  const seats=cut('  let seatHead =','  const settings = makeSettings(');
  const spot=cut('  const eyeOf =','  function frame(dt)');
  const bodyStep=cut(n===game?'      let galleryContact =':'      const step1 =','      if (fed >= 0) { for');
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
    return ({code='H19',phase='free',ph='night',who='statue',x=0,y=height0,yaw=0,pitch=0,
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
        lean:b.lean,rise:b.rise,dark:b.dark,head:{...b.head},look:b.look,rig:body.rig(.5)};
    };`.replace('height0',String(height)).replace('hz0',String(hz)));
}
const before=source(delivery.records,original.blobs[0]);
const trial=source(game,delivery.blobs[0]);
function fresh(factory){
  const grid={NX:40,NY:40,res:.1},space=new Uint8Array(1600).fill(1);
  for(let row=0;row<40;row++)space[row*40+24]=0;
  const body=makeBody({free:space,sight:null,grid,speeds:rules.player,share:rules.hand.crouch/eye});
  body.setHead(0,height,0,0,0);body.place(2,2,0);
  return factory(hides,body,structuredClone(settings),structuredClone(rules));
}

const traces=[],seen=new Set();
let frames=0,changed=0,masked=0,lifts=0,seats=0;
const exiting={phase:'exiting'},inside={phase:'hidden'},free={phase:'free'};
const contact={...free,ph:'caught',who:'statue'};
function check(name,sequence,start=Infinity){
  assert(!seen.has(name),name);seen.add(name);
  const a=fresh(before),b=fresh(trial),rows=[];
  for(const [i,q] of sequence.entries()){
    const old=a(q),now=b(q),label=name+' display '+i;
    if(i<start)eq(now,old,label);
    const {black,cut,...other}=now,{black:black0,cut:cut0,...prior}=old;
    eq(other,prior,label);
    eq(black,Math.max(now.dark,cut,q.full??0),label);
    eq([now.liftsSeen,now.seatsSeen],[0,0],label);
    if(now.ph==='night'&&now.phase==='exiting'){eq(black,1,label);masked++;}
    if(black!==black0||cut!==cut0){
      eq([now.ph,now.phase],['caught','free'],label);
      assert(black<=black0&&cut<cut0,label);changed++;
    }
    if(i){
      const prev=rows[i-1].now;
      if(now.lift!==prev.lift){eq(black,1);lifts++;}
      if(now.seat!==prev.seat){eq(black,1);seats++;}
    }
    frames++;rows.push({old,now});
  }
  traces.push([name,hash(rows)]);return rows;
}
const wait=n=>Array.from({length:n},()=>exiting);
for(const {code} of hides){
  const named=q=>({...q,code});
  const exit=wait(ticks+1).map(named);
  const first=check('exit '+code,[...exit,free,...Array(ticks).fill(free)]);
  near(first.at(-ticks-1).now.cut,1-1/ticks);
  near(first.at(-1).now.cut,0);
  for(const who of ['statue','listener','lamp']){
    const hit={...contact,who,code},target=code==='H19'&&who==='statue';
    const r=check('first '+code+who,[...exit,hit,hit,{...hit,full:1}],target?exit.length:Infinity);
    near(r.at(-3).now.cut,target?0:1-1/ticks);
    near(r.at(-2).now.cut,target?0:1-2/ticks);eq(r.at(-1).now.black,1);
    check('late '+code+who,[...exit,free,hit,hit]);
    check('late within one picture '+code+who,[...exit,{batch:[free,hit]},hit]);
    for(const phase of ['entering','hidden','exiting']){
      const q={phase,code},hit={...q,ph:'caught',who};
      check('other '+code+who+phase,[free,q,hit,hit,{...hit,dt:limit},{...hit,full:1}]);
    }
  }
}
// Contact can be first, middle or last in the display's batch. Neither
// an idle catch frame nor a zero-step redraw may undo the release.
for(const prior of [0,1,3])for(const after of [0,1,3,8]){
  const batch=[...wait(prior),contact,...Array(after).fill(contact)];
  const rows=check('batch '+[prior,after],[exiting,{batch,dt:batch.length/hz},
    {batch:[],dt:0},{...contact,full:1}],1);
  near(rows[1].now.cut,0);eq(rows[1].now,rows[2].now);eq(rows[3].now.black,1);
}
// Other cuts, including the original H4 and H21 entry transitions,
// must retain every remaining fraction when the gallery catch arrives.
for(const start of [{other:true},{code:'H4',phase:'entering',y:eye},
    {code:'H21',phase:'entering',y:eye},{seated:true,y:1.2}]){
  for(let age=1;age<=ticks+2;age++){
    const seq=[{...start,y:start.y??eye},...wait(age),contact];
    const r=check('recent '+JSON.stringify([start,age]),seq,seq.length-1);
    const steps=age+(r[0].now.lift!==r[1].now.lift?0:1+Number(!!start.other));
    near(r.at(-1).now.cut,Math.max(0,1-steps/ticks));
  }
}
for(const dt of [0,1/120,1/90,1/72,1/hz,.15,limit,.5])for(const full of [0,.6,1]){
  const q={...contact,dt,full};
  const row=check('overlap '+[dt,full],[exiting,{...q,other:true},q],1);
  near(row[1].now.cut,Math.max(0,1-dt/limit));
  near(row[2].now.cut,Math.max(0,1-2*dt/limit));
  near(row[2].now.black,Math.max(row[2].now.cut,full));
}
for(const x of [0,.35,.52])for(const y of [height,eye,1.2,1.86])for(const crouch of [true,false]){
  const profile={x,y,crouch},q={...contact,...profile};
  const prep=[free,inside,...wait(ticks+2)].map(p=>({...p,...profile}));
  const rows=check('guard '+[x,y,crouch],[...prep,q,{...q,axis:.4},{...q,snaps:1},{...q,full:1}],prep.length);
  const first=rows[prep.length].now;
  eq(first.black,first.dark);eq(first.cut,0);eq(rows.at(-1).now.black,1);
  if(x===0)eq(first.black,0);
  if(x>.4)eq(first.black,1);
  const seat=check('seat '+[x,y,crouch],[...prep,{...q,seated:true},q],prep.length);
  if(y<eye)eq(seat[prep.length].now.black,1);
}
// A lift just released at exit and an instantaneous change of seat are
// still protected. A previous unrelated view cut can also outlive them.
const lift=check('recent lift',[{...inside,y:1.18},exiting,contact],2);
near(lift[2].now.cut,1-1/ticks);
const guarded=check('exit and lift in same picture',[{...inside,y:1.18},{batch:[exiting,contact]}],1);
eq([guarded[1].now.black,guarded[1].now.cut],[1,1]);
assert(changed&&lifts&&seats&&masked);
console.log('Coverage',JSON.stringify({hides:hides.length,traces:traces.length,frames,changed,masked,lifts,seats,hash:hash(traces)}));
