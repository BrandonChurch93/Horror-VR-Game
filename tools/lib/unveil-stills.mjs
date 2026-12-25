// R701. Display the two actual player frames, not the no-fade diagnostic.
// DIORAMA=out/work/diorama532 node tools/lib/unveil-stills.mjs write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current as prior} from './aperture-build.mjs';
import {current} from './unveil-build.mjs';
import {order,contacts} from './parting-route.mjs';
import {pair} from './unveil-run.mjs';
import {audit,at,combine} from './unveil-eyes.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {heading} from './second-xr-stills.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1464,'First step out of the gallery curtain before and after the Statue catch fix in emulated VR',[
    ['before','near',37936,0,'Before  /  Exit fade covers the catch'],
    ['after','near',37936,0,'Now  /  Same step, same light']]],
  [1465,'Statue stand-in lunging through the flicker outside the curtain in emulated VR',[
    ['after','near',37936,6,'Statue stand-in  /  First flash'],
    ['after','near',37936,12,'The light cuts out'],
    ['after','near',37936,42,'The light returns at close range']]],
  [1466,'Catch from behind after the sprint and the later escape in emulated VR',[
    ['after','passed',38326,6,'Caught from behind  /  The turn'],
    ['after','passed',38326,42,'Statue stand-in  /  Face to face'],
    ['after','clear',38626,0,'Wait five seconds longer  /  Still free']]]
];
const caption=(age,t)=>age?'Catch  +'+(age/hz).toFixed(2)+' s':t+' s';
export function labels(){
  for(const [,,list] of spec)for(const [,,k,a,left] of list)
    heading(left,caption(a,(k-1)/hz),!!a);
}
function choose([side,id,step,age,left],group,report){
  const {v,observations,visit}=group[side],q=at(report[side],step,age);
  const rows=observations.filter(o=>o.s.step===step&&(o.s.age??0)===age);eq(rows.length,1);
  const [{s,r,b}]=rows,[f]=s.frames,pixels=b.live,warm=contacts[id]===step;
  const expected=side==='before'?prior:current;
  eq([v.summary,v.device,v.eye,r.views,r.i,v.first.night,v.first.seed,r.player.room],
    [expected,'Meta Quest 3',eye,2,s.index,1,9,'paintings']);
  eq([s.draw.mode,s.actor,s.draw.drawn,r.game.phase,r.game.steps,r.game.tablet,r.game.torch],
    ['moving',0,false,'free',step,false,false]);
  eq([f.mode,f.copy,f.frame,f.rgb,pixels.length,f.gl,q.live],
    ['live',null,r.count,sha(pixels),3*width*eye,[0,1].map(e=>gl(pixels,eye,e)),f.rgb]);
  assert(pixels.equals(b.held)&&pixels.equals(b.again));
  eq([r.phase,r.catch?.steps??0,r.t,r.result?.caughtBy??null,q.black,q.t,q.beam,r.veil.dark],
    [warm?'caught':'night',age,(step-1)/hz,warm?'statue':null,false,r.t,warm&&age!==12,side==='before'?17/18:0]);
  eq(r.alerts.map(j=>j.fixedAt),[111.75,296.75,528]);
  if(warm)assert(q.eyes.every(e=>e.seen.strong>0));
  else eq([r.result,r.game.pace],[null,'still']);
  const right=caption(age,r.t),line=heading(left,right,warm);
  const info={side,id,step,age,t:r.t,eye,beam:q.beam,left,right,warm,frame:f.frame,layer:'live',
    live:f.rgb,view:sha(pixels),manifest:expected.manifest,visit};
  return {info,pixels:Buffer.concat([line,pixels])};
}
export async function plates(op,dest='out/work/proof458'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),proof={},visits={},sets={},pictures=[],files=new Map(),seen=new Set();
  const cards=new Set();
  for(const id of order){
    const group=await pair(id),result=sets[id]=audit(id,group);
    for(const [side,recording] of Object.entries(group)){
      cards.add(recording.v.card);
      const key=side+'-'+id;
      proof[key]=hash(recording.store);visits[key]=recording.visit;
    }
    for(const [,,list] of spec)for(const row of list)if(row[1]===id)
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
