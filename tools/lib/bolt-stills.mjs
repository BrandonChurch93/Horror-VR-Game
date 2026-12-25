// R693. Keep the two eyes together, at their original scale. Never
// substitute the comparison without the locker lining for the live view.
// node tools/lib/bolt-stills.mjs write|read [recording] [output]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {compose} from './bellwire-stills.mjs';
import {open} from './bolt-run.mjs';
import {order,route,cut} from './bolt-route.mjs';
import {aperture,hinge} from './bolt-eyes.mjs';
const eq=assert.deepStrictEqual;
const tapes=Object.fromEntries(order.map(k=>[k,route(k)]));
const windows=Object.fromEntries(order.map(k=>[k,tapes[k].windows]));
const stamp=k=>Math.floor((k-1)/15)/4+' s';
const run=(k,words)=>['dash',k,0,words,stamp(k)];
const late=(k,words,age=0)=>['tablet',k,age,words,stamp(k)];
export const spec=[
  [1441,'Sprinting from the phone and pulling the Staff room locker open in emulated VR',[
    run(17867,'Leave at once  /  Sprint to the lockers'),
    run(17905,'Left glove  /  Squeeze the handle'),
    run(17911,'Full pull  /  The door swings open')]],
  [1442,'Two Lamplighter patrols seen from the Staff locker in emulated VR',[
    run(18151,'First pass  /  Inside the Staff locker'),
    run(18226,'Watching through the opening'),
    run(19381,'Return pass  /  Still hidden')]],
  [1443,'Checking the tablet first and getting caught at the Staff locker in emulated VR',[
    late(17911,'Camera 1  /  Still at the phone when spotted'),
    late(18017,'Same pull  /  The door opens too late'),
    late(cut,'Lamplighter stand-in  /  Caught getting in',42)]]
];
function verify({id,step,age,lcd,warm,s,r,b}){
  const p=tapes[id],late=id==='tablet';
  // The catch supplies its own beam at +42. The player did not
  // turn the flashlight on while sprinting or entering the locker.
  eq([r.alerts[1].worked,r.alerts[1].fixedAt,r.player.room,r.game.torch,r.torch.on,r.t,age],
    [4,296.75,'staff',false,warm,(Math.floor((step-1)/15))/4,warm?42:0]);
  if(warm)eq(r.caught.beam,true);
  eq([r.actors[1].mode,r.actors[1].sees],[late?'chase':'patrol',late]);
  eq(lcd,late&&step===17911);
  if(lcd)eq([r.controls.right.axes[2],s.draw.strip[1]],[0,'Nothing broken right now.']);
  if(step===17867)eq([r.game.pace,r.game.phase,r.controls.right.axes[2]],['run','free',1]);
  if(p.hinges.includes(step)){
    const h=hinge({s,r,b}),open=step===p.opts.request;
    eq([r.controls.left.buttons[1],r.cur.code,r.cur.held,r.cur.spent,r.intent.use,r.pulses],
      [1,'H6',true,open,open,open?5:4]);
    assert(open?h.d===.2:h.d<.000001);
  }
  if(!late&&step>=p.opts.inside){
    eq([r.game.phase,r.player.hidden,r.hide.on,r.hide.i],['hidden','H6',true,5]);
    if(p.slots.includes(step))aperture({s,r,b});
  }
  if(warm)eq([step,r.catch.who,r.result.caughtBy,r.result.jobsFixed,r.result.faultsAtEnd,r.game.phase],
    [cut,1,'lamp',2,[],'entering']);
}
export async function plates(op,recording,dest='out/work/proof450'){
  return compose(op,recording,dest,open,spec,windows,verify);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,recording,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,recording,dest);
}
