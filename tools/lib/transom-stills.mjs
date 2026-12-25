// R695. The frames are the moving game at native scale. Captions go
// outside the eyes. No stopped draw, object removal or exposure change.
// node tools/lib/transom-stills.mjs write|read [capture prefix] [out]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {compose} from './bellwire-stills.mjs';
import {open} from './transom-run.mjs';
import {visits} from './transom-live.mjs';
import {order,route,contact,out} from './transom-route.mjs';
import {fault} from './wick-exit.mjs';
import {per,hz} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const windows=Object.fromEntries(order.map(k=>[k,route(k).windows]));
windows.level=windows.run=windows.wait;
const row=(id,k,words,age=0)=>[id,k,age,words,Math.floor((k-1)/per)*per/hz+' s'];
export const spec=[
  [1446,'Two tablet checks and a Lamplighter catch inside the Staff locker in emulated VR',[
    row('early',19861,'Checked at 330 s  /  No faults listed'),
    row('early',contact,'Lamplighter stand-in  /  Caught inside',42),
    row('wait',20161,'Second run  /  Waited until 335 s to check')]],
  [1447,'Paintings window alert and a left-handed push out of the Staff locker in emulated VR',[
    row('wait',30451,'Next alert  /  Window in Paintings'),
    row('wait',30477,'Left glove  /  A 151 mm push opens the locker'),
    row('wait',out,'Back in the Staff room after the fade')]],
  [1448,'Sprint through Antiquities and the third repair at the Paintings window in emulated VR',[
    row('level',31081,'Running through Antiquities'),
    row('level',31530,'Paintings  /  Closing the window by hand'),
    row('level',31681,'Wrist turn  /  Third repair complete')]]
];
function verify({id,step,age,lcd,warm,s,r}){
  if(id==='level'){
    const walk=step===31081,done=step===31681;
    if(!walk)eq(r.controls.head.slice(3),[0,0,0,1]);
    eq([r.player.room,r.game.phase,r.game.pace,r.game.torch,r.game.hidden,lcd,warm,age],
      [walk?'antiq':'paintings','free',walk?'run':'still',false,-1,false,false,0]);
    eq(r.alerts.map(a=>[a.code,a.fixedAt]),[['J6',111.75],['J2',296.75],['J8',done?528:-1]]);
    eq(r.alerts[2].worked,walk?0:done?3:.75);
    eq(r.windowPart.parts.map(t=>t.held),[!walk&&!done,done]);
    eq(r.windowSignal.set==='#30d060',done);
    if(done)eq(r.windowPart.parts.map(t=>t.value),[0,0]);
    return;
  }
  const first=id==='early',last=step===out;
  eq([r.player.room,r.game.phase,r.game.hidden,r.game.torch,r.alerts[1].fixedAt],
    ['staff',last?'free':'hidden',last?-1:5,false,296.75]);
  eq([warm,age,lcd],[first&&step===contact,warm?42:0,[19861,20161,30451].includes(step)]);
  if(step>=fault)eq([r.alerts[2].code,r.alerts[2].fixedAt,r.alerts[2].worked],['J8',-1,0]);
  else eq(r.alerts.length,2);
  if(lcd)eq(s.draw.strip[1],step>=fault?'Broken: Window (Paintings)':'Nothing broken right now.');
  if(step===contact)eq([r.phase,r.result?.caughtBy??null],[first?'caught':'night',first?'lamp':null]);
  if(warm)eq([r.catch.who,r.result.jobsFixed,r.result.faultsAtEnd],[1,2,[]]);
  if([30473,30477].includes(step)){
    const push=step===30477;
    eq([r.controls.left.buttons[1],r.cur.code,r.cur.held,r.cur.spent,r.intent.use,r.pulses],
      [1,'H6',true,push,push,push?6:5]);
    assert(push?r.cur.d===.15:r.cur.d<.000001);
  }
  if(last)eq([r.veil.cut,r.phase,r.pulses,r.result],[0,'night',6,null]);
}
async function load(prefix='out/work/transom542'){
  const result={},store={};
  for(const k of [...visits,'level']){
    const {store:index,...visit}=await open(k,prefix+'-'+k);
    result[k]=visit;store[k]=index;
  }
  return {result,store};
}
export async function plates(op,prefix,dest='out/work/proof452'){
  return compose(op,prefix,dest,load,spec,windows,verify);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,prefix,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,prefix,dest);
}
