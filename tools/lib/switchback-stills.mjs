// R692. Only moving stereo frames, paired without cropping, swapping,
// relighting or compositing the scene. The right column is rules time.
// node tools/lib/switchback-stills.mjs write|read [recording] [output]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {open} from './switchback-run.mjs';
import {compose} from './bellwire-stills.mjs';
import {windows,green,look,last} from './switchback-route.mjs';
import {signal} from './switchback-eyes.mjs';
import {take} from './switchback-play.mjs';
const eq=assert.deepStrictEqual;
export const spec=[
  [1438,'Strafing across the Great Hall and taking the Staff room handset in emulated VR',[
    ['strafe',16913,0,'Great Hall  /  Running sideways past the mammoth','281.75 s'],
    ['strafe',17348,0,'Staff room  /  Sidestep around the table','289 s'],
    ['strafe',take,0,'Left glove  /  Taking the handset','292.75 s']]],
  [1439,'Last red signal, green light and clear phone alert in emulated VR',[
    ['strafe',green-1,0,'One quarter second left  /  Red signal','296.5 s'],
    ['strafe',green,0,'All four seconds credited  /  Green signal','296.75 s'],
    ['strafe',17911,0,'Camera 1  /  No repairs outstanding','298.5 s']]],
  [1440,'Turning from the phone and the Lamplighter stand-in catching the guard in emulated VR',[
    ['look',17911,0,'Turn left  /  Camera 1 still up','298.5 s'],
    ['look',last-1,0,'Tablet down  /  Last view before contact','298.75 s'],
    ['look',last,42,'Lamplighter stand-in  /  Caught after the repair','299 s']]]
];
function verify({id,step,age,lcd,warm,s,r,b}){
  if(step===16913||step===17348){
    eq([r.player.room,r.game.phase,r.game.pace,r.controls.left.axes[2]],
      [step===16913?'hall':'staff','free','run',step===16913?1:-1]);
  }
  if([take,green-1,green].includes(step)){
    const done=step===green;
    eq([r.phone.held,r.phone.real,r.phone.body,r.alerts[1].worked,r.alerts[1].fixedAt],
      [true,true,'phone_handset@J2',step===take?0:done?4:3.75,done?296.75:-1]);
    signal({s,r,b});
  }
  if(step>=look){
    eq([r.alerts[1].worked,r.alerts[1].fixedAt,r.phone.held,r.player.room],[4,296.75,false,'staff']);
    eq(lcd,step===17911);
    if(lcd)eq(s.draw.strip[1],'Nothing broken right now.');
    if(!warm)eq([r.actors[1].mode,r.actors[1].sees],['chase',true]);
    if(lcd)eq(r.controls.right.axes[2],id==='look'?-1:0);
  }
  if(warm)eq([r.catch.who,r.result.caughtBy,r.result.faultsAtEnd,r.result.jobsFixed,age],
    [1,'lamp',[],2,42]);
}
export async function plates(op,recording,dest='out/work/proof449'){
  return compose(op,recording,dest,open,spec,windows,verify);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,recording,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,recording,dest);
}
