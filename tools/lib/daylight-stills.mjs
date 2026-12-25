// R707. Keep the live draw, mask and panel-only replays distinct.
// DIORAMA=out/work/diorama532 node tools/lib/daylight-stills.mjs labels|write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current} from './unveil-build.mjs';
import {visit} from './daylight-run.mjs';
import {control,frames} from './daylight-check.mjs';
import {which,saved,restore,narrow,target} from './daylight-panel.mjs';
import {sight} from './daylight-sight.mjs';
import {sha,hash} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1482,'First glimpse of the falling chain with the message on, off and trimmed in emulated VR',[
    [74,'live','6 AM  /  First frame with the message','Current game'],
    [74,'noBoard','Same instant  /  Message removed','Visibility test'],
    [74,'compact','Same instant  /  Smaller backing','Panel test']]],
  [1483,'Looking right as the chain falls with three VR message layouts',[
    [120,'live','Looking 18° right  /  Chain falling','Current game'],
    [120,'raised','Same turn  /  Full panel raised','Panel test A'],
    [120,'compact','Same turn  /  Smaller backing','Panel test B']]],
  [1484,'Unfinished repair message tested over the still chain in both emulated eyes',[
    [63,'live','Still chain  /  Before the drop','Winning run'],
    [63,'control','Fault message  /  Full backing','Panel test'],
    [63,'compact','Fault message  /  Smaller backing','Panel test']]]
];
export function labels(){
  for(const [,,list] of spec)for(const [,id,left,right] of list)
    heading(left,right,id!=='live');
}
function choose([age,layer,left,right],group,lab,proofs){
  const {s,r,b}=which(group,age),{v,visit}=group;
  frames({s,r,b});
  eq([v.summary,v.device,v.eye,r.views,r.i,v.first.night,v.first.seed,r.player.room],
    [current,'Meta Quest 3',eye,2,s.index,1,9,'lobby']);
  eq([r.phase,r.game.steps,r.t,r.veil.dark,r.result.win,r.result.jobsFixed,r.nightClock],
    ['dawn',43186,719.75,0,true,3,'6:00 AM']);
  eq(s.display.visible,age!==63);
  assert(Math.abs(Math.abs(r.head.yaw)-(age===120?162:180))<1e-4);
  const scene=age===63?'locked':'fall',source=layer+'/'+scene+'/'+age;
  const warm=layer!=='live',id='before',step=r.game.steps;
  let pixels;
  if(layer==='live'||layer==='noBoard'){
    pixels=b[layer];eq(sha(pixels),s.frames.find(f=>f.mode===layer).rgb);
  }else{
    const input=lab[layer][scene],seen=input.seen.find(q=>q.k===age);
    pixels=proofs[source].live;
    eq([sha(pixels),sha(b.noBoard??b.live)],[seen.actual,seen.base]);
    assert(seen.eyes.every(e=>e.letters>0&&e.fit[0].text>0&&e.fit[0].board>0));
    if(layer!=='control')assert(seen.eyes.every(e=>!e.shared&&e.signal===e.base));
    else assert(seen.eyes.every(e=>e.shared===e.area));
  }
  eq(pixels.length,width*eye*3);
  const info={id,step,age,t:r.t,eye,left,right,warm,frame:r.count,layer,scene,
    live:sha(b.live),view:sha(pixels),manifest:current.manifest,visit};
  return {info,pixels:Buffer.concat([heading(left,right,warm),pixels])};
}
export async function plates(op,dest='out/work/proof464'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),pictures=[],files=new Map(),seen=new Set();
  const group=await visit('before'),a=saved(),b=saved(narrow);
  eq(hash(group.store),control);
  const summary=sight(group,a,b),renderer=group.v.card;
  const proof={before:control,raised:sha(read(target)),compact:sha(read(narrow))};
  const visits={before:group.visit},lab={...a.layouts,...b.layouts};
  const proofs={...restore(group,a),...restore(group,b)};
  for(const [,,list] of spec)for(const key of list)views.set(key,choose(key,group,lab,proofs));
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
