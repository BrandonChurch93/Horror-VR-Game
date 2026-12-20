// R487. Preserve complete, uncropped stereo pairs from the one visit.
// node tools/lib/reset-xr-stills.mjs GAME R486_WATCH VISIT REPORT write|read OUT
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {makePlates} from './stall-xr-stills.mjs';
import {inspect} from './reset-xr-check.mjs';

const eq=assert.deepEqual;
export function layout(a){
  const {stall,sensor,cover,end,run,pixels}=a.reset;
  eq([stall.door.code,stall.door.moves.at(-2).edge,stall.door.need],['H23',149,150]);
  eq([sensor.job.code,sensor.sequence.map(p=>p.key),sensor.work,sensor.threshold],
    ['J6',['1','5','9','enter'],4,6]);
  eq([cover.code,cover.entry,cover.walked,cover.planned],['H12',null,107,120]);
  eq([end.report.caughtBy,end.report.clock,end.report.win,end.report.jobsFixed],['statue','5:13 AM',false,3]);
  assert(run.counts.run>0&&run.counts.sneak>0&&run.counts.walk>0);
  const row=(label,text,side,on=false)=>{
    const f=pixels.photos.find(p=>p.label===label);assert(f&&!f.black,label);
    return ['reset',label,text,side+'   /   2×',on];
  };
  return [
    [889,'Pushing out of the stall and sprinting through the Lobby to the court in emulated VR',[
      row('push-short','Pushing the stall door','149 of 150 mm',true),
      row('desk','Running past the ticket desk','Lobby',true),
      row('court','Across the Sculpture court','Flashlight off',true)]],
    [890,'Finding the motion sensor and pressing 1 and 5 in emulated VR',[
      row('ring','At the motion sensor','Armour hall',true),
      row('key-1-2','First key','1   /   Left glove',true),
      row('key-5-2','Second key','5   /   Left glove',true)]],
    [891,'Pressing 9 and Enter and running toward the campaign tent in emulated VR',[
      row('key-9-2','Third key','9   /   Left glove',true),
      row('key-enter-2','Last key','Enter   /   Left glove',true),
      row('past-case','Running toward the tent','Statue in pursuit',true)]],
    [892,'Statue catch at the tent and the night report after three repairs in emulated VR',[
      row('lunge-36','Caught before getting inside','Statue stand-in',true),
      row('lunge-60','The flash at the catch','1 second in',true),
      row('report','Back at the title','5:13 AM   /   3 of 3 fixed')]]
  ];
}
export async function make(game,old,dir,report,mode,out){
  assert(['write','read'].includes(mode));local(old,dir,report,out);
  sharp.cache(false);sharp.concurrency(1);
  const a=await inspect(game,old,dir);
  receipt('read',report,a,'Reset VR audit');
  return makePlates(a,layout(a),['reset'],dir,report,mode,out,'Reset VR pictures',true);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,6);
  await make(...args);
}
