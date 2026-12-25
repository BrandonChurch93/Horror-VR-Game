// R687. One whole, unmodified moving stereo image per row. All type
// sits in the 60 px margin outside the two 640 px square eye buffers.
// node tools/lib/sill-stills.mjs write|read [recording] [output] [R686 directory]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current as prior} from './skylip-build.mjs';
import {current} from './sill-build.mjs';
import {control,open} from './sill-run.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1423,'Left grip at the wolf diorama before and after the turn fix in emulated VR',[
    ['before','still',4189,0,'Before  /  Taking the keeper pull','Left grip'],
    ['after','still',4189,0,'Now  /  The same squeeze','Left grip']]],
  [1424,'Exit instruction at the glass before and after the fix at an 18 cm lean in emulated VR',[
    ['before','lean',5041,0,'Before  /  The Statue walks past','18 cm forward'],
    ['after','lean',5041,0,'Now  /  The same view','18 cm forward']]],
  [1425,'Leaning back and gripping the exit inside the wolf diorama in emulated VR',[
    ['after','lean',5208,0,'Leaning back from the glass','Fade clear'],
    ['after','lean',5250,0,'Back at centre','No lean'],
    ['after','still',5281,0,'Taking the inside pull','Left grip']]]
];

export async function plates(op,recording,dest='out/work/proof444',from){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const before=await control(from),after=await open(recording,before);
  const {game,tree,manifest}=current,renderer=after.result.still.v.card;
  const pictures=[],files=new Map(),shown=new Set();
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const [version,id,step,age,left,right] of list){
      const result={before,after}[version].result,expected={before:prior,after:current}[version];
      const {v,observations,visit}=result[id];
      const selected=observations.filter(({s})=>s.step===step&&(s.age??0)===age);
      eq(selected.length,1);
      const [{s,r,b}]=selected,f=s.frames[0],warm=r.phase==='caught';
      eq([v.card,v.summary,v.eye,r.views,r.i,r.game.steps,r.catch?.steps??0],
        [renderer,expected,eye,2,s.index,step,age]);
      eq([r.game.tablet,r.veil.dark,!!r.caught?.black],[false,0,false]);
      eq([f.mode,s.draw.mode,f.copy,r.count,b.live.length,sha(b.live),f.gl],
        ['live','moving',null,f.frame,3*width*eye,f.rgb,[0,1].map(e=>gl(b.live,eye,e))]);
      assert(b.held.equals(b.live)&&b.again.equals(b.live));
      assert(!shown.has(f.rgb));shown.add(f.rgb);
      used.push({version,id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,y:band+rows.length*rh,
        frame:f.frame,layer:f.mode,live:f.rgb,removed:sha(b.pursuer),manifest:expected.manifest,visit,scale:1,crop:'whole'});
      rows.push(Buffer.concat([heading(left,right,warm),b.live]));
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
  const doc={game,tree,manifest,renderer,proof:hash(after.store),control:hash(before.store),visits:after.store,band,quality,pictures};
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
  const [op,recording,dest,from,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,recording,dest,from);
}
