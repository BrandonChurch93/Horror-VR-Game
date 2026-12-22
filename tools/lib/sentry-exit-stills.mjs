// R584. Compare actual player views at the same hand travel. Never display
// the redraws used to separate the instruction, the handle and the hand.
// node tools/lib/sentry-exit-stills.mjs ORIGINAL BEFORE AFTER write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {readFrame} from './locker-cue-pixels.mjs';
import {baseline,load} from './sentry-exit-live.mjs';
import {schedule,unchanged} from './sentry-exit-check.mjs';
import {door} from './return-xr-check.mjs';
import {eye as h} from './return-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prior,before,after,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const game='d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15',tree='b573f303743e5ccb7161dc06b2cd4bc1a98f8afd';
const visits={};
for(const mode of ['rush','wait']){
  const src=prior+'-'+mode,original=baseline(src,mode);
  for(const stage of ['before','after']){
    const old=stage==='before',dir=(old?before:after)+'-'+mode;
    const q=load(dir,mode,stage,old?undefined:{game,tree}),{v}=schedule(q.v,q.plan);
    const state=unchanged(v,q.plan,original);
    if(!old){
      door(v,original.plan);
      assert(Math.abs(state.x-.84)<1e-12);
      eq(v.interruption?.result?.caughtBy??null,mode==='rush'?'statue':null);
      eq(v.log.at(-1).game.steps,mode==='rush'?32731:36388);
    }
    visits[stage+'-'+mode]={...q,v,src,dir};
  }
}
const plates=[
  [1101,'Sentry box handle at 149 mm before and after the VR instruction moved',
    ['before-rush','step-32568','Before: letters cross the handle','149 mm push',true],
    ['after-rush','step-32568','Now: the same grip','149 mm push',false],
    ['after-rush','step-32569','The exit triggers once','151 mm push',false]],
  [1102,'Letting go of the sentry box handle and running past the cannon in emulated VR',
    ['before-wait','step-34732','Before: letting go','After waiting 36 s',true],
    ['after-wait','step-34732','Now: the same release','After waiting 36 s',false],
    ['after-wait','step-34918','Running past the cannon','Armour hall',false]],
  [1103,'Statue stand-in catching the early run and the recorder fixed on the later run in emulated VR',
    ['after-rush','step-32726','Leaving early: the Statue closes in','5 steps to contact',true],
    ['after-rush','interrupted','The Statue catches the guard','545.5 s',true],
    ['after-wait','step-36160','Waiting 36 s: recorder fixed','602.5 s',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const pictures=[],files=new Map(),selected=new Set();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const {v,dir,src}=visits[visit],key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const a=v.log[f.index],img=f.frames[0],step=a.game.steps;
    eq([f.step,f.clock,a.phase,a.game.torch,a.game.tablet,a.veil.dark],
       [step,a.clock,tag==='interrupted'?'caught':'night',false,false,0],tag);
    eq(a.player.room,step===36160?'office':'armour');
    if([32568,32569,34732].includes(step)){
      const held=step!==34732;
      eq([a.game.phase,a.cur.code,a.cur.mode,a.controls.left.buttons[1],a.cur.held,a.pulses],
        ['hidden','H11','out',Number(held),held,step===32568?5:6]);
      eq(+(1000*a.cur.d).toFixed(2),({32568:149,32569:150,34732:143.75})[step]);
      if(held)eq(Math.round(1000*(a.hand[2]-a.cur.rest[2])),parseInt(right));
    }else{
      eq([a.game.phase,a.player.hidden,a.pulses],['free',null,6]);
      if(step===34918)eq(a.game.pace,'run');
      if(step===32726)eq([a.game.pace,v.interruption.step-step,a.actors[0].mode],['run',5,'chase']);
      if(tag==='interrupted')eq([v.interruption.step,a.t],[32731,545.5]);
      if(step===36160)eq([a.t,a.alerts.map(x=>x.fixedAt),a.recorder.signal.set],[602.5,[222.75,343.5,602.5],'#30d060']);
    }
    assert(!img.mask&&img.image.webp);
    const b=readFrame(dir,src,v,tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:visits[visit].visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),data]));
  }
  const master=Buffer.concat(blocks);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((row,i)=>{
    const shown=rgb.subarray(row.length*i,row.length*(i+1));
    let sum=0;for(let k=0;k<row.length;k++)sum+=Math.abs(row[k]-shown[k]);
    return {y:i*rh,height:rh,rgb:sha(shown),mean:+(sum/row.length).toFixed(5)};
  });
  add(name,b);pictures.push({n,name,width,height,used,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),metric});
  console.log(n,name,sha(b),b.length);
}
const record={game,tree,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
