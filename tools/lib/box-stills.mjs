// R637. Keep the entire stereo pair at its native size. Amber labels
// distinguish test redraws from the unmodified player's view.
// node tools/lib/box-stills.mjs out/work write|read DEST
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve,basename} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {trial} from './shield-build.mjs';
import {heading} from './second-xr-stills.mjs';
import {readVisit} from './box-live.mjs';
import {decode} from './box-pixels.mjs';
import {verify} from './box-cloud.mjs';

const [w,op,dest,...extra]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(extra,[]);eq(fs.realpathSync(w),resolve('out/work'));eq(resolve(w),fs.realpathSync(w));
assert(dest&&['read','write'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));
else eq(fs.realpathSync(dest),resolve(dest));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status;
const width=1280,eye=640,band=60,h=eye+band,channels=3,quality=cfg.jpgQuality;
assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
const spec=[
  [1248,'Listener stand-in at the closest pose with and without the sentry box mask in emulated VR',[
    ['search','step-2836',0,'Sentry box  /  standing','Closest pose'],
    ['search','shell-2836',0,'Test  /  mask removed','Same pose and light'],
    ['search','shell-2836',1,'Test  /  Listener removed too','Same pose and light']]],
  [1249,'Pushing out during the search and the Listener catch in emulated VR',[
    ['search','step-2898',0,'Left grip  /  149 mm','Search in progress'],
    ['search','step-2985',0,'Sneaking across the hall','Last step before contact'],
    ['search','end-12',0,'Caught by the Listener','Stand-in at the lower edge']]],
  [1250,'Waiting ten seconds longer and sneaking five metres into the Armour hall in emulated VR',[
    ['patrol','step-3498',0,'Left grip  /  149 mm','Ten seconds later'],
    ['patrol','step-3586',0,'Half a metre out','Listener on patrol'],
    ['patrol','step-3856',0,'Five metres out','Still free']]],
  [1251,'Leaning inside the sentry box on the cloud GPU and in the software comparison in emulated VR',[
    ['cloud','step-2821',0,'Cloud T4  /  leaning down','47 s, normal view'],
    ['patrol','step-2821',0,'Software  /  same lean','47 s, normal view'],
    ['patrol','shell-2821',0,'Test  /  mask removed','Software, same instant']]]
];
const visits=new Map(['search','patrol'].map(k=>[k,readVisit(join(w,'box484-'+k),k)]));
const hw=await verify();
const frames=new Map(),files=new Map(),pictures=[],unique=new Set();
function put(name,b){
  eq(basename(name),name);assert(!files.has(name));
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
  files.set(name,b);
}
for(const [n,title,items] of spec){
  const blocks=[],used=[];
  for(const [visit,tag,index,left,right] of items){
    const key=visit+':'+tag,id=key+':'+index;
    assert(!unique.has(id));unique.add(id);
    const cloud=visit==='cloud',test=tag.startsWith('shell-');
    eq(test,left.startsWith('Test  /  '));
    const q=visits.get(cloud?'patrol':visit);
    const s=q.v.shots.find(s=>s.label===tag),row=q.v.log[s.index],f=s.frames[index];
    const mask=test?(index?'shell-listener':'shell'):0;
    eq([row.views,s.clock,row.clock,f.mask,f.draws.omit,f.draws.error],[2,row.clock,s.clock,mask,false,0]);
    assert(f.draws.canvas>0&&!f.draws.skipped);
    if(tag==='end-12'){
      eq([s.step,row.phase,row.clock-q.v.log.find(l=>l.k===2986).clock,q.v.interruption.result.caughtBy],
        [2986,'caught',12,'listener']);
    }else{
      eq([row.k,row.phase,row.now.k,row.now.torch,row.now.copy.code],[s.step,'night',s.step,false,'N17']);
      if(s.step===2836)eq(row.figure.at,[.45,0,14.85]);
      if(s.step===2821)eq([row.now.t,row.figure.at],[47,[.48,0,14.88]]);
      if([2898,3498].includes(s.step)){
        eq([row.grip.code,Math.round(row.grip.d*1000),row.pulses,row.grip.held,row.now.mode],
          ['H11',149,1,true,visit]);
      }
      if([2985,3586,3856].includes(s.step)){
        eq([row.game.phase,row.game.pace,row.pulses,row.now.mode],['free','sneak',2,visit]);
        assert(Math.abs((row.game.x-.9)-({2985:29/60,3586:.5,3856:5})[s.step])<1e-6);
      }else eq([row.game.phase,row.grip.code],['hidden','H11']);
    }
    if(test){
      const ref=q.v.shots.find(x=>x.label==='step-'+s.step);
      eq([s.index,ref.identical,f.head,f.words],[ref.index,true,ref.frames[0].head,ref.frames[0].words]);
      eq(s.frames.map(f=>f.mask),['shell','shell-listener']);
    }
    if(cloud)eq([s.step,hw.r.frame.k,hw.r.frame.mask],[2821,2821,0]);
    else if(!frames.has(key))frames.set(key,await decode(q.dir,s));
    const visible=cloud?hw.rgb:frames.get(key)[index];
    eq(sha(visible),cloud?hw.r.rgb:f.image.rgb);assert(visible.some(x=>x));
    used.push({visit,tag,index,step:s.step,clock:s.clock,mask,live:!test,left,right,
      record:cloud?hw.receipt:q.visit,source:cloud?hw.r.pngSha:f.image.webp,
      rgb:sha(visible),y:blocks.length*h+band});
    blocks.push(Buffer.concat([heading(left,right,test),visible]));
  }
  const height=h*blocks.length;assert(height<=cfg.pictureMaxHeight);
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  const master=Buffer.concat(blocks);eq(master.length,width*height*channels);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((row,i)=>{
    const out=rgb.subarray(i*row.length,(i+1)*row.length);
    let delta=0;for(let j=0;j<row.length;j++)delta+=Math.abs(row[j]-out[j]);
    const mean=+(delta/row.length).toFixed(5);assert(mean<8);
    return {y:i*h,rgb:sha(out),mean};
  });
  put(name,b);pictures.push({n,name,width,height,used,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),metric});
  console.log(n,name,sha(b),b.length);
}
eq(unique.size,12);
const record={game:trial.game,tree:trial.tree,manifest:trial.manifest,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
put('record.json',serial);
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
console.log('record.json',op,sha(serial));
