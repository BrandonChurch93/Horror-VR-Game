// R594. Both 640px eyes per comparison row; both 800px eyes in the first view. The captions are
// outside both pictures. No change to exposure, depth or game pixels.
// node tools/lib/locker-gap-stills.mjs write|read OUT OLD_LEFT OLD_RIGHT NEW_LEFT NEW_RIGHT LAYERS_LEFT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './cover-audit.mjs';
import {compare} from './locker-gap-check.mjs';

const eq=assert.deepEqual,h=640,width=2*h,band=60,channels=3,rh=h+band;
const [op,folder,...args]=process.argv.slice(2);
eq(args.length,5);const inside=load(args.pop());assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {runs}=await compare(args);
const records=args.map(load),{game,tree}=records[2].v.summary;
eq(records.map(a=>a.visit),runs.map(a=>a.visit));
const names=['old-left','old-right','new-left','new-right'];
const plates=[
  [1131,'Left controller reconnecting during a pull on the office locker in emulated VR',
    ['old-left','h22-gone-in-returned','Before   /   Reconnected','Entry requested',true],
    ['new-left','h22-gone-in-returned','Now   /   Same closed grip','No entry',false],
    ['new-left','h22-gone-in-clear','After a fresh pull','Inside the office locker',false]],
  [1132,'Right controller reconnecting during a push out of the office locker in emulated VR',
    ['old-right','h22-gone-out-returned','Before   /   Reconnected','Exit requested',true],
    ['new-right','h22-gone-out-returned','Now   /   Same closed grip','Still inside',false],
    ['new-right','h22-gone-out-clear','After a fresh push','Back in the Security office',false]]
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
    const capture=records[names.indexOf(visit)],{v,part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const event=v.visits.find(r=>tag.startsWith(r.id+'-'));
    const a=event.log.find(s=>event.id+'-'+s.key===tag),img=f.frames[0];
    eq([a.frame,a.step,a.cut,img.rig],[img.frame,f.step,0,a.rig]);
    const early=visit.startsWith('old-'),enter=tag.includes('-in-');
    const test=enter?event.entry:event.exit;
    eq([alarm,test.continued],[early,early]);
    if(tag.endsWith('-clear')){
      eq([early,a.spot,a.phase,a.shell,a.torch],[false,enter?event.code:null,enter?'hidden':'free',enter,false]);
      assert(event.log.some(q=>q.key===(enter?'in-fresh':'out-fresh')&&q.edge.held));
    }else{
      eq([a.phase,a.edge.held,a.edge.spent,a.use,a.squeeze],[enter?'free':'hidden',early,early,early,1]);
      eq(tag.endsWith('-returned'),true);
      const lost=event.log.find(f=>f.key===(enter?'in-lost':'out-lost'));
      eq([lost.missing,lost.pad.connected,lost.n,a.missing,a.pad.connected],['source',false,0,null,true]);
      assert(a.trace.grip[0]);if(early)eq(a.edge.d,a.edge.need);else assert(a.edge.d<a.edge.need/2);
    }
    assert(img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    eq(data.every(b=>b===0),false,key+' black');
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:capture.visit,y:blocks.length*rh+band});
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
// The normal, unaltered left-hand placement, not an omission or a depth display.
{
  const {v,visit,part}=inside,p=v.views[0],f=p.frames[0],n=1133,height=800,width=1600;
  eq(v.summary,records[2].v.summary);eq(v.stop,null);
  eq([v.config.name,p.stand,p.step,p.label,f.omit,f.image.rgb,p.frames.at(-1).image.rgb],
     ['layers-left',true,1338,'in-clear','game',p.frames.at(-1).image.rgb,f.image.rgb]);
  eq([p.subject.name,p.subject.shown,p.hide.on,p.hide.i,f.masks],['statue',true,true,21,[1,1]]);
  const name='Horror VR Game - 1133 - Statue stand-in seen from the office locker in both emulated eyes - 1600x800.jpg';
  const src=part('in-clear.webp');eq(sha(src),f.image.webp);
  const data=await sharp(src).removeAlpha().raw().toBuffer();eq(sha(data),f.image.rgb);
  eq([gl(data,height,0),gl(data,height,1)],f.gl);
  const b=await sharp(data,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  let sum=0;for(let k=0;k<data.length;k++)sum+=Math.abs(data[k]-rgb[k]);
  const used=[{visit:'layers-left',tag:p.label,step:p.step,t:p.clock,source:sha(src),rgb:sha(data),original:f.image.raw,record:visit,y:0}];
  const metric=[{y:0,height,rgb:sha(rgb),mean:+(sum/data.length).toFixed(5)}];
  add(name,b);pictures.push({n,name,width,height,used,master:sha(data),bytes:b.length,sha:sha(b),rgb:sha(rgb),metric});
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
