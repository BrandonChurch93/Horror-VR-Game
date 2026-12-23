// R614: display both complete 640px eyes from the player frame. Only the
// heading is new. No annotation, exposure correction or enlarged words.
// node tools/lib/service-stills.mjs write|read OUTPUT OLD NEW RIGHT LEFT_OLD LEFT_NEW
// RIGHT is the new close-sampled right-flashlight recording. OLD and NEW
// are the original sparse approaches. Use service-proof.mjs for each pair.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,join,resolve} from 'node:path';
import sharp from 'sharp';
import {eye} from './court-crate.mjs';
import {load} from './service-proof.mjs';
import {letters} from './service-eyes.mjs';
import {sha,hash} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';

const [op,output,...inputs]=process.argv.slice(2);
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status;
const band=60,width=eye*2,channels=3,rh=band+eye,quality=st.jpgQuality;
eq(eye,640);eq(inputs.length,5);assert(['read','write'].includes(op));
assert(st.pictureWidth[0]<=width&&width<=st.pictureWidth[1]);
const keys=['old','new','return','leftOld','leftNew'];
const plates=[
  [1196,'Light switch warning before and after the turn fix in emulated VR',
    ['old',4569,'Before   /   The warning runs off the edge','76 s'],
    ['new',4569,'Now   /   Same turn toward cover','76 s']],
  [1197,'Right trigger warning on the second turn before and after in emulated VR',
    ['leftOld',4619,'Before   /   Flashlight in the left hand','76.75 s'],
    ['leftNew',4619,'Now   /   Right trigger in view','76.75 s']],
  [1198,'Turning back to the switch and reaching the trolley grip in emulated VR',
    ['return',4593,'Turning back toward the switch','76.5 s'],
    ['return',4845,'Left glove at the trolley','80.5 s']]
];
assert(plates.length>=st.attachments[0]&&plates.length<=st.attachments[1]);
for(const dir of [...inputs,output]){
  const parent=dirname(resolve(dir));eq(parent,resolve('out/work'));eq(fs.realpathSync(parent),parent);
}
eq(new Set([...inputs,output].map(x=>resolve(x))).size,inputs.length+1);
sharp.cache(false);sharp.concurrency(1);
const sources={},loaded={};
const ids=['0329b06f159e291c17c8ebcc8d8a8c6a845f1753','9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1'];
const builds=['ccec90dc8977a53d29fdd7981bd76860df08dd69c219df875c39434c6ff73701',
  'b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536'];
for(const [i,key] of keys.entries()){
  const dir=inputs[i];eq(fs.realpathSync(dir),resolve(dir));
  const {v,get,visit}=load(dir),old=i===0||i===3,dense=i>1;
  eq([v.summary.game,v.summary.manifest,v.eye,v.query.seed,v.shots.length],
    [ids[+!old],builds[+!old],eye,20,dense?8:11]);
  eq([v.errors,v.blocked,v.failed,v.interruption],[[],[],[],null]);
  eq(hash(v.log.map(s=>s.controls)),v.commands);
  const words=await letters(v,get);
  sources[key]={visit,game:v.summary.game,commands:v.commands,words:hash(words)};
  loaded[key]={v,get,words,old,dense};
}
for(const [a,b] of [['old','new'],['leftOld','leftNew']]){
  eq(loaded[a].v.beats,loaded[b].v.beats);
  eq(sources[a].commands,sources[b].commands);
  eq(loaded[a].words.map(t=>t.texture),loaded[b].words.map(t=>t.texture));
}
const {game,tree}=loaded.new.v.summary;
const record={game,tree,band,quality,sources,pictures:[]},files=new Map();
for(const [n,title,...rows] of plates){
  const used=[],parts=[],height=rows.length*rh;assert(height<=st.pictureMaxHeight);
  for(const [visit,step,left,right] of rows){
    const {v,get,words,old,dense}=loaded[visit],tag='step-'+step;
    const s=v.shots.find(x=>x.label===tag),f=s.frames[0],r=v.log[s.index];
    const u=words.find(x=>x.k===step),alarm=old,cover=step===4845;
    eq([s.step,r.game.steps,s.clock,s.display.frame,s.display.identical,f.gl,f.frame],
      [step,step,r.clock,r.count,true,s.display.gl,r.count+Number(!dense)]);
    eq(s.frames.map(q=>q.mask),dense?['live','actors','hands']:[false,true,false]);
    eq([r.phase,r.page,r.game.phase,r.player.room,r.player.hidden,r.veil.dark,r.veil.cut,r.torch.on,r.light],
      ['night',null,'free',cover?'corridor':'hall',null,0,0,false,step===4619?'left':'right']);
    eq([r.views,r.tabletState,r.draws.omit,r.t,r.game.focus],
      [2,false,false,parseFloat(right),cover?{kind:'hide',i:8}:{kind:'switch',i:6}]);
    eq(u.prompt,cover?'Left grip on the edge: hide in here (Trolley under a dust sheet)':
      (step===4619?'Right':'Left')+' trigger: light switch (the breaker is out)');
    for(const e of u.eyes)assert(old?e.cut>0&&e.inkOutside>0:e.cut===0&&e.inkOutside===0);
    const webp=get(tag+'.webp'),{data,info}=await sharp(webp).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(webp),sha(data)],[width,eye,channels,f.image.webp,f.image.rgb]);
    parts.push(heading(left,right,alarm),data);
    used.push({visit,tag,step,t:r.t,left,right,alarm,source:sha(webp),rgb:sha(data),y:used.length*rh+band,
      missing:u.eyes.map(q=>q.cut),outlineAndFill:u.eyes.map(q=>q.inkOutside)});
  }
  const master=Buffer.concat(parts);eq(master.length,width*height*channels);
  const jpg=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(master.length,rgb.length);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  eq(basename(name),name);assert(!files.has(name));files.set(name,jpg);
  record.pictures.push({n,name,width,height,used,master:sha(master),bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb)});
}
files.set('record.json',Buffer.from(JSON.stringify(record,null,2)+'\n'));
if(op==='write'){
  const f=fs.statfsSync('.'),total=[...files.values()].reduce((s,b)=>s+b.length+4096,1048576);
  assert(f.bavail*f.bsize>2101248*1024+total);fs.mkdirSync(output);
}
eq(fs.realpathSync(output),resolve(output));
for(const [name,b] of files){
  const p=join(output,name);
  if(op==='write')fs.writeFileSync(p,b,{flag:'wx',flush:true});
  eq(fs.realpathSync(p),resolve(p));eq(fs.statSync(p).nlink,1);assert(b.equals(read(p)));
  console.log(name,b.length,sha(b));
}
eq(fs.readdirSync(output).sort(),[...files.keys()].sort());
