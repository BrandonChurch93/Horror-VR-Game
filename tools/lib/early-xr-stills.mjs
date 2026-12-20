// R489. Full, unmasked pairs, with the earlier loss explicitly labelled.
// node tools/lib/early-xr-stills.mjs GAME R486_NEAR R488_TENT VISIT REPORT write|read OUT
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {makePlates} from './stall-xr-stills.mjs';
import {inspect} from './early-xr-check.mjs';

const eq=assert.deepEqual;
export function layout(a){
  const {walk,stall,rest}=a.early;
  eq([walk.saved,walk.pull.need,walk.pull.pending,stall.early.seen,stall.late.seen],[7,200,3,false,true]);
  eq([stall.oldCatch.t,rest.clock,rest.result.jobsFixed,rest.result.win],[384,'6:00 AM',3,true]);
  const selected=new Set();
  const row=(label,text,side,on=false,source='early')=>{
    const f=a[source].pixels.photos.find(p=>p.label===label);
    assert(f&&!f.black&&f.compare,label);
    assert(!selected.has(f.rgb),'same picture twice at '+label);selected.add(f.rgb);
    return [source,label,text,side+'   /   2×',on];
  };
  return [
    [897,'Backing away from the repaired tap in both emulated eyes',[
      row('adjusted','Backing away from the tap','Full stick'),
      row('back','Clear of the sink','1.45 m back'),
      row('middle','In line with the stall','Flashlight off')]],
    [898,'Turning past the Statue on the way to the stall in emulated VR',[
      row('turn-67.5','Turning toward the doorway','Beam off'),
      row('turn-90','Statue stand-in in the doorway','Mid-turn',true),
      row('turn-135','Turning toward cover','Still standing')]],
    [899,'Taking the stall door and pulling it open in emulated VR',[
      row('stall','At the middle stall','Before the grip'),
      row('pull-80','Pulling with the left glove','80 mm'),
      row('pull-request','Full pull, before entry','200 mm limit',true)]],
    [900,'The slower catch and the new view from inside the stall in emulated VR',[
      row('interruption','Caught at 384 s','Slower retreat',true,'near'),
      row('past-catch','Still hidden at 384.25 s','Faster retreat'),
      row('watch-23376','Looking out at 389.5 s','Flashlight off')]]
  ];
}
export async function make(game,slow,win,dir,report,mode,out){
  assert(['write','read'].includes(mode));local(slow,win,dir,report,out);
  sharp.cache(false);sharp.concurrency(1);
  const a=await inspect(game,slow,win,dir);
  receipt('read',report,a,'Early VR audit');
  return makePlates(a,layout(a),['early','near'],dir,report,mode,out,'Early VR pictures',false,
    {early:dir,near:slow});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2);eq(args.length,7);
  await make(...args);
}
