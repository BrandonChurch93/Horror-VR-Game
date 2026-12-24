// R667. Check the two pinned versions of the game's own seat, spot, crouch,
// turn, fade and cover logic with the real XR body. Artificial poses and the
// test wall belong ONLY to this unit test; the browser starts from the title.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {makeBody} from '../../src/xr/body.js';
import {makeBody as player} from '../../src/game/body.js';
import {XR as settings} from '../../src/xr/numbers.js';
import {rules,hz,map,hash,world} from './listener-walk.mjs';
import {game,delivery} from './threshold-id.mjs';
import {game as previous} from './stoop-id.mjs';

const eq=assert.deepStrictEqual,near=(x,y)=>assert(Math.abs(x-y)<1e-11,x+' / '+y);
const {nav,sight}=world,free=new Uint8Array(read('data/free.u8'));
const {hides}=player({nav,sight,rules,map,free});
const limit=settings.dark.cut,ticks=limit*hz,eye=rules.hand.eye,height=Math.fround(eye);
const id=f=>createHash('sha1').update('blob '+Buffer.byteLength(f)+'\0').update(f).digest('hex');
// By default the test is reproducible from a clone with full Git history.
// The checkout mode is a separate check on the files sent to the browsers.
const direct=process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url;
const files=direct&&process.argv[2]==='--checkouts';
if(direct)eq(process.argv.slice(2),files?['--checkouts']:[]);
const raw=(n,f)=>{
  const p='src/xr/'+f+'.js';
  return files?read('out/work/trial'+n+'/'+p,'utf8'):
    execFileSync('git',['show',(n===512?previous:game)+':'+p],{encoding:'utf8'});
};
const part=(src,a,b)=>{
  const i=src.indexOf(a),j=src.indexOf(b,i);
  assert(i>=0&&j>i,a);return src.slice(i,j);
};
eq([ticks,hz,hides[17].code,hides[17].eye,Number.isFinite(hides[17].roof)],[18,60,'H18',eye,false]);
eq(hides.map(h=>h.code),map.hides.map(h=>h.code));
function source(n,blob){
  const src=raw(n,'index'),cut=(a,b)=>part(src,a,b);
  eq(id(src),blob);
  for(const f of ['body','hide','numbers'])eq(raw(n,f),read('src/xr/'+f+'.js','utf8'));
  const look=part(raw(n,'hide'),'  const aim = (h)','  // (R494)');
  const init=cut('  let placed =','  const source = makeSource(');
  const seats=cut('  let seatHead =','  const settings = makeSettings(');
  const spot=cut('  const eyeOf =','  function frame(dt)');
  const step=cut("        if (was === 'night') { body.after","        const now = G.phase;");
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
    return ({code='H18',phase='free',ph='night',who='statue',x=0,y=height0,yaw=0,pitch=0,
             seated,crouch=false,turn=true,global=true,axis=0,snaps=0,roof,other=false,dt=1/hz0,full=0})=>{
      const was=G.phase,w={black:full},at=hides.findIndex(h=>h.code===code);
      const heightBefore=b.lift,offsetBefore=b.seat;
      turns.length=0;
      body.setHead(x,y,0,yaw,pitch);
      XR.hide.turn=turn;live.stage.hide.turn=global;
      if(seated!==undefined){XR.seat.mode=seated?'seated':'standing';takeSeat();cutNow();}
      if(other)cutNow();
      if(roof!==undefined)test.roofs[at]=roof;
      Object.assign(wish,{turn:axis,snaps,crouch});
      if(was==='night')body.ask(wish,gb.state);
      gb.state.phase=phase;gb.state.hidden=phase==='free'?-1:at;
      G.phase=ph;G.who=who;
      ${step}
      ${fade}
      ${veil}
      if((b.lift!==heightBefore||b.seat!==offsetBefore)&&black!==1)throw Error('uncovered height');
      return {black,cut,cuts:n.cuts,liftsSeen:n.liftsSeen,seatsSeen:n.seatsSeen,
        turns:turns.slice(),seat:b.seat,low:b.low,eye:b.eye,hideEye:b.hideEye,lift:b.lift,
        lean:b.lean,rise:b.rise,dark:b.dark,head:{...b.head},look:b.look,rig:body.rig(.5)};
    };`.replace('height0',String(height)).replace('hz0',String(hz)));
}
const before=source(512,'2cbe8f3a89e48d0630c29e1603ed669375669dd4');
const trial=source(514,delivery.blobs[0]);
function fresh(factory){
  const grid={NX:40,NY:40,res:.1},space=new Uint8Array(1600).fill(1);
  for(let row=0;row<40;row++)space[row*40+24]=0;
  const body=makeBody({free:space,sight:null,grid,speeds:rules.player,share:rules.hand.crouch/eye});
  body.setHead(0,height,0,0,0);body.place(2,2,0);
  return factory(hides,body,structuredClone(settings),structuredClone(rules));
}
export function matrix(){
  const enter={phase:'entering'},hit={...enter,ph:'caught'},rows=[];
  let samples=0,different=0,turns=0,seen=0;
  function trace(name,inputs,change=false){
    const a=fresh(before),b=fresh(trial),out=[];
    for(const q of inputs){
      const x=a(q),y=b(q);samples++;
      eq([x.liftsSeen,y.liftsSeen,x.seatsSeen,y.seatsSeen],[0,0,0,0],name);
      eq([x.turns,x.head,x.look,x.rig.yaw,x.rig.x,x.rig.z,x.seat,x.lean,x.cuts],
         [y.turns,y.head,y.look,y.rig.yaw,y.rig.x,y.rig.z,y.seat,y.lean,y.cuts],name);
      if(!change||q.ph!=='caught')eq(x,y,name);
      else{
        eq([y.hideEye,y.lift,y.turns],[null,0,[]],name);
        eq(y.black,Math.max(y.dark,y.cut,q.full??0),name);
        if(hash(x)!==hash(y))different++;
      }
      turns+=y.turns.length;seen+=y.liftsSeen+y.seatsSeen;
      out.push({q,x,y});
    }
    rows.push([name,hash(out)]);
    return out;
  }
  for(const {code} of hides){
    for(const turn of [true,false])for(const global of [true,false]){
      const q={code,turn,global},inside={...q,phase:'hidden'};
      const t=trace('turn '+[code,turn,global],[q,{...q,...enter},{...q,...enter},inside,inside,
        {...q,phase:'exiting'},q,{...q,dt:limit},inside]);
      eq(t.map(v=>v.y.turns),t.map((v,i)=>turn&&global&&(i===3||i===8)?[code]:[]));
      eq([t[1].y.black,t[2].y.black,t[5].y.black,t[7].y.black,t[8].y.black],[1,1,1,0,1]);
      near(t[3].y.cut,1-1/ticks);
      if(code==='H18'&&turn&&global)near(Math.abs(t[3].y.look),Math.PI);
    }
    for(const phase of ['entering','hidden','exiting'])for(const who of ['statue','lamp','listener']){
      const q={code,phase},caught={...q,ph:'caught',who};
      // A lift has already been accepted here. It cannot be cancelled,
      // not even if the entire difference is only float round-off.
      const z=trace('existing '+[code,phase,who],[{},q,caught,{...caught,dt:0},{...caught,dt:limit},{...caught,full:1}]);
      if(phase!=='exiting')eq([z[2].y.lift,z[2].y.hideEye],[z[1].y.lift,z[1].y.hideEye]);
      if(phase==='entering'&&['H21','H4'].includes(code)){
        // Isolate each earlier entry correction without a simultaneous
        // height cut. An unrelated cut must nevertheless keep fading.
        for(const other of [true,false]){
          const line=trace('rail/sheets '+[code,who,other],[{y:eye},{...q,y:eye},{...caught,y:eye,other}]);
          const clears=code==='H21'||who==='listener';
          near(line[2].y.cut,!other&&clears?0:1-1/ticks);
        }
      }
      if(code!=='H18'||phase!=='entering')trace('direct '+[code,phase,who],[{},caught,caught]);
    }
  }
  // Seated calibration, physical and stick crouch, head tilt, free turns,
  // a still lean and crossing the test wall. The unchanged, outside body
  // supplies a third comparison independent of either spot branch.
  for(const y of [height,eye,1.15,1.87])for(const seated of [false,true])for(const crouch of [false,true])
  for(const x of [0,.13,.52]){
    const q={x,y,crouch,yaw:.37,pitch:-.2};
    const prep=[{...q,seated},...Array.from({length:ticks+2},()=>q)];
    const tail=Array.from({length:23},(_,i)=>({...q,...hit,axis:i===7?.4:0,snaps:i===10?1:0}));
    const a=trace('pose '+[y,seated,crouch,x],[...prep,...tail],true);
    const plain=fresh(before);for(const r of prep)plain(r);
    for(const [i,r] of tail.entries()){
      const {y:v}=a[prep.length+i],ref=plain({...r,phase:'free'});
      eq([v.eye,v.seat,v.low,v.rig,v.head,v.look],[ref.eye,ref.seat,ref.low,ref.rig,ref.head,ref.look]);
      eq(v.cut,0);
      if(x===0)eq(v.black,0);
      if(x>.4&&i>=hz*settings.dark.time)eq(v.black,1);
    }
    const first=a[prep.length];
    eq(first.x.lift,eye-y);eq(first.y.eye,a[prep.length-1].y.eye);
    if(eye!==y)eq(first.x.black,1);
  }
  for(const dt of [0,1/120,1/90,1/72,1/hz,.15,limit,.5])for(const full of [0,.6,1]){
    const q={...hit,dt,full};
    const z=trace('separate '+[dt,full],[{},{...q,other:true},q,{...q,seated:true,y:1.2}],true);
    near(z[1].y.cut,Math.max(0,1-dt/limit));near(z[2].y.cut,Math.max(0,1-2*dt/limit));
    eq(z[3].y.black,1);
  }
  for(const recent of ['H21','H4','H18'])for(let age=1;age<=ticks+2;age++){
    const init=recent==='H18'?{seated:true,y:1.2}:{...enter,code:recent,y:eye};
    const steps=[init,...Array.from({length:age-1},()=>({y:eye})),{...hit,y:eye}];
    if(age===1&&recent!=='H18')continue; // the previous spot's lift is still held
    const row=trace('previous '+[recent,age],steps,true).at(-1);
    near(row.y.cut,Math.max(0,1-age/ticks));
  }
  const roof=eye+settings.hide.clear+.08;
  const a=trace('finite roof',[{},{...hit,roof},{...hit,y:height+.09}]);
  eq([a[1].y.hideEye,a[1].y.black,a[2].y.dark],[eye,1,1]);
  // The condition is about the interrupted movement, not the attacker.
  // These are synthetic catches, not extra routes through the museum.
  for(const who of ['statue','lamp','listener']){
    const q={...hit,who};
    const t=trace('attacker '+who,[{},q,{...q,full:1}],true);
    eq(t.map(r=>[r.x.black,r.y.black]),[[0,0],[1,0],[1,1]]);
    const guarded=trace('roof '+who,[{},{...q,roof},{...q,y:height+.09}]);
    eq(guarded.map(r=>r.y.black),[0,1,1]);
  }
  const wall=trace('lean just inside',[{x:.35},{...hit,x:.35}],true);
  assert(wall.at(-1).y.dark>0);eq(wall.at(-1).y.black,wall.at(-1).y.dark);
  assert(different>0&&turns>0);eq(seen,0);
  const result={traces:rows.length,samples,different,turns,uncovered:seen,signature:hash(rows)};
  console.log('Threshold safety',JSON.stringify(result));return result;
}
if(direct)matrix();
