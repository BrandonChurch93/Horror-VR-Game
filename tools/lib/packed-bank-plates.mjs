// The two nested production visits, not frames from a development server.
// node tools/lib/packed-bank-plates.mjs REPORT NEST_D NEST_Q FOLDER [--verify]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,size,atBody} from './locker-night.mjs';
import {mounts} from './static-night-package.mjs';
import {packed} from './comfort-release.mjs';

const eq=assert.deepEqual;
const [study,desk,quest,dest,mode,...extra]=process.argv.slice(2);
assert(!extra.length&&(!mode||mode==='--verify')&&dirname(resolve(dest))===resolve('out/work'));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const bytes=read(study),s=JSON.parse(bytes);
eq([s.localOnly,s.game,s.tree,s.manifest,s.live,s.cues.names],[true,packed.game,packed.tree,packed.manifest,'UNKNOWN',216]);
assert(s.rejected>0);
const w=size.width;
assert(w>=status.pictureWidth[0]&&w<=status.pictureWidth[1]);
const runs=[desk,quest].map((dir,i)=>{
  const b=read(join(dir,'record.json.gz')),r=JSON.parse(gunzipSync(b)),row=s.results[2+i];
  eq([r.game,r.manifest,r.complete,r.scenario,r.mount,r.tier,sha(b)],
    [packed.game,packed.manifest,true,'native',mounts[1],i?'quest':'desktop',row.hash]);
  eq([row.http.failed,row.audio.replies,row.audio.done,row.audio.fallback,row.audio.completed],[null,s.cues.names,1,0,1]);
  eq([row.play.metres,row.play.lastRoom,row.play.number],[6,'sculpture',i?2:4]);
  eq(r.pictures.map(p=>p.label),i?['moon','beam']:['camera','threshold']);
  return {dir,r,row};
});
const sample=(i,key)=>runs[i].r.samples.find(a=>a.label===key);
const cam=sample(0,'camera');
eq([cam.words.name,cam.words.camera,cam.words.clock,cam.player.room],['Sculpture court',4,'12:00 AM','office']);
const here=sample(0,'threshold'),then=sample(0,'office');
eq([here.step,here.player.flashlight,here.tablet],[14,true,false]);
assert(Math.abs(Math.hypot(here.player.x-then.player.x,here.player.z-then.player.z)-3)<0.002);
const poses=runs[1].r.trace.ticks.slice(-6).map(t=>[t.x,t.z,t.yaw,t.pitch]);
eq(poses,Array(6).fill(poses[0]));
eq(['moon','beam'].map(k=>sample(1,k).player.flashlight),[false,true]);
const crop={left:320,top:160,width:640,height:432};
const spec=[
  [737,'Camera 4 on the office tablet and the run to the Sculpture court doorway',
    'Office to Sculpture court','Desktop  /  '+cam.words.clock,
    [['camera','Camera 4','Tablet detail, 2×',crop],['threshold','At the doorway','3 m from the start',null]]],
  [738,'Sculpture court from the same spot with the flashlight off and on in Quest graphics',
    'Sculpture court','Quest graphics  /  Flat screen',
    [['moon','Flashlight off','6 m from the start',null],['beam','Flashlight on','Same position and angle',null]]]
];
const ink='#0d171f',slate='#1a2a36',paper='#f6f3eb',mint='#a4e5de';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2e6});
function band(title,left,right){
  const height=title?112:72,cmd=['-size',w+'x'+height,'xc:'+(title?ink:slate)];
  let space=w-72;
  for(const [text,side,pt,color,style] of [[left,'West',title?48:36,paper,'-Bold'],[right,'East',title?33:31,mint,'']]){
    const opts=['-font',font+style+'.ttf','-pointsize',String(pt)];
    const [tw,th]=mag([...opts,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
    space-=tw;assert(space>=28&&th<=height-10,text);
    cmd.push(...opts,'-gravity',side,'-fill',color,'-annotate','+36+0',text);
  }
  const rgb=mag([...cmd,'-depth','8','rgb:-']);
  eq(rgb.length,w*height*3);
  return rgb;
}
if(!mode)mkdirSync(dest);
function emit(name,b){
  eq(basename(name),name);
  const p=join(dest,name);
  if(!mode)write(p,b,{flag:'wx'});
  assert(read(p).equals(b),name);
}
const pictures=[];
for(const [i,[n,caption,heading,sub,panels]] of spec.entries()){
  const {dir,r,row}=runs[i],parts=[band(true,heading,sub)],regions=[];
  let h=112;
  for(const [key,left,right,rect] of panels){
    const f=r.pictures.find(t=>t.label===key),frame=sample(i,key),b=read(join(dir,key+'.jpg'));
    eq([sha(b),b.length],row.pictures[key]);
    eq([f.hash,f.before,f.after,f.rule],[sha(b),frame.page.steps,frame.page.steps,frame.step]);
    eq(f.before-r.samples[1].page.steps,atBody(f.rule));
    parts.push(band(false,left,right));h+=72;
    let pic=sharp(b,{failOn:'warning'});
    const meta=await pic.metadata();eq([meta.width,meta.height,meta.format],[w,size.height,'jpeg']);
    if(rect)pic=pic.extract(rect).resize(w,rect.height*2,{kernel:'nearest'});
    const rgb=await pic.removeAlpha().raw().toBuffer(),height=rect?rect.height*2:size.height;
    eq(rgb.length,w*height*3);
    regions.push({key,original:sha(b),step:frame.step,room:frame.player.room,
      crop:rect,scale:rect?2:1,top:h,height,placed:sha(rgb)});
    parts.push(rgb);h+=height;
  }
  assert(h<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
    .replace('<width>',w).replace('<height>',h);
  const raw=Buffer.concat(parts);eq(raw.length,w*h*3);
  const jpg=await sharp(raw,{raw:{width:w,height:h,channels:3}})
    .jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  emit(name,jpg);
  const rgb=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(rgb.length,raw.length);
  pictures.push({n,name,width:w,height:h,sha:sha(jpg),rgb:sha(rgb),bytes:jpg.length,visit:row.hash,regions});
  console.log(name,sha(jpg),jpg.length);
}
const rec=Buffer.from(JSON.stringify({study:sha(bytes),quality:status.jpgQuality,pictures},null,2)+'\n');
emit('record.json',rec);
eq(readdirSync(dest).sort(),['record.json',...pictures.map(t=>t.name)].sort());
console.log('Sheet record SHA-256',sha(rec));
