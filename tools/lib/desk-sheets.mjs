// Use the recorded RGB, not a recreated font or a second shot with a
// hidden object. Only pixels in the reversible draw patch are restored.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {hands,local} from './inset-saved.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {stickReturn} from './comfort-release.mjs';
import {undoPrompt} from './escape-ink.mjs';
import {imageEye} from './escape-pair.mjs';
import {saved} from './desk-live.mjs';

const eq=assert.deepEqual,[root,report,mode,out,...rest]=process.argv.slice(2);
eq(rest,[]);local(root,report,out);assert(['write','read'].includes(mode));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg,quality=status.jpgQuality;
const proof=read(report),data=JSON.parse(proof),width=eye*2,raw=(w,h)=>({width:w,height:h,channels:3});
eq(data.current,stickReturn.game);eq(data.records.map(r=>r.hand),hands);
const record={witness:sha(proof),quality,pictures:[]};
sharp.cache(false);sharp.concurrency(1);
if(mode==='write')mkdirSync(out);
function keep(file,b){
  const path=join(out,file),s=statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
  if(mode==='write')write(path,b,{flag:'wx',flush:true});
  assert(read(path).equals(b),file);
}
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading(title,note,colour){
  const style=bold=>['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',bold?'39':'36'];
  const size=(s,bold)=>{
    const [w,h]=mag([...style(bold),'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return w;
  };
  const left=size(title,true),x=width-size(note,false)-24;
  assert(x>left+62,[title,note,left,x]);
  return mag(['-size',width+'x60','xc:'+colour,'-gravity','West',
    ...style(true),'-fill','#fff9ed','-annotate','+22+0',title,
    ...style(false),'-fill','#c5e7f0','-annotate','+'+x+'+0',note,'-depth','8','rgb:-']);
}
const visits=[];
for(const r of data.records){
  const base=join(root,'desk-'+r.hand),b=read(join(base,'visit.json')),v=JSON.parse(b),f=v.views[0];
  eq([sha(b),v.identity.game,v.plan,v.test.hand,r.previousVisit],[r.visit,stickReturn.game,r.plan,r.hand,saved[r.hand]]);
  eq([f.label,f.step,f.frame,f.rgb,f.stored,v.trace.at(-1).cut],['out-settle',526,r.frame,r.photo,r.stored,0]);
  const png=read(join(base,f.label+'.png')),rgb=await sharp(png).raw().toBuffer();
  eq([sha(png),sha(rgb),rgb.length],[f.stored,f.rgb,width*eye*3]);
  const bare=[0,1].map(i=>{
    const {bare,changes}=undoPrompt(rgb,i,f.render.pairs[i]),e=r.eyes[i];
    eq([sha(imageEye(bare,i)),sha(imageEye(rgb,i)),changes.length],[e.pre,e.post,e.all]);
    return bare;
  });
  visits.push({r,rgb,bare});
}
const [left,right]=visits,cap=t=>t[0].toUpperCase()+t.slice(1);
async function row(a,i,restore,labels,colour){
  const {r,rgb,bare}=a,detail=i!==null,zoom=detail?5:1;
  const crop=detail?{left:eye*i+192,top:277,width:256,height:56}:{left:0,top:0,width,height:eye};
  if(detail){
    const [l,u,t,b]=r.eyes[i].bounds;
    assert(l>=crop.left-eye*i&&u<crop.left-eye*i+crop.width&&t>=crop.top&&b<crop.top+crop.height);
  }else assert(!restore);
  const src=restore?bare[i]:rgb,height=crop.height*zoom;
  const pixels=await sharp(src,{raw:raw(width,eye)}).extract(crop).resize(width,height,{kernel:'nearest'}).raw().toBuffer();
  eq(pixels.length,width*height*3);
  return {pixels,colour,meta:{hand:r.hand,step:r.step,frame:r.frame,source:r.photo,eye:i,
    restored:restore,crop,zoom,height,panel:sha(pixels),labels}};
}
async function sheet(n,title,panels){
  const parts=[],used=[];let h=0;
  for(const {pixels,colour,meta} of panels){
    const bar=heading(...meta.labels,colour);eq(bar.length,3*60*width);
    parts.push(bar,pixels);h+=60;used.push({...meta,y:h});h+=meta.height;
  }
  eq(new Set(used.map(t=>t.panel)).size,panels.length);
  const [lo,hi]=status.pictureWidth;
  assert(width>=lo&&width<=hi&&h<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',h);
  const bytes=Buffer.concat(parts);eq(bytes.length,width*h*3);
  const jpg=await sharp(bytes,{raw:raw(width,h)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(rgb.length,bytes.length);keep(name,jpg);
  record.pictures.push({n,name,width,height:h,bytes:jpg.length,before:sha(bytes),sha:sha(jpg),rgb:sha(rgb),used});
  console.log(name,jpg.length,sha(jpg));
}
const wide=[],detail=[];
for(const v of visits)wide.push(await row(v,null,false,
  [cap(v.r.hand)+' grip   /   Office locker','After the fade in emulated VR'],v===left?'#112e37':'#26243c'));
for(const i of [0,1]){
  const side=(i?'Right':'Left')+' eye at 5×',colour=i?'#26243c':'#112e37';
  const before=await row(left,i,true,[side,'Desk before the words'],colour);
  // One shared background per eye is legitimate only if EVERY byte
  // inside this crop matches the other grip before the prompt draw.
  const check=await row(right,i,true,before.meta.labels,colour);
  assert(before.pixels.equals(check.pixels),'different backgrounds');
  before.meta.sameBackground=check.meta.panel;
  detail.push(before);
  for(const v of visits)detail.push(await row(v,i,false,[side,cap(v.r.hand)+' grip instruction'],colour));
}
await sheet(851,'Back outside the office locker with each grip in both emulated eyes',wide);
await sheet(852,'Desk light before and behind the locker instruction in each emulated eye',detail);
const manifest=Buffer.from(JSON.stringify(record,null,2)+'\n');
keep('record.json',manifest);eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(manifest));
