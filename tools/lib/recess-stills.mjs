// R696. Native moving stereo pairs, including the real door sequence
// and the report. Never insert the stopped comparisons into a picture.
// node tools/lib/recess-stills.mjs write|read [recording] [destination]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {per,hz} from './listener-walk.mjs';
import {compose} from './bellwire-stills.mjs';
import {chain} from './tent-xr-check.mjs';
import {endAge} from './daybreak-live.mjs';
import {dawn} from './recess-route.mjs';
import {order,schedule,contact} from './recess-live.mjs';
import {open,report} from './recess-run.mjs';
const eq=assert.deepStrictEqual;
const row=(id,k,words,age=0)=>[id,k,age,words,k===dawn?'6:00 AM':Math.floor((k-1)/per)*per/hz+' s'];
export const spec=[
  [1449,'Sprinting to the curtain and the Listener catch during entry in emulated VR',[
    row('run',31863,'Paintings  /  Running from the window'),
    row('run',32037,'Left glove  /  Sliding the curtain'),
    row('run',contact,'Listener stand-in  /  Caught going in',42)]],
  [1450,'Sneaking to the alcove and checking the tablet from hiding in emulated VR',[
    row('sneak',32136,'Same gallery  /  Half tilt instead of a sprint'),
    row('sneak',32533,'Left glove  /  Taking the edge before the slide'),
    row('sneak',33060,'In hiding  /  No faults left on the tablet')]],
  [1451,'View from the alcove, front doors at dawn and the night report in emulated VR',[
    row('sneak',37936,'Behind the curtain  /  Looking into Paintings'),
    row('sneak',dawn,'Front doors  /  The chain has dropped',180),
    row('sneak',dawn,'Night report  /  All three repairs',endAge.dawn+hz)]]
];
function verify({id,step,age,lcd,warm,s,r}){
  const fast=id==='run',grip=step===32037||step===32533;
  const move=step===31863||step===32136;
  const phase=step===contact?'caught':step===dawn?age===180?'dawn':'title':'night';
  const covered=step>=32626;
  eq([r.night,r.seed,r.player.room,r.game.torch,r.game.pace,r.phase,warm,lcd],
    [1,9,'paintings',false,move?id:'still',phase,step===contact,step===33060]);
  eq([r.game.phase,r.game.hidden],[covered?'hidden':warm?'entering':'free',covered||warm?18:-1]);
  eq(r.alerts.map(a=>[a.code,a.fixedAt]),[['J6',111.75],['J2',296.75],['J8',528]]);
  if(grip)eq([r.cur.code,r.cur.held,r.cur.d,r.cur.spent,r.intent.use,r.pulses,r.controls.left.buttons[1]],
    ['H19',true,fast?.2:0,fast,fast,fast?7:6,1]);
  if(phase==='night')eq([r.result,age,r.actors[2].mode],[null,0,fast?'hunt':'patrol']);
  else eq([r.result.jobsFixed,r.result.faultsAtEnd,r.result.win],[3,[],!fast]);
  if(warm)eq([age,r.catch.who,r.result.caughtBy],[42,2,'listener']);
  if(lcd)eq([r.player.hidden,r.tabletWords.jobs,s.draw.strip[1]],['H19',[],'Nothing broken right now.']);
  if(phase==='dawn')eq([r.screen,chain(r,age).first],['words',.05]);
  if(phase==='title')eq([r.screen,r.summaryLine,r.title[1]],['title',r.reports[0].line,
    'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.']);
}
export async function plates(op,dir,dest='out/work/proof453'){
  const plans=Object.fromEntries(order.map(id=>[id,schedule(id)]));
  const windows=Object.fromEntries(order.map(id=>[id,plans[id].windows]));
  const checked=async path=>{
    const batch=await open(path);
    for(const id of order)report(batch.result[id].v,plans[id]);
    eq(batch.result.run.v.beats.at(-1).caught,'getting in');
    return batch;
  };
  return compose(op,dir,dest,checked,spec,windows,verify,{ending:true});
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dir,dest);
}
