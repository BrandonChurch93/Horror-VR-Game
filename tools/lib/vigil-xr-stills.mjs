// R582. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/vigil-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {sameNight,packets} from './vigil-xr-trace.mjs';
import {drawing,patrol} from './vigil-xr-sight.mjs';
import {door,ending} from './vigil-xr-locker.mjs';
import {watch,stationary} from './vigil-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {lenses} from './court-xr-check.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './vigil-xr-live.mjs';
import {eye as h} from './vigil-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
// Pick the visit first. "end-180" is a different picture on each
// branch: the lost night's title or the winning night's fallen chain.
const plates=[
  [1094,'Statue catch at the recorder after three repairs in emulated VR','stay',
    ['step-40708','Staying at the recorder','5:39 AM',true],
    ['end-72','Caught by the Statue stand-in','5:39 AM',true],
    ['end-180','Back at the title','Three repairs, one loss',true]],
  [1095,'Approaching the office locker and pulling it open with the left glove in emulated VR','locker',
    ['see-locker','Facing the middle locker','Flashlight off',false],
    ['miss-locker','First squeeze outside the grip','141 mm away',true],
    ['pull-last','Opening the locker','201 mm pull',false]],
  [1096,'Looking through the office locker slat and turning right in emulated VR','locker',
    ['look-out','Inside the office locker','Left grip to leave',false],
    ['watch-2742','Turning the head to the right','80 degrees',false],
    ['last-look','Last look through the slat','5:59 AM',false]],
  [1097,'Front doors at dawn and the night report after three repairs in emulated VR','locker',
    ['end-60','Chain across the front doors','6:00 AM',false],
    ['end-180','The chain drops','6:00 AM',false],
    ['end-450','Back at the title','Night 1 complete',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits=new Map(),selected=new Set();
for(const mode of new Set(plates.map(p=>p[2]))){
  const dir=prefix+'-'+mode,q=load(dir,mode),{v,plan}=q;
  const finish=mode==='locker'?[door,watch,ending]:[stationary];
  for(const check of [sameNight,packets,drawing,grips,lenses,patrol,...finish])check(v,plan);
  eq(v.summary.game,game);
  visits.set(mode,{...q,dir});
}
const {tree}=visits.get('locker').v.summary;
eq(visits.get('stay').v.summary,visits.get('locker').v.summary);
sharp.cache(false);sharp.concurrency(1);
const pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,visit,...rows] of plates){
  const q=visits.get(visit),{v,plan,dir}=q;
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [label,left,right,alarm] of rows){
    const tag=/^(end|step)-/.test(label)?label:'step-'+plan.labels[label];
    const key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);
    assert(f,visit+' '+tag);
    const a=v.log[f.index],img=f.frames[0];
    eq([f.step,f.clock],[a.game.steps,a.clock]);
    eq([a.game.torch,a.game.tablet,a.veil.dark],[false,false,0],label);
    if(right.endsWith(' AM'))eq(a.clockText,right,label);
    if(visit==='stay'){
      eq([a.game.phase,a.player.hidden,a.pulses,a.alerts.map(j=>j.fixedAt)],['free',null,6,[222.75,343.5,602.5]]);
      if(tag==='step-40708')eq([a.phase,a.actors[0].mode,a.torch.on,a.result],['night','chase',false,null]);
      else{
        eq([a.result.win,a.result.caughtBy,a.result.jobsFixed],[false,'statue',3]);
        if(tag==='end-72')eq([a.phase,a.catch.steps,a.caught.black],['caught',72,false]);
        else eq([a.phase,a.title.includes(a.reports[0].line)],['title',true]);
      }
    }else if(n<1097){
      eq(a.torch.on,false);
      eq([a.player.room,a.phase,a.alerts.map(j=>j.fixedAt)],['office','night',[222.75,343.5,602.5]]);
      eq(plan.timeline[f.index].label,label);
      if(label==='see-locker')eq([a.game.phase,a.game.pace,a.pulses,a.cur.code],['free','still',6,'H22']);
      else if(n===1095){
        eq([a.cur.code,a.cur.held,a.cur.spent,a.pulses,a.controls.left.buttons[1]],
          ['H22',label!=='miss-locker',label==='pull-last',label==='pull-last'?7:6,1]);
        const distance=label==='miss-locker'?Math.hypot(...a.hand.map((x,j)=>x-a.cur.rest[j])):a.cur.rest[2]-a.hand[2];
        eq(Math.round(1000*distance),parseInt(right));
      }
      if(n===1096){
        eq([a.game.phase,a.player.hidden,a.cur.mode,a.hide.on,a.pulses],['hidden','H22','out',true,7]);
        const degrees=360/Math.PI*Math.asin(a.controls.head[4]);
        assert(Math.abs(degrees-(label==='watch-2742'?-80:0))<.00001);
      }
    }else{
      eq([a.reports.length,a.reports[0].jobsFixed,a.result.win,a.result.hides],[1,3,true,4]);
      const done=tag==='end-450';
      eq(a.phase,done?'title':'dawn');
      if(done)assert(a.title.includes(a.reports[0].line));
      else eq(+a.links[13].toFixed(2),tag==='end-60'?1.15:.05);
    }
    assert(!img.mask&&img.image.webp);
    const b=fs.readFileSync(join(dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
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
