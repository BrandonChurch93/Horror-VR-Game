// R615. Three complete stereo displays per picture. No synthetic views,
// alternate exposures, hand removals, retiming or replacement backgrounds.
// node tools/lib/trolley-right-stills.mjs out/work/PREFIX write|read out/work/NEW
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './trolley-pass-check.mjs';
import {load,game} from './trolley-right-live.mjs';
import {pictures as inspect} from './trolley-right-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const early='early-retry',late='late-retry';
const plates=[
  [1199,'Missing the trolley edge and opening the right glove in emulated VR',
    [early,4781,'Squeeze too soon','194 mm away',true],
    [early,4786,'In reach, but still holding the grip','97 mm away',true],
    [early,4791,'Let go at the edge','At the grip']],
  [1200,'Fresh right grip and the Lamplighter stand-in passing the trolley in emulated VR',
    [early,4792,'Squeeze again to hide','79.75 s'],
    [early,4878,'First view from under the trolley','81.25 s'],
    [early,5238,'The Lamplighter walks past','87.25 s']],
  [1201,'Leaving two seconds later and getting caught under the trolley in emulated VR',
    [late,4838,'Same walk, two seconds later','80.5 s',true],
    [late,5015,'Under the trolley   /   Already spotted','83.5 s',true],
    [late,'end-36','The Lamplighter catches the guard','0.60 s into catch',true]]
];
const dest=resolve(folder);
for(const d of [prefix+'-'+early,prefix+'-'+late,dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={};
for(const mode of [early,late]){
  const item=load(prefix+'-'+mode,mode),{v,p}=item;
  tracking(v,p);rawGrips(v,p);
  const {views,summary}=await inspect(item);
  eq([v.summary.game,v.eye,v.query.xrlight],[game,h,'left']);
  visits[mode]={...item,views};
  console.log('Images checked',mode,summary.records);
}
const tree=visits[early].v.summary.tree;eq(tree,visits[late].v.summary.tree);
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
    const name=typeof step==='number'?'step-'+step:step;
    const q=visits[visit],shown=q.views.find(s=>s.label===name);
    assert(shown,visit+' '+name);
    const tag=shown.shown,f=q.v.shots.find(s=>s.label===tag);
    const a=q.v.log[f.index],img=f.frames[0];
    eq([f.step,f.clock,shown.clock,img.frame],[a.game.steps,a.clock,a.clock,a.count+Number(name===tag)]);
    eq([img.image.rgb,img.mask,a.draws.omit,a.tabletState,a.views],[shown.liveRGB,false,false,false,2]);
    eq([a.light,a.views,!!a.draws.omit],['left',2,false]);
    assert(!shown.black);
    if(n===1199){
      const j=blocks.length,gap=Math.round(q.p.gaps[j]*1000);
      eq([gap,a.controls.right.buttons[1],a.near,a.edge.held,a.pulses],
        [[194,97,0][j],+(j<2),j!==0,false,0]);
    }else if(name==='end-36'){
      const hit=q.v.beats.at(-1);
      eq([a.clock,a.phase,a.catch.steps,a.result.caughtBy,hit.caught,hit.witness.t,hit.witness.hidden],
        [q.v.interruption.clock+36,'caught',36,'lamp','hidden',83.75,8]);
      eq([shown.both,shown.heads],[true,true]);
    }else{
      eq([a.t,a.phase,a.torch.on],[parseFloat(right),'night',false]);
      if(step===4792)eq([a.cur.code,a.cur.held,a.pulses,a.player.room],['H9',true,1,'corridor']);
      if(step===4878){
        eq([a.player.hidden,a.actors[1].mode],['H9','patrol']);assert(Math.abs(a.veil.cut-5/6)<1e-12);
        eq(q.v.log.find(t=>t.game.phase==='hidden').i,a.i);
      }
      if(step===5238)eq([a.player.hidden,a.actors[1].mode,a.veil.cut,shown.heads,shown.both],['H9','patrol',0,true,true]);
      if(step===4838)eq([a.veil.cut,a.game.phase,shown.both,shown.heads],[0,'free',true,true]);
      if(step===5015){
        eq([a.veil.cut,a.game.phase,a.player.hidden],[0,'hidden','H9']);
        assert(q.v.beats.some(b=>b.track[1].sees&&b.witness.t<a.t));
      }
    }
    assert(img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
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
