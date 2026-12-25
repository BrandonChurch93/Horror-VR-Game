// R703. Unscaled left and right eyes. Labels stay outside the viewport.
// DIORAMA=out/work/diorama532 node tools/lib/latched-stills.mjs labels|write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current} from './unveil-build.mjs';
import {sha,hash,hz,per} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {at} from './homeward-eyes.mjs';
import {off,hit} from './latched-live.mjs';
import {archive} from './latched-run.mjs';
import {south,probes} from './latched-wall.mjs';
import {inspect} from './latched-eyes.mjs';
import {view} from './latched-cover.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1470,'Switching off the flashlight and opening the office locker in emulated VR',[
    ['before',off-1,0,'Last step with the beam on'],
    ['before',off,0,'One step later  /  Light off'],
    ['before',39452,0,'Left grip  /  Pull to hide']]],
  [1471,'Office locker at the same instant with the wall in place and removed for a VR test',[
    ['south',hit,17,'Game  /  Inside the locker'],
    ['south',hit,17,'Test only  /  Wall removed','minusWall']]],
  [1472,'Statue stand-in at the locker and the night report in emulated VR',[
    ['south',hit,42,'Game  /  Statue stand-in'],
    ['south',hit,72,'Game  /  At full reach'],
    ['south',hit,240,'Night report  /  Three repairs']]]
];
function label([id,k,age,left,layer='live']){
  const warm=k===hit&&age<85;
  const right=k!==hit?Math.floor((k-1)/per)*per/hz+' s':
    warm?'Catch  +'+(age/hz).toFixed(2)+' s':'5:29 AM';
  eq(layer!=='live',left.startsWith('Test only'));
  return {left,right,warm,line:heading(left,right,warm)};
}
export function labels(){
  for(const [,,list] of spec)for(const row of list)label(row);
}
function choose(row,group,results){
  const [id,step,age,,layer='live']=row,{v,observations,visit}=group;
  const {left,right,warm,line}=label(row),q=at(results,step,age);
  const all=observations.filter(o=>o.s.step===step&&(o.s.age??0)===age);eq(all.length,1);
  const [{s,r,b}]=all,main=s.frames[0],f=s.frames.find(f=>f.mode===layer),pixels=b[layer];
  eq([v.summary,v.device,v.eye,r.views,r.i,v.first.night,v.first.seed,r.player.room],
    [current,'Meta Quest 3',eye,2,s.index,1,9,'office']);
  eq([s.draw.mode,s.actor,s.draw.drawn,r.game.phase,r.game.steps,r.game.tablet,r.game.torch],
    ['moving',0,false,step===hit?'hidden':'free',step,false,step<off]);
  eq([main.mode,main.copy,main.frame,main.rgb,q.live],['live',null,r.count,sha(b.live),main.rgb]);
  eq([f.rgb,pixels.length,f.gl],[sha(pixels),3*width*eye,[0,1].map(e=>gl(pixels,eye,e))]);
  eq([r.t,q.t,r.veil.dark,q.cut],[Math.floor((step-1)/per)*per/hz,r.t,0,false]);
  eq(r.alerts.map(j=>j.fixedAt),[111.75,296.75,528]);
  if(step===hit){
    eq([r.result.caughtBy,r.result.jobsFixed,r.player.hidden,r.nightClock],['statue',3,'H22','5:29 AM']);
    if(warm){
      eq([r.phase,r.catch.steps,r.caught.black,r.hide.on],['caught',age,false,false]);
      if(layer!=='live'){
        assert(probes.includes(layer)&&f.mode===layer&&b[layer+'Pursuer']);
        assert(q.layers[layer].every(e=>e.changed>0)&&q.actor.eyes.every(e=>!e.changed));
      }else if(age>=42)assert(q.actor.eyes.every(e=>e.clears));
    }else{
      eq([age,r.phase,r.screen,r.summaryLine],[240,'title','title',results.summary.screens.line]);
      assert(q.tone.every(e=>e.bright>0));
    }
  }else{
    eq([r.phase,r.result,r.cur.code,r.intent.use],['night',null,'H22',step===39452]);
    if(step===39452)eq([r.cur.spent,r.cur.d],[true,.2]);
  }
  if(q.actor)assert(b.live.equals(b.held)&&b.live.equals(b.again)&&b.pursuer);
  const info={id,step,age,t:r.t,eye,beam:q.beam,left,right,warm,frame:f.frame,layer,
    live:main.rgb,view:f.rgb,manifest:current.manifest,visit};
  return {info,pixels:Buffer.concat([line,pixels])};
}
export async function plates(op,dest='out/work/proof460'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),proof={},visits={},pictures=[],files=new Map(),seen=new Set();
  const cards=new Set();
  const before=await archive('before'),groups={before,south:await south(before)};
  const intro=inspect(before,{current}),wall=view(groups.south,before);
  const summary={before:intro.stats,south:wall.summary};
  for(const [id,group] of Object.entries(groups)){
    cards.add(group.v.card);proof[id]=hash(group.store);visits[id]=group.visit;
    const results=id==='before'?intro:wall;
    for(const [,,list] of spec)for(const row of list)if(row[0]===id)
      views.set(row,choose(row,group,results));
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
