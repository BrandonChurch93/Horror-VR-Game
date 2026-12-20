// R486: complete stereo pairs, not crops or the masked comparisons.
// node tools/lib/watch-xr-stills.mjs GAME R484 R485-prefix PREFIX REPORT write|read OUT
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {makePlates} from './stall-xr-stills.mjs';
import {inspect} from './watch-xr-check.mjs';

const eq=assert.deepEqual;
export function layout(a){
  const {near,watch}=a;
  const {pull,retreat,release,hiddenFor}=near.route;
  eq([release.t,retreat,pull.code,pull.moves.at(-2).edge,pull.need,hiddenFor],[376,.25,'H23',199,200,2]);
  eq([near.route.entry.t,near.route.last.t,near.route.loss.steps],[382,384,30]);
  const {patrol,alert}=watch.route;
  eq(patrol.checkpoints.map(p=>[p.step,p.t]),[[23236,387.25],[23296,388.25],[23356,389.25]]);
  eq(alert.pages.map(p=>[p.camera,p.feed]),[[1,'Lobby'],[2,'Great Hall'],[3,'Armour hall']]);
  eq(alert.pending.code,'J6');
  const crossing=patrol.checkpoints.map(({step,t})=>['watch','watch-'+step,
    'Inside the middle stall',t+' s   /   2×',false]);
  return [
    [885,'Standing up and backing away from the tap in emulated VR',[
      ['near','tap-release','Letting go of the tap','Crouched   /   2×',false],
      ['near','adjusted','Back on my feet','25 cm back   /   2×',false],
      ['near','turn-90','Turning toward the stalls','Flashlight off   /   2×',true]]],
    [886,'The Statue catching the guard inside the middle stall in emulated VR',[
      ['near','pull-short','Left glove on the door','199 of 200 mm   /   2×',true],
      ['near','sheltered','The Statue saw me get in','Inside at 382.5 s   /   2×',true],
      ['near','interruption','Caught inside the stall','Statue stand-in   /   2×',true]]],
    [887,'The Statue patrol from inside the middle stall in emulated VR',crossing],
    [888,'The motion sensor alert on three camera views in emulated VR',[
      ['watch','third-alert','Motion sensor alert','Camera 1   /   Lobby   /   2×',true],
      ['watch','hall-feed','First press of Y','Camera 2   /   Great Hall   /   2×',true],
      ['watch','armour-feed','The room with the fault','Camera 3   /   Armour hall   /   2×',true]]]
  ];
}
export async function make(game,base,previous,root,report,mode,out){
  assert(['write','read'].includes(mode));local(base,previous,root,report,out);
  sharp.cache(false);sharp.concurrency(1);
  const r=await inspect(game,base,previous,root);
  receipt('read',report,r,'Watch VR audit');
  return makePlates(r,layout(r),['near','watch'],root,report,mode,out,'Watch VR pictures');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,7);
  await make(...args);
}
