// Two flat browser settings at exactly the same point on the full route.
// node tools/lib/probe-pairs.mjs GAME SOFTWARE SHA256 OUT FIRST FRAME,FRAME,... [--verify]
// Never crop, brighten, overlay a label on or selectively denoise a game view.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,lstatSync,mkdirSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,dirname,resolve,basename} from 'node:path';
import sharp from 'sharp';
import {check} from './probe-check.mjs';
import {plan} from './probe-plan.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const [game,dir,pin,out,num,selection,verify,...rest]=process.argv.slice(2);
assert(!rest.length&&(!verify||verify==='--verify'));
assert(dirname(resolve(out))===resolve('out/work')&&resolve(out)!==resolve(dir));
const first=Number(num),frames=selection.split(',').map(Number);
assert(Number.isSafeInteger(first)&&first>0);
const cfg=JSON.parse(read(join(game,'config/showcase.json'))),{status}=cfg;
const [min,max]=status.attachments;
assert(frames.length>=min&&frames.length<=max&&new Set(frames).size===frames.length);
const r=await check(game,dir,pin,false,'software'),p=plan(game);
const [width,h]=p.size;
eq(r.measured,[]);
eq(p.names,['desktop','quest']);
eq([r.proof.count,p.quality],[17,status.jpgQuality]);
assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]);
const data=read(join(dir,'software.json'));
eq(sha(data),pin);
const {rows:[,desktop,quest]}=JSON.parse(data);
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2e6});
const bar=(top,title,left,right)=>{
  const height=title?104:76,cmd=['-size',width+'x'+height,'xc:'+(title?'#101b26':'#1a303e')];
  let space=width-64;
  for(const [text,side,pt,color,style] of [[left,'West',title?48:36,'#faf6eb','-Bold'],[right,'East',title?34:32,'#a1e3df','']]){
    const args=['-font','/usr/share/fonts/truetype/dejavu/DejaVuSans'+style+'.ttf','-pointsize',String(pt)];
    const [w,h]=mag([...args,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
    space-=w;assert(space>=28&&h<=height-10,'caption overflow: '+text);
    cmd.push(...args,'-gravity',side,'-fill',color,'-annotate','+32+0',text);
  }
  const input=mag([...cmd,'-depth','8','rgb:-']);
  eq(input.length,width*height*3);
  return {input,raw:{width,height,channels:3},left:0,top};
};
const save=(name,b)=>{
  const path=join(out,name);
  if(verify){
    assert(lstatSync(path).isFile()&&read(path).equals(b),name);
  }else write(path,b,{flag:'wx'});
};
const pictures=[];
if(!verify)mkdirSync(out);
else assert(lstatSync(out).isDirectory());
for(const [i,frame] of frames.entries()){
  const view=p.views.find(v=>v.frame===frame),n=first+i;
  assert(view,'not on the recorded route');
  const {room}=view;
  const layers=[bar(0,true,room,'Flat browser   /   Frame '+frame)],sources=[];
  let height=layers[0].raw.height;
  for(const row of [desktop,quest]){
    const shot=row.shots.find(s=>s.frame===frame),original=read(join(dir,shot.name));
    eq(sha(original),shot.jpeg);
    const label=row.tier==='desktop'?'Desktop graphics':'Quest graphics';
    const workload=shot.counts.triangles.toLocaleString('en-US')+' triangles';
    const caption=bar(height,false,label,workload);
    layers.push(caption);
    height+=caption.raw.height;
    const {data:rgb,info}=await sharp(original,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[width,h,3]);
    layers.push({input:rgb,raw:{width,height:h,channels:3},left:0,top:height});
    sources.push({tier:row.tier,name:shot.name,at:height,sha:shot.jpeg,counts:shot.counts});
    height+=h;
  }
  assert(height<=status.pictureMaxHeight);
  const description=room+' at route frame '+frame+' on desktop and Quest graphics';
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',description)
    .replace('<width>',width).replace('<height>',height);
  eq(basename(name),name);
  const bytes=await sharp({create:{width,height,channels:3,background:'#101b26'}}).composite(layers)
    .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const {data:rgb,info}=await sharp(bytes,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[width,height,3]);
  save(name,bytes);
  pictures.push({n,name,width,height,view,sources,sha:sha(bytes),bytes:bytes.length,rgb:sha(rgb)});
  console.log(name,sha(bytes),bytes.length);
}
const record=Buffer.from(JSON.stringify({kind:'flat software only',pin,report:digest(r),plan:digest(p),
  inventory:r.proof.inventory,quality:status.jpgQuality,pictures},null,2)+'\n');
save('record.json',record);
eq(readdirSync(out).sort(),['record.json',...pictures.map(p=>p.name)].sort());
console.log('Pair record SHA-256',sha(record));
