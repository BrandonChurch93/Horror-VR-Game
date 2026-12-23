// R616. Keep both unmodified, complete eyes. Label the separately
// lit comparison and the two distinct walks. No actor or prop removals
// are used in these plates. See FLOWS.md for the checks on the originals.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {load} from './trolley-sheet-live.mjs';
import {packages} from './trolley-sheet-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye as h} from './court-crate.mjs';
const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,source,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const early='new-early-retry',late='new-late-retry';
const plates=[
  [1202,'Original trolley and trial sheet under the flashlight in emulated VR',
    ['old-lit',4792,'In game   /   Solid block','Right grip'],
    ['new-lit',4792,'Trial   /   Room for the fingers','Right grip']],
  [1203,'Missing the edge in the beam and taking it in the dark in the trolley trial',
    ['new-lit',4718,'Trial   /   Lamplighter ahead','Flashlight on'],
    ['new-lit',4781,'First squeeze misses','194 mm away',true],
    ['new-unlit',4792,'Separate walk   /   Grip again','Flashlight off']],
  [1204,'Lamplighter patrol and catch from behind in the trolley trial',
    [early,5238,'Trial   /   Early walk from cover','87.25 s'],
    [late,'interrupted','Later walk   /   Caught from behind','83.75 s',true],
    [late,'end-12','The head is visible in both eyes','0.20 s into catch',true]]
];
const dest=resolve(folder),modes=[...new Set(plates.flatMap(p=>p.slice(2).map(q=>q[0])))];
for(const d of [...modes.map(q=>prefix+'-'+q),dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const packs=packages(source),visits={};
const {tree,game}=packs.new.summary;
for(const key of modes){
  const b=packs[key.split('-')[0]],mode=key.slice(4),item=load(prefix+'-'+key,mode,b.summary);
  const {v}=item;
  eq(network(v,b),{requests:123,distinct:122});
  eq([v.eye,v.query.xrlight,v.first.seed,v.before.phase],[h,'left',20,'title']);
  visits[key]=item;
}
const unique=new Set();
const pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,step,left,right,alarm=false] of rows){
    const tag=typeof step==='number'?'step-'+step:step,name=tag,q=visits[visit];
    const all=q.v.shots.filter(s=>s.label===tag);eq(all.length,1);
    const f=all[0],a=q.v.log[f.index],img=f.frames[0];
    eq([f.step,f.clock,f.display.frame,f.display.identical,img.frame,img.gl],
      [a.game.steps,a.clock,a.count,true,a.count+1,f.display.gl]);
    eq([img.mask,a.draws.omit,a.tabletState,a.views,a.light],[false,false,false,2,'left']);
    eq(f.frames.map(q=>q.mask),[false,n===1204?true:'trolley',false]);
    if(n!==1204){
      eq([a.phase,a.game.phase,a.torch.on,a.edge.code,a.edge.held,a.pulses,f.trolley.shown],
        ['night','free',visit.endsWith('-lit'),'H9',step===4792,+(step===4792),true]);
      if(step===4781)eq([Math.round(Math.hypot(...a.hand.map((x,i)=>x-a.cur.handle[i]))*1e3),a.near,a.controls.right.buttons[1]],[194,false,1]);
      if(step===4718)eq(a.actors[1].mode,'patrol');
    }else if(visit===early){
      eq([a.phase,a.player.hidden,a.actors[1].mode,a.veil.cut,a.t,q.v.final.t,q.v.final.result],['night','H9','patrol',0,87.25,100,null]);
    }else{
      const age=tag==='interrupted'?0:12;
      eq([a.t,a.phase,a.game.phase,a.catch.steps,a.result.caughtBy,a.veil.cut,a.clock-q.v.interruption.clock],
        [83.75,'caught','hidden',age,'lamp',0,age]);
      const area=f.head.map(runs=>runs.reduce((k,[,length])=>k+length,0));
      eq(area,age?[16091,16064]:[0,0]);
    }
    assert(img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([0,1].map(e=>gl(data,h,e)),f.display.gl);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,requested:name,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:q.visit,y:blocks.length*rh+band});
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
eq(unique.size,plates.reduce((n,plate)=>n+plate.length-2,0));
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
