// R704. Unscaled left and right eyes. Labels stay outside the viewport.
// DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1 node tools/lib/faceout-stills.mjs labels|write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current as installed} from './unveil-build.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {hit} from './latched-live.mjs';
import {current} from './faceout-build.mjs';
import {reference,baseline} from './faceout-run.mjs';
import {open} from './faceout-window.mjs';
import {winning} from './latched-run.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1473,'Office locker at the same instant before and during the turn test in emulated VR',[
    ['south',hit,17,'Game  /  Facing the back'],
    ['latched',hit,17,'Test  /  Facing the door']]],
  [1474,'Statue stand-in lunging toward the locker in the emulated VR turn test',[
    ['latched',hit,12,'Test  /  Light out'],
    ['latched',hit,27,'Test  /  The lunge'],
    ['latched',hit,72,'Test  /  At full reach']]],
  [1475,'Later flashlight switch, view from the locker and dawn in the emulated VR test',[
    ['locker',39452,0,'Later run  /  Pull to hide'],
    ['locker',39721,0,'Later run  /  Looking out'],
    ['locker',43186,180,'Later run  /  Three repairs']]]
];
function label([id,k,age,left]){
  const warm=k===hit;
  const right=warm?'Catch  +'+(age/hz).toFixed(2)+' s':({39452:'5:28 AM',39721:'5:31 AM',43186:'6:00 AM'})[k];
  assert(right&&warm===(id!=='locker'));
  return {left,right,warm,line:heading(left,right,warm)};
}
export function labels(){
  for(const [,,list] of spec)for(const row of list)label(row);
}
function choose(row,{v,observations,visit}){
  const [id,step,age]=row,{left,right,warm,line}=label(row);
  const all=observations.filter(o=>o.s.step===step&&(o.s.age??0)===age);eq(all.length,1);
  const [{s,r,b}]=all,f=s.frames[0],pixels=b.live;
  const site=id==='south'?installed:current;
  eq([v.summary,v.device,v.eye,r.views,r.i,v.first.night,v.first.seed,r.player.room],
    [site,'Meta Quest 3',eye,2,s.index,1,9,'office']);
  eq([s.draw.mode,s.actor,s.draw.drawn,r.game.phase,r.game.steps,r.game.tablet],
    ['moving',0,false,step===39452?'free':'hidden',step,false]);
  eq([f.mode,f.copy,f.frame,f.rgb],['live',null,r.count,sha(pixels)]);
  eq([pixels.length,f.gl],[3*width*eye,[0,1].map(e=>gl(pixels,eye,e))]);
  eq(r.alerts.map(j=>j.fixedAt),[111.75,296.75,528]);
  eq(r.player.hidden,step===39452?null:'H22');
  if(warm){
    eq([r.result.caughtBy,r.result.jobsFixed,r.nightClock,r.phase,r.catch.steps,r.caught.black,r.hide.on],
      ['statue',3,'5:29 AM','caught',age,false,false]);
    eq([r.t,Math.abs(Math.round(r.head.yaw)),r.torch.on],[659,id==='south'?180:0,age===17||age===72]);
    eq(b.live.equals(b.pursuer),id==='south');
  }else{
    eq([r.nightClock,r.veil.dark,r.phase],[right,0,step===43186?'dawn':'night']);
    if(step===39452)eq([r.cur.code,r.cur.spent,r.cur.d,r.intent.use,r.torch.on],['H22',true,.2,true,true]);
    if(step===39721)eq([r.hide.on,r.torch.on,Math.abs(Math.round(r.head.yaw))],[true,false,0]);
    if(step===43186)eq([r.screen,r.result.win,r.result.jobsFixed],['words',true,3]);
  }
  if(step!==43186)assert(b.live.equals(b.held)&&b.live.equals(b.again)&&b.pursuer);
  const info={id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,frame:f.frame,layer:'live',
    live:f.rgb,view:f.rgb,manifest:site.manifest,visit};
  return {info,pixels:Buffer.concat([line,pixels])};
}
export async function plates(op,dest='out/work/proof461'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),proof={},visits={},pictures=[],files=new Map(),seen=new Set();
  const cards=new Set(),summary={};
  for(const id of ['latched','locker']){
    const parent=await reference(id),trial=await open(id,parent);
    eq(hash(parent.store),id==='latched'?baseline:winning);
    eq([trial.v.mode,trial.v.summary],[id,current]);
    eq(hash(parent.v.beats),hash(trial.v.beats));eq(hash(parent.v.nextBeats),hash(trial.v.nextBeats));
    for(const [name,group] of [[id,trial],...(id==='latched'?[['south',parent]]:[])]){
      cards.add(group.v.card);proof[name]=hash(group.store);visits[name]=group.visit;
      summary[name]={inputs:group.v.commands,program:group.v.program,count:group.v.shots.length};
      for(const [,,list] of spec)for(const row of list)if(row[0]===name){
        const selected=choose(row,group);
        if(id==='locker'){
          const old=parent.observations.filter(o=>o.s.step===row[1]&&(o.s.age??0)===row[2]);
          eq(old.length,1);eq(parent.v.summary,installed);
          assert(selected.pixels.subarray(width*band*3).equals(old[0].b.live));
        }
        views.set(row,selected);
      }
    }
  }
  const [renderer]=cards;
  eq(cards.size,1);assert(renderer.includes('SwiftShader'));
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
