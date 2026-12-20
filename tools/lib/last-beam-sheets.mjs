// R478/479/480. Complete desktop views at their original display dimensions.
// Nothing drawn over the game; no exposure change or copied-out prompts.
// node tools/lib/last-beam-sheets.mjs VISITS PAIR GLANCE write|read OUT
// node tools/lib/last-beam-sheets.mjs VISITS GLANCE ESCAPE write|read OUT --sprint
// node tools/lib/last-beam-sheets.mjs VISITS ESCAPE ARC write|read OUT --arc
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync,readdirSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import sharp from 'sharp';
import {local} from './inset-saved.mjs';
import {size,sha} from './locker-night.mjs';
import {load,paired} from './last-beam-read.mjs';
import {turnChecks} from './last-beam-review.mjs';
import {arcDigest} from './last-beam-arc.mjs';
const [folder,prior,current,mode,out,option,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const rolling=option==='--arc',running=option==='--sprint'||rolling;assert(!option||running);
eq(extra,[]);local(folder,prior,current,out);assert(['write','read'].includes(mode));
const b=read(prior),c=read(current),p=JSON.parse(b),q=JSON.parse(c);
const v=running?[q.measured]:[...p.views,q.turned];
const a=(running?[rolling?'arc':'sprint']:[34245,34260,'glance']).map(id=>load(folder,id));
eq(v.map(t=>[t.page,t.views]),a.map(t=>[t.page,t.views]));
if(running){
  eq([q.control,q.prefix.oldHit,q.prefix.remaining],[sha(b),34636,1.25]);
  eq([q.tent.night.win,q.tent.night.jobsFixed,q.tent.night.clock],[true,3,'6:00 AM']);
  if(rolling){
    eq([q.loss,q.measured.identity,q.prefix.hashes,q.tent.night],[p.control,p.measured.identity,p.prefix.hashes,p.tent.night]);
    eq([q.commands,a[0].v.commands,q.vision.turns.length],[arcDigest,arcDigest,78]);
    assert(q.path.now.largest<q.path.before.largest);
  }else{
    eq(p.turned.order.result.caughtBy,'lamp');
    eq(q.measured.identity,p.turned.identity);
  }
}else{
  eq(q.pair,sha(b));
  eq(paired(a[0],a[1],p.views),p.proof);
  eq(turnChecks(a[1],a[2],v[1],v[2]),{variation:q.variation,pass:q.pass});
}
const cfg=JSON.parse(read('config/showcase.json')),s=cfg.status,quality=s.jpgQuality;
const width=size.width,h=size.height,band=80,height=2*(band+h);
assert(width>=s.pictureWidth[0]&&width<=s.pictureWidth[1]&&height<=s.pictureMaxHeight);
const recording=rolling?{escape:sha(b),arc:sha(c)}:running?{glance:sha(b),escape:sha(c)}:{pair:sha(b),glance:sha(c)};
const record={...recording,quality,band,pictures:[]};
sharp.concurrency(1);sharp.cache(false);
if(mode==='write')mkdirSync(out);
function keep(name,bytes){
  const st=statfsSync('.'),file=join(out,name);
  assert(st.bsize*st.bavail>2101248*1024+bytes.length+65536);
  if(mode==='write')write(file,bytes,{flag:'wx',flush:true});
  assert(read(file).equals(bytes));
}
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading([left,right],amber){
  const style=bold=>['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',bold?'42':'37'];
  const extent=(str,bold)=>{
    const [w,h]=mag([...style(bold),'label:'+str,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<=band-16);return w;
  };
  const x=width-30-extent(right,false);assert(x>extent(left,true)+86);
  const color=amber?'#ffcb87':'#a5dae5';
  const rgb=mag(['-size',width+'x'+band,'xc:'+(amber?'#30251d':'#122631'),'-gravity','West',
    '-fill',color,'-draw','rectangle 0,0 7,'+(band-1),
    ...style(true),'-fill','#fbf7ed','-annotate','+32+0',left,
    ...style(false),'-fill',color,'-annotate','+'+x+'+0',right,'-depth','8','rgb:-']);
  eq(rgb.length,3*width*band);return rgb;
}
async function sheet(n,description,shots){
  const pieces=[],used=[];
  for(const [visit,key,at,body,phase,beam,labels,amber] of shots){
    const src=a[visit],proof=v[visit].photos[key];
    const f=src.v.frames.find(f=>f.name===key),pic=src.v.photos.find(p=>p.name===key);
    eq([f.t,f.body,f.phase,f.torch],[at,body,phase,beam]);
    const data=read(join(src.dir,pic.filename));
    eq([pic.stored,pic.bytes],[sha(data),data.length]);
    eq(proof,{filename:pic.filename,sha:pic.stored,rgb:pic.rgb});
    const {data:panel,info}=await sharp(data,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[width,h,3]);
    if(key==='switch')eq(sha(panel),pic.rgb);
    if(key==='aisle'){
      const proj=v[visit].projections.find(p=>p.name==='aisle');
      eq(proj.behind,visit===1);eq(proj.excluded,visit===1);
      eq((v[visit].walked.steps-body)/60,1.75);
      if(visit===2)assert(q.patches.find(x=>x.name===key).region.inner>0);
    }
    if(key==='tent')eq([f.player.hidden,f.screen.prompt],['H12','E: get out']);
    if(key==='down')eq([f.screen.words,v[visit].order.result.jobsFixed],['6 AM. The chain drops from the front doors.',3]);
    if(running){
      if(key==='before'){
        eq(body+1,q.prefix.firstDifferent);
        assert(q.vision.visible.find(v=>v.body===body).region.inner>0);
      }
      if(rolling&&key==='break'){
        eq(body,q.prefix.firstDifferent);eq(src.r.senses[at*4].mode,'chase');
        const p=q.vision.visible.find(v=>v.body===body);
        assert(p.region.inner>0&&p.region.amber>0);
      }
      if(rolling&&['sweep','reverse','near','run','lost','toward'].includes(key)){
        eq(q.vision.away.find(v=>v.name===key).body,body);
        eq(src.r.traces[body-1][6],'free');
        eq(src.r.senses[at*4].seen,at<=577.25);
      }
      if(key==='next')eq([body,src.r.senses[at*4].mode],[q.prefix.oldHit,'chase']);
      if(key==='offer')eq(f.dom,q.tent.offer);
      if(rolling&&key==='toward'){
        eq([f.dom.visible,f.dom.text,f.screen.prompt],[true,...Array(2).fill('Click: pick up a gauntlet (Table of helmets)')]);
      }
      if(rolling&&key==='quit'){
        eq([f.player.hidden,f.screen.prompt,src.r.senses[at*4].mode],['H12','E: get out','patrol']);
        eq(q.tent.events.at(-1),{t:at,type:'giveup',who:'lamp'});
      }
      if(key==='cross')eq([f.screen.hidden,src.r.traces[body-1][6]],[.6,'entering']);
      if(key==='cross'||key==='tent')eq(src.r.senses[at*4].mode,'search');
      if(key==='report')eq([f.screen.last,src.r.history[0]],[q.tent.night.line,q.tent.night]);
    }
    pieces.push(heading(labels,amber),panel);
    used.push({visit,id:src.v.id,key,body,at,beam,phase,labels,y:band+used.length*(band+h),height:h,source:proof.sha,panel:sha(panel)});
  }
  const raw=Buffer.concat(pieces);eq(raw.length,3*width*height);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',description)
    .replace('<width>',width).replace('<height>',height);
  const jpg=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();eq(rgb.length,raw.length);
  keep(name,jpg);
  record.pictures.push({n,name,width,height,bytes:jpg.length,before:sha(raw),sha:sha(jpg),rgb:sha(rgb),used});
  console.log(name,jpg.length,sha(jpg));
}
if(rolling){
  await sheet(863,'Turning away from the Lamplighter on the first running steps',[
    [0,'break',576,34561,'night',false,['First running step','Lamplighter in sight'],true],
    [0,'sweep',576.25,34576,'night',false,['Turning past the case','0.25 s later'],false]
  ]);
  await sheet(864,'Gauntlet and campaign tent prompts on the same approach',[
    [0,'toward',578.25,34696,'night',false,['Running toward cover','Gauntlet offered'],true],
    [0,'offer',578.5,34725,'night',false,['At the tent','Before pressing E'],false]
  ]);
  await sheet(865,'The Lamplighter searching and giving up seen from inside the tent',[
    [0,'tent',580.25,34816,'night',false,['Inside the tent','Still being hunted'],true],
    [0,'quit',588.75,35326,'night',false,['The hunt ends','8.5 s later'],false]
  ]);
}else if(running){
  await sheet(860,'Lamplighter in pursuit and the sprint through the Armour hall',[
    [0,'before',575.75,34560,'night',false,['Just before turning','Lamplighter in sight'],true],
    [0,'next',577.25,34636,'night',false,['Running for the tent','1.25 s into the sprint'],false]
  ]);
  await sheet(861,'Campaign tent prompt and the view on the way inside',[
    [0,'offer',578.5,34725,'night',false,['At the tent','Before pressing E'],false],
    [0,'cross',579.5,34771,'night',false,['Slipping inside','Still being hunted'],true]
  ]);
  await sheet(862,'Hiding from the Lamplighter and the night report at dawn',[
    [0,'tent',580.25,34816,'night',false,['Inside the tent','The search continues'],true],
    [0,'report',719.75,43186,'title',true,['Back at the title','6 AM  /  All three fixed'],false]
  ]);
}else{
await sheet(857,'Flashlight timing at the last repair',[
  [0,'switch',570.75,34246,'night',false,['Off after 4.00 s','No Lamplighter hunt'],false],
  [1,'switch',570.75,34246,'night',true,['Still on at 4.00 s','Hunt starts at 4.25 s'],true]
]);
await sheet(858,'Looking back during the Armour hall chase',[
  [1,'aisle',575.5,34531,'night',false,['Facing forward','1.75 s before the catch'],false],
  [2,'aisle',575.5,34531,'night',false,['Looking back','1.75 s before the catch'],true]
]);
await sheet(859,'From the campaign tent to dawn',[
  [0,'tent',588.5,35311,'night',false,['Inside the campaign tent','Flashlight off'],false],
  [0,'down',719.75,43186,'dawn',true,['The chain drops','6 AM  /  All three fixed'],false]
]);
}
const meta=Buffer.from(JSON.stringify(record,null,2)+'\n');keep('record.json',meta);
eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(meta));
