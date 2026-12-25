// R702. Both eyes as displayed to the guard. No brightening or diagnostic redraws.
// DIORAMA=out/work/diorama532 node tools/lib/homeward-stills.mjs write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current} from './unveil-build.mjs';
import {order,ends} from './homeward-route.mjs';
import {read as visit} from './homeward-run.mjs';
import {inspect,at,combine} from './homeward-eyes.mjs';
import {sha,hash,hz,per} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {heading} from './second-xr-stills.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1467,'Statue stand-in entering view after the unlit Lobby sprint in emulated VR',[
    ['dark',39136,0,'Unlit sprint  /  Caught from behind'],
    ['dark',39136,6,'Statue stand-in  /  Entering view'],
    ['dark',39136,42,'The light comes back on']]],
  [1468,'Looking back on the flashlight run to the Lobby doors in emulated VR',[
    ['lit',39135,0,'Light on  /  Still running'],
    ['lit',39217,0,'Looking back at the front doors'],
    ['lit',39241,42,'Statue stand-in  /  Caught at the doors']]],
  [1469,'Left grip on the office locker, view from hiding and dawn in emulated VR',[
    ['locker',39452,0,'Left grip  /  Pulling the locker open'],
    ['locker',39751,0,'Looking out of the office locker'],
    ['locker',43186,90,'Dawn  /  Cut to the front doors']]]
];
// The night runs in quarter-second rule calls, not individual render
// steps. Label a lunge and the dawn cut by movie age, not by rule time.
function caption(id,k,age){
  const night=Math.floor((k-1)/per)*per/hz;
  if(id==='locker'&&k===ends.locker)return '6:00 AM';
  return age?'Catch  +'+(age/hz).toFixed(2)+' s':night+' s';
}
export function labels(){
  for(const [,,list] of spec)for(const [id,k,a,left] of list)
    heading(left,caption(id,k,a),id!=='locker'&&k===ends[id]);
}
function choose([id,step,age,left],group,report){
  const {v,observations,visit}=group,q=at(report,step,age);
  const rows=observations.filter(o=>o.s.step===step&&(o.s.age??0)===age);eq(rows.length,1);
  const [{s,r,b}]=rows,[f]=s.frames,pixels=b.live;
  const warm=id!=='locker'&&step===ends[id],dawn=id==='locker'&&step===ends[id];
  const cover=id==='locker'&&step>=39541?'hidden':'free';
  eq([v.summary,v.device,v.eye,r.views,r.i,v.first.night,v.first.seed,r.player.room],
    [current,'Meta Quest 3',eye,2,s.index,1,9,id==='locker'?'office':'lobby']);
  eq([s.draw.mode,s.actor,s.draw.drawn,r.game.phase,r.game.steps,r.game.tablet,r.game.torch],
    ['moving',0,false,cover,step,false,id==='lit'||id==='locker'&&step<39528]);
  eq([f.mode,f.copy,f.frame,f.rgb,pixels.length,f.gl,q.live],
    ['live',null,r.count,sha(pixels),3*width*eye,[0,1].map(e=>gl(pixels,eye,e)),f.rgb]);
  if(dawn)eq(Object.keys(b),['live']);
  else assert(pixels.equals(b.held)&&pixels.equals(b.again)&&b.pursuer);
  eq([r.phase,r.catch?.steps??0,r.t,r.result?.caughtBy??null,q.cut,q.t,r.veil.dark],
    [warm?'caught':dawn?'dawn':'night',warm?age:0,Math.floor((step-1)/per)*per/hz,warm?'statue':null,false,r.t,0]);
  eq(r.alerts.map(j=>j.fixedAt),[111.75,296.75,528]);
  if(warm){
    eq(r.result.jobsFixed,3);eq(r.caught.black,false);
    if(age)assert(q.actor.eyes.every(e=>e.strong>0));
    else assert(q.actor.eyes.every(e=>!e.changed));
  }else if(dawn){
    eq([r.result.win,r.result.jobsFixed,r.game.x.toFixed(1),r.game.z.toFixed(1)],[true,3,'21.2','39.5']);
    assert(q.tone.every(e=>e.nonzero>0));
  }else{
    eq(r.result,null);
    if(id==='lit')eq(r.game.pace,'run');
    if(step===39452)eq([r.cur.code,r.intent.use,r.cur.spent],['H22',true,true]);
    if(cover==='hidden')eq([r.player.hidden,r.hide.i,r.hide.on],['H22',21,true]);
  }
  const right=caption(id,step,age),line=heading(left,right,warm);
  const info={id,step,age,t:r.t,eye,beam:q.beam,left,right,warm,frame:f.frame,layer:'live',
    live:f.rgb,view:sha(pixels),manifest:current.manifest,visit};
  return {info,pixels:Buffer.concat([line,pixels])};
}
export async function plates(op,dest='out/work/proof459'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),proof={},visits={},sets={},pictures=[],files=new Map(),seen=new Set();
  const cards=new Set();
  for(const id of order){
    const group=await visit(id),result=sets[id]=inspect(id,group);
    cards.add(group.v.card);
    proof[id]=hash(group.store);visits[id]=group.visit;
    for(const [,,list] of spec)for(const row of list)if(row[0]===id)
      views.set(row,choose(row,group,result));
  }
  const summary=combine(sets),[renderer]=cards;
  eq(cards.size,1);assert(renderer.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const key of list){
      const {info,pixels}=views.get(key);
      assert(!seen.has(info.live));seen.add(info.live);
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
