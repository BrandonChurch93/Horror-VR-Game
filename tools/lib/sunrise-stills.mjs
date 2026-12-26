// R708. Each row is the complete, untouched moving headset draw.
// The older panel is shown at the very same pose as the new panel.
// DIORAMA=out/work/diorama532 node tools/lib/sunrise-stills.mjs labels|write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current as old} from './unveil-build.mjs';
import {current} from './sunrise-build.mjs';
import {nights} from './sunrise-run.mjs';
import {control,frames} from './daylight-check.mjs';
import {which} from './daylight-panel.mjs';
import {gaze} from './sunrise-head.mjs';
import {chain} from './tent-xr-check.mjs';
import {sha,hash} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1485,'The first 6 AM message above the chain before and after in emulated VR',[
    ['before',74,'6 AM  /  Chain behind the panel','Before'],
    ['beat',74,'Same instant  /  Chain in view','New layout']]],
  [1486,'Turning right and following the falling lock in both emulated eyes',[
    ['beat',96,'The chain starts to drop','Three repairs'],
    ['beat',120,'Looking 18° right','Following the lock'],
    ['beat',147,'Looking down at the doors','End of the drop']]],
  [1487,'Letting go of the window latch early and reaching dawn behind the curtain in emulated VR',[
    ['hold',31681,'Window latch  /  Early release','Two repairs'],
    ['hold',43185,'5:59 AM  /  Behind the curtain','Paintings gallery'],
    ['hold',147,'6 AM  /  The chain stays on','Window still broken']]]
];
export function labels(){
  for(const [,,list] of spec)for(const [id,,left,right] of list)
    heading(left,right,id==='before');
}
function choose([id,k,left,right],group){
  const win=id!=='hold',liveGame=id==='before'?old:current,dawn=k<300;
  const {v,visit}=group;
  const rows=group.observations.filter(o=>dawn?o.r.phase==='dawn'&&o.s.age===k:o.s.step===k);
  eq(rows.length,1);const [{s,r,b}]=rows;
  frames({s,r,b});
  eq([v.summary,v.device,v.eye,r.views,r.i,v.first.night,v.first.seed,v.mode],
    [liveGame,'Meta Quest 3',eye,2,s.index,1,9,win?'beat':'hold']);
  const step=r.game.steps,age=s.age??null;
  eq([s.frames[0].mode,r.phase,step,r.veil.dark],['live',dawn?'dawn':'night',dawn?43186:k,0]);
  if(dawn){
    const {yaw,down}=gaze(v.mode,k);
    eq([r.t,r.result.win,r.result.jobsFixed,r.nightClock,s.display.visible,s.display.key],
      [719.75,win,win?3:2,'6:00 AM',true,'words']);
    assert(Math.abs(Math.abs(r.head.yaw)-(180-yaw))<1e-4&&Math.abs(r.head.pitch+down)<1e-4);
    const link=chain(r,win?k:0);
    if(k===147)eq(link.first,win?.05:1.15);
  }else{
    eq([r.player.room,r.result,r.controls.left.buttons[1],r.windowSignal.code],
      ['paintings',null,0,'J8']);
    if(k===43185)eq([r.game.phase,r.player.hidden,r.nightClock],['hidden','H19','5:59 AM']);
    else eq([k,r.game.phase,v.log[r.i-1].controls.left.buttons[1]],[31681,'free',1]);
  }
  const pixels=b.live,warm=id==='before',view=sha(pixels);
  eq([pixels.length,view],[width*eye*3,s.frames[0].rgb]);
  const info={id,step,age,t:r.t,eye,left,right,warm,frame:r.count,layer:'live',phase:r.phase,
    live:view,view,manifest:liveGame.manifest,visit};
  return {info,pixels:Buffer.concat([heading(left,right,warm),pixels])};
}
export async function plates(op,dest='out/work/proof465'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),pictures=[],files=new Map(),seen=new Set();
  const {before,beat,group:hold}=await nights('hold'),groups={before,beat,hold};
  eq(hash(before.store),control);
  const renderer=beat.v.card,proof={},visits={};
  for(const [id,g] of Object.entries(groups)){
    eq(g.v.card,renderer);proof[id]=hash(g.store);visits[id]=g.visit;
  }
  const a=which(before,74),b=which(beat,74);
  eq([a.s.draw.eyes,sha(a.b.noBoard)],[b.s.draw.eyes,sha(b.b.noBoard)]);
  assert(!a.b.live.equals(b.b.live));
  const summary={pose:hash(a.s.draw.eyes),back:sha(a.b.noBoard)};
  for(const [,,list] of spec)for(const key of list)views.set(key,choose(key,groups[key[0]]));
  assert(renderer.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const key of list){
      const {info,pixels}=views.get(key);
      assert(!seen.has(info.view));seen.add(info.view);
      used.push({...info,y:band+rows.length*rh});rows.push(pixels);
    }
    const height=rh*rows.length;assert(height<=cfg.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const buf=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(buf).removeAlpha().raw().toBuffer();
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(row.length*j,row.length*(j+1));
      let sum=0;for(let i=0;i<row.length;i++)sum+=Math.abs(row[i]-decoded[i]);
      const mean=+(sum/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    files.set(name,buf);
    pictures.push({n,name,width,height,used,bytes:buf.length,sha:sha(buf),master:sha(master),rgb:sha(rgb),metric});
    console.log(name,buf.length,sha(buf));
  }
  eq(files.size,spec.length);
  const {game,tree,manifest}=current;
  const doc={game,tree,manifest,renderer,proof,visits,summary,band,quality,pictures};
  const serial=Buffer.from(JSON.stringify(doc,null,2)+'\n');files.set('record.json',serial);
  if(op==='write'){
    space([...files.values()].reduce((t,b)=>t+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  for(const [name,b] of files)assert(read(join(dest,name)).equals(b),name);
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='labels')labels();else await plates(op,dest);
}
