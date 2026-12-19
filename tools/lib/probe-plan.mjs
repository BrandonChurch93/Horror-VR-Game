// Offline hardware-visit plan. Accept one fully attributed build only, including the known missing worker import.
// node tools/lib/probe-plan.mjs GAME NEW_PLAN
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import {inspect,missing,mounts,worker} from './static-night-package.mjs';
import {game,tree,js,sha,digest} from './locker-night.mjs';
import {probeView} from '../../src/core/probe.js';

const eq=assert.deepEqual;
export const built='6b28755026bc0bbaa810c6bcad999cee946377c5c4f11fe0c6d3edd7d38f322e';
export const script=fs.readFileSync(new URL('./probe-browser.js',import.meta.url),'utf8');
export function plan(dir) {
  const p=inspect(dir), cfg=f=>JSON.parse(fs.readFileSync(join(dir,'config',f+'.json')));
  const {tiers,status}=cfg('showcase'), {size,probe}=cfg('measure');
  const names=['desktop','quest'];
  eq([p.summary.game,p.summary.tree,p.summary.manifest,p.summary.files],[game,tree,built,130]);
  eq(p.summary.faults,[{from:worker,kind:'module',spec:'./bank.js',path:missing,problem:'missing'}]);
  eq([digest(p.list),p.summary.total],[built,68717318]);
  eq([size,probe.frames],[ [1280,720],1800 ]);
  eq(names.map(n=>[tiers[n].draw.pixelRatio,tiers[n].targetFps]),[[1,60],[1,72]]);
  // All pictures are exact positions on the actual path, not fly cameras.
  const pilot=120, sample=[pilot,300,600,720,840,1020,1280,1480];
  const views=sample.map(frame=>{
    const v=probeView(probe,frame);
    const [x,,z]=v.pos;
    const rooms=JSON.parse(fs.readFileSync(join(dir,'data/map.json'))).rooms
      .filter(r=>r.rects.some(([a,b,c,d])=>x>=a&&x<c&&z>=b&&z<d));
    eq(rooms.length,1);
    return {frame,position:v.pos,yaw:v.yaw,room:rooms[0].name};
  });
  p.site.clean();
  return {game,tree,js,manifest:built,list:p.list,size,frames:probe.frames,quality:status.jpgQuality,
    mount:mounts[1],pilot,sample,views,names,observer:sha(Buffer.from(script))};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const [, ,dir,path]=process.argv;
  assert(dir&&path,'GAME NEW_PLAN');
  const value=plan(dir);
  fs.writeFileSync(path,JSON.stringify(value)+'\n',{flag:'wx'});
  console.log('Plan',digest(value),'observer',value.observer);
  console.log('Compiled only:',value.list.length,value.manifest);
  console.log('Draw after timing:',value.views.map(r=>[r.frame,r.room]));
}
