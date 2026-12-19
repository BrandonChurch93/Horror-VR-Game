// A standing control and paired emulated crouch screens. Each picture
// is the full game's decoded RGB at its original size. No model masks,
// eye substitution, camera moves or added exposure inside either view.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync,mkdirSync,readdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {cfg} from './catch-routes.mjs';
import {sha} from './locker-night.mjs';
import {hit} from './lamp-jaw-route.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {readApproach,builds} from './lamp-approach-check.mjs';
import {approach,approachC} from './comfort-release.mjs';

const [mode,out,old,oldShelf,trial,shelf,walk,evidence,...rest]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(evidence&&['store','read'].includes(mode));eq(rest,[]);
const last=walk==='--crouch-only',label=last?'C':'B';
for(const p of [out,old,oldShelf,trial,shelf,evidence,...last?[]:[walk]])eq(dirname(resolve(p)),resolve('out/work'));
const {a,b}=builds(old,trial),pin=read(evidence),data=JSON.parse(pin);
eq(b.summary.game,(last?approachC:approach).game);
eq(data.standing===null,last);
eq([data.game,data.trial],[a.summary.game,b.summary.game]);
const {project,status}=cfg,{jpgQuality:quality,pictureMaxHeight,pictureWidth}=status;
const width=1280,proof={game:data.game,trial:data.trial,onset:sha(pin),quality,records:{},pictures:[]};
eq([project.name,quality,hit],['Horror VR Game',88,27]);
assert(pictureWidth[0]<=width&&width<=pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);
const shots={};
function take(key,v,tables){
  const t=tables.find(t=>t.key===v.r.key);
  eq(t.archive,v.info.archive);
  eq([v.r.end.result.caughtBy,v.r.end.result.win,v.r.frames.at(-1).phase],['lamp',false,'title']);
  shots[key]=v;proof.records[key]=v.info.archive;
}
if(!last)take('standing',await visit(b,walk,'desktop'),data.standing);
for(const [key,pkg,dir,table] of [['game',a,oldShelf,data.before],[label,b,shelf,data.after]]){
  const v=await readApproach(pkg,dir);
  take(key,v.stereo,table);
}
const noGap=(table,k)=>table.find(t=>t.key==='stereo').eyes.map(({rows})=>
  rows.find(t=>t.k===k).span.columns>0);
eq(noGap(data.before,2),[true,true]);
if(!last)eq(noGap(data.after,2),[false,false]);
eq(noGap(data.after,hit),[true,true]);
assert(shots.game.pictures.get(hit).equals(shots[label].pictures.get(hit)));
if(mode==='store')mkdirSync(out);
function archive(name,bytes){
  const dest=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+bytes.length+65536);
  if(mode==='store')write(dest,bytes,{flag:'wx',flush:true});
  assert(read(dest).equals(bytes),name);
}

const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
function band(left,right,h,first){
  const study=(word,pt,bold)=>{
    const args=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [w,y]=mag([...args,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(y<h-6);return {args,w};
  };
  const l=study(left,first?32:30,true),r=study(right,27,false);
  assert(width-l.w-r.w>75,left+' / '+right);
  const pixels=mag(['-size',width+'x'+h,'xc:'+(first?'#142b37':'#08151e'),'-gravity','West',
    ...l.args,'-fill','#fff7e8','-annotate','+21+0',left,
    ...r.args,'-fill',first?'#ffcc8b':'#a4e4db','-annotate','+'+(width-23-r.w)+'+0',right,'-depth','8','rgb:-']);
  eq(pixels.length,3*h*width);return pixels;
}
async function page(n,title,rows){
  const parts=[],used=[],h=rows.length===2?80:60;
  let height=0;
  for(const [key,k,left,right] of rows){
    const v=shots[key],f=v.r.frames.find(t=>t.offset===k),im=v.pictures.get(k);
    eq([v.r.size.width,f.phase,f.black],[width,k<0?'night':'caught',0]);
    const size=v.r.size.height;eq(im.length,3*width*size);
    parts.push(band(left,right,h,!height));height+=h;
    used.push({key,k,left,right,top:height,height:size,body:f.body,steps:f.steps,rgb:sha(im)});
    parts.push(im);height+=size;
  }
  const whole=Buffer.concat(parts);
  assert(height<=pictureMaxHeight);eq(whole.length,width*height*3);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const jpg=await sharp(whole,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();
  eq(rgb.length,whole.length);
  archive(name,jpg);
  const item={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(rgb),used};
  proof.pictures.push(item);console.log(name,item.bytes,item.sha,item.rgb);
}
if(last){
  // A supplement to 800–801, not a new standing walk or a new status.
  await page(802,'First catch pose and trial C two steps later in both emulated eyes',[
    ['game',0,'Game   /   First catch pose','Crouching   ·   Emulated VR'],
    ['C',0,'Trial C   /   Same step','Both eyes'],
    ['C',2,'Trial C   /   Two steps later','Lamplighter stand-in']
  ]);
}else{
  await page(800,'Standing walk and Lamplighter impact in the desktop control',[
    ['standing',-15,'Standing in the Loading dock','Desktop   /   Lamplighter stand-in'],
    ['standing',hit,'At impact','Trial B matches the game']
  ]);
  await page(801,'Crouching in emulated VR two steps into the catch and at impact',[
    ['game',2,'Game   /   Two steps into the catch','Emulated VR   ·   Both eyes'],
    ['B',2,'Trial B   /   Same step','The mouth has left the picture'],
    ['B',hit,'At impact   /   Both builds match','Lamplighter stand-in']
  ]);
}
const count=proof.pictures.length+(last?2:0);
assert(count>=status.attachments[0]&&count<=status.attachments[1]);
const bytes=Buffer.from(JSON.stringify(proof,null,2)+'\n');
archive('record.json',bytes);
eq(readdirSync(out).sort(),[...proof.pictures.map(t=>t.name),'record.json'].sort());
a.site.clean();b.site.clean();
console.log('Sheet record SHA-256',sha(bytes));
