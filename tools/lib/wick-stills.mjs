// R694. Full stereo readbacks. The steel omission is a diagnostic,
// clearly labelled in the margin. Never replace a moving view with it.
// DIORAMA=out/work/diorama532 node tools/lib/wick-stills.mjs write|read [capture] [dest]
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './sill-build.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {cut} from './bolt-route.mjs';
import {open} from './wick-run.mjs';
import {frame} from './wick-eyes.mjs';
import {schedule} from './wick-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1444,'Staff locker at the same instant with the steel in place and hidden for a test in emulated VR',[
    [12,'live','Player view  /  The locker blocks the lunge'],
    [12,'steel','Test only  /  Same pose without the steel']]],
  [1445,'Lamplighter stand-in coming through the locker front in emulated VR',[
    [17,'live','Player view  /  The entry fade has cleared'],
    [18,'live','One step later  /  The head breaks through'],
    [22,'live','The Lamplighter reaches the guard']]]
];
export async function plates(op,recording,dest='out/work/proof451',data=null){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const {result:{tablet:a},store}=data??await open(recording);
  const {game,tree,manifest}=current,{v,visit}=a,renderer=v.card;
  const pictures=[],files=new Map(),shown=new Set(),plan=schedule('tablet');
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  eq(v.summary,current);eq(v.eye,eye);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const [age,layer,left] of list){
      const select=a.observations.filter(({s})=>s.step===cut&&s.age===age);
      eq(select.length,1);
      const [{s,r,b}]=select,info=frame(select[0],plan),test=layer!=='live';
      const f=s.frames.find(q=>q.mode===layer),pixels=b[layer],right='Step +'+age;
      eq([r.phase,r.player.room,r.t,r.views,r.caught.black,r.result.caughtBy,r.game.phase,r.game.hidden],
        ['caught','staff',300.75,2,false,'lamp','entering',5]);
      eq([r.game.tablet,r.game.torch,r.torch.on],[false,false,r.caught.beam]);
      assert(Math.abs(r.veil.dark-Math.max(0,(17-age)/18))<1e-7);
      eq([pixels.length,sha(pixels),f.gl],[width*eye*3,f.rgb,[0,1].map(e=>gl(pixels,eye,e))]);
      if(test){
        eq([n,age,layer,left.startsWith('Test only')],[1444,12,'steel',true]);
        for(const e of info.eyes)assert(!e.actor[0]&&e.marks.steel.actor[4]>0);
      }else{
        eq([f.copy,f.frame,s.draw.mode],[null,r.count,'moving']);
        if(age===12)for(const e of info.eyes)eq([e.bulb,e.actor[0]],['inside',0]);
        if(age>=18)for(const e of info.eyes)assert(e.actor[0]>0);
      }
      assert(!shown.has(f.rgb));shown.add(f.rgb);
      used.push({id:v.mode,step:cut,age,t:r.t,eye,beam:r.torch.on,left,right,warm:!test,
        y:band+rows.length*rh,frame:f.frame,layer,live:sha(b.live),shown:f.rgb,
        removed:sha(b[test?'steelLamp':'noLamp']),fade:r.veil.dark,manifest,visit,scale:1,crop:'whole'});
      rows.push(Buffer.concat([heading(left,right,!test),pixels]));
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
  const doc={game,tree,manifest,renderer,proof:hash(store),visits:{tablet:visit},band,quality,pictures};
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
  const [op,recording,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,recording,dest);
}
