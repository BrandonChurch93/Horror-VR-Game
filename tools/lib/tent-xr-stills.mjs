// R488. Keep both original eyes side by side. Headings sit outside
// the game image. Recheck the measured visit before writing any JPEG.
// node tools/lib/tent-xr-stills.mjs GAME R487_RESET VISIT REPORT write|read OUT
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {makePlates} from './stall-xr-stills.mjs';
import {inspect} from './tent-xr-check.mjs';

const eq=assert.deepEqual;
export function layout(a){
  const {wait,run,slide,door,shelter,end,pixels}=a.tent;
  eq([wait.seconds,wait.ticks,run.flight.extra,run.flight.same.t],[30,120,13,656]);
  eq([slide.code,slide.moves.at(-2).edge,slide.moves.at(-1).along,slide.moves.at(-1).edge],
    ['H12',199,202,200]);
  eq([door.witness.code,door.inside,shelter.tablet.camera,shelter.tablet.jobs],
    ['H12',shelter.inside,3,[]]);
  eq([end.clock,end.report.win,end.report.jobsFixed,end.report.caughtBy,end.guard.hidden],
    ['6:00 AM',true,3,null,'H12']);
  const selected=new Set();
  const row=(label,text,side,on=false)=>{
    const f=pixels.photos.find(p=>p.label===label);assert(f&&!f.black,label);
    assert(!selected.has(f.rgb),'duplicate eye pair at '+label);selected.add(f.rgb);
    return ['tent',label,text,side+'   /   2×',on];
  };
  return [
    [893,'Running past the cases to the campaign tent in emulated VR',[
      row('flight','Running from the keypad','Armour hall',true),
      row('past-case','Past the display case','Flashlight off',true),
      row('gauntlet','A gauntlet within reach','Walking')]],
    [894,'Gripping and sliding the campaign tent flap in emulated VR',[
      row('tent','At the campaign tent','Before the grip'),
      row('flap-grip','Holding the flap','Left glove'),
      row('flap-request','Pulling the flap aside','200 mm limit',true)]],
    [895,'Checking Camera 3 from inside the tent before dawn in emulated VR',[
      row('enter-tent-5','The view opens inside the tent','Flashlight off'),
      row('safe-list','Camera 3 from cover',shelter.tablet.clock+'   /   All fixed'),
      row('last-second','Still hidden','5:59 AM')]],
    [896,'Front doors at dawn and the night report after three repairs in emulated VR',[
      row('doors','Front doors at dawn','Chain in place'),
      row('dawn-words','The chain has dropped','6 AM'),
      row('report','Back at the title','3 of 3 fixed')]]
  ];
}
export async function make(game,old,dir,report,mode,out){
  assert(['write','read'].includes(mode));local(old,dir,report,out);
  sharp.cache(false);sharp.concurrency(1);
  const a=await inspect(game,old,dir);
  receipt('read',report,a,'Tent VR audit');
  return makePlates(a,layout(a),['tent'],dir,report,mode,out,'Tent VR pictures',true);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,6);
  await make(...args);
}
